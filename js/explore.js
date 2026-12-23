/* Explore Map: search, category filter, markers, nearest-first and in-map directions. */
(async function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  try { await MeiktilaData.init(); } catch (e) { MeiktilaUI.showDataError(e); return; }
  const ok = (v) => v !== null && v !== undefined && v !== '' && isFinite(Number(v));
  const all = MeiktilaData.getAttractions().filter((a) => ok(a.latitude) && ok(a.longitude));
  const map = L.map('v2-map').setView([20.8778, 95.8584], 14);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>', maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' }).addTo(map);
  let cat = '', me = null, markers = {}, routeLayer = null, userMarker = null;

  const km = (a, b) => { const r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r;
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };

  const cats = MeiktilaData.getCategories();
  $('chips').innerHTML = [{ category_id: '', category_name: 'All' }].concat(cats).map((c) =>
    `<button type="button" class="v2-chip ${String(c.category_id) === cat ? 'on' : ''}" data-c="${c.category_id}">${esc(c.category_name)}</button>`).join('');
  $('chips').onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; cat = b.dataset.c;
    document.querySelectorAll('.v2-chip').forEach((x) => x.classList.toggle('on', x === b)); draw(); };
  $('q').oninput = draw;
  $('near').onclick = () => {
    if (!navigator.geolocation) { $('count').textContent = 'Your browser cannot share location.'; return; }
    navigator.geolocation.getCurrentPosition((g) => {
      me = { lat: g.coords.latitude, lng: g.coords.longitude };
      userMarker && userMarker.remove(); userMarker = L.circleMarker([me.lat, me.lng], { radius: 8, color: '#0b6b76', fillOpacity: .9 }).addTo(map).bindPopup('You are here');
      draw();
    }, () => { $('count').textContent = 'Location is blocked. Allow location access to sort by distance.'; }, { timeout: 8000 });
  };

  function draw() {
    const q = $('q').value.trim().toLowerCase();
    let list = all.filter((a) => (!cat || String(a.category_id) === cat) &&
      [a.name, a.short_description, a.address, a.full_description].join(' ').toLowerCase().includes(q));
    if (me) { list.forEach((a) => { a._d = km(me, { lat: +a.latitude, lng: +a.longitude }); }); list.sort((x, y) => x._d - y._d); }
    Object.values(markers).forEach((m) => m.remove()); markers = {};
    list.forEach((a) => {
      markers[a.attraction_id] = L.marker([+a.latitude, +a.longitude]).addTo(map)
        .bindPopup(`<b>${esc(a.name)}</b><br>${esc(a.category_name)}<br>${esc(a.short_description).slice(0, 90)}`)
        .on('click', () => show(a.attraction_id, true));
    });
    $('count').textContent = list.length ? `${list.length} place${list.length > 1 ? 's' : ''} on the map` : 'No places match. Try another word or category.';
    $('list').innerHTML = list.map((a) => `<div class="v2-item" tabindex="0" data-id="${a.attraction_id}">
      ${a.main_image ? `<img src="${esc(a.main_image)}" alt="" loading="lazy">` : ''}
      <div><h3>${esc(a.name)}</h3><small>${esc(a.category_name)}${a._d != null && me ? ' · ' + a._d.toFixed(1) + ' km away' : ''}</small></div></div>`).join('');
    if (list.length && !me) map.fitBounds(L.featureGroup(Object.values(markers)).getBounds().pad(.2));
  }
  $('list').onclick = (e) => { const i = e.target.closest('.v2-item'); if (i) show(i.dataset.id); };
  $('list').onkeydown = (e) => { const i = e.target.closest('.v2-item'); if (i && e.key === 'Enter') show(i.dataset.id); };

  function show(id, fromMap) {
    const a = all.find((x) => String(x.attraction_id) === String(id)); if (!a) return;
    if (!fromMap) { map.flyTo([+a.latitude, +a.longitude], 16); markers[a.attraction_id] && markers[a.attraction_id].openPopup(); }
    const googleMapsUrl = a.coordinate_source &&
      /google\.com\/maps\/(?:place\/|search\/|\?cid=)/i.test(a.coordinate_source)
      ? a.coordinate_source
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${a.latitude},${a.longitude}`)}`;
    $('detail').innerHTML = `<hr>${a.main_image ? `<img src="${esc(a.main_image)}" alt="${esc(a.name)}">` : ''}
      <h2>${esc(a.name)}</h2><p>${esc(a.short_description)}</p><p><b>Address:</b> ${esc(a.address)}</p>
      <label for="mode"><b>Travel by</b></label>
      <select id="mode" class="form-control"><option value="car">Car</option><option value="bike">Bicycle</option><option value="foot">On foot</option></select>
      <p style="margin-top:.6rem"><button type="button" class="btn btn-gold" id="go">Show route</button>
      <a class="btn btn-teal" href="attraction-details.html?id=${a.attraction_id}&from=explore">Full details</a>
      <a class="btn btn-teal" target="_blank" rel="noopener" href="${esc(googleMapsUrl)}">Google Maps</a></p>
      <div id="route" aria-live="polite"></div>`;
    $('go').onclick = () => route(a);
  }

  function route(a) {
    const out = $('route'); out.textContent = 'Finding your location…';
    const start = { lat: 20.8778, lng: 95.8564 }; // Meiktila town centre fallback
    const go = (s, note) => {
      const m = $('mode').value;
      fetch(`https://routing.openstreetmap.de/routed-${m}/route/v1/driving/${s.lng},${s.lat};${a.longitude},${a.latitude}?overview=full&geometries=geojson&steps=true`)
        .then((r) => r.json()).then((d) => {
          const r = d.routes && d.routes[0]; if (!r) throw new Error('none');
          routeLayer && routeLayer.remove();
          routeLayer = L.geoJSON(r.geometry, { style: { color: '#0b6b76', weight: 6 } }).addTo(map);
          map.fitBounds(routeLayer.getBounds(), { padding: [40, 40] });
          const steps = r.legs[0].steps.filter((x) => x.maneuver).map((x) => {
            const mv = x.maneuver;
            const isMy = MeiktilaUI.getLanguage() === 'my';
            const myType = { arrive: 'ရောက်ရှိပါပြီ', depart: 'စတင်ရန်', turn: 'ကွေ့ရန်', continue: 'ဆက်သွားရန်', roundabout: 'အဝိုင်းလမ်းသို့ ဝင်ရန်', rotary: 'အဝိုင်းလမ်းသို့ ဝင်ရန်', fork: 'လမ်းခွဲတွင် ဆက်သွားရန်', merge: 'လမ်းပေါင်းရာတွင် ဆက်သွားရန်', 'on ramp': 'တက်လမ်းသို့ ဝင်ရန်', 'off ramp': 'ဆင်းလမ်းမှ ထွက်ရန်', 'end of road': 'လမ်းဆုံးတွင် ကွေ့ရန်' };
            const myModifier = { left: 'ဘယ်ဘက်သို့', right: 'ညာဘက်သို့', 'slight left': 'ဘယ်ဘက်အနည်းငယ်သို့', 'slight right': 'ညာဘက်အနည်းငယ်သို့', sharp_left: 'ဘယ်ဘက်သို့ ချိုးကွေ့ရန်', sharp_right: 'ညာဘက်သို့ ချိုးကွေ့ရန်', straight: 'တည့်တည့်' };
            const enType = mv.type === 'arrive' ? 'Arrive at destination' : mv.type === 'depart' ? 'Start' : mv.type;
            const instruction = isMy
              ? [myType[mv.type] || mv.type, myModifier[mv.modifier] || ''].filter(Boolean).join(' ')
              : `${enType}${mv.modifier ? ' ' + mv.modifier.replace('_', ' ') : ''}`;
            const road = x.name ? (isMy ? `${esc(x.name)} လမ်းအတိုင်း` : `on ${esc(x.name)}`) : '';
            const distance = Math.round(x.distance);
            return `<li>${esc(instruction)}${road ? ` ${road}` : ''} (${distance} ${isMy ? 'မီတာ' : 'm'})</li>`; }).join('');
          const routeNote = MeiktilaUI.getLanguage() === 'my'
            ? (note === 'from your location' ? 'သင့်တည်နေရာမှ' : note === 'from Meiktila town centre' ? 'မိတ္ထီလာမြို့လယ်မှ' : 'တည်နေရာခွင့်ပြုချက်မရသဖြင့် မြို့လယ်မှ စတင်သည်')
            : note;
          const distanceUnit = MeiktilaUI.getLanguage() === 'my' ? 'ကီလိုမီတာ' : 'km';
          const timeUnit = MeiktilaUI.getLanguage() === 'my' ? 'မိနစ်ခန့်' : 'min';
          out.innerHTML = `<p><b>${(r.distance / 1000).toFixed(1)} ${distanceUnit}၊ ${Math.max(1, Math.round(r.duration / 60))} ${timeUnit}</b> (${esc(routeNote)})</p><ol class="v2-steps">${steps}</ol>`;
        }).catch(() => { out.innerHTML = '<p class="field-error">Could not load the route. Check your connection or use Google Maps.</p>'; });
    };
    if (me) return go(me, 'from your location');
    if (!navigator.geolocation) return go(start, 'from Meiktila town centre');
    navigator.geolocation.getCurrentPosition((g) => { me = { lat: g.coords.latitude, lng: g.coords.longitude }; go(me, 'from your location'); },
      () => go(start, 'location blocked, starting from Meiktila town centre'), { timeout: 8000 });
  }

  draw();
  const pre = new URLSearchParams(location.search).get('id'); if (pre) show(pre);
})();

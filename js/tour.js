/* Story Tour: scrolling narrative; the map flies to each place. */
(async function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  try { await MeiktilaData.init(); } catch (e) { MeiktilaUI.showDataError(e); return; }
  const ok = (v) => v !== null && v !== undefined && v !== '' && isFinite(Number(v));
  let ps = MeiktilaData.getAttractions().filter((a) => ok(a.latitude) && ok(a.longitude) && a.main_image);
  // Include every photo-backed attraction with a known pin; featured records
  // must not hide the rest of the 24-place tour.
  document.getElementById('steps').innerHTML = ps.map((a, i) => `<section data-i="${i}">
    <img src="${esc(a.main_image)}" alt="${esc(a.name)}" loading="lazy"><h2>${esc(a.name)}</h2>
    <p>${esc(a.historical_info || a.full_description || a.short_description)}</p>
    <p><a class="btn btn-teal btn-sm" href="explore.html?id=${a.attraction_id}">Directions</a>
    <a class="btn btn-gold btn-sm" href="attraction-details.html?id=${a.attraction_id}&from=tour">Details</a></p></section>`).join('');
  const map = L.map('tour-map').setView([+ps[0].latitude, +ps[0].longitude], 15);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>', maxZoom: 19, referrerPolicy: 'strict-origin-when-cross-origin' }).addTo(map);
  const markers = new Map();
  ps.forEach((a) => {
    const marker = L.marker([+a.latitude, +a.longitude]).addTo(map).bindPopup(esc(a.name));
    markers.set(a.attraction_id, marker);
  });
  if (ps[0]) markers.get(ps[0].attraction_id).openPopup();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const a = ps[+e.target.dataset.i];
    still ? map.setView([+a.latitude, +a.longitude], 16) : map.flyTo([+a.latitude, +a.longitude], 16, { duration: 1.2 });
    markers.get(a.attraction_id)?.openPopup(); } }),
    { threshold: .6 });
  document.querySelectorAll('#steps section').forEach((s) => io.observe(s));
})();

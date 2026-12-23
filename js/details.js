/**
 * Meiktila City Explorer — Attraction Details, Gallery Lightbox & Leaflet Map
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', async () => {
    try {
      const mode = await MeiktilaData.init();
      if (mode.mode === 'local') MeiktilaUI.showLocalDataNotice();
    } catch (error) {
      MeiktilaUI.showDataError(error);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const keyParam = params.get('key');
    const origin = params.get('from') || '';
    const returnTarget = { home: ['index.html', 'Back to Home'], explore: ['explore.html', 'Back to Map'], tour: ['tour.html', 'Back to Story Tour'] }[origin] || ['attractions.html', 'Back to Directory'];
    const backLink = document.getElementById('detail-back-link');
    if (backLink) { backLink.href = returnTarget[0]; backLink.textContent = `← ${returnTarget[1]}`; }
    const allAttractions = MeiktilaData.getAttractions();
    const attraction = keyParam
      ? allAttractions.find((item) => item.source_key === keyParam) || null
      : idParam
        ? MeiktilaData.getAttractionById(idParam)
        : allAttractions[0] || null;

    const container = document.getElementById('detail-container');
    if (!attraction) {
      document.getElementById('detail-title').textContent = 'Attraction Not Found';
      document.getElementById('detail-subtitle').textContent =
        'The requested landmark could not be located in the directory.';
      container.innerHTML = `
        <div class="empty-state">
          <h3>Landmark unavailable</h3>
          <p>Return to the attractions directory to pick another destination in Meiktila.</p>
          <a href="${MeiktilaUI.escapeHtml(returnTarget[0])}" class="btn btn-teal">${MeiktilaUI.escapeHtml(returnTarget[1])}</a>
        </div>
      `;
      return;
    }

    const localizedName = MeiktilaUI.localizedPlaceName(attraction);
    const localizedShort = MeiktilaUI.localizedPlaceText(attraction, 'short_description');
    const localizedFull = MeiktilaUI.localizedPlaceText(attraction, 'full_description');
    const localizedHistory = MeiktilaUI.localizedPlaceText(attraction, 'historical_info');
    document.title = `${localizedName} — Meiktila City Explorer`;
    document.getElementById('detail-title').textContent = localizedName;
    document.getElementById('detail-subtitle').textContent = localizedShort;
    document.getElementById('detail-category-badge').textContent = attraction.category_name;
    document.getElementById('detail-full-description').textContent = localizedFull;
    document.getElementById('detail-historical-info').textContent =
      localizedHistory || 'Historical notes are currently being curated for this site.';

    const favoriteButton = document.getElementById('favorite-toggle');
    const favoriteStatus = document.getElementById('favorite-status');
    const cfg = window.MEIKTILA_SUPABASE_CONFIG || {};
    if (cfg.url && cfg.anonKey && window.supabase) {
      const authClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      let favoriteUser = null;
      let isFavorite = false;
      const setFavoriteButton = () => {
        favoriteButton.textContent = isFavorite ? 'Remove from favourites' : 'Save as favourite';
      };
      try {
        const sessionResult = await authClient.auth.getSession();
        favoriteUser = sessionResult.data.session && sessionResult.data.session.user;
        if (favoriteUser) {
          const saved = await authClient.from('user_favorites').select('attraction_id')
            .eq('user_id', favoriteUser.id).eq('attraction_id', attraction.attraction_id).maybeSingle();
          if (saved.error) throw saved.error;
          isFavorite = !!saved.data;
        }
        setFavoriteButton();
      } catch (error) {
        favoriteButton.disabled = true;
        favoriteStatus.textContent = 'Favourite saving is not available until the user-favorites database migration is applied.';
      }
      favoriteButton.addEventListener('click', async () => {
        if (!favoriteUser) {
          location.href = 'login.html?next=attraction-details.html&place=' + encodeURIComponent(attraction.attraction_id);
          return;
        }
        favoriteButton.disabled = true;
        try {
          const result = isFavorite
            ? await authClient.from('user_favorites').delete().eq('user_id', favoriteUser.id).eq('attraction_id', attraction.attraction_id)
            : await authClient.from('user_favorites').insert({ user_id: favoriteUser.id, attraction_id: attraction.attraction_id });
          if (result.error) throw result.error;
          isFavorite = !isFavorite;
          setFavoriteButton();
          favoriteStatus.textContent = isFavorite ? 'Saved to your account.' : 'Removed from your saved places.';
        } catch (error) {
          MeiktilaUI.showToast(error.message || 'Could not update your saved places.', 'error');
        } finally {
          favoriteButton.disabled = false;
        }
      });
    } else {
      favoriteButton.disabled = true;
      favoriteStatus.textContent = 'Account favourites require the configured sign-in service.';
    }

    const mainImg = document.getElementById('detail-main-image');
    mainImg.src = attraction.main_image;
    mainImg.alt = localizedName;
    MeiktilaUI.bindAllImageFallbacks(document);

    const lat = Number(attraction.latitude);
    const lng = Number(attraction.longitude);
    const hasCoordinates =
      attraction.latitude !== null &&
      attraction.latitude !== undefined &&
      String(attraction.latitude).trim() !== '' &&
      attraction.longitude !== null &&
      attraction.longitude !== undefined &&
      String(attraction.longitude).trim() !== '' &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180;
    document.getElementById('detail-address-row').innerHTML = `
      ${MeiktilaUI.icon('bi-geo-alt')}
      <span>${MeiktilaUI.escapeHtml(attraction.address)}</span>
    `;
    const sourceLink = document.getElementById('detail-coordinate-source');
    if (attraction.coordinate_source) {
      sourceLink.href = attraction.coordinate_source;
      sourceLink.textContent = /google\.com\/maps/i.test(attraction.coordinate_source)
        ? (MeiktilaUI.getLanguage() === 'my' ? 'Google Maps နေရာမှတ်တမ်းကို ကြည့်ရန်' : 'View Google Maps place reference')
        : 'OpenStreetMap source';
      sourceLink.hidden = false;
    } else {
      sourceLink.hidden = true;
    }

    const directionsLink = document.getElementById('google-directions-link');
    const mapsName = MeiktilaUI.englishPlaceName(attraction.name) || attraction.name;
    const placeQueryName = attraction.source_key === 'meiktila-clock-tower' ? 'Clock Tower' : mapsName;
    const mapsQuery = /\bmeiktila\b/i.test(placeQueryName)
      ? `${placeQueryName} Myanmar`
      : `${placeQueryName} Meiktila Myanmar`;
    const pinnedDestinationKeys = [
      'phaung-daw-oo-pagoda',
      'antaku-lake-pagoda',
      'htila-bagan-ancient-pagodas',
      'bogyoke-aung-san-park'
    ];
    const mapsDestination = pinnedDestinationKeys.includes(attraction.source_key) && hasCoordinates
      ? `${lat},${lng}`
      : mapsQuery;
    directionsLink.href = hasCoordinates
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsDestination)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
    directionsLink.textContent = hasCoordinates
      ? 'Get directions to this place'
      : 'Search this name in Google Maps';

    // Center on the selected Meiktila place and reveal its name when the pin is clicked.
    const mapContainer = document.getElementById('attraction-map');
    if (hasCoordinates && typeof window.L !== 'undefined') {
      const map = window.L.map(mapContainer).setView([lat, lng], 16);
      window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        referrerPolicy: 'strict-origin-when-cross-origin'
      }).addTo(map);

      window.L.marker([lat, lng])
        .addTo(map)
        .bindPopup(
          `<strong>${MeiktilaUI.escapeHtml(attraction.name)}</strong><br>${MeiktilaUI.escapeHtml(attraction.address)}`
        )
        .openPopup();
    } else {
      if (!hasCoordinates) {
        const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
        mapContainer.innerHTML = `<iframe class="place-map-embed" title="Map for ${MeiktilaUI.escapeHtml(localizedName)}" src="${embedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
      } else {
        mapContainer.innerHTML = `
          <div class="map-fallback">
            ${MeiktilaUI.icon('bi-geo-alt')}
            <p style="margin-top:0.5rem; margin-bottom:0.25rem;"><strong>Interactive map is unavailable.</strong></p>
            <p style="font-size:0.85rem; margin:0;">${`Approximate pin: ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`}</p>
          </div>
        `;
      }
    }

    // Gallery & Lightbox
    const galleryEl = document.getElementById('detail-gallery');
    const photos = MeiktilaData.getPhotosByAttraction(attraction.attraction_id);
    const galleryItems = photos.length
      ? photos
      : [{ image_url: attraction.main_image, caption: attraction.name }];

    const modal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(src, caption) {
      lightboxImg.dataset.fallbackApplied = '';
      lightboxImg.src = src;
      lightboxImg.alt = caption || attraction.name;
      lightboxCaption.textContent = caption || attraction.name;
      modal.classList.add('open');
      MeiktilaUI.bindAllImageFallbacks(modal);
    }

    function closeLightbox() {
      modal.classList.remove('open');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeLightbox();
      }
    });

    galleryEl.innerHTML = galleryItems
      .map(
        (photo, idx) => `
        <button type="button" class="gallery-item" data-index="${idx}">
          <img src="${MeiktilaUI.escapeHtml(photo.image_url)}" alt="${MeiktilaUI.escapeHtml(photo.caption || attraction.name)}">
          <div class="gallery-caption">${MeiktilaUI.escapeHtml(photo.caption || attraction.name)}</div>
        </button>
      `
      )
      .join('');

    galleryEl.querySelectorAll('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = galleryItems[Number(btn.dataset.index)];
        if (item) {
          openLightbox(item.image_url, item.caption);
        }
      });
    });

    MeiktilaUI.bindAllImageFallbacks(galleryEl);

  });
})();

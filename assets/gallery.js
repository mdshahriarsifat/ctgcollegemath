/*
 * Public department gallery.
 * Reads published albums/photos from Supabase and renders the hover-fan layout
 * supplied in the Gallery.html reference. No demo photos are shown.
 */
(() => {
  'use strict';

  let activePhotos = [];
  let activePhotoIndex = 0;
  let previousBodyOverflow = '';

  const byId = id => document.getElementById(id);
  const isTouch = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;

  function buildShell(root) {
    root.innerHTML = `
      <section class="hf-gallery-section" aria-label="Department event photo gallery">
        <div class="hf-gallery-inner">
          <header class="hf-header">
            <h1>Department Gallery</h1>
            <p>Hover over any event stack to fan out the photos. Click a stack to open all photos from that event in a popup view.</p>
          </header>
          <div class="hf-piles-grid" id="hfPilesGrid" aria-live="polite">
            <div class="hf-empty-state">Loading gallery…</div>
          </div>
        </div>
      </section>
      <div class="hf-modal-backdrop" id="hfModalBackdrop" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="hfModalTitle">
        <div class="hf-modal">
          <div class="hf-modal-header">
            <div>
              <h2 id="hfModalTitle">Event</h2>
              <p id="hfModalMeta"></p>
              <p id="hfModalDescription" class="hf-modal-description"></p>
            </div>
            <button type="button" class="hf-close-btn" id="hfModalClose" aria-label="Close event gallery">&times;</button>
          </div>
          <div class="hf-modal-body"><div class="hf-modal-grid" id="hfModalGrid"></div></div>
        </div>
      </div>
      <div class="hf-lightbox" id="hfLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Photo viewer">
        <button type="button" class="hf-lb-close" id="hfLbClose" aria-label="Close photo viewer">&times;</button>
        <button type="button" class="hf-lb-btn hf-lb-prev" id="hfLbPrev" aria-label="Previous photo">&#8249;</button>
        <div class="hf-lightbox-content">
          <img id="hfLbImg" src="" alt="" />
          <div class="hf-lightbox-caption" id="hfLbCaption"></div>
        </div>
        <button type="button" class="hf-lb-btn hf-lb-next" id="hfLbNext" aria-label="Next photo">&#8250;</button>
      </div>`;

    const modalBackdrop = byId('hfModalBackdrop');
    const lightbox = byId('hfLightbox');
    byId('hfModalClose').addEventListener('click', closeEventModal);
    modalBackdrop.addEventListener('click', event => {
      if (event.target === modalBackdrop) closeEventModal();
    });
    byId('hfLbClose').addEventListener('click', closeLightbox);
    byId('hfLbPrev').addEventListener('click', () => openLightbox(activePhotoIndex - 1));
    byId('hfLbNext').addEventListener('click', () => openLightbox(activePhotoIndex + 1));
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  async function fetchGalleryEvents() {
    if (!window.db) throw new Error('The gallery database connection is not available. Please refresh the page.');

    const { data: events, error: eventsError } = await window.db
      .from('gallery_events')
      .select('id,title,description,event_date,sort_order')
      .eq('status', 'published')
      .order('sort_order', { ascending: true })
      .order('event_date', { ascending: false });

    if (eventsError) throw eventsError;
    if (!events || events.length === 0) return [];

    const eventIds = events.map(event => event.id);
    const { data: photoRows, error: photosError } = await window.db
      .from('gallery_photos')
      .select('id,event_id,image_path,caption,sort_order')
      .in('event_id', eventIds)
      .order('sort_order', { ascending: true });

    if (photosError) throw photosError;

    const photosByEvent = new Map(eventIds.map(id => [id, []]));
    for (const photo of photoRows || []) {
      const publicUrl = window.db.storage.from('department-public').getPublicUrl(photo.image_path).data.publicUrl;
      photosByEvent.get(photo.event_id)?.push({
        id: photo.id,
        url: publicUrl,
        caption: photo.caption || ''
      });
    }

    return events
      .map(event => ({
        ...event,
        date: formatEventDate(event.event_date),
        photos: photosByEvent.get(event.id) || []
      }))
      .filter(event => event.photos.length > 0);
  }

  function formatEventDate(value) {
    if (!value) return '';
    const date = new Date(`${value}T12:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  }

  function computeFanVars(index, total) {
    if (total <= 1) return { angle: 0, x: 0, y: -12 };
    const mid = (total - 1) / 2;
    const offset = index - mid;
    const maxSpreadAngle = Math.min(26, 8 * total);
    return {
      angle: (offset / mid) * maxSpreadAngle,
      x: offset * 34,
      y: -12 + Math.abs(offset) * 8
    };
  }

  function renderPiles(events) {
    const grid = byId('hfPilesGrid');
    if (!grid) return;
    grid.textContent = '';

    if (!events.length) {
      const empty = document.createElement('div');
      empty.className = 'hf-empty-state';
      empty.textContent = 'No gallery events have been published yet. Please check back soon.';
      grid.append(empty);
      return;
    }

    for (const event of events) {
      const photos = event.photos || [];
      if (!photos.length) continue;

      const pile = document.createElement('article');
      pile.className = 'hf-pile';
      pile.tabIndex = 0;
      pile.setAttribute('role', 'button');
      pile.setAttribute('aria-label', `Open ${event.title} (${photos.length} photos)`);

      const stack = document.createElement('div');
      stack.className = 'hf-stack';
      photos.slice(0, 5).forEach((photo, index, preview) => {
        const card = document.createElement('div');
        card.className = 'hf-card';
        card.dataset.slot = String(index);
        const fan = computeFanVars(index, preview.length);
        card.style.setProperty('--fan-angle', `${fan.angle}deg`);
        card.style.setProperty('--fan-x', `${fan.x}px`);
        card.style.setProperty('--fan-y', `${fan.y}px`);

        const image = document.createElement('img');
        image.src = photo.url;
        image.alt = photo.caption || event.title;
        image.loading = 'lazy';
        image.decoding = 'async';
        card.append(image);
        stack.append(card);
      });

      const badge = document.createElement('span');
      badge.className = 'hf-count-badge';
      badge.textContent = `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`;
      stack.append(badge);

      const caption = document.createElement('div');
      caption.className = 'hf-pile-caption';
      const title = document.createElement('h3');
      title.className = 'hf-pile-title';
      title.textContent = event.title || 'Untitled Event';
      const meta = document.createElement('p');
      meta.className = 'hf-pile-meta';
      meta.textContent = `${event.date ? `${event.date} · ` : ''}${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`;
      caption.append(title, meta);
      pile.append(stack, caption);

      pile.addEventListener('click', eventClick => {
        if (isTouch() && !pile.classList.contains('is-fanned')) {
          document.querySelectorAll('.hf-pile.is-fanned').forEach(item => item.classList.remove('is-fanned'));
          pile.classList.add('is-fanned');
          eventClick.stopPropagation();
          return;
        }
        openEventModal(event);
      });
      pile.addEventListener('keydown', keyEvent => {
        if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
          keyEvent.preventDefault();
          openEventModal(event);
        }
      });
      grid.append(pile);
    }
  }

  function openEventModal(event) {
    activePhotos = event.photos || [];
    activePhotoIndex = 0;
    byId('hfModalTitle').textContent = event.title || 'Untitled Event';
    byId('hfModalMeta').textContent = `${event.date ? `${event.date} · ` : ''}${activePhotos.length} ${activePhotos.length === 1 ? 'photo' : 'photos'}`;
    byId('hfModalDescription').textContent = event.description || '';

    const grid = byId('hfModalGrid');
    grid.textContent = '';
    activePhotos.forEach((photo, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'hf-photo-tile';
      tile.setAttribute('aria-label', `View photo ${index + 1}${photo.caption ? `: ${photo.caption}` : ''}`);

      const imageWrap = document.createElement('span');
      imageWrap.className = 'hf-photo-tile-img-wrap';
      const image = document.createElement('img');
      image.src = photo.url;
      image.alt = photo.caption || event.title || 'Department gallery photo';
      image.loading = 'lazy';
      image.decoding = 'async';
      imageWrap.append(image);
      tile.append(imageWrap);
      if (photo.caption) {
        const photoCaption = document.createElement('span');
        photoCaption.className = 'hf-photo-caption';
        photoCaption.textContent = photo.caption;
        tile.append(photoCaption);
      }
      tile.addEventListener('click', () => openLightbox(index));
      grid.append(tile);
    });

    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const backdrop = byId('hfModalBackdrop');
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    byId('hfModalClose').focus();
  }

  function closeEventModal() {
    const backdrop = byId('hfModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    closeLightbox();
    document.body.style.overflow = previousBodyOverflow;
  }

  function openLightbox(index) {
    if (!activePhotos.length) return;
    activePhotoIndex = (index + activePhotos.length) % activePhotos.length;
    const photo = activePhotos[activePhotoIndex];
    const image = byId('hfLbImg');
    image.src = photo.url;
    image.alt = photo.caption || 'Department gallery photo';
    byId('hfLbCaption').textContent = photo.caption
      ? `${photo.caption} (${activePhotoIndex + 1} / ${activePhotos.length})`
      : `${activePhotoIndex + 1} / ${activePhotos.length}`;
    const lightbox = byId('hfLightbox');
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    byId('hfLbClose').focus();
  }

  function closeLightbox() {
    const lightbox = byId('hfLightbox');
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    const image = byId('hfLbImg');
    if (image) image.removeAttribute('src');
  }

  async function refreshGallery() {
    const grid = byId('hfPilesGrid');
    if (!grid) return;
    try {
      const events = await fetchGalleryEvents();
      renderPiles(events);
    } catch (error) {
      console.error('Department gallery could not be loaded:', error);
      grid.textContent = '';
      const message = document.createElement('div');
      message.className = 'hf-empty-state';
      message.textContent = 'The gallery could not be loaded right now. Please refresh the page or contact the department office.';
      grid.append(message);
    }
  }

  function mountGallery() {
    const root = byId('galleryRoot');
    if (!root) return;
    buildShell(root);
    refreshGallery();
  }

  document.addEventListener('keydown', event => {
    if (byId('hfLightbox')?.classList.contains('is-open')) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') openLightbox(activePhotoIndex - 1);
      if (event.key === 'ArrowRight') openLightbox(activePhotoIndex + 1);
    } else if (byId('hfModalBackdrop')?.classList.contains('is-open') && event.key === 'Escape') {
      closeEventModal();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.hf-pile')) {
      document.querySelectorAll('.hf-pile.is-fanned').forEach(item => item.classList.remove('is-fanned'));
    }
  });

  // app.js rebuilds the page mount when the Gallery navigation item is clicked.
  window.addEventListener('ccmc:gallery-mount', mountGallery);
  window.renderDepartmentGallery = renderPiles;
  window.refreshDepartmentGallery = refreshGallery;
  mountGallery();
})();

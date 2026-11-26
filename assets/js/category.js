/**
 * GREECO HOSPITALITY – Category Gallery Page Controller
 * Renders the selected packaging category images, 8-category switcher, and lightbox preview.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCategoryPage();
});

function initCategoryPage() {
  const catalog = window.GREECO_CATALOG;
  if (!Array.isArray(catalog) || !catalog.length) return;

  const switcherEl = document.getElementById('categorySwitcher');
  const galleryGridEl = document.getElementById('categoryGalleryGrid');
  const breadcrumbNameEl = document.getElementById('breadcrumbCategoryName');
  const taglineEl = document.getElementById('categoryTagline');
  const titleEl = document.getElementById('categoryTitle');
  const descEl = document.getElementById('categoryDesc');
  const featuresEl = document.getElementById('categoryFeatures');
  const countTextEl = document.getElementById('galleryCountText');
  const enquireAllBtn = document.getElementById('categoryEnquireAllBtn');

  // Lightbox elements
  const lightboxEl = document.getElementById('galleryLightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxEnquireBtn = document.getElementById('lightboxEnquireBtn');

  let activeCategory = catalog[0];
  let activeLightboxIndex = 0;

  function getSlugFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const paramSlug = params.get('cat') || params.get('category');
    if (paramSlug) return paramSlug.trim().toLowerCase();
    if (window.location.hash) return window.location.hash.replace('#', '').trim().toLowerCase();
    return catalog[0].slug;
  }

  function findCategory(slug) {
    if (slug === 'plates') slug = 'cake-base';
    return catalog.find(cat => cat.slug === slug) || catalog[0];
  }

  function renderSwitcher(currentSlug) {
    if (!switcherEl) return;
    switcherEl.innerHTML = '';

    catalog.forEach(cat => {
      const btn = document.createElement('a');
      btn.href = `category.html?cat=${encodeURIComponent(cat.slug)}`;
      btn.className = `category-pill${cat.slug === currentSlug ? ' active' : ''}`;
      btn.setAttribute('data-cat-slug', cat.slug);
      btn.innerHTML = `
        <span class="category-pill-name">${escapeHtml(cat.name)}</span>
        <span class="category-pill-count">${cat.items.length}</span>
      `;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (cat.slug === activeCategory.slug) return;
        const nextUrl = `category.html?cat=${encodeURIComponent(cat.slug)}`;
        window.history.pushState({ cat: cat.slug }, '', nextUrl);
        renderCategory(cat.slug, true);
      });
      switcherEl.appendChild(btn);
    });
  }

  function renderCategory(slug, shouldScrollTop = false) {
    activeCategory = findCategory(slug);
    document.title = `${activeCategory.name} | GREECO HOSPITALITY`;

    if (breadcrumbNameEl) breadcrumbNameEl.textContent = activeCategory.name;
    if (taglineEl) taglineEl.textContent = activeCategory.tagline;
    if (titleEl) titleEl.textContent = activeCategory.name;
    if (descEl) descEl.textContent = activeCategory.description;

    if (featuresEl) {
      const features = Array.isArray(activeCategory.features) ? activeCategory.features : [];
      featuresEl.innerHTML = features
        .map(feat => `<span class="feat-tag">${escapeHtml(feat)}</span>`)
        .join('');
      featuresEl.style.display = features.length ? 'flex' : 'none';
    }

    if (enquireAllBtn) {
      enquireAllBtn.onclick = () => {
        triggerWhatsApp(`${activeCategory.name} Packaging`);
      };
    }

    if (countTextEl) {
      const count = activeCategory.items.length;
      countTextEl.textContent = `Showing ${count} ${count === 1 ? 'design' : 'designs'} in ${activeCategory.name}`;
    }

    renderSwitcher(activeCategory.slug);
    renderGallery(activeCategory);

    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function renderGallery(category) {
    if (!galleryGridEl) return;
    galleryGridEl.innerHTML = '';

    category.items.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'gallery-item-card';

      const specsHtml = (item.specs || [])
        .map(spec => `<span class="feat-tag">${escapeHtml(spec)}</span>`)
        .join('');
      const specsBlock = specsHtml ? `<div class="product-card-features">${specsHtml}</div>` : '';

      card.innerHTML = `
        <button type="button" class="gallery-img-trigger" aria-label="Preview ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.image)}" alt="GREECO ${escapeHtml(category.name)} - ${escapeHtml(item.title)}" loading="lazy">
        </button>
        <div class="gallery-item-body">
          <span class="gallery-item-cat">${escapeHtml(category.name)}</span>
          <h2 class="gallery-item-title">${escapeHtml(item.title)}</h2>
          <p class="gallery-item-desc">${escapeHtml(item.caption)}</p>
          ${specsBlock}
          <div class="gallery-item-actions">
            <button type="button" class="btn btn-enquire btn-sm gallery-wa-btn">
              <svg viewBox="0 0 24 24" width="15" height="15"><path fill="currentColor" d="M12.031 2a10.024 10.024 0 0 0-8.685 15.04L2 22l5.088-1.332A10.027 10.027 0 1 0 12.03 2zm0 18.232c-1.68 0-3.32-.45-4.757-1.303l-.341-.202-3.527.925.941-3.438-.222-.353a8.212 8.212 0 1 1 7.906 4.371zm4.512-6.155c-.247-.124-1.464-.723-1.691-.806-.227-.082-.392-.124-.557.124-.165.247-.64 1.258-.784.968-.144-.29-.289-.33-.536-.454-.247-.124-1.045-.385-1.99-1.229-.737-.656-1.234-1.467-1.378-1.714-.144-.247-.015-.38.109-.504.111-.111.247-.29.371-.433.124-.144.165-.247.247-.412.082-.165.041-.31-.02-.433-.062-.124-.557-1.34-.763-1.835-.2-.482-.404-.417-.557-.425l-.474-.008c-.165 0-.433.062-.66.31-.227.247-.866.846-.866 2.063s.887 2.393 1.01 2.558c.124.165 1.745 2.665 4.227 3.738.59.255 1.052.408 1.411.522.593.188 1.133.161 1.56.098.476-.071 1.464-.599 1.67-1.176.206-.577.206-1.072.144-1.176-.062-.103-.227-.165-.474-.288z"/></svg>
              Enquire on WhatsApp
            </button>
          </div>
        </div>
      `;

      const imgTrigger = card.querySelector('.gallery-img-trigger');
      const waBtn = card.querySelector('.gallery-wa-btn');

      if (imgTrigger) imgTrigger.addEventListener('click', () => openLightbox(index));
      if (waBtn) {
        waBtn.addEventListener('click', () => {
          triggerWhatsApp(`${category.name} – ${item.title}`);
        });
      }

      galleryGridEl.appendChild(card);
    });
  }

  function openLightbox(index) {
    if (!lightboxEl || !activeCategory.items.length) return;
    const total = activeCategory.items.length;
    activeLightboxIndex = ((index % total) + total) % total;
    const item = activeCategory.items[activeLightboxIndex];

    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = `GREECO ${activeCategory.name} - ${item.title}`;
    }
    if (lightboxCounter) lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${total}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxDesc) lightboxDesc.textContent = item.caption;
    if (lightboxEnquireBtn) {
      lightboxEnquireBtn.onclick = () => {
        triggerWhatsApp(`${activeCategory.name} – ${item.title}`);
      };
    }

    lightboxEl.classList.add('open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function triggerWhatsApp(productLabel) {
    if (typeof openProductWhatsAppEnquiry === 'function') {
      openProductWhatsAppEnquiry(productLabel);
    } else {
      const msg = `Hello Greeco Hospitality, I would like to enquire about ${productLabel}. Please share pricing, minimum order quantity, and packaging details.`;
      window.open(`https://wa.me/918943672620?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => openLightbox(activeLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => openLightbox(activeLightboxIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightboxEl || !lightboxEl.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
  });

  window.addEventListener('popstate', () => {
    renderCategory(getSlugFromUrl(), false);
  });

  renderCategory(getSlugFromUrl(), false);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


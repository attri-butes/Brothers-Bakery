/**
 * Brothers Bakery — Interactive Functionality
 * Zero external runtime dependencies; safe for static hosting & GitHub Pages.
 */
(function () {
  'use strict';

  const config = window.BROTHERS_BAKERY_CONFIG;
  if (!config) return;

  const { business, assets, menuItems, galleryItems } = config;

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function buildWhatsAppUrl(message) {
    const num = String(business.whatsappNumber || '').replace(/\D/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  function prefersSystemReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Centralised Assets, WhatsApp Links, and Maps Links
     ------------------------------------------------------------------------ */
  function hydrateConfigBindings() {
    document.querySelectorAll('[data-asset]').forEach((img) => {
      const key = img.getAttribute('data-asset');
      const asset = assets && assets[key];
      if (asset && asset.src) {
        img.src = asset.src;
        if (asset.alt && img.getAttribute('alt') !== '') {
          img.alt = asset.alt;
        }
      }
    });

    document.querySelectorAll('[data-whatsapp]').forEach((anchor) => {
      const type = anchor.getAttribute('data-whatsapp');
      const msg =
        (business.whatsappMessages && business.whatsappMessages[type]) ||
        business.whatsappMessages.general;
      anchor.href = buildWhatsAppUrl(msg);
    });

    document.querySelectorAll('[data-maps-link]').forEach((anchor) => {
      if (business.googleMapsUrl) {
        anchor.href = business.googleMapsUrl;
      }
    });

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      const currentYear = new Date().getFullYear();
      yearEl.textContent = String(Math.max(2026, currentYear));
    }
  }

  /* ------------------------------------------------------------------------
     2. Live Store Hours Status (IST / Asia/Kolkata)
     ------------------------------------------------------------------------ */
  function updateStoreStatus() {
    const statusEl = document.getElementById('store-status');
    if (!statusEl) return;

    try {
      const formatter = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false
      });
      const hour = Number(formatter.format(new Date()));
      const isOpen = hour >= business.openHour24 && hour < business.closeHour24;
      statusEl.textContent = isOpen
        ? 'Open now · Daily 6:00 AM – 10:00 PM'
        : 'Opens daily at 6:00 AM · 6:00 AM – 10:00 PM';
    } catch {
      statusEl.textContent = `Open Daily · ${business.hoursText}`;
    }
  }

  /* ------------------------------------------------------------------------
     3. Menu Rendering & Category Filtering
     ------------------------------------------------------------------------ */
  function createProductCard(item, index, animateNow) {
    const card = document.createElement('article');
    card.className = animateNow ? 'product-card is-filter-enter' : 'product-card reveal reveal-scale';
    card.style.setProperty('--stagger', String(index % 4));
    card.dataset.category = item.category;

    const media = document.createElement('div');
    media.className = 'product-media';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt || item.name;
    img.loading = 'lazy';
    img.width = 640;
    img.height = 480;

    const catTag = document.createElement('span');
    catTag.className = 'product-category-tag';
    catTag.textContent = item.categoryLabel;

    const vegBadge = document.createElement('span');
    vegBadge.className = 'product-veg-badge';
    vegBadge.title = '100% Vegetarian';
    const vegImg = document.createElement('img');
    vegImg.src = 'assets/icons/veg-mark.svg';
    vegImg.alt = '100% Vegetarian';
    vegImg.width = 16;
    vegImg.height = 16;
    vegBadge.appendChild(vegImg);

    media.append(img, catTag, vegBadge);

    const body = document.createElement('div');
    body.className = 'product-body';

    const titleRow = document.createElement('div');
    titleRow.className = 'product-title-row';

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = item.name;
    titleRow.appendChild(title);

    if (item.price) {
      const priceEl = document.createElement('span');
      priceEl.className = 'product-price';
      priceEl.textContent = item.price;
      titleRow.appendChild(priceEl);
    }

    const desc = document.createElement('p');
    desc.className = 'product-desc';
    desc.textContent = item.description;

    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const meta = document.createElement('span');
    meta.className = 'product-meta';
    meta.textContent = '100% Veg · Takeaway';

    const enquireLink = document.createElement('a');
    enquireLink.className = 'product-enquire';
    enquireLink.href = buildWhatsAppUrl(
      `${business.whatsappMessages.productPrefix}${item.name}.`
    );
    enquireLink.target = '_blank';
    enquireLink.rel = 'noopener noreferrer';
    enquireLink.setAttribute('aria-label', `Enquire about ${item.name} on WhatsApp`);
    enquireLink.textContent = 'Enquire →';

    footer.append(meta, enquireLink);
    body.append(titleRow, desc, footer);
    card.append(media, body);
    return card;
  }

  function initMenu() {
    const grid = document.getElementById('menu-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!grid || !Array.isArray(menuItems)) return;

    function render(filterKey, animateNow) {
      const itemsToShow =
        filterKey === 'all'
          ? menuItems
          : menuItems.filter((item) => item.category === filterKey);

      const fragment = document.createDocumentFragment();
      itemsToShow.forEach((item, idx) =>
        fragment.appendChild(createProductCard(item, idx, animateNow))
      );
      grid.replaceChildren(fragment);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter || 'all';
        filterButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-selected', String(active));
        });
        render(selected, true);
      });
    });

    render('all', false);
  }

  /* ------------------------------------------------------------------------
     4. Gallery & Accessible Lightbox
     ------------------------------------------------------------------------ */
  function initGalleryAndLightbox() {
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbTitle = document.getElementById('lightbox-title');
    const lbDesc = document.getElementById('lightbox-desc');
    const lbCounter = document.getElementById('lightbox-counter');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!galleryGrid || !Array.isArray(galleryItems) || galleryItems.length === 0) return;

    let currentIndex = 0;
    let lastFocusedTrigger = null;

    function updateLightboxSlide(index) {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.caption;
      lbCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
    }

    function openLightbox(index, triggerEl) {
      if (!lightbox) return;
      lastFocusedTrigger = triggerEl || document.activeElement;
      updateLightboxSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
    }

    const fragment = document.createDocumentFragment();
    galleryItems.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-item reveal reveal-scale';
      btn.style.setProperty('--stagger', String(index % 4));
      btn.setAttribute('aria-label', `View ${item.title} in lightbox`);

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.width = 640;
      img.height = 480;

      const overlay = document.createElement('span');
      overlay.className = 'gallery-overlay';

      const title = document.createElement('span');
      title.className = 'gallery-overlay-title';
      title.textContent = item.title;

      const hint = document.createElement('span');
      hint.className = 'gallery-overlay-hint';
      hint.textContent = 'Click to view';

      overlay.append(title, hint);
      btn.append(img, overlay);
      btn.addEventListener('click', () => openLightbox(index, btn));
      fragment.appendChild(btn);
    });
    galleryGrid.replaceChildren(fragment);

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => updateLightboxSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => updateLightboxSlide(currentIndex + 1));

    document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (event) => {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        updateLightboxSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        updateLightboxSlide(currentIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggleBtn = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    function setOpen(isOpen) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      drawer.hidden = !isOpen;
    }

    toggleBtn.addEventListener('click', () => {
      const next = toggleBtn.getAttribute('aria-expanded') !== 'true';
      setOpen(next);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Sticky Header, Active Section Nav & Back to Top
     ------------------------------------------------------------------------ */
  function initScrollUi() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        return id && id.startsWith('#') ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    const heroFrame = document.querySelector('.hero-image-frame');
    const aboutCard = document.querySelector('.about-image-card');

    function updateParallax() {
      const reduced =
        document.body.classList.contains('reduced-motion') || prefersSystemReducedMotion();
      if (reduced) {
        if (heroFrame) heroFrame.style.setProperty('--parallax-y', '0px');
        if (aboutCard) aboutCard.style.setProperty('--parallax-y', '0px');
        return;
      }
      if (heroFrame) {
        const rect = heroFrame.getBoundingClientRect();
        const offset = Math.max(-22, Math.min(22, (rect.top - 120) * -0.05));
        heroFrame.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      }
      if (aboutCard) {
        const rect = aboutCard.getBoundingClientRect();
        const offset = Math.max(-22, Math.min(22, (rect.top - 180) * -0.045));
        aboutCard.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      }
    }

    function onScroll() {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', y > 16);
      }
      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (backToTop) {
        backToTop.hidden = y < 420;
      }
      window.requestAnimationFrame(updateParallax);

      if (sections.length > 0) {
        const offset = y + 140;
        let activeId = sections[0].id;
        for (const sec of sections) {
          if (sec.offsetTop <= offset) {
            activeId = sec.id;
          }
        }
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('is-active', isMatch);
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        const reduce =
          document.body.classList.contains('reduced-motion') || prefersSystemReducedMotion();
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Reduced-Motion Toggle
     ------------------------------------------------------------------------ */
  function initMotionAndReveals() {
    const motionToggle = document.getElementById('motion-toggle');
    const motionToggleMobile = document.getElementById('motion-toggle-mobile');
    const motionButtons = [motionToggle, motionToggleMobile].filter(Boolean);
    const revealEls = document.querySelectorAll('.reveal');

    function applyReducedMotion(enabled) {
      document.documentElement.classList.toggle('reduced-motion', enabled);
      document.body.classList.toggle('reduced-motion', enabled);
      motionButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(enabled));
        btn.title = enabled
          ? 'Reduced motion enabled (click to restore subtle animations)'
          : 'Reduce animations and motion';
      });
      if (enabled) {
        revealEls.forEach((el) => el.classList.add('is-revealed'));
      }
    }

    const storedPref = safeStorageGet('brothers-bakery-reduced-motion');
    const initialReduced =
      storedPref !== null ? storedPref === 'true' : prefersSystemReducedMotion();
    applyReducedMotion(initialReduced);

    motionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = !document.body.classList.contains('reduced-motion');
        applyReducedMotion(next);
        safeStorageSet('brothers-bakery-reduced-motion', String(next));
      });
    });

    if ('IntersectionObserver' in window && !initialReduced) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -60px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));

      // Only force-reveal elements that have already been scrolled completely past the top
      // (for example, when jumping directly down via an anchor link like #contact)
      const revealSkippedAbove = () => {
        revealEls.forEach((el) => {
          if (!el.classList.contains('is-revealed')) {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0) {
              el.classList.add('is-revealed');
              observer.unobserve(el);
            }
          }
        });
      };
      window.addEventListener('scroll', revealSkippedAbove, { passive: true });
      revealSkippedAbove();
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  /* ------------------------------------------------------------------------
     8. Quick Enquiry Form (WhatsApp Pre-fill Builder)
     ------------------------------------------------------------------------ */
  function initEnquiryForm() {
    const form = document.getElementById('enquiry-form');
    const nameInput = document.getElementById('enquiry-name');
    const topicSelect = document.getElementById('enquiry-topic');
    const msgInput = document.getElementById('enquiry-message');
    const feedback = document.getElementById('enquiry-feedback');
    if (!form || !nameInput || !topicSelect || !msgInput || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = nameInput.value.trim();
      const topic = topicSelect.value;
      const message = msgInput.value.trim();

      if (!name) {
        feedback.textContent = 'Please enter your name before sending.';
        feedback.classList.add('is-error');
        nameInput.focus();
        return;
      }

      if (!message) {
        feedback.textContent = 'Please write a short message for the bakery.';
        feedback.classList.add('is-error');
        msgInput.focus();
        return;
      }

      feedback.classList.remove('is-error');
      const compiled = `Hello Brothers Bakery! (${topic})\nName: ${name}\nMessage: ${message}`;
      const waUrl = buildWhatsAppUrl(compiled);

      feedback.textContent = 'Opening WhatsApp with your enquiry...';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     Initialise Application
     ------------------------------------------------------------------------ */
  hydrateConfigBindings();
  updateStoreStatus();
  initMenu();
  initGalleryAndLightbox();
  initMobileNav();
  initScrollUi();
  initMotionAndReveals();
  initEnquiryForm();
})();

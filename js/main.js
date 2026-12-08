(function () {
  const logic = window.KafeLogic;
  const data = window.KafeData;

  if (!logic || !data) {
    return;
  }

  let activeMenuCategory = 'all';
  let expandedMenuId = null;
  let isMarqueePaused = false;
  let activePhotoIndex = null;

  /* --------------------------------------------------------------------------
   * 1. GPU Reading Scroll Progress Bar + Sticky Header
   * -------------------------------------------------------------------------- */
  function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const stickyHeader = document.getElementById('sticky-header');
    const stickyInteractive = stickyHeader
      ? Array.from(stickyHeader.querySelectorAll('a, button'))
      : [];

    let rafId = 0;

    function update() {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;
        progressBar.style.transform = 'scaleX(' + ratio + ')';
      }

      if (stickyHeader) {
        const visible = scrollY > 180;
        stickyHeader.classList.toggle('is-visible', visible);
        stickyHeader.setAttribute('aria-hidden', visible ? 'false' : 'true');
        stickyInteractive.forEach(function (el) {
          el.setAttribute('tabindex', visible ? '0' : '-1');
        });
      }
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 2. IntersectionObserver Reveal Blocks
   * -------------------------------------------------------------------------- */
  function initRevealObserver() {
    const elements = Array.from(document.querySelectorAll('.reveal-block'));
    if (!elements.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
   * 3. Mobile Drawer
   * -------------------------------------------------------------------------- */
  function initMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    if (!drawer) return;

    const openButtons = Array.from(document.querySelectorAll('[data-open-mobile-menu]'));
    const closeButtons = Array.from(drawer.querySelectorAll('[data-close-mobile-menu]'));
    const drawerLinks = Array.from(drawer.querySelectorAll('a'));

    function setOpen(open) {
      drawer.hidden = !open;
      openButtons.forEach(function (btn) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setOpen(true);
      });
    });

    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setOpen(false);
      });
    });

    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 4. Menu Filtering & Barista Notes
   * -------------------------------------------------------------------------- */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMenu(category) {
    const grid = document.querySelector('[data-menu-grid]');
    const countEl = document.querySelector('[data-menu-count]');
    const tabButtons = Array.from(document.querySelectorAll('[data-menu-category]'));

    if (!grid) return;

    activeMenuCategory = category;

    tabButtons.forEach(function (btn) {
      const isSelected = btn.getAttribute('data-menu-category') === activeMenuCategory;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    const filtered = logic.filterMenuItems(data.MENU_ITEMS, activeMenuCategory);

    if (countEl) {
      countEl.textContent =
        'Showing ' +
        filtered.length +
        ' ' +
        (filtered.length === 1 ? 'selection' : 'selections');
    }

    grid.innerHTML = filtered
      .map(function (item, idx) {
        const isExpanded = expandedMenuId === item.id;
        const delay = Math.min(idx * 30, 210);
        return (
          '<article class="menu-card anim-soft-enter" style="animation-delay: ' +
          delay +
          'ms">' +
          '<div class="menu-card-head">' +
          '<h3 class="menu-card-title">' +
          escapeHtml(item.name) +
          '</h3>' +
          '<span class="menu-card-price tabular-nums">' +
          escapeHtml(logic.formatINR(item.priceInr)) +
          '</span>' +
          '</div>' +
          '<p class="menu-card-desc">' +
          escapeHtml(item.description) +
          '</p>' +
          '<div class="menu-card-meta">' +
          '<span>' +
          escapeHtml(item.categoryLabel) +
          ' <span aria-hidden="true">·</span> ' +
          '<span class="menu-card-dietary">' +
          escapeHtml(item.dietary) +
          '</span></span>' +
          '<button type="button" class="barista-toggle" data-toggle-note="' +
          escapeHtml(item.id) +
          '" aria-expanded="' +
          (isExpanded ? 'true' : 'false') +
          '">' +
          (isExpanded ? 'Hide tasting note' : 'Barista note') +
          '</button>' +
          '</div>' +
          (isExpanded
            ? '<p class="barista-note anim-soft-enter">' + escapeHtml(item.notes) + '</p>'
            : '') +
          '</article>'
        );
      })
      .join('');
  }

  function initMenu() {
    const grid = document.querySelector('[data-menu-grid]');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get('category');
    const validCats = ['all', 'coffee', 'bakes', 'brunch'];
    if (paramCat && validCats.indexOf(paramCat) !== -1) {
      activeMenuCategory = paramCat;
    }

    renderMenu(activeMenuCategory);

    document.querySelectorAll('[data-menu-category]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-menu-category') || 'all';
        renderMenu(cat);
      });
    });

    grid.addEventListener('click', function (e) {
      const toggleBtn = e.target.closest('[data-toggle-note]');
      if (!toggleBtn) return;
      const itemId = toggleBtn.getAttribute('data-toggle-note');
      expandedMenuId = expandedMenuId === itemId ? null : itemId;
      renderMenu(activeMenuCategory);
    });

    document.querySelectorAll('[data-jump-category]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cat = btn.getAttribute('data-jump-category') || 'all';
        renderMenu(cat);
        const menuSection = document.getElementById('menu');
        if (menuSection) {
          menuSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 5. Gallery Marquee, Grid & Lightbox
   * -------------------------------------------------------------------------- */
  function initGallery() {
    const track = document.querySelector('[data-marquee-track]');
    const pauseBtn = document.querySelector('[data-pause-marquee]');
    const fullGrid = document.querySelector('[data-gallery-grid]');
    const lightbox = document.getElementById('gallery-lightbox');

    const photos = data.GALLERY_PHOTOS;

    if (track) {
      const primaryCards = photos
        .map(function (photo, idx) {
          return (
            '<button type="button" class="marquee-card" data-photo-index="' +
            idx +
            '" aria-label="View gallery photo: ' +
            escapeHtml(photo.title) +
            '">' +
            '<img src="' +
            escapeHtml(photo.src) +
            '" alt="' +
            escapeHtml(photo.alt) +
            '" loading="lazy" />' +
            '<div class="marquee-card-caption">' +
            '<p class="marquee-card-title">' +
            escapeHtml(photo.title) +
            '</p>' +
            '</div>' +
            '</button>'
          );
        })
        .join('');

      const dupCards = photos
        .map(function (photo, idx) {
          return (
            '<button type="button" class="marquee-card" data-photo-index="' +
            idx +
            '" tabindex="-1" aria-hidden="true">' +
            '<img src="' +
            escapeHtml(photo.src) +
            '" alt="" loading="lazy" />' +
            '</button>'
          );
        })
        .join('');

      track.innerHTML = primaryCards + dupCards;
    }

    if (fullGrid) {
      fullGrid.innerHTML = photos
        .map(function (photo, idx) {
          return (
            '<button type="button" class="gallery-grid-card" data-photo-index="' +
            idx +
            '" aria-label="View gallery photo: ' +
            escapeHtml(photo.title) +
            '">' +
            '<img src="' +
            escapeHtml(photo.src) +
            '" alt="' +
            escapeHtml(photo.alt) +
            '" />' +
            '<div class="gallery-grid-card__body">' +
            '<h3 class="gallery-grid-card__title">' +
            escapeHtml(photo.title) +
            '</h3>' +
            '<p class="gallery-grid-card__desc">' +
            escapeHtml(photo.caption) +
            '</p>' +
            '</div>' +
            '</button>'
          );
        })
        .join('');
    }

    if (pauseBtn && track) {
      pauseBtn.addEventListener('click', function () {
        isMarqueePaused = !isMarqueePaused;
        track.classList.toggle('is-paused', isMarqueePaused);
        pauseBtn.setAttribute('aria-pressed', isMarqueePaused ? 'true' : 'false');
        pauseBtn.textContent = isMarqueePaused ? 'Resume reel' : 'Pause reel';
      });
    }

    if (!lightbox) return;

    const imgEl = lightbox.querySelector('[data-lightbox-img]');
    const countEl = lightbox.querySelector('[data-lightbox-count]');
    const titleEl = lightbox.querySelector('[data-lightbox-title]');
    const captionEl = lightbox.querySelector('[data-lightbox-caption]');
    const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    const nextBtn = lightbox.querySelector('[data-lightbox-next]');
    const closeBtns = Array.from(lightbox.querySelectorAll('[data-lightbox-close]'));

    function renderLightbox() {
      if (activePhotoIndex === null) {
        lightbox.hidden = true;
        return;
      }
      const photo = photos[activePhotoIndex];
      if (!photo) return;
      lightbox.hidden = false;
      lightbox.setAttribute('aria-label', photo.title);
      if (imgEl) {
        imgEl.setAttribute('src', photo.src);
        imgEl.setAttribute('alt', photo.alt);
      }
      if (countEl) {
        countEl.textContent =
          'Kafe Culture Gallery · ' + (activePhotoIndex + 1) + ' / ' + photos.length;
      }
      if (titleEl) titleEl.textContent = photo.title;
      if (captionEl) captionEl.textContent = photo.caption;
    }

    function openLightbox(idx) {
      activePhotoIndex = idx;
      renderLightbox();
    }

    function closeLightbox() {
      activePhotoIndex = null;
      renderLightbox();
    }

    [track, fullGrid].forEach(function (container) {
      if (!container) return;
      container.addEventListener('click', function (e) {
        const card = e.target.closest('[data-photo-index]');
        if (!card) return;
        const idx = Number(card.getAttribute('data-photo-index'));
        if (Number.isFinite(idx)) openLightbox(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (activePhotoIndex === null) return;
        activePhotoIndex = (activePhotoIndex - 1 + photos.length) % photos.length;
        renderLightbox();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (activePhotoIndex === null) return;
        activePhotoIndex = (activePhotoIndex + 1) % photos.length;
        renderLightbox();
      });
    }

    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', closeLightbox);
    });

    window.addEventListener('keydown', function (e) {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') {
        activePhotoIndex = (activePhotoIndex + 1) % photos.length;
        renderLightbox();
      }
      if (e.key === 'ArrowLeft') {
        activePhotoIndex = (activePhotoIndex - 1 + photos.length) % photos.length;
        renderLightbox();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 6. Live IST Opening Status
   * -------------------------------------------------------------------------- */
  function initOpenStatus() {
    const status = logic.getCafeOpenStatus();
    document.querySelectorAll('[data-cafe-status-label]').forEach(function (el) {
      el.textContent = status.statusLabel;
      el.classList.toggle('is-closed', !status.isOpen);
    });
    document.querySelectorAll('[data-cafe-status-detail]').forEach(function (el) {
      el.textContent = status.detailLabel;
    });
  }

  /* --------------------------------------------------------------------------
   * 7. Reservation & Contact Forms (Modal + Optional Inline Page Form)
   * -------------------------------------------------------------------------- */
  function wireBookingWidget(rootEl, options) {
    const isModal = Boolean(options && options.isModal);
    const onRequestClose = (options && options.onClose) || function () {};

    let mode = 'reserve';

    const titleEl = rootEl.querySelector('[data-widget-title]');
    const modeTabs = Array.from(rootEl.querySelectorAll('[data-mode-tab]'));
    const formEl = rootEl.querySelector('[data-booking-form]');
    const reserveFields = rootEl.querySelector('[data-reserve-fields]');
    const contactFields = rootEl.querySelector('[data-contact-fields]');
    const submitBtn = rootEl.querySelector('[data-submit-btn]');
    const successBox = rootEl.querySelector('[data-success-box]');
    const successTitle = rootEl.querySelector('[data-success-title]');
    const successText = rootEl.querySelector('[data-success-text]');
    const resetBtn = rootEl.querySelector('[data-reset-form]');

    const inputName = rootEl.querySelector('[data-field="name"]');
    const inputContact = rootEl.querySelector('[data-field="contact"]');
    const inputDate = rootEl.querySelector('[data-field="date"]');
    const inputTime = rootEl.querySelector('[data-field="timeSlot"]');
    const inputGuests = rootEl.querySelector('[data-field="guests"]');
    const inputSeating = rootEl.querySelector('[data-field="seating"]');
    const inputMessage = rootEl.querySelector('[data-field="message"]');

    function clearErrors() {
      rootEl.querySelectorAll('[data-error-for]').forEach(function (el) {
        el.textContent = '';
        el.hidden = true;
      });
    }

    function setErrors(errors) {
      clearErrors();
      Object.keys(errors).forEach(function (key) {
        const msg = errors[key];
        const errEl = rootEl.querySelector('[data-error-for="' + key + '"]');
        if (errEl && msg) {
          errEl.textContent = msg;
          errEl.hidden = false;
        }
      });
    }

    function setMode(nextMode) {
      mode = nextMode === 'contact' ? 'contact' : 'reserve';

      modeTabs.forEach(function (tab) {
        const active = tab.getAttribute('data-mode-tab') === mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (titleEl) {
        titleEl.textContent =
          mode === 'reserve' ? 'Reserve your table' : 'Say hello to Kafe Culture';
      }

      if (isModal) {
        rootEl.setAttribute(
          'aria-label',
          mode === 'reserve' ? 'Reserve a table at Kafe Culture' : 'Contact Kafe Culture'
        );
      }

      if (reserveFields) reserveFields.hidden = mode !== 'reserve';
      if (contactFields) contactFields.hidden = mode !== 'contact';
      if (submitBtn) {
        submitBtn.textContent = mode === 'reserve' ? 'Confirm Request' : 'Send Note';
      }

      if (formEl) formEl.hidden = false;
      if (successBox) successBox.hidden = true;
      clearErrors();
    }

    modeTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setMode(tab.getAttribute('data-mode-tab'));
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (isModal) {
          onRequestClose();
        } else {
          setMode(mode);
        }
      });
    }

    if (formEl) {
      formEl.addEventListener('submit', function (e) {
        e.preventDefault();
        const payload = {
          mode: mode,
          name: inputName ? inputName.value : '',
          contact: inputContact ? inputContact.value : '',
          date: inputDate ? inputDate.value : '',
          timeSlot: inputTime ? inputTime.value : '',
          guests: inputGuests ? inputGuests.value : '',
          seating: inputSeating ? inputSeating.value : '',
          message: inputMessage ? inputMessage.value : '',
        };

        const result = logic.validateReservationForm(payload);
        if (!result.valid) {
          setErrors(result.errors);
          return;
        }

        clearErrors();
        formEl.hidden = true;
        if (successBox) successBox.hidden = false;

        if (successTitle) {
          successTitle.textContent =
            mode === 'reserve' ? 'Table request noted!' : 'Message received!';
        }

        if (successText) {
          successText.textContent =
            mode === 'reserve'
              ? 'We’ve logged a request for ' +
                payload.guests +
                ' guest(s) on ' +
                payload.date +
                ' at ' +
                payload.timeSlot +
                ' (' +
                payload.seating +
                '). Need immediate confirmation? Call us at ' +
                data.BUSINESS_INFO.phoneDisplay +
                '.'
              : 'Thanks ' +
                payload.name.trim() +
                ' — our Ganesh Nagar team will get back to you at ' +
                payload.contact.trim() +
                '.';
        }
      });
    }

    setMode('reserve');

    return {
      setMode: setMode,
    };
  }

  function initBookingAndModal() {
    const modal = document.getElementById('reservation-modal');
    let modalController = null;

    if (modal) {
      function closeModal() {
        modal.hidden = true;
      }

      modalController = wireBookingWidget(modal, {
        isModal: true,
        onClose: closeModal,
      });

      modal.querySelectorAll('[data-close-modal]').forEach(function (btn) {
        btn.addEventListener('click', closeModal);
      });

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modal.hidden) {
          closeModal();
        }
      });

      document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          const requestedMode = trigger.getAttribute('data-open-modal') || 'reserve';
          const drawer = document.getElementById('mobile-drawer');
          if (drawer) drawer.hidden = true;
          if (modalController) modalController.setMode(requestedMode);
          modal.hidden = false;
        });
      });
    }

    document.querySelectorAll('[data-inline-booking]').forEach(function (inlineEl) {
      wireBookingWidget(inlineEl, { isModal: false });
    });
  }

  /* --------------------------------------------------------------------------
   * Boot Application
   * -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollEffects();
    initRevealObserver();
    initMobileDrawer();
    initMenu();
    initGallery();
    initOpenStatus();
    initBookingAndModal();
  });
})();

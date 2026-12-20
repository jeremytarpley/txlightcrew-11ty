/* Texas Light Crew — main.js */
(function () {
  'use strict';

  /* === HEADER SCROLL === */
  const header = document.getElementById('site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* === HERO VIDEO ===
     Decorative background video. It only starts when the visitor allows motion
     and the connection looks fast enough, and it switches back to the still photo
     if playback is not smooth. The pause button (WCAG 2.2.2) lets anyone stop it. */
  (function () {
    const video = document.getElementById('hero-video');
    const toggle = document.getElementById('hero-video-toggle');
    if (!video || !toggle) return;

    const WAIT_FOR_BUFFER_MS = 4000;  // must be able to play through by then
    const WATCH_STALLS_MS = 10000;    // watch for stalls this long after it starts
    const MAX_STALLS = 2;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const conn = navigator.connection || {};
    // Only Chromium-based browsers report these; others rely on the playback checks below.
    if (conn.saveData) return;
    if (/^(slow-2g|2g|3g)$/.test(conn.effectiveType || '')) return;
    if (conn.downlink && conn.downlink < 1.5) return;

    let gaveUp = false;
    let userPaused = false;
    let stalls = 0;
    let bufferTimer;
    let watchTimer;

    function setState(playing) {
      video.parentElement.classList.add('has-video');
      video.classList.toggle('is-playing', playing);
      video.classList.toggle('is-paused', !playing);
      toggle.classList.toggle('is-paused', !playing);
      toggle.setAttribute('aria-label', playing ? 'Pause background video' : 'Play background video');
    }

    // Slow or choppy: stop, stop downloading, and show the still photo again.
    function giveUp() {
      if (gaveUp) return;
      gaveUp = true;
      clearTimeout(bufferTimer);
      clearTimeout(watchTimer);
      video.pause();
      video.classList.remove('is-playing', 'is-paused');
      video.parentElement.classList.remove('has-video');
      toggle.hidden = true;
      while (video.firstChild) video.removeChild(video.firstChild);
      video.removeAttribute('src');
      video.load();
    }

    function start() {
      if (gaveUp || reduceMotion.matches) return;
      const attempt = video.play();
      if (!attempt || !attempt.then) return;
      attempt.then(function () {
        if (gaveUp) return;
        toggle.hidden = false;
        setState(true);
        // Not enough data to play through soon: the connection is too slow.
        bufferTimer = setTimeout(function () {
          if (video.readyState < 4 && !userPaused) giveUp();
        }, WAIT_FOR_BUFFER_MS);
        watchTimer = setTimeout(function () { stalls = -Infinity; }, WATCH_STALLS_MS);
      }).catch(function () { /* autoplay blocked: the still image stays */ });
    }

    video.addEventListener('canplaythrough', function () { clearTimeout(bufferTimer); });
    video.addEventListener('waiting', function () {
      // Only count stalls after playback began and while the visitor has not paused.
      if (video.currentTime > 0 && !userPaused && ++stalls >= MAX_STALLS) giveUp();
    });

    toggle.addEventListener('click', function () {
      if (video.paused) {
        userPaused = false;
        video.play().then(function () { setState(true); }).catch(function () {});
      } else {
        userPaused = true;
        video.pause();
        setState(false);
      }
    });

    reduceMotion.addEventListener('change', function () {
      if (reduceMotion.matches && !video.paused) {
        userPaused = true;
        video.pause();
        setState(false);
      }
    });

    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, { once: true });
    }
  })();

  /* === MOBILE NAV === */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navBackdrop = document.getElementById('nav-backdrop');

  function openNav() {
    primaryNav.classList.add('is-open');
    navBackdrop.classList.add('is-visible');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    primaryNav.classList.remove('is-open');
    navBackdrop.classList.remove('is-visible');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      navToggle.getAttribute('aria-expanded') === 'true' ? closeNav() : openNav();
    });
    navBackdrop && navBackdrop.addEventListener('click', closeNav);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) closeNav();
    });
  }

  /* === DROPDOWN (mobile) === */
  document.querySelectorAll('.nav-link--dropdown').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.nextElementSibling.classList.toggle('is-open', !expanded);
    });
  });

  /* === QUOTE MODAL === */
  const modal = document.getElementById('quote-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');

  function openModal() {
    if (!modal) return;
    modal.showModal ? modal.showModal() : modal.setAttribute('open', '');
    backdrop.classList.add('is-visible');
    document.body.style.overflow = 'hidden';
    // focus first link
    const first = modal.querySelector('a, button');
    if (first) setTimeout(() => first.focus(), 50);
  }

  function closeModal() {
    if (!modal) return;
    modal.close ? modal.close() : modal.removeAttribute('open');
    backdrop.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  // All buttons that open the modal
  document.querySelectorAll('[id$="quote-btn"], [data-quote-trigger]').forEach((btn) => {
    btn.addEventListener('click', openModal);
  });

  modalClose && modalClose.addEventListener('click', closeModal);
  backdrop && backdrop.addEventListener('click', closeModal);

  modal && modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // Trap focus inside modal
  if (modal) {
    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusables = Array.from(
        modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* === REVEAL ON SCROLL === */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show all
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* === PHOTO LIGHTBOX ===
     Any container with data-lightbox="<group>" gets enlargeable photos.
     Containers sharing a group name are browsed together. An <img> can name
     a larger file with data-full; otherwise its own src is used. */
  const lbContainers = document.querySelectorAll('[data-lightbox]');
  if (lbContainers.length && typeof HTMLDialogElement === 'function') {
    const icon = (d) => '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
    const lb = document.createElement('dialog');
    lb.className = 'lightbox';
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML =
      '<div class="lightbox__inner">' +
        '<figure class="lightbox__figure">' +
          '<img class="lightbox__img" alt="">' +
          '<figcaption class="lightbox__caption"></figcaption>' +
        '</figure>' +
        '<p class="lightbox__count" aria-live="polite"></p>' +
        '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close photo viewer">' + icon('<path d="M18 6 6 18M6 6l12 12"/>') + '</button>' +
        '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous photo">' + icon('<path d="m15 18-6-6 6-6"/>') + '</button>' +
        '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next photo">' + icon('<path d="m9 18 6-6-6-6"/>') + '</button>' +
      '</div>';
    document.body.appendChild(lb);

    const lbImg = lb.querySelector('.lightbox__img');
    const lbCaption = lb.querySelector('.lightbox__caption');
    const lbCount = lb.querySelector('.lightbox__count');
    const lbPrev = lb.querySelector('.lightbox__prev');
    const lbNext = lb.querySelector('.lightbox__next');
    const groups = {};
    let current = [];
    let index = 0;
    let opener = null;

    const fullSrc = (img) => img.dataset.full || img.currentSrc || img.src;
    const captionFor = (img) => {
      const fig = img.closest('figure');
      const cap = fig && fig.querySelector('figcaption');
      return cap ? cap.textContent.trim() : img.alt;
    };

    function show(i) {
      index = (i + current.length) % current.length;
      const img = current[index];
      lbImg.src = fullSrc(img);
      lbImg.alt = img.alt;
      const cap = captionFor(img);
      // The caption repeats the alt text for sighted users; hide that copy from screen readers
      lbCaption.textContent = cap;
      lbCaption.hidden = !cap;
      if (cap === img.alt) lbCaption.setAttribute('aria-hidden', 'true');
      else lbCaption.removeAttribute('aria-hidden');
      const multi = current.length > 1;
      lbCount.textContent = multi ? 'Photo ' + (index + 1) + ' of ' + current.length : '';
      lbPrev.hidden = lbNext.hidden = !multi;
      if (multi) {
        [index - 1, index + 1].forEach((n) => {
          const pre = new Image();
          pre.src = fullSrc(current[(n + current.length) % current.length]);
        });
      }
    }

    function openLightbox(group, i, trigger) {
      current = groups[group];
      opener = trigger;
      show(i);
      lb.showModal();
      document.body.style.overflow = 'hidden';
      lb.querySelector('.lightbox__close').focus();
    }

    lb.addEventListener('close', () => {
      document.body.style.overflow = '';
      lbImg.removeAttribute('src');
      if (opener) opener.focus();
    });

    lbContainers.forEach((box) => {
      const group = box.dataset.lightbox || 'photos';
      groups[group] = groups[group] || [];
      box.querySelectorAll('img').forEach((img) => {
        const list = groups[group];
        const i = list.push(img) - 1;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lightbox-trigger';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.setAttribute('aria-label', 'View larger: ' + img.alt);
        img.parentNode.insertBefore(btn, img);
        btn.appendChild(img);
        btn.addEventListener('click', () => openLightbox(group, i, btn));
      });
    });

    lbPrev.addEventListener('click', () => show(index - 1));
    lbNext.addEventListener('click', () => show(index + 1));
    lb.querySelector('.lightbox__close').addEventListener('click', () => lb.close());

    // Click on the dark area around the photo closes the viewer
    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target.classList.contains('lightbox__inner') || e.target.classList.contains('lightbox__figure')) lb.close();
    });

    lb.addEventListener('keydown', (e) => {
      if (current.length < 2) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
      else if (e.key === 'Home') { e.preventDefault(); show(0); }
      else if (e.key === 'End') { e.preventDefault(); show(current.length - 1); }
    });

    // Swipe left/right on touch screens
    let touchX = null;
    lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (touchX === null || current.length < 2) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    });
  }

  /* === FOOTER YEAR === */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

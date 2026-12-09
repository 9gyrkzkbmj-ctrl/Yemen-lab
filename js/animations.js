/**
 * Yemen Lab — Scroll Reveals, Accordion, and Carousel Controllers
 */
(function (global) {
  'use strict';

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in global) || global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    nodes.forEach(function (el) { observer.observe(el); });
  }

  function initAccordions() {
    bindAccordionResize();
    document.querySelectorAll('.accordion').forEach(function (acc) {
      if (acc.dataset.bound) return;
      acc.dataset.bound = 'true';

      acc.addEventListener('click', function (e) {
        var trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        var item = trigger.closest('.accordion-item');
        var panel = item.querySelector('.accordion-panel');
        var isOpen = item.classList.contains('is-open');

        acc.querySelectorAll('.accordion-item').forEach(function (other) {
          other.classList.remove('is-open');
          var otherBtn = other.querySelector('.accordion-trigger');
          var otherPanel = other.querySelector('.accordion-panel');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        if (!isOpen && panel) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  }

  var accordionResizeBound = false;
  function bindAccordionResize() {
    if (accordionResizeBound) return;
    accordionResizeBound = true;
    global.addEventListener('resize', function () {
      document.querySelectorAll('.accordion-item.is-open .accordion-panel').forEach(function (panel) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      });
    });
  }

  function initCarousel(rootId) {
    var root = document.getElementById(rootId);
    if (!root) return;
    var viewport = root.querySelector('.carousel__viewport');
    var track = root.querySelector('.carousel__track');
    var prevBtn = root.querySelector('[data-carousel-prev]');
    var nextBtn = root.querySelector('[data-carousel-next]');
    if (!viewport || !track || !prevBtn || !nextBtn) return;

    var state = root._ylCarousel;
    if (!state) {
      state = root._ylCarousel = { index: 0, timer: null, paused: false, dragging: false };
    }

    function getVisibleCount() {
      if (global.innerWidth < 768) return 1;
      if (global.innerWidth < 1024) return 2;
      return 3;
    }

    function maxIndex() {
      return Math.max(0, track.children.length - getVisibleCount());
    }

    function stepSize() {
      var slides = track.children;
      if (!slides.length) return 0;
      var gap = parseFloat(global.getComputedStyle(track).columnGap || global.getComputedStyle(track).gap) || 24;
      return slides[0].getBoundingClientRect().width + gap;
    }

    function isRtl() {
      return document.documentElement.dir === 'rtl';
    }

    function buildDots() {
      var dots = root.querySelector('.carousel__dots');
      var total = maxIndex() + 1;
      if (!dots) {
        dots = document.createElement('div');
        dots.className = 'carousel__dots';
        root.appendChild(dots);
      }
      var lang = global.YemenLabI18n ? global.YemenLabI18n.getLang() : 'en';
      var label = global.YemenLabI18n ? global.YemenLabI18n.t('carousel.goto', lang) : 'Go to testimonial';
      dots.innerHTML = '';
      if (total <= 1) return;
      for (var i = 0; i < total; i++) {
        (function (n) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'carousel__dot';
          b.setAttribute('aria-label', label + ' ' + (n + 1));
          b.addEventListener('click', function () { goTo(n, true); });
          dots.appendChild(b);
        })(i);
      }
    }

    function render(extraOffset) {
      var slides = track.children;
      if (!slides.length) return;
      var mx = maxIndex();
      if (state.index > mx) state.index = 0;
      if (state.index < 0) state.index = mx;
      var offset = state.index * stepSize() * (isRtl() ? 1 : -1) + (extraOffset || 0);
      track.style.transform = 'translateX(' + offset + 'px)';
      var dots = root.querySelectorAll('.carousel__dot');
      dots.forEach(function (d, i) {
        var active = i === state.index;
        d.classList.toggle('is-active', active);
        if (active) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }

    function goTo(i, user) {
      state.index = i;
      render();
      if (user) restartAuto();
    }

    function next(user) { state.index += 1; render(); if (user) restartAuto(); }
    function prev(user) { state.index -= 1; render(); if (user) restartAuto(); }

    function stopAuto() {
      if (state.timer) { global.clearInterval(state.timer); state.timer = null; }
    }

    function restartAuto() {
      stopAuto();
      if (global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (state.paused || maxIndex() === 0) return;
      state.timer = global.setInterval(function () {
        if (document.hidden) return;
        next(false);
      }, 6500);
    }

    if (!root.dataset.carouselBound) {
      root.dataset.carouselBound = 'true';
      root.setAttribute('role', 'region');
      root.setAttribute('aria-roledescription', 'carousel');

      prevBtn.addEventListener('click', function () { prev(true); });
      nextBtn.addEventListener('click', function () { next(true); });

      root.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { (isRtl() ? next : prev)(true); }
        if (e.key === 'ArrowRight') { (isRtl() ? prev : next)(true); }
      });

      root.addEventListener('mouseenter', function () { state.paused = true; stopAuto(); });
      root.addEventListener('mouseleave', function () { state.paused = false; restartAuto(); });
      root.addEventListener('focusin', function () { state.paused = true; stopAuto(); });
      root.addEventListener('focusout', function () { state.paused = false; restartAuto(); });

      // Touch / mouse drag-to-swipe
      var startX = 0, deltaX = 0, pointerId = null;
      viewport.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerId = e.pointerId;
        startX = e.clientX;
        deltaX = 0;
        state.dragging = true;
        viewport.classList.add('is-dragging');
        try { viewport.setPointerCapture(pointerId); } catch (err) { /* ignore */ }
      });
      viewport.addEventListener('pointermove', function (e) {
        if (!state.dragging || e.pointerId !== pointerId) return;
        deltaX = e.clientX - startX;
        render(deltaX);
      });
      function endDrag(e) {
        if (!state.dragging || (e && e.pointerId !== pointerId)) return;
        state.dragging = false;
        viewport.classList.remove('is-dragging');
        var threshold = Math.min(80, stepSize() / 4);
        if (Math.abs(deltaX) > threshold) {
          var forward = isRtl() ? deltaX > 0 : deltaX < 0;
          if (forward) next(true); else prev(true);
        } else {
          render();
        }
        deltaX = 0;
      }
      viewport.addEventListener('pointerup', endDrag);
      viewport.addEventListener('pointercancel', endDrag);

      var resizeTimer;
      global.addEventListener('resize', function () {
        global.clearTimeout(resizeTimer);
        resizeTimer = global.setTimeout(function () {
          buildDots();
          render();
          restartAuto();
        }, 120);
      });
      document.addEventListener('yl:langchange', function () {
        state.index = 0;
        global.setTimeout(function () { buildDots(); render(); }, 60);
      });
    }

    buildDots();
    render();
    restartAuto();
  }

  function initCountUp() {
    var cards = document.querySelectorAll('.stat-card__value');
    if (!cards.length) return;
    var reduce = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in global)) return;

    function animate(el) {
      var finalText = el.textContent;
      var match = finalText.match(/\d+/);
      if (!match) return;
      var target = parseInt(match[0], 10);
      var duration = 1300;
      var startTime = null;
      function frame(ts) {
        if (startTime === null) startTime = ts;
        var p = Math.min(1, (ts - startTime) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = finalText.replace(/\d+/, String(Math.round(target * eased)));
        if (p < 1) {
          global.requestAnimationFrame(frame);
        } else {
          el.textContent = finalText;
        }
      }
      global.requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    cards.forEach(function (el) { io.observe(el); });
  }

  global.YemenLabAnimations = {
    initScrollReveal: initScrollReveal,
    initAccordions: initAccordions,
    initCarousel: initCarousel,
    initCountUp: initCountUp
  };
})(window);

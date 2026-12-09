/**
 * Yemen Lab — Global Header, Footer, Modals, and Floating Controls
 * Renders shared navigation and footer consistently across all HTML pages.
 */
(function (global) {
  'use strict';

  function getActivePage() {
    var path = (global.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function isRouteActive(target, active) {
    if (target === active) return true;
    if (target === 'doctors.html' && active === 'doctor-details.html') return true;
    if (target === 'departments.html' && active === 'department-details.html') return true;
    if (target === 'packages.html' && active === 'package-details.html') return true;
    return false;
  }

  function renderBrandLogoSvg(darkBg, className) {
    var textFill = darkBg ? '#FFFFFF' : '#14152D';
    var cls = className ? ' class="' + className + '"' : '';
    return (
      '<svg' + cls + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 120" width="144" height="48" fill="none" direction="ltr" role="img" aria-label="Yemen Lab">' +
        '<g transform="translate(8, 5) scale(0.62)">' +
          '<circle cx="60" cy="20" r="11" fill="#E41837"/>' +
          '<path d="M87 43 L44 88 C32 101 32 123 45 133 C52 138 60 138 67 138" stroke="#E41837" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M33 43 L76 88 C89 102 89 129 73 145 C61 157 46 161 32 161" stroke="#E41837" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M82 114 L56 114" stroke="#E41837" stroke-width="12.5" stroke-linecap="round"/>' +
        '</g>' +
        '<text x="86" y="64" fill="' + textFill + '" font-family="\'Alexandria\', \'Lato\', sans-serif" font-size="38" font-weight="800" letter-spacing="-0.6">Yemen Lab</text>' +
        '<text x="196" y="95" text-anchor="middle" direction="rtl" fill="' + textFill + '" font-family="\'Alexandria\', sans-serif" font-size="20" font-weight="300">يمن لاب للتحاليل الطبية</text>' +
      '</svg>'
    );
  }

  function renderHeader() {
    var mount = document.getElementById('site-header-mount');
    if (!mount) return;

    var active = getActivePage();
    var t = global.YemenLabI18n.t;
    var lang = global.YemenLabI18n.getLang();

    function navClass(page) {
      return 'nav-link' + (isRouteActive(page, active) ? ' is-active' : '');
    }

    function mobileClass(page) {
      return isRouteActive(page, active) ? 'is-active' : '';
    }

    mount.innerHTML =
      '<a class="skip-link" href="#main-content" data-i18n="nav.skip">' + t('nav.skip', lang) + '</a>' +
      '<div class="top-bar">' +
        '<div class="container top-bar__inner">' +
          '<div class="top-bar__info">' +
            '<span class="top-bar__item">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
              '<span data-i18n="brand.address">' + t('brand.address', lang) + '</span>' +
            '</span>' +
            '<a class="top-bar__item" href="tel:+967785712799" dir="ltr">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
              '<span>+967 785 712 799</span>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<header class="site-header" id="site-header">' +
        '<div class="container header-inner">' +
          '<a class="brand-logo" href="index.html" aria-label="Yemen Lab">' +
            renderBrandLogoSvg(false) +
          '</a>' +
          '<nav class="main-nav" aria-label="Primary Navigation">' +
            '<div class="nav-item"><a class="' + navClass('index.html') + '" href="index.html" data-i18n="nav.home">' + t('nav.home', lang) + '</a></div>' +
            '<div class="nav-item"><a class="' + navClass('doctors.html') + '" href="doctors.html" data-i18n="nav.doctors">' + t('nav.doctors', lang) + '</a></div>' +
            '<div class="nav-item nav-item--has-dropdown">' +
              '<a class="' + navClass('departments.html') + '" href="departments.html" aria-haspopup="true" aria-expanded="false">' +
                '<span data-i18n="nav.departments">' + t('nav.departments', lang) + '</span>' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>' +
              '</a>' +
              '<div class="nav-dropdown">' +
                '<a href="departments.html" data-i18n="nav.allDepartments">' + t('nav.allDepartments', lang) + '</a>' +
                '<a href="department-details.html?id=hematology">Hematology / أمراض الدم</a>' +
                '<a href="department-details.html?id=clinical-chemistry">Clinical Chemistry / الكيمياء</a>' +
                '<a href="department-details.html?id=molecular-diagnostics">Molecular PCR / الجزيئي</a>' +
                '<a href="department-details.html?id=hormonal-testing">Hormonal Testing / الهرمونات</a>' +
              '</div>' +
            '</div>' +
            '<div class="nav-item nav-item--has-dropdown">' +
              '<a class="' + navClass('packages.html') + '" href="packages.html" aria-haspopup="true" aria-expanded="false">' +
                '<span data-i18n="nav.packages">' + t('nav.packages', lang) + '</span>' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>' +
              '</a>' +
              '<div class="nav-dropdown">' +
                '<a href="packages.html#tests" data-i18n="nav.individualTests">' + t('nav.individualTests', lang) + '</a>' +
                '<a href="packages.html#packages" data-i18n="nav.healthPackages">' + t('nav.healthPackages', lang) + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="nav-item"><a class="' + navClass('offers.html') + '" href="offers.html" data-i18n="nav.offers">' + t('nav.offers', lang) + '</a></div>' +
            '<div class="nav-item"><a class="' + navClass('about.html') + '" href="about.html" data-i18n="nav.about">' + t('nav.about', lang) + '</a></div>' +
            '<div class="nav-item"><a class="' + navClass('contact.html') + '" href="contact.html" data-i18n="nav.contact">' + t('nav.contact', lang) + '</a></div>' +
          '</nav>' +
          '<div class="header-actions">' +
            '<div class="lang-switch" role="group" aria-label="Language switcher">' +
              '<button type="button" class="lang-switch__btn" data-lang="en">EN</button>' +
              '<button type="button" class="lang-switch__btn" data-lang="ar">AR</button>' +
            '</div>' +
            '<a class="btn btn--primary btn--sm" href="appointment.html" data-i18n="nav.appointment">' + t('nav.appointment', lang) + '</a>' +
            '<button type="button" class="menu-toggle" id="mobile-menu-open" aria-label="' + t('nav.menu', lang) + '" aria-expanded="false">' +
              '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
        '<div class="mobile-drawer__backdrop" id="mobile-drawer-backdrop"></div>' +
        '<div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="Mobile Menu">' +
          '<div class="mobile-drawer__header">' +
            '<span class="brand-logo">' + renderBrandLogoSvg(false) + '</span>' +
            '<button type="button" class="mobile-drawer__close" id="mobile-menu-close" aria-label="' + t('nav.close', lang) + '">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
            '</button>' +
          '</div>' +
          '<nav class="mobile-nav-list">' +
            '<a class="' + mobileClass('index.html') + '" href="index.html" data-i18n="nav.home">' + t('nav.home', lang) + '</a>' +
            '<a class="' + mobileClass('doctors.html') + '" href="doctors.html" data-i18n="nav.doctors">' + t('nav.doctors', lang) + '</a>' +
            '<a class="' + mobileClass('departments.html') + '" href="departments.html" data-i18n="nav.departments">' + t('nav.departments', lang) + '</a>' +
            '<a class="' + mobileClass('packages.html') + '" href="packages.html" data-i18n="nav.packages">' + t('nav.packages', lang) + '</a>' +
            '<a class="' + mobileClass('offers.html') + '" href="offers.html" data-i18n="nav.offers">' + t('nav.offers', lang) + '</a>' +
            '<a class="' + mobileClass('about.html') + '" href="about.html" data-i18n="nav.about">' + t('nav.about', lang) + '</a>' +
            '<a class="' + mobileClass('contact.html') + '" href="contact.html" data-i18n="nav.contact">' + t('nav.contact', lang) + '</a>' +
          '</nav>' +
          '<a class="btn btn--primary btn--full" href="appointment.html" data-i18n="nav.appointment">' + t('nav.appointment', lang) + '</a>' +
          '<a class="btn btn--whatsapp btn--full" target="_blank" rel="noopener noreferrer" href="https://wa.me/967785712799" data-i18n="common.whatsapp">' + t('common.whatsapp', lang) + '</a>' +
        '</div>' +
      '</div>';
  }

  function renderFooter() {
    var mount = document.getElementById('site-footer-mount');
    if (!mount) return;
    var t = global.YemenLabI18n.t;
    var lang = global.YemenLabI18n.getLang();

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              renderBrandLogoSvg(true, 'footer-brand__logo') +
              '<span class="footer-brand__tagline" data-i18n="brand.tagline">' + t('brand.tagline', lang) + '</span>' +
              '<p class="footer-brand__desc" data-i18n="footer.desc">' + t('footer.desc', lang) + '</p>' +
              '<div class="footer-social">' +
                '<a href="https://wa.me/967785712799" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></a>' +
                '<a href="https://www.instagram.com/yemenlabs?gwpx=MXZ5c2Nra2Y0MGZoZA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>' +
                '<a href="https://www.facebook.com/share/1A7baNDEfZ/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>' +
                '<a href="mailto:ammar@yemanlab.com" aria-label="Email"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></a>' +
                '<a href="tel:+967785712799" aria-label="Phone"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h4 class="footer-heading" data-i18n="footer.quickLinks">' + t('footer.quickLinks', lang) + '</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="index.html" data-i18n="nav.home">' + t('nav.home', lang) + '</a></li>' +
                '<li><a href="doctors.html" data-i18n="nav.doctors">' + t('nav.doctors', lang) + '</a></li>' +
                '<li><a href="packages.html" data-i18n="nav.packages">' + t('nav.packages', lang) + '</a></li>' +
                '<li><a href="offers.html" data-i18n="nav.offers">' + t('nav.offers', lang) + '</a></li>' +
                '<li><a href="about.html" data-i18n="nav.about">' + t('nav.about', lang) + '</a></li>' +
                '<li><a href="appointment.html" data-i18n="nav.appointment">' + t('nav.appointment', lang) + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="footer-heading" data-i18n="footer.departments">' + t('footer.departments', lang) + '</h4>' +
              '<ul class="footer-links">' +
                '<li><a href="department-details.html?id=hematology" data-en="Hematology" data-ar="أمراض الدم (الهيماتولوجي)">' + (lang === 'ar' ? 'أمراض الدم (الهيماتولوجي)' : 'Hematology') + '</a></li>' +
                '<li><a href="department-details.html?id=clinical-chemistry" data-en="Clinical Chemistry" data-ar="الكيمياء السريرية">' + (lang === 'ar' ? 'الكيمياء السريرية' : 'Clinical Chemistry') + '</a></li>' +
                '<li><a href="department-details.html?id=microbiology" data-en="Microbiology" data-ar="الأحياء الدقيقة (الميكروبيولوجي)">' + (lang === 'ar' ? 'الأحياء الدقيقة (الميكروبيولوجي)' : 'Microbiology') + '</a></li>' +
                '<li><a href="department-details.html?id=immunology" data-en="Immunology" data-ar="المناعة والأمصال">' + (lang === 'ar' ? 'المناعة والأمصال' : 'Immunology') + '</a></li>' +
                '<li><a href="department-details.html?id=hormonal-testing" data-en="Hormonal Testing" data-ar="الهرمونات والغدد الصماء">' + (lang === 'ar' ? 'الهرمونات والغدد الصماء' : 'Hormonal Testing') + '</a></li>' +
                '<li><a href="department-details.html?id=molecular-diagnostics" data-en="Molecular Diagnostics" data-ar="التشخيص الجزيئي والوراثي">' + (lang === 'ar' ? 'التشخيص الجزيئي والوراثي' : 'Molecular Diagnostics') + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h4 class="footer-heading" data-i18n="footer.contactTitle">' + t('footer.contactTitle', lang) + '</h4>' +
              '<div class="footer-contact-list">' +
                '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="brand.address">' + t('brand.address', lang) + '</span></div>' +
                '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><a href="tel:+967785712799" dir="ltr">+967 785 712 799</a></div>' +
                '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><a href="mailto:ammar@yemanlab.com">ammar@yemanlab.com</a></div>' +
                '<div class="footer-contact-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><span data-i18n="brand.hours">' + t('brand.hours', lang) + '</span></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p data-i18n="footer.copyright">' + t('footer.copyright', lang) + '</p>' +
            '<div class="footer-legal">' +
              '<button type="button" data-legal-modal="privacy" data-i18n="footer.privacy">' + t('footer.privacy', lang) + '</button>' +
              '<button type="button" data-legal-modal="terms" data-i18n="footer.terms">' + t('footer.terms', lang) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<div class="floating-actions">' +
        '<a class="fab fab--whatsapp" href="https://wa.me/967785712799" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">' +
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>' +
        '</a>' +
        '<button type="button" class="fab fab--top" id="back-to-top" aria-label="' + t('common.backToTop', lang) + '">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="18 15 12 9 6 15"/></svg>' +
        '</button>' +
      '</div>';
  }

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function trapTab(container, e) {
    if (e.key !== 'Tab') return;
    var items = Array.prototype.filter.call(container.querySelectorAll(FOCUSABLE), function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  var lastModalTrigger = null;

  function ensureModalRoot() {
    if (document.getElementById('yl-global-modal')) return;
    var modal = document.createElement('div');
    modal.id = 'yl-global-modal';
    modal.className = 'modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML =
      '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="yl-modal-title">' +
        '<div class="modal__header">' +
          '<h3 id="yl-modal-title" style="font-size:1.35rem;"></h3>' +
          '<button type="button" class="modal__close" data-modal-close aria-label="Close">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div id="yl-modal-body"></div>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-modal-close') || e.target.closest('[data-modal-close]')) {
        closeModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        closeModal();
      } else {
        trapTab(modal.querySelector('.modal__dialog'), e);
      }
    });
  }

  function openModal(title, html) {
    ensureModalRoot();
    var modal = document.getElementById('yl-global-modal');
    document.getElementById('yl-modal-title').textContent = title;
    document.getElementById('yl-modal-body').innerHTML = html;
    lastModalTrigger = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var modalCloseBtn = modal.querySelector('.modal__close');
    if (modalCloseBtn) global.setTimeout(function () { modalCloseBtn.focus(); }, 30);
  }

  function closeModal() {
    var modal = document.getElementById('yl-global-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
      lastModalTrigger = null;
    }
  }

  function bindNavigationEvents() {
    var drawer = document.getElementById('mobile-drawer');
    var openBtn = document.getElementById('mobile-menu-open');
    var closeBtn = document.getElementById('mobile-menu-close');
    var backdrop = document.getElementById('mobile-drawer-backdrop');

    var drawerWasOpen = false;

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        if (closeBtn) global.setTimeout(function () { closeBtn.focus(); }, 30);
      } else if (openBtn && drawerWasOpen) {
        openBtn.focus();
      }
      drawerWasOpen = open;
    }

    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });

    document.addEventListener('keydown', function (e) {
      if (!drawer || !drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        setDrawer(false);
      } else {
        trapTab(drawer.querySelector('.mobile-drawer__panel'), e);
      }
    });

    // Close the drawer when a menu link is chosen (same-page anchors) or the viewport grows to desktop
    if (drawer) {
      drawer.addEventListener('click', function (e) {
        if (e.target.closest('a[href^="#"]')) setDrawer(false);
      });
    }
    global.addEventListener('resize', function () {
      if (global.innerWidth >= 1024 && drawer && drawer.classList.contains('is-open')) setDrawer(false);
    });

    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        global.YemenLabI18n.setLang(btn.getAttribute('data-lang'));
      });
    });

    document.querySelectorAll('.nav-item--has-dropdown').forEach(function (item) {
      var trigger = item.querySelector('a[aria-haspopup]');
      if (!trigger) return;
      function set(v) { trigger.setAttribute('aria-expanded', String(v)); }
      item.addEventListener('mouseenter', function () { set(true); });
      item.addEventListener('mouseleave', function () { set(false); });
      item.addEventListener('focusin', function () { set(true); });
      item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) set(false); });
    });

    var header = document.getElementById('site-header');
    var topBtn = document.getElementById('back-to-top');
    global.addEventListener('scroll', function () {
      var y = global.scrollY || global.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('[data-legal-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var type = btn.getAttribute('data-legal-modal');
        var lang = global.YemenLabI18n.getLang();
        if (type === 'privacy') {
          openModal(
            lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy',
            lang === 'ar'
              ? '<p>يحترم مختبر يمن لاب خصوصية المرضى والعائلات. هذا الموقع الإلكتروني واجهة عرض أمامية فقط ولا يقوم بجمع أو تخزين أي سجلات طبية على خوادم خارجية. عند التواصل عبر الهاتف أو واتساب، تُعامل استفساراتكم بسرية طبية تامة.</p>'
              : '<p>Yemen Lab respects the privacy and dignity of every patient and family. This static frontend website stores only your selected interface language (EN/AR) in localStorage and does not collect or store medical records on any external server.</p>'
          );
        } else {
          openModal(
            lang === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions',
            lang === 'ar'
              ? '<p>المعلومات الصحية وإرشادات الفحوصات المعروضة في هذا الموقع هي لأغراض التثقيف العام ولا تغني عن استشارة الطبيب المختص. الأسعار النهائية ومواعيد السحب وتوفر الفحوصات يتم تأكيدها مباشرة عبر فريق استقبال يمن لاب.</p>'
              : '<p>General laboratory test descriptions and preparation notes provided on this website are for informational guidance only and do not replace medical advice from your physician. Final pricing, home-collection coverage, and assay schedules are confirmed directly with Yemen Lab reception.</p>'
          );
        }
      });
    });
  }

  global.YemenLabModal = {
    open: openModal,
    close: closeModal
  };

  global.YemenLabNav = {
    init: function () {
      renderHeader();
      renderFooter();
      ensureModalRoot();
      bindNavigationEvents();
    }
  };
})(window);

/**
 * Yemen Lab — Special Offers & Preventive Campaigns Data & Renderers
 * Offers below are demonstration campaigns until live clinic promotions are supplied.
 */
(function (global) {
  'use strict';

  var OFFERS = [
    {
      id: 'family-wellness-campaign',
      featured: true,
      badge: { en: 'Featured Demo Campaign', ar: 'حملة نموذجية مميزة' },
      title: { en: 'Family Preventive Screening Initiative', ar: 'مبادرة الفحص الوقائي للعائلة' },
      summary: {
        en: 'Book two or more family checkup panels together and receive complimentary home sample collection scheduling.',
        ar: 'احجز باقتين أو أكثر من باقات الفحص العائلي مع أولوية جدولية مجانية لخدمة السحب المنزلي.'
      },
      validity: { en: 'Demonstration Offer • Confirm Active Dates', ar: 'عرض توضيحي • يُرجى تأكيد فترة السريان' },
      terms: {
        en: 'Sample campaign terms: Applies to scheduled household visits within Sana\'a coverage zones. Confirm active promotional pricing with our reception desk.',
        ar: 'شروط نموذجية: ينطبق العرض على الزيارات المجدولة داخل نطاق التغطية في صنعاء. يُرجى تأكيد تفاصيل الأسعار السارية مع الاستقبال.'
      },
      packageId: 'general-wellness-panel'
    },
    {
      id: 'home-visit-senior-care',
      featured: false,
      badge: { en: 'Sample Home Service Offer', ar: 'عرض خدمة السحب المنزلي' },
      title: { en: 'Senior & Mobility Care Home Visit Support', ar: 'دعم الزيارات المنزلية لكبار السن' },
      summary: {
        en: 'Dedicated morning phlebotomy slots tailored for elderly parents and post-recovery patients at home.',
        ar: 'فترات سحب صباحية مخصصة لكبار السن والمرضى في فترة النقاهة داخل المنزل بكل راحة.'
      },
      validity: { en: 'Demonstration Offer • Confirm Active Dates', ar: 'عرض توضيحي • يُرجى تأكيد فترة السريان' },
      terms: {
        en: 'Requires pre-booking at least one day in advance via phone, WhatsApp, or the online appointment request form.',
        ar: 'يتطلب الحجز المسبق قبل يوم واحد على الأقل عبر الهاتف أو واتساب أو نموذج طلب الموعد.'
      },
      packageId: 'senior-health-panel'
    },
    {
      id: 'vitamin-fatigue-check',
      featured: false,
      badge: { en: 'Seasonal Demo Spotlight', ar: 'مبادرة موسمية نموذجية' },
      title: { en: 'Vitamin D, B12 & Iron Energy Checkup', ar: 'مبادرة فحص الفيتامينات والطاقة' },
      summary: {
        en: 'Focused micronutrient screening designed to uncover common causes of fatigue and support family immunity.',
        ar: 'فحص مركز للعناصر الغذائية الأساسية للكشف عن مسببات الإرهاق ودعم مناعة الأسرة.'
      },
      validity: { en: 'Demonstration Offer • Confirm Active Dates', ar: 'عرض توضيحي • يُرجى تأكيد فترة السريان' },
      terms: {
        en: 'Morning collection recommended. Promotional discount figures are intentionally omitted until confirmed by Yemen Lab management.',
        ar: 'يفضل السحب صباحاً. لم يتم وضع نسب خصم غير مؤكدة إلى حين اعتمادها رسمياً من إدارة يمن لاب.'
      },
      packageId: 'vitamin-mineral-panel'
    }
  ];

  function openOfferModal(offerId) {
    var offer = OFFERS.find(function (o) { return o.id === offerId; });
    if (!offer || !global.YemenLabModal) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;

    var html =
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
        '<span class="badge badge--red" style="align-self:flex-start;">' + pick(offer.badge, lang) + '</span>' +
        '<p style="color:var(--yl-charcoal);font-size:1.05rem;">' + pick(offer.summary, lang) + '</p>' +
        '<div style="background:var(--yl-bg-soft);padding:1rem;border-radius:10px;"><strong>' + t('offers.validUntil', lang) + ':</strong><p style="color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(offer.validity, lang) + '</p></div>' +
        '<div><strong>' + t('offers.termsLabel', lang) + ':</strong><p style="color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(offer.terms, lang) + '</p></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;padding-top:1rem;border-top:1px solid var(--yl-border);">' +
          '<a class="btn btn--primary" href="appointment.html?package=' + encodeURIComponent(offer.packageId) + '">' + t('common.bookNow', lang) + '</a>' +
          '<a class="btn btn--outline" href="package-details.html?id=' + encodeURIComponent(offer.packageId) + '">' + t('common.viewDetails', lang) + '</a>' +
        '</div>' +
      '</div>';

    global.YemenLabModal.open(pick(offer.title, lang), html);
  }

  function renderOfferCard(offer, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    return (
      '<article class="card reveal is-visible" style="' + (offer.featured ? 'border-color:var(--yl-red);' : '') + '">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.9rem;">' +
          '<span class="badge ' + (offer.featured ? 'badge--red' : 'badge--teal') + '">' + pick(offer.badge, lang) + '</span>' +
          '<span class="badge badge--gold">' + t('common.demoOfferBadge', lang) + '</span>' +
        '</div>' +
        '<h3 class="card__title">' + pick(offer.title, lang) + '</h3>' +
        '<p class="card__text">' + pick(offer.summary, lang) + '</p>' +
        '<p style="font-size:0.84rem;color:var(--yl-muted-dark);margin-top:0.85rem;">' + pick(offer.validity, lang) + '</p>' +
        '<div class="card__footer">' +
          '<button type="button" class="btn btn--outline btn--sm" data-open-offer="' + offer.id + '">' + t('common.viewDetails', lang) + '</button>' +
          '<a class="btn btn--primary btn--sm" href="appointment.html?package=' + encodeURIComponent(offer.packageId) + '">' + t('common.bookNow', lang) + '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function bindOfferClicks(root) {
    if (!root || root.dataset.offerBound) return;
    root.dataset.offerBound = 'true';
    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-offer]');
      if (btn) openOfferModal(btn.getAttribute('data-open-offer'));
    });
  }

  function renderHomeOffers() {
    var container = document.getElementById('home-offers-grid');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    container.innerHTML = OFFERS.map(function (offer) {
      return renderOfferCard(offer, lang);
    }).join('');
    bindOfferClicks(container);
  }

  function initOffersPage() {
    var featuredBox = document.getElementById('offers-featured-banner');
    var grid = document.getElementById('offers-grid');
    if (!grid) return;

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var featured = OFFERS[0];

      if (featuredBox && featured) {
        featuredBox.innerHTML =
          '<div class="cta-banner" style="margin-bottom:2.5rem;">' +
            '<div style="max-width:620px;">' +
              '<span class="badge badge--red" style="margin-bottom:0.85rem;">' + t('offers.featuredBadge', lang) + '</span>' +
              '<h2>' + pick(featured.title, lang) + '</h2>' +
              '<p>' + pick(featured.summary, lang) + '</p>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.85rem;">' +
              '<a class="btn btn--primary btn--lg" href="appointment.html?package=' + encodeURIComponent(featured.packageId) + '">' + t('common.bookNow', lang) + '</a>' +
              '<button type="button" class="btn btn--outline-light btn--lg" data-open-offer="' + featured.id + '">' + t('common.viewDetails', lang) + '</button>' +
            '</div>' +
          '</div>';
        bindOfferClicks(featuredBox);
      }

      grid.innerHTML = OFFERS.map(function (offer) {
        return renderOfferCard(offer, lang);
      }).join('');
      bindOfferClicks(grid);
    }

    document.addEventListener('yl:langchange', render);
    render();
  }

  global.YL_OFFERS = OFFERS;
  global.YemenLabOffers = {
    renderHome: renderHomeOffers,
    initPage: initOffersPage
  };
})(window);

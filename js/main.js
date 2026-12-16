/**
 * Yemen Lab — Master Initializer & Homepage Interactive Sections
 */
(function (global) {
  'use strict';

  var TESTIMONIALS = [
    {
      name: { en: 'Sample Family Review #1', ar: 'تجربة عائلة نموذجية #1' },
      context: { en: 'Home Sample Collection • Demo', ar: 'السحب المنزلي • عرض توضيحي' },
      quote: {
        en: '“Arranging a morning home collection for our elderly parents was calm, punctual, and reassuring. The team explained every step clearly.”',
        ar: '«ترتيب زيارة السحب المنزلي الصباحية لوالدينا كان مريحاً ودقيقاً في المواعيد، مع شرح واضح ومطمئن في كل خطوة.»'
      }
    },
    {
      name: { en: 'Sample Patient Review #2', ar: 'تجربة مراجع نموذجية #2' },
      context: { en: 'Preventive Checkup • Demo', ar: 'الفحص الوقائي • عرض توضيحي' },
      quote: {
        en: '“Spotless reception area, respectful staff, and clear guidance on fasting before our annual family wellness checkup.”',
        ar: '«بيئة استقبال نظيفة جداً، وتعامل راقٍ، وإرشادات واضحة حول الصيام قبل إجراء فحص العائلة الدوري.»'
      }
    },
    {
      name: { en: 'Sample Patient Review #3', ar: 'تجربة مراجع نموذجية #3' },
      context: { en: 'Pediatric Screening • Demo', ar: 'فحص الأطفال • عرض توضيحي' },
      quote: {
        en: '“Their gentle approach made blood draw stress-free for our child. Truly reflects their promise: it is about Family.”',
        ar: '«الأسلوب اللطيف جعل سحب العينة لطفلنا مريحاً وهادئاً. تجربة تعكس فعلاً شعارهم: الأمر يتعلق بالعائلة.»'
      }
    },
    {
      name: { en: 'Sample Physician Feedback #4', ar: 'انطباع طبيب نموذجي #4' },
      context: { en: 'Clinical Collaboration • Demo', ar: 'تعاون سريري • عرض توضيحي' },
      quote: {
        en: '“Clear report formatting and responsive communication with the laboratory team support confident clinical follow-up.”',
        ar: '«تنسيق التقارير الواضح وسرعة تواصل فريق المختبر يدعمان المتابعة الطبية بكل ثقة.»'
      }
    }
  ];

  var FAQS = [
    {
      q: {
        en: 'Do I need to fast before my laboratory tests?',
        ar: 'هل يجب عليّ الصيام قبل إجراء التحاليل المخبرية؟'
      },
      a: {
        en: 'Fasting depends on the specific test. Lipid profiles and fasting blood glucose typically require 8–12 hours of fasting (plain water is permitted), whereas tests like CBC, HbA1c, and Thyroid TSH generally do not require fasting. Always confirm with your doctor or our reception team.',
        ar: 'يعتمد الصيام على نوع الفحص؛ فحوصات الدهون وسكر الدم الصائم تتطلب عادة صيام 8–12 ساعة (مع السماح بشرب الماء)، بينما لا يشترط الصيام لفحوصات مثل تعداد الدم الكامل والسكر التراكمي والغدة الدرقية. يُنصح دائماً بالتأكد من فريق الاستقبال.'
      }
    },
    {
      q: {
        en: 'How do I request Home Sample Collection in Sana\'a?',
        ar: 'كيف يمكنني طلب خدمة السحب المنزلي في صنعاء؟'
      },
      a: {
        en: 'You can submit a request via our Appointment page choosing "Home Sample Collection", or message us directly on WhatsApp (+967 777 710 071) with your preferred time window and location.',
        ar: 'يمكنك تقديم طلب عبر صفحة حجز المواعيد واختيار «خدمة السحب المنزلي»، أو مراسلتنا مباشرة عبر واتساب على الرقم (+967 777 710 071) مع تحديد الموعد والموقع.'
      }
    },
    {
      q: {
        en: 'When are laboratory results typically ready?',
        ar: 'متى تكون نتائج التحاليل جاهزة عادةً؟'
      },
      a: {
        en: 'Most routine hematology and clinical chemistry panels are completed on the same day, while specialized cultures, PCR assays, or histopathology biopsies require longer analytical timeframes. Exact expectations are confirmed at registration.',
        ar: 'تُنجز معظم تحاليل الدم والكيمياء الروتينية في نفس اليوم، بينما تحتاج المزارع البكتيرية وفحوصات PCR والأنسجة إلى وقت أطول حسب الإجراء العلمي، ويتم إبلاغك بالموعد المتوقع عند التسجيل.'
      }
    },
    {
      q: {
        en: 'Can I book a preventive health package without a prior referral?',
        ar: 'هل يمكنني حجز باقة فحص وقائي دون إحالة مسبقة؟'
      },
      a: {
        en: 'Yes, routine wellness and preventive screening panels can be requested directly at the lab. We still encourage sharing your results with your physician for personalized medical interpretation.',
        ar: 'نعم، يمكن طلب باقات الفحص الوقائي والاطمئنان الدوري مباشرة، مع تشجيعنا الدائم على مشاركة النتائج مع طبيبك المختص للتفسير الطبي الشخصي.'
      }
    },
    {
      q: {
        en: 'Where is Yemen Lab located and what are your working hours?',
        ar: 'أين يقع مختبر يمن لاب وما هي ساعات العمل؟'
      },
      a: {
        en: 'Yemen Lab has two branches in Sana\'a: Alsafia Branch (Alsafia, Abu Dhabi St., above Al-Kuraimi Bank) and Al-Zubairi Branch (Al-Zubairi St., In front of Gaza Roundabout Bridge (formerly KFC), next to Adhban Building). We are open 24 hours, except Thursday and Friday until 11:00 PM.',
        ar: 'يتواجد مختبر يمن لاب في صنعاء عبر فرع الصافية (الصافية شارع ابوظبي فوق بنك الكريمي) وفرع الزبيري (شارع الزبيري امام جسر جولة غزة( كنتاكي سابقا) بجوار عمارة عذبان). نعمل على مدار 24 ساعة ما عدا الخميس والجمعة حتى الساعة 11:00 مساءً.'
      }
    }
  ];

  function renderTestimonials() {
    var track = document.getElementById('testimonials-track');
    if (!track) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;

    var starSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
    track.innerHTML = TESTIMONIALS.map(function (item) {
      return (
        '<article class="testimonial-card">' +
          '<div class="testimonial-card__stars" aria-label="5 stars">' + starSvg + starSvg + starSvg + starSvg + starSvg + '</div>' +
          '<p class="testimonial-card__quote">' + pick(item.quote, lang) + '</p>' +
          '<div class="testimonial-card__author">' +
            '<div>' +
              '<strong style="display:block;color:var(--yl-navy);">' + pick(item.name, lang) + '</strong>' +
              '<span style="font-size:0.84rem;color:var(--yl-muted-dark);">' + pick(item.context, lang) + '</span>' +
            '</div>' +
            '<span class="badge badge--teal">Demo</span>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    if (global.YemenLabAnimations) {
      global.YemenLabAnimations.initCarousel('testimonials-carousel');
    }
  }

  function renderFaqs() {
    var container = document.getElementById('faq-accordion');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;

    container.innerHTML = FAQS.map(function (faq, idx) {
      return (
        '<div class="accordion-item' + (idx === 0 ? ' is-open' : '') + '">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + (idx === 0 ? 'true' : 'false') + '">' +
            '<span>' + pick(faq.q, lang) + '</span>' +
            '<span class="accordion-trigger__icon" aria-hidden="true">' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>' +
            '</span>' +
          '</button>' +
          '<div class="accordion-panel"' + (idx === 0 ? ' style="max-height:260px;"' : '') + '>' +
            '<div class="accordion-panel__inner">' + pick(faq.a, lang) + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    if (global.YemenLabAnimations) {
      global.YemenLabAnimations.initAccordions();
    }
  }

  function initApp() {
    if (global.YemenLabNav) global.YemenLabNav.init();
    if (global.YemenLabI18n) global.YemenLabI18n.applyTranslations();

    if (global.YemenLabDepartments) {
      global.YemenLabDepartments.renderHome();
      global.YemenLabDepartments.initDirectory();
      global.YemenLabDepartments.initDetails();
    }
    if (global.YemenLabDoctors) {
      global.YemenLabDoctors.renderHome();
      global.YemenLabDoctors.initDirectory();
      global.YemenLabDoctors.initDetails();
    }
    if (global.YemenLabPackages) {
      global.YemenLabPackages.renderHome();
      global.YemenLabPackages.initPage();
      global.YemenLabPackages.initDetails();
    }
    if (global.YemenLabOffers) {
      global.YemenLabOffers.renderHome();
      global.YemenLabOffers.initPage();
    }
    if (global.YemenLabForms) {
      global.YemenLabForms.initContact();
      global.YemenLabForms.initAppointment();
    }

    renderTestimonials();
    renderFaqs();

    if (global.YemenLabAnimations) {
      global.YemenLabAnimations.initScrollReveal();
      global.YemenLabAnimations.initCountUp();
    }

    document.addEventListener('yl:langchange', function () {
      if (global.YemenLabDepartments) global.YemenLabDepartments.renderHome();
      if (global.YemenLabDoctors) global.YemenLabDoctors.renderHome();
      if (global.YemenLabPackages) global.YemenLabPackages.renderHome();
      if (global.YemenLabOffers) global.YemenLabOffers.renderHome();
      renderTestimonials();
      renderFaqs();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})(window);

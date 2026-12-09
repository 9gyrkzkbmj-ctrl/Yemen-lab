/**
 * Yemen Lab — Medical Departments Data & Renderers
 */
(function (global) {
  'use strict';

  var DEPARTMENTS = [
    {
      id: 'hematology',
      image: 'assets/images/microscopy-lab.jpg',
      icon: 'droplet',
      name: { en: 'Hematology', ar: 'أمراض الدم (الهيماتولوجي)' },
      shortDesc: {
        en: 'Comprehensive blood cell analysis, coagulation screening, and red/white cell morphology.',
        ar: 'تحاليل شاملة لخلايا الدم، فحوصات التجلط، ودراسة مورفولوجيا الدم.'
      },
      fullDesc: {
        en: 'Our Hematology division evaluates cellular blood components and coagulation pathways using automated analyzers and specialist microscopic review to support anemia, infection, and bleeding assessments.',
        ar: 'يعمل قسم أمراض الدم على تقييم مكونات الدم الخلوية ومسارات التجلط باستخدام أجهزة آلية حديثة ومراجعة مجهرية متخصصة لدعم تشخيص فقر الدم والالتهابات واضطرابات التخثر.'
      },
      services: {
        en: ['Complete Blood Count (CBC)', 'Coagulation Profile (PT / APTT / INR)', 'Peripheral Blood Smear Review', 'Reticulocyte & ESR Assessments'],
        ar: ['تعداد الدم الكامل (CBC)', 'ملف التجلط (PT / APTT / INR)', 'فحص لطاخة الدم المحيطية', 'فحوصات سرعة الترسيب والشبكية']
      },
      relatedTests: ['cbc', 'coagulation-panel', 'ferritin-iron']
    },
    {
      id: 'clinical-chemistry',
      image: 'assets/images/lab-technology.jpg',
      icon: 'flask',
      name: { en: 'Clinical Chemistry', ar: 'الكيمياء السريرية' },
      shortDesc: {
        en: 'Metabolic, liver, kidney, lipid, and blood glucose diagnostics with precision analyzers.',
        ar: 'فحوصات الأيض، الكبد، الكلى، الدهون، وسكر الدم بأجهزة تحليل دقيقة.'
      },
      fullDesc: {
        en: 'Clinical Chemistry provides core biochemical profiling to assess organ health, electrolyte balance, lipid status, and glycemic control for routine wellness and chronic care monitoring.',
        ar: 'يوفر قسم الكيمياء السريرية الفحوصات الكيميائية الحيوية لتقييم وظائف الأعضاء وتوازن الأملاح والدهون ومستويات السكر للمتابعة الروتينية والمزمنة.'
      },
      services: {
        en: ['Liver & Kidney Function Panels', 'Comprehensive Lipid Profile', 'Fasting Glucose & HbA1c', 'Electrolytes & Serum Proteins'],
        ar: ['وظائف الكبد والكلى', 'ملف الدهون والكوليسترول الشامل', 'السكر الصائم والهيموغلوبين السكري', 'الأملاح والمعادن وبروتينات المصل']
      },
      relatedTests: ['lipid-profile', 'hba1c', 'liver-panel', 'kidney-panel']
    },
    {
      id: 'microbiology',
      image: 'assets/images/lab-technology.jpg',
      icon: 'microscope',
      name: { en: 'Microbiology', ar: 'الأحياء الدقيقة (الميكروبيولوجي)' },
      shortDesc: {
        en: 'Bacterial culture, sensitivity testing, and infectious pathogen identification.',
        ar: 'مزارع البكتيريا، فحوصات الحساسية للمضادات، وتحديد المسببات المعدية.'
      },
      fullDesc: {
        en: 'Our Microbiology unit performs culture and antimicrobial susceptibility testing under controlled biosafety workflows to guide targeted treatment decisions.',
        ar: 'يجري قسم الأحياء الدقيقة اختبارات الزراعة البكتيرية وحساسية المضادات الحيوية وفق إجراءات سلامة حيوية دقيقة لدعم اختيار العلاج المناسب.'
      },
      services: {
        en: ['Blood, Urine & Throat Cultures', 'Antimicrobial Sensitivity Testing', 'Gram Stain & Microscopy', 'Sputum & Wound Swab Analysis'],
        ar: ['مزارع الدم والبول والحلق', 'اختبارات الحساسية للمضادات الحيوية', 'صبغة جرام والفحص المجهري', 'فحوصات المسحات والبلغم']
      },
      relatedTests: ['urine-culture']
    },
    {
      id: 'immunology',
      image: 'assets/images/preventive-care.jpg',
      icon: 'shield',
      name: { en: 'Immunology', ar: 'المناعة والأمصال' },
      shortDesc: {
        en: 'Serological screening, autoimmune markers, allergy profiles, and inflammatory indicators.',
        ar: 'فحوصات الأمصال، دلالات المناعة الذاتية، اختبارات الحساسية، ومؤشرات الالتهاب.'
      },
      fullDesc: {
        en: 'The Immunology section analyzes antigen-antibody responses, autoimmune markers, and systemic inflammation panels to aid rheumatology, allergy, and infectious screening.',
        ar: 'يتخصص قسم المناعة في تحليل الاستجابات المناعية ودلالات المناعة الذاتية ومؤشرات الالتهاب وفحوصات الحساسية لدعم التقييم السريري.'
      },
      services: {
        en: ['Autoimmune Screening Markers', 'Inflammatory Panels (CRP / RF)', 'Viral Serology Assays', 'Allergy & IgE Testing'],
        ar: ['دلالات المناعة الذاتية', 'مؤشرات الالتهاب (CRP / RF)', 'فحوصات الأمصال الفيروسية', 'اختبارات الحساسية ومستوى IgE']
      },
      relatedTests: ['crp-hs', 'vitamin-d']
    },
    {
      id: 'hormonal-testing',
      image: 'assets/images/hero-lab.jpg',
      icon: 'activity',
      name: { en: 'Hormonal Testing', ar: 'الهرمونات والغدد الصماء' },
      shortDesc: {
        en: 'Thyroid, reproductive, adrenal, and metabolic hormone evaluations.',
        ar: 'تقييم هرمونات الغدة الدرقية، الخصوبة، الغدة الكظرية، والتمثيل الغذائي.'
      },
      fullDesc: {
        en: 'Endocrine and hormonal assays measure subtle hormone concentrations across thyroid, fertility, growth, and metabolic pathways with consistent calibration.',
        ar: 'تقيس فحوصات الهرمونات التغيرات الدقيقة في مستويات هرمونات الغدة الدرقية والخصوبة والغدد الصماء بمعايرة دقيقة وموثوقة.'
      },
      services: {
        en: ['Thyroid Panel (TSH, FT3, FT4)', 'Fertility & Reproductive Hormones', 'Cortisol & Adrenal Assessment', 'Insulin & Metabolic Markers'],
        ar: ['فحوصات الغدة الدرقية (TSH, FT3, FT4)', 'هرمونات الخصوبة والإنجاب', 'الكورتيزول وتقييم الغدة الكظرية', 'الإنسولين والمؤشرات الأيضية']
      },
      relatedTests: ['thyroid-panel']
    },
    {
      id: 'molecular-diagnostics',
      image: 'assets/images/molecular-lab.jpg',
      icon: 'dna',
      name: { en: 'Molecular Diagnostics', ar: 'التشخيص الجزيئي والوراثي' },
      shortDesc: {
        en: 'PCR-based nucleic acid detection and targeted genetic/viral load assays.',
        ar: 'فحوصات تفاعل البوليميراز المتسلسل (PCR) وتحديد الأحمال الفيروسية والوراثية.'
      },
      fullDesc: {
        en: 'Molecular Diagnostics leverages real-time PCR workflows inside dedicated clean-room zones to minimize contamination and deliver sensitive nucleic acid detection.',
        ar: 'يعتمد قسم التشخيص الجزيئي على تقنيات PCR الفورية ضمن مناطق معزولة عالية النظافة لمنع التلوث وتقديم كشف دقيق للأحماض النووية.'
      },
      services: {
        en: ['Real-Time PCR Assays', 'Viral Load Quantification', 'Targeted Pathogen Nucleic Acid Panels', 'Sample Integrity Verification'],
        ar: ['تحاليل تفاعل البوليميراز المتسلسل (PCR)', 'قياس الحمل الفيروسي', 'لوحات الكشف الجزيئي عن الممرضات', 'التحقق من سلامة وجودة العينات']
      },
      relatedTests: ['pcr-viral-panel']
    },
    {
      id: 'parasitology',
      image: 'assets/images/microscopy-lab.jpg',
      icon: 'search',
      name: { en: 'Parasitology', ar: 'الطفيليات' },
      shortDesc: {
        en: 'Microscopic and antigen-based screening for intestinal and blood parasites.',
        ar: 'الكشف المجهري والمستضدي عن الطفيليات المعوية وطفيليات الدم.'
      },
      fullDesc: {
        en: 'Our Parasitology unit conducts thorough stool, urine, and blood smear examinations alongside rapid antigen assays for accurate detection of parasitic infections.',
        ar: 'يجري قسم الطفيليات فحوصات دقيقة لعينات البراز والبول ومسحات الدم إلى جانب الاختبارات المستضدية السريعة للكشف عن العدوى الطفيلية.'
      },
      services: {
        en: ['Complete Stool Analysis', 'Occult Blood Screening', 'H. pylori Stool Antigen', 'Blood Parasite Smear Screening'],
        ar: ['تحليل البراز الكامل', 'فحص الدم الخفي في البراز', 'مستضد جرثومة المعدة في البراز', 'فحص طفيليات الدم المجهري']
      },
      relatedTests: ['stool-analysis', 'h-pylori-antigen']
    },
    {
      id: 'histopathology',
      image: 'assets/images/lab-facility.jpg',
      icon: 'layers',
      name: { en: 'Histopathology', ar: 'علم الأنسجة والخلايا' },
      shortDesc: {
        en: 'Tissue biopsy processing, cytopathology screening, and specialist slide evaluation.',
        ar: 'تحضير عينات الأنسجة، فحوصات الخلايا، وتقييم الشرائح المرضية.'
      },
      fullDesc: {
        en: 'Histopathology and Cytology examine tissue biopsies and cellular smears through standardized fixation, staining, and specialist microscopic reporting.',
        ar: 'يتولى قسم الأنسجة والخلايا فحص الخزعات النسيجية ومسحات الخلايا عبر التثبيت والصبغ القياسي وإعداد التقارير المجهرية المتخصصة.'
      },
      services: {
        en: ['Tissue Biopsy Evaluation', 'Cytology & Pap Smear Screening', 'Fluid Cytology Examination', 'Specialized Staining Protocols'],
        ar: ['تقييم الخزعات النسيجية', 'فحوصات الخلايا ومسحات عنق الرحم', 'فحص سوائل الجسم الخلوي', 'بروتوكولات الصبغ النسيجي المتخصصة']
      },
      relatedTests: ['histopath-biopsy']
    }
  ];

  function getIconSvg(name) {
    var icons = {
      droplet: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
      flask: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6l-5.2 9.4A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.6L14 9V3"/><path d="M7.5 15h9"/></svg>',
      microscope: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
      shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
      activity: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
      dna: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/><path d="m17 6-2.5-2.5"/><path d="m14 8-1-1"/><path d="m7 18 2.5 2.5"/><path d="m3.5 14.5.5.5"/><path d="m20 9 .5.5"/><path d="m6.5 12.5 1 1"/><path d="m16.5 10.5 1 1"/><path d="m10 16 1.5 1.5"/></svg>',
      search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      layers: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
    };
    return icons[name] || icons.flask;
  }

  function renderDepartmentCard(dept, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    var services = pick(dept.services, lang).slice(0, 3);
    var servicesHtml = services.map(function (srv) {
      return '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + srv + '</span></li>';
    }).join('');

    return (
      '<article class="card reveal is-visible">' +
        '<div class="card__icon">' + getIconSvg(dept.icon) + '</div>' +
        '<h3 class="card__title">' + pick(dept.name, lang) + '</h3>' +
        '<p class="card__text">' + pick(dept.shortDesc, lang) + '</p>' +
        '<ul class="package-card__tests">' + servicesHtml + '</ul>' +
        '<div class="card__footer">' +
          '<a class="btn btn--outline btn--sm" href="department-details.html?id=' + encodeURIComponent(dept.id) + '">' +
            t('common.viewDepartment', lang) +
          '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomeDepartments() {
    var container = document.getElementById('home-departments-grid');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    container.innerHTML = DEPARTMENTS.slice(0, 6).map(function (dept) {
      return renderDepartmentCard(dept, lang);
    }).join('');
  }

  function initDepartmentsDirectory() {
    var grid = document.getElementById('departments-directory-grid');
    if (!grid) return;

    var searchInput = document.getElementById('dept-search');
    var resetBtn = document.getElementById('dept-reset');

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var query = searchInput ? searchInput.value : '';

      var filtered = DEPARTMENTS.filter(function (dept) {
        var fields = [
          pick(dept.name, 'en'),
          pick(dept.name, 'ar'),
          pick(dept.shortDesc, lang),
          pick(dept.services, lang).join(' ')
        ];
        return global.YemenLabFilters.matchesQuery(fields, query);
      });

      if (!filtered.length) {
        grid.innerHTML = '<div class="empty-state"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      grid.innerHTML = filtered.map(function (dept) {
        return renderDepartmentCard(dept, lang);
      }).join('');
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        render();
      });
    }
    target.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-test]');
      if (btn && global.YemenLabPackages && global.YemenLabPackages.openTestModal) {
        global.YemenLabPackages.openTestModal(btn.getAttribute('data-open-test'));
      }
    });

    document.addEventListener('yl:langchange', render);
    render();
  }

  function initDepartmentDetails() {
    var target = document.getElementById('department-detail-view');
    if (!target) return;

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var params = new URLSearchParams(global.location.search);
      var id = params.get('id') || DEPARTMENTS[0].id;
      var foundDept = DEPARTMENTS.find(function (d) { return d.id === id; });
      if (!foundDept) {
        global.YemenLabFilters.renderNotFound(target, 'departments.html', 'notfound.departments', ['dept-breadcrumb-name', 'dept-hero-title', 'dept-hero-desc']);
        return;
      }
      var dept = foundDept;

      var breadcrumb = document.getElementById('dept-breadcrumb-name');
      if (breadcrumb) breadcrumb.textContent = pick(dept.name, lang);

      var pageTitle = document.getElementById('dept-hero-title');
      if (pageTitle) pageTitle.textContent = pick(dept.name, lang);

      var pageDesc = document.getElementById('dept-hero-desc');
      if (pageDesc) pageDesc.textContent = pick(dept.shortDesc, lang);

      var servicesHtml = pick(dept.services, lang).map(function (srv) {
        return '<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + srv + '</span></li>';
      }).join('');

      var relatedTests = (global.YL_TESTS || []).filter(function (test) {
        return test.departmentId === dept.id;
      });

      var testsHtml = relatedTests.length
        ? relatedTests.map(function (test) {
            return (
              '<div class="card">' +
                '<span class="badge badge--teal" style="align-self:flex-start;margin-bottom:0.75rem;">' + pick(dept.name, lang) + '</span>' +
                '<h4 class="card__title">' + pick(test.name, lang) + '</h4>' +
                '<p class="card__text">' + pick(test.purpose, lang) + '</p>' +
                '<div class="card__footer">' +
                  '<span class="badge badge--red-soft">' + t('common.priceInquiry', lang) + '</span>' +
                  '<button type="button" class="btn btn--outline btn--sm" data-open-test="' + test.id + '">' + t('common.viewDetails', lang) + '</button>' +
                '</div>' +
              '</div>'
            );
          }).join('')
        : '<p>' + t('common.noResults', lang) + '</p>';

      target.innerHTML =
        '<div class="split-layout">' +
          '<div>' +
            '<span class="eyebrow">' + t('home.deptsEyebrow', lang) + '</span>' +
            '<h2 class="section-title">' + pick(dept.name, lang) + '</h2>' +
            '<p class="section-lead" style="margin-bottom:1.5rem;">' + pick(dept.fullDesc, lang) + '</p>' +
            '<h3 style="font-size:1.25rem;margin-bottom:0.85rem;">' + t('depts.servicesTitle', lang) + '</h3>' +
            '<ul class="package-card__tests" style="margin-bottom:2rem;">' + servicesHtml + '</ul>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.85rem;">' +
              '<a class="btn btn--primary" href="appointment.html?service=' + encodeURIComponent(dept.id) + '">' + t('depts.bookDept', lang) + '</a>' +
              '<a class="btn btn--outline" href="departments.html">' + t('depts.backToAll', lang) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="media-frame">' +
            '<img src="' + dept.image + '" alt="' + pick(dept.name, lang) + '" loading="lazy">' +
          '</div>' +
        '</div>' +
        '<div style="margin-top:4rem;">' +
          '<h3 class="section-title" style="font-size:1.65rem;margin-bottom:1.5rem;">' + t('depts.relatedTestsTitle', lang) + '</h3>' +
          '<div class="grid grid-3">' + testsHtml + '</div>' +
        '</div>';
    }

    target.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-test]');
      if (btn && global.YemenLabPackages && global.YemenLabPackages.openTestModal) {
        global.YemenLabPackages.openTestModal(btn.getAttribute('data-open-test'));
      }
    });

    document.addEventListener('yl:langchange', render);
    render();
  }

  global.YL_DEPARTMENTS = DEPARTMENTS;
  global.YemenLabDepartments = {
    renderHome: renderHomeDepartments,
    initDirectory: initDepartmentsDirectory,
    initDetails: initDepartmentDetails,
    getIconSvg: getIconSvg
  };
})(window);

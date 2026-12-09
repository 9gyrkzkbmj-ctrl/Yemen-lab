/**
 * Yemen Lab — Doctors Directory Data & Renderers
 * NOTE: Profiles below use clearly labeled demonstration/placeholder roles
 * so no unverified physicians or qualifications are fabricated.
 */
(function (global) {
  'use strict';

  var DOCTORS = [
    {
      id: 'hematology-lead',
      initials: 'HL',
      departmentId: 'hematology',
      specialization: { en: 'Hematology & Coagulation', ar: 'أمراض الدم والتجلط' },
      name: { en: 'Hematology Section Lead (Sample Profile)', ar: 'رئيس قسم أمراض الدم (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Oversees blood morphology evaluation, coagulation quality checks, and specialized hematology reporting.',
        ar: 'يشرف على تقييم مورفولوجيا الدم ومراجعة جودة فحوصات التجلط وإعداد تقارير أمراض الدم.'
      },
      fullBio: {
        en: 'This demonstration profile represents the Hematology Leadership position at Yemen Lab. Update js/doctors.js with the confirmed specialist\'s official name, academic degrees, and clinic schedule.',
        ar: 'يمثل هذا الملف النموذجي منصب قيادة قسم أمراض الدم في يمن لاب. يمكن تحديث ملف js/doctors.js بالاسم الرسمي والمؤهلات المعتمدة ومواعيد التواجد.'
      },
      focusAreas: {
        en: ['Peripheral Blood Smear Interpretation', 'Anemia & Hemoglobinopathy Screening', 'Coagulation & Bleeding Profiles'],
        ar: ['تفسير لطاخة الدم المحيطية', 'فحوصات فقر الدم واضطرابات الهيموغلوبين', 'ملفات التجلط والنزف']
      },
      availability: { en: 'Sat – Thu | 8:30 AM – 2:30 PM (Placeholder)', ar: 'السبت – الخميس | 8:30 ص – 2:30 م (نموذجي)' }
    },
    {
      id: 'chemistry-specialist',
      initials: 'CC',
      departmentId: 'clinical-chemistry',
      specialization: { en: 'Clinical Chemistry', ar: 'الكيمياء السريرية' },
      name: { en: 'Clinical Chemistry Specialist (Sample Profile)', ar: 'أخصائي الكيمياء السريرية (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Guides automated metabolic, hepatic, renal, and lipid calibration and daily quality verification.',
        ar: 'يتابع معايرة أجهزة التحاليل الأيضية ووظائف الكبد والكلى والدهون والتحقق اليومي من الجودة.'
      },
      fullBio: {
        en: 'Representative profile for Yemen Lab\'s Clinical Chemistry specialist role, supporting routine metabolic panels and chronic health monitoring.',
        ar: 'ملف تعريفي نموذجي لدور أخصائي الكيمياء السريرية في يمن لاب لمتابعة الفحوصات الكيميائية الحيوية ومراقبة الأمراض المزمنة.'
      },
      focusAreas: {
        en: ['Automated Analyzer Calibration', 'Glycemic & Lipid Profiling', 'Renal & Hepatic Biomarkers'],
        ar: ['معايرة أجهزة التحليل الآلي', 'مؤشرات السكر والدهون', 'مؤشرات وظائف الكلى والكبد']
      },
      availability: { en: 'Sat – Thu | 9:00 AM – 4:00 PM (Placeholder)', ar: 'السبت – الخميس | 9:00 ص – 4:00 م (نموذجي)' }
    },
    {
      id: 'microbiology-lead',
      initials: 'MB',
      departmentId: 'microbiology',
      specialization: { en: 'Medical Microbiology', ar: 'الأحياء الدقيقة الطبية' },
      name: { en: 'Microbiology Specialist (Sample Profile)', ar: 'أخصائي الأحياء الدقيقة (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Leads bacterial culture interpretation, antimicrobial susceptibility reporting, and biosafety.',
        ar: 'يشرف على تفسير نتائج المزارع البكتيرية واختبارات حساسية المضادات ومعايير السلامة الحيوية.'
      },
      fullBio: {
        en: 'Representative profile illustrating the Microbiology Division oversight role at Yemen Lab, focused on accurate pathogen isolation and sensitivity guidance.',
        ar: 'ملف نموذجي يوضح دور الإشراف على قسم الأحياء الدقيقة في يمن لاب مع التركيز على دقة العزل البكتيري واختبارات الحساسية.'
      },
      focusAreas: {
        en: ['Culture & Sensitivity Workflows', 'Infection Control & Biosafety', 'Diagnostic Bacteriology'],
        ar: ['مسارات المزارع والحساسية', 'مكافحة العدوى والسلامة الحيوية', 'تشخيص البكتيريا السريري']
      },
      availability: { en: 'Sat – Thu | 8:00 AM – 3:00 PM (Placeholder)', ar: 'السبت – الخميس | 8:00 ص – 3:00 م (نموذجي)' }
    },
    {
      id: 'immunology-hormones',
      initials: 'IH',
      departmentId: 'immunology',
      specialization: { en: 'Immunology & Endocrinology', ar: 'المناعة والهرمونات' },
      name: { en: 'Immunology & Hormones Specialist (Sample Profile)', ar: 'أخصائي المناعة والهرمونات (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Supports autoimmune, allergy, thyroid, and reproductive endocrine diagnostic interpretation.',
        ar: 'يدعم تفسير فحوصات المناعة الذاتية والحساسية والغدة الدرقية وهرمونات الخصوبة.'
      },
      fullBio: {
        en: 'Demonstration profile for Yemen Lab\'s Immunology and Endocrine diagnostics specialist. Replace with confirmed staff details before production launch.',
        ar: 'ملف توضيحي لدور أخصائي المناعة والغدد الصماء في يمن لاب، جاهز للتحديث ببيانات الكادر المعتمد قبل الإطلاق الرسمي.'
      },
      focusAreas: {
        en: ['Thyroid & Reproductive Hormones', 'Autoimmune Serology Panels', 'Allergy & Inflammatory Biomarkers'],
        ar: ['هرمونات الغدة الدرقية والخصوبة', 'أمصال المناعة الذاتية', 'مؤشرات الحساسية والالتهاب']
      },
      availability: { en: 'Sun – Thu | 10:00 AM – 5:00 PM (Placeholder)', ar: 'الأحد – الخميس | 10:00 ص – 5:00 م (نموذجي)' }
    },
    {
      id: 'molecular-specialist',
      initials: 'MD',
      departmentId: 'molecular-diagnostics',
      specialization: { en: 'Molecular Diagnostics', ar: 'التشخيص الجزيئي' },
      name: { en: 'Molecular Diagnostics Lead (Sample Profile)', ar: 'مسؤول التشخيص الجزيئي (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Directs real-time PCR amplification quality, clean-room protocols, and nucleic acid validation.',
        ar: 'يتولى متابعة جودة فحوصات PCR الفورية وإجراءات الغرف النظيفة والتحقق من الأحماض النووية.'
      },
      fullBio: {
        en: 'Placeholder profile for Yemen Lab\'s Molecular Diagnostics section lead. Update with verified credentials once confirmed.',
        ar: 'ملف تمهيدي لمسؤول وحدة التشخيص الجزيئي في يمن لاب، يُحدّث بالمؤهلات الرسمية عند اعتمادها.'
      },
      focusAreas: {
        en: ['Real-Time PCR Assays', 'Contamination Prevention Protocols', 'Molecular Quality Assurance'],
        ar: ['فحوصات PCR الفورية', 'بروتوكولات منع التلوث', 'ضمان الجودة الجزيئية']
      },
      availability: { en: 'Sat – Wed | 9:00 AM – 3:00 PM (Placeholder)', ar: 'السبت – الأربعاء | 9:00 ص – 3:00 م (نموذجي)' }
    },
    {
      id: 'pathology-consultant',
      initials: 'HP',
      departmentId: 'histopathology',
      specialization: { en: 'Histopathology & Cytology', ar: 'الأنسجة والخلايا المرضية' },
      name: { en: 'Histopathology Consultant (Sample Profile)', ar: 'استشاري الأنسجة والخلايا (ملف نموذجي)' },
      title: { en: 'Placeholder Specialist Role • Verify Credentials', ar: 'دور تخصصي نموذجي • بانتظار اعتماد البيانات' },
      shortBio: {
        en: 'Reviews tissue biopsies, cytological preparations, and structured diagnostic pathology reports.',
        ar: 'يراجع عينات الخزعات النسيجية والمسحات الخلوية ويعتمد تقارير علم الأمراض المنظمة.'
      },
      fullBio: {
        en: 'Demonstration consultant profile for Yemen Lab\'s Histopathology & Cytology division.',
        ar: 'ملف استشاري توضيحي لقسم الأنسجة والخلايا في يمن لاب.'
      },
      focusAreas: {
        en: ['Tissue Biopsy Diagnosis', 'Cytopathology Screening', 'Diagnostic Quality Review'],
        ar: ['تشخيص الخزعات النسيجية', 'فحص الخلايا المرضية', 'مراجعة جودة التقارير']
      },
      availability: { en: 'By Appointment (Placeholder)', ar: 'بحجز مسبق (نموذجي)' }
    }
  ];

  function renderDoctorCard(doc, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    return (
      '<article class="card doctor-card reveal is-visible">' +
        '<div class="doctor-card__avatar">' +
          '<div class="doctor-card__monogram" aria-hidden="true">' + doc.initials + '</div>' +
          '<span class="badge badge--teal">' + t('common.sampleProfileBadge', lang) + '</span>' +
        '</div>' +
        '<div class="doctor-card__body">' +
          '<div class="doctor-card__spec">' + pick(doc.specialization, lang) + '</div>' +
          '<h3 class="card__title">' + pick(doc.name, lang) + '</h3>' +
          '<div class="doctor-card__meta">' + pick(doc.title, lang) + '</div>' +
          '<p class="card__text">' + pick(doc.shortBio, lang) + '</p>' +
          '<div class="card__footer">' +
            '<a class="btn btn--outline btn--sm" href="doctor-details.html?id=' + encodeURIComponent(doc.id) + '">' +
              t('common.viewProfile', lang) +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomeDoctors() {
    var container = document.getElementById('home-doctors-grid');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    container.innerHTML = DOCTORS.slice(0, 3).map(function (doc) {
      return renderDoctorCard(doc, lang);
    }).join('');
  }

  function initDoctorsDirectory() {
    var grid = document.getElementById('doctors-directory-grid');
    if (!grid) return;

    var searchInput = document.getElementById('doctor-search');
    var specSelect = document.getElementById('doctor-spec-filter');
    var deptSelect = document.getElementById('doctor-dept-filter');
    var resetBtn = document.getElementById('doctor-reset');

    function populateFilters() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;

      if (specSelect) {
        var curSpec = specSelect.value;
        specSelect.innerHTML = '<option value="">' + t('doctors.filterSpec', lang) + '</option>' +
          DOCTORS.filter(function (d, idx, arr) {
            return arr.findIndex(function (x) { return x.specialization.en === d.specialization.en; }) === idx;
          }).map(function (d) {
            return '<option value="' + d.specialization.en + '">' + pick(d.specialization, lang) + '</option>';
          }).join('');
        specSelect.value = curSpec;
      }

      if (deptSelect && global.YL_DEPARTMENTS) {
        var curDept = deptSelect.value;
        deptSelect.innerHTML = '<option value="">' + t('doctors.filterDept', lang) + '</option>' +
          global.YL_DEPARTMENTS.map(function (dept) {
            return '<option value="' + dept.id + '">' + pick(dept.name, lang) + '</option>';
          }).join('');
        deptSelect.value = curDept;
      }
    }

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var query = searchInput ? searchInput.value : '';
      var specVal = specSelect ? specSelect.value : '';
      var deptVal = deptSelect ? deptSelect.value : '';

      var filtered = DOCTORS.filter(function (doc) {
        var matchesSpec = !specVal || doc.specialization.en === specVal;
        var matchesDept = !deptVal || doc.departmentId === deptVal;
        var fields = [
          pick(doc.name, 'en'),
          pick(doc.name, 'ar'),
          pick(doc.specialization, lang),
          pick(doc.shortBio, lang)
        ];
        return matchesSpec && matchesDept && global.YemenLabFilters.matchesQuery(fields, query);
      });

      if (!filtered.length) {
        grid.innerHTML = '<div class="empty-state"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      grid.innerHTML = filtered.map(function (doc) {
        return renderDoctorCard(doc, lang);
      }).join('');
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (specSelect) specSelect.addEventListener('change', render);
    if (deptSelect) deptSelect.addEventListener('change', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (specSelect) specSelect.value = '';
        if (deptSelect) deptSelect.value = '';
        render();
      });
    }

    document.addEventListener('yl:langchange', function () {
      populateFilters();
      render();
    });

    populateFilters();
    render();
  }

  function initDoctorDetails() {
    var container = document.getElementById('doctor-detail-view');
    if (!container) return;

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var params = new URLSearchParams(global.location.search);
      var id = params.get('id') || DOCTORS[0].id;
      var found = DOCTORS.find(function (d) { return d.id === id; });
      if (!found) {
        global.YemenLabFilters.renderNotFound(container, 'doctors.html', 'notfound.doctors', ['doctor-breadcrumb-name', 'doctor-hero-title', 'doctor-hero-desc']);
        return;
      }
      var doc = found;
      var dept = (global.YL_DEPARTMENTS || []).find(function (d) { return d.id === doc.departmentId; });

      var bc = document.getElementById('doctor-breadcrumb-name');
      if (bc) bc.textContent = pick(doc.name, lang);
      var hTitle = document.getElementById('doctor-hero-title');
      if (hTitle) hTitle.textContent = pick(doc.name, lang);
      var hDesc = document.getElementById('doctor-hero-desc');
      if (hDesc) hDesc.textContent = pick(doc.specialization, lang);

      var focusHtml = pick(doc.focusAreas, lang).map(function (item) {
        return '<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + item + '</span></li>';
      }).join('');

      container.innerHTML =
        '<div class="card" style="padding:clamp(1.75rem,3.5vw,2.75rem);">' +
          '<div style="display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;justify-content:space-between;padding-bottom:1.75rem;border-bottom:1px solid var(--yl-border);margin-bottom:1.75rem;">' +
            '<div style="display:flex;flex-wrap:wrap;gap:1.25rem;align-items:center;">' +
              '<div class="doctor-card__monogram" style="background:var(--yl-navy);width:88px;height:88px;font-size:1.75rem;">' + doc.initials + '</div>' +
              '<div>' +
                '<span class="badge badge--teal" style="margin-bottom:0.5rem;">' + t('common.sampleProfileBadge', lang) + '</span>' +
                '<h2 style="font-size:clamp(1.4rem,2.5vw,1.9rem);">' + pick(doc.name, lang) + '</h2>' +
                '<p style="color:var(--yl-red);font-weight:700;">' + pick(doc.specialization, lang) + (dept ? ' • ' + pick(dept.name, lang) : '') + '</p>' +
                '<p style="color:var(--yl-muted-dark);font-size:0.9rem;">' + pick(doc.title, lang) + '</p>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
              '<a class="btn btn--primary" href="appointment.html?doctor=' + encodeURIComponent(doc.id) + '">' + t('doctors.bookWith', lang) + '</a>' +
              '<a class="btn btn--outline" href="doctors.html">' + t('doctors.backToDir', lang) + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-2">' +
            '<div>' +
              '<h3 style="margin-bottom:0.75rem;">' + t('doctors.bioTitle', lang) + '</h3>' +
              '<p style="color:var(--yl-muted-dark);margin-bottom:1.5rem;">' + pick(doc.fullBio, lang) + '</p>' +
              '<h3 style="margin-bottom:0.5rem;">' + t('doctors.scheduleTitle', lang) + '</h3>' +
              '<p style="font-weight:700;color:var(--yl-navy);">' + pick(doc.availability, lang) + '</p>' +
            '</div>' +
            '<div>' +
              '<h3 style="margin-bottom:0.75rem;">' + t('doctors.focusTitle', lang) + '</h3>' +
              '<ul class="package-card__tests">' + focusHtml + '</ul>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    document.addEventListener('yl:langchange', render);
    render();
  }

  global.YL_DOCTORS = DOCTORS;
  global.YemenLabDoctors = {
    renderHome: renderHomeDoctors,
    initDirectory: initDoctorsDirectory,
    initDetails: initDoctorDetails
  };
})(window);

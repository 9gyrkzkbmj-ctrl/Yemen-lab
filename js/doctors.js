/**
 * Yemen Lab — Medical Specialists & Consultants Directory
 */
(function (global) {
  'use strict';

  var DOCTORS = [
    {
      id: 'akram-al-hajj',
      initials: { en: 'AH', ar: 'أ.ح' },
      departmentId: 'clinical-chemistry',
      badge: { en: 'Senior Consultant', ar: 'استشاري أول' },
      specialization: {
        en: 'Internal Medicine, Hepatology & Rheumatology',
        ar: 'أمراض الباطنة والروماتيزم وأمراض الكبد'
      },
      name: {
        en: 'Prof. Dr. Akram Yahya Saleh Al-Hajj',
        ar: 'أ.د / أكرم يحيى صالح الحاج'
      },
      title: {
        en: 'Senior Consultant • Assistant Professor (Sana\'a & 21 September Universities) • EASL & APASL Member',
        ar: 'استشاري أول أمراض الباطنة والروماتيزم • أستاذ مساعد بكلية الطب (جامعة صنعاء و21 سبتمبر)'
      },
      shortBio: {
        en: 'Senior Consultant in Internal Medicine & Rheumatology, Arab & Yemeni Board Supervisor in Internal Medicine & Gastroenterology, and member of EASL & APASL.',
        ar: 'استشاري أول أمراض الباطنة والروماتيزم، مشرف على البورد العربي واليمني في الباطنة والجهاز الهضمي، وعضو الجمعية الأوروبية (EASL) والآسيوية (APASL) لأمراض الكبد.'
      },
      fullBio: {
        en: 'Prof. Dr. Akram Yahya Saleh Al-Hajj is a Senior Consultant in Internal Medicine and Rheumatology. He serves as Assistant Professor at the Faculties of Medicine of Sana\'a University and 21 September University, and Supervisor for the Arab and Yemeni Boards in Internal Medicine and Gastroenterology. He is an active member of the European Association for the Study of the Liver (EASL), the Asian Pacific Association for the Study of the Liver (APASL), and the Yemeni Society for Liver Diseases & Research.',
        ar: 'أ.د / أكرم يحيى صالح الحاج استشاري أول أمراض الباطنة والروماتيزم، وأستاذ مساعد بكلية الطب في جامعة صنعاء وجامعة 21 سبتمبر، ومشرف على البورد العربي واليمني في الباطنة والجهاز الهضمي. عضو الجمعية الأوروبية لأمراض الكبد وأبحاثه (EASL)، وعضو الجمعية الآسيوية لأمراض الكبد (APASL)، وعضو الجمعية اليمنية لأمراض الكبد وأبحاثه.'
      },
      focusAreas: {
        en: [
          'Viral and chronic hepatitis, fatty liver, liver cirrhosis, and elevated liver enzymes',
          'Gastrointestinal disorders: gastric ulcers, gastritis, GERD, irritable bowel syndrome (IBS), and colitis',
          'Internal medicine and rheumatology clinical consultations'
        ],
        ar: [
          'أمراض التهابات الكبد الفيروسية والمزمنة، الكبد الدهني، تليف الكبد، وارتفاع إنزيمات الكبد',
          'مشاكل الجهاز الهضمي: قرحة والتهابات المعدة، ارتجاع المريء، القولون العصبي، والتهابات الأمعاء',
          'استشارات أمراض الباطنة والروماتيزم'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'ashjan-al-wazir',
      initials: { en: 'AW', ar: 'أ.و' },
      departmentId: 'hormonal-testing',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Internal Medicine, Endocrinology & Diabetes',
        ar: 'الباطنة العامة والغدد الصماء والسكري'
      },
      name: {
        en: 'Dr. Ashjan Hassan Ali Al-Wazir',
        ar: 'د / أشجان حسن علي الوزير'
      },
      title: {
        en: 'Consultant in Internal Medicine • Arab Board Fellow in Endocrinology & Diabetes',
        ar: 'استشاري أمراض الباطنة العامة والغدد الصماء والسكري • الزمالة العربية'
      },
      shortBio: {
        en: 'Consultant in General Internal Medicine, Endocrinology, and Diabetes holding the Arab Board Fellowship in Endocrinology and Diabetes.',
        ar: 'استشاري أمراض الباطنة العامة والغدد الصماء والسكري، حاصلة على الزمالة العربية في اختصاص الغدد الصماء والسكري.'
      },
      fullBio: {
        en: 'Dr. Ashjan Hassan Ali Al-Wazir is a Consultant in General Internal Medicine, Endocrinology, and Diabetes, holding the Arab Board Fellowship in Endocrinology and Diabetes. She provides specialized clinical care for adult endocrine disorders, thyroid diseases, diabetes management, and hormone replacement therapy.',
        ar: 'د / أشجان حسن علي الوزير استشاري أمراض الباطنة العامة والغدد الصماء والسكري، وحاصلة على الزمالة العربية في اختصاص الغدد الصماء والسكري، وتقدم الرعاية الطبية المتخصصة لحالات الباطنة والغدد الصماء والسكري لدى البالغين.'
      },
      focusAreas: {
        en: [
          'General internal medicine, endocrinology, and diabetes in adults',
          'Thyroid gland diseases and hormonal evaluation',
          'Diabetes management and hormone replacement therapy'
        ],
        ar: [
          'حالات باطنية عامة، وغدد صماء وسكري لدى البالغين',
          'أمراض الغدة الدرقية',
          'علاج السكري، والعلاج ببدائل الهرمونات'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'mohammed-aqlan',
      initials: { en: 'MA', ar: 'م.ع' },
      departmentId: 'hematology',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Pediatrics, Neonatology & Pediatric Hematology',
        ar: 'طب الأطفال وحديثي الولادة وأمراض الدم والأورام'
      },
      name: {
        en: 'Dr. Mohammed Abdo Ali Aqlan',
        ar: 'د / محمد عبده علي عقلان'
      },
      title: {
        en: 'Consultant Pediatrician, Neonatologist & Pediatric Hematologist/Oncologist',
        ar: 'استشاري طب الأطفال وحديثي الولادة وأمراض الدم والأورام لدى الأطفال'
      },
      shortBio: {
        en: 'Consultant in Pediatrics, Neonatology, and Pediatric Hematology & Oncology caring for premature infants, childhood blood disorders, allergies, and pediatric diseases.',
        ar: 'استشاري طب الأطفال وحديثي الولادة، واستشاري أمراض الدم والأورام لدى الأطفال، يتابع حالات الخدج والأطفال الشاملة.'
      },
      fullBio: {
        en: 'Dr. Mohammed Abdo Ali Aqlan is a Consultant in Pediatrics, Neonatology, and Pediatric Hematology and Oncology. He manages premature and newborn follow-up, pediatric anemia and blood disorders, milk allergy and asthma, neurological, gastrointestinal, endocrine and nutritional conditions, pediatric hepatitis, and respiratory or infectious illnesses in children.',
        ar: 'د / محمد عبده علي عقلان استشاري طب الأطفال وحديثي الولادة واستشاري أمراض الدم والأورام لدى الأطفال، يغطي طيفاً واسعاً من حالات الأطفال الخدج وحديثي الولادة وأمراض الدم والمناعة والجهاز العصبي والتنفسي والهضمي.'
      },
      focusAreas: {
        en: [
          'Follow-up of premature infants and newborns',
          'Pediatric hematology, anemia, and childhood oncology',
          'Allergies, immunology, cow\'s milk allergy, and asthma',
          'Pediatric neurological, gastrointestinal, endocrine disorders, and malnutrition',
          'Diagnosis and treatment of hepatitis in children',
          'Management of cerebral atrophy, epilepsy, chest infections, bronchitis, meningitis, and neonatal sepsis'
        ],
        ar: [
          'متابعة حالات الأطفال الخدج وحديثي الولادة',
          'أمراض دم الأطفال والأنيميا والأورام',
          'الحساسية والمناعة وحساسية الألبان والربو',
          'أمراض الجهاز العصبي والهضمي، والغدد الصماء، وسوء التغذية',
          'تشخيص ومعالجة التهاب الكبد عند الأطفال',
          'معالجة أمراض الجهاز العصبي وضمور الدماغ والصرع، والتهابات الصدر والشعب الهوائية والسحايا وإنتان المواليد'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'tahani-al-absi',
      initials: { en: 'TA', ar: 'ت.ع' },
      departmentId: 'histopathology',
      badge: { en: 'Specialist', ar: 'أخصائي' },
      specialization: {
        en: 'General & Laparoscopic Surgery',
        ar: 'جراحة عامة ومناظير'
      },
      name: {
        en: 'Dr. Tahani Amin Abdo Al-Absi',
        ar: 'د / تهاني أمين عبده العبسي'
      },
      title: {
        en: 'Arab Board in General & Laparoscopic Surgery • Assistant Professor (21 September University)',
        ar: 'أخصائي جراحة عامة ومناظير • أستاذ مساعد بجامعة 21 سبتمبر • الزمالة العربية'
      },
      shortBio: {
        en: 'General & Laparoscopic Surgery Specialist, Assistant Professor at the Faculty of Medicine (21 September University), holding the Arab Board in General & Laparoscopic Surgery.',
        ar: 'أخصائي جراحة عامة ومناظير، أستاذ مساعد في كلية الطب بجامعة 21 سبتمبر، وحاصلة على البورد/الزمالة العربية في الجراحة العامة والمناظير.'
      },
      fullBio: {
        en: 'Dr. Tahani Amin Abdo Al-Absi earned her MBBS from Sana\'a University (2009) and holds the Arab Board / Fellowship in General and Laparoscopic Surgery. She is an Assistant Professor at the Faculty of Medicine, 21 September University, specializing in general, laparoscopic, gastrointestinal, colorectal, endocrine, and trauma surgery alongside outpatient laser and minor surgical procedures.',
        ar: 'د / تهاني أمين عبده العبسي حاصلة على بكالوريوس طب عام وجراحة من جامعة صنعاء (2009م) والبورد/الزمالة العربية في الجراحة العامة والمناظير، وعضو هيئة تدريس (أستاذ مساعد) في كلية الطب بجامعة 21 سبتمبر.'
      },
      focusAreas: {
        en: [
          'General surgery, laparoscopic surgery, and gastrointestinal surgery',
          'Colorectal surgery, endocrine surgery (including thyroid), and trauma surgery',
          'Clinic procedures: laser hemorrhoid treatment, sebaceous cyst excision, and pediatric tongue-tie release'
        ],
        ar: [
          'الجراحة العامة، جراحة المناظير، وجراحة الجهاز الهضمي',
          'جراحة القولون والمستقيم، جراحة الغدد الصماء (مثل الغدة الدرقية)، وجراحة الإصابات',
          'إجراءات العيادة: علاج البواسير بالليزر، استئصال الأكياس الدهنية، وعمليات تحرير اللسان المربوط للأطفال'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'ali-al-ashwal',
      initials: { en: 'AA', ar: 'ع.أ' },
      departmentId: 'immunology',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Oncology & Radiation Therapy',
        ar: 'علاج الأورام والعلاج الإشعاعي'
      },
      name: {
        en: 'Dr. Ali Abdullah Al-Ashwal',
        ar: 'د / علي عبدالله الأشول'
      },
      title: {
        en: 'Consultant Oncologist • IAEA Certified • NCI (USA) & Victoria Hospital (Canada) Training',
        ar: 'استشاري علاج الأورام والعلاج الإشعاعي • إجازة IAEA وتدريب NCI ومستشفى الملكة فيكتوريا (كندا)'
      },
      shortBio: {
        en: 'Consultant in Oncology, Radiation Therapy & Early Cancer Detection with certification from the IAEA and clinical/research training at the U.S. National Cancer Institute (NCI) and Victoria Hospital, Canada.',
        ar: 'استشاري علاج الأورام والعلاج بالإشعاع والكشف المبكر للسرطان، حاصل على إجازة الوكالة الدولية للطاقة الذرية (IAEA) وتدريب المعهد القومي الأمريكي للسرطان (NCI) ومستشفى الملكة فيكتوريا بكندا.'
      },
      fullBio: {
        en: 'Dr. Ali Abdullah Al-Ashwal is a Consultant in Oncology and Radiation Therapy holding an MBBS, Fellowship of the College of Physicians and Surgeons in Oncology and Radiotherapy, IAEA certification in oncology, a research training certificate from the U.S. National Cancer Institute (NCI), and clinical training and experience from Victoria Hospital in London, Ontario, Canada.',
        ar: 'د / علي عبدالله الأشول استشاري علاج الأورام والعلاج بالإشعاع والكشف المبكر للسرطان، حاصل على بكالوريوس الطب والجراحة، وزمالة كلية الأطباء والجراحين في علاج الأورام والعلاج بالأشعة، وإجازة في مجال علاج الأورام من الوكالة الدولية للطاقة الذرية (IAEA)، وشهادة تدريب في مجال أبحاث السرطان من المعهد القومي الأمريكي للسرطان (NCI)، وشهادة تدريب وخبرة من مستشفى الملكة فيكتوريا – لندن، أونتاريو، كندا.'
      },
      focusAreas: {
        en: [
          'Diagnosis, follow-up, and treatment of various tumors and cancers',
          'Developing individualized treatment plans tailored to diagnosis and patient health',
          'Specialized radiation therapy and chemotherapy management',
          'Early cancer detection and continuous monitoring throughout treatment phases'
        ],
        ar: [
          'تشخيص ومتابعة وعلاج مختلف أنواع الأورام والسرطانات',
          'وضع الخطط العلاجية المناسبة لكل حالة وفق التشخيص والحالة الصحية للمريض',
          'متخصص في علاج الأورام والعلاج بالأشعة والعلاج الكيميائي',
          'الكشف المبكر عن السرطان والمتابعة المستمرة للحالات خلال مراحل العلاج'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'maher-ghaith',
      initials: { en: 'MG', ar: 'م.غ' },
      departmentId: 'microbiology',
      badge: { en: 'Senior Specialist', ar: 'أخصائي أول' },
      specialization: {
        en: 'Pulmonology, Tuberculosis & Bronchoscopy',
        ar: 'أمراض الصدر والدرن ومناظير الشعب الهوائية'
      },
      name: {
        en: 'Dr. Maher Muneer Ghaith',
        ar: 'د / ماهر منير غيث'
      },
      title: {
        en: 'Senior Specialist in Chest Diseases, Tuberculosis & Bronchoscopy',
        ar: 'أخصائي أول أمراض الصدر والدرن ومناظير الشعب الهوائية'
      },
      shortBio: {
        en: 'Senior Specialist in Pulmonology, Tuberculosis, and Bronchoscopy diagnosing and treating asthma, COPD, chest infections, sleep breathing disorders, and pulmonary function.',
        ar: 'أخصائي أول أمراض الصدر والدرن ومناظير الشعب الهوائية، متخصص في تشخيص وعلاج أمراض الصدر والربو والانسداد الرئوي المزمن ومناظير الشعب الهوائية.'
      },
      fullBio: {
        en: 'Dr. Maher Muneer Ghaith is a Senior Specialist in Chest Diseases, Tuberculosis, and Bronchoscopy. He manages acute and chronic respiratory disorders, asthma and allergies, COPD, diagnostic bronchoscopy, sleep-disordered breathing, post-COVID-19 pulmonary follow-up, and spirometry lung function testing.',
        ar: 'الدكتور ماهر منير غيث أخصائي أول أمراض الصدر والدرن ومناظير الشعب الهوائية، يقدم رعاية تشخيصية وعلاجية متكاملة لأمراض الصدر والجهاز التنفسي ومناظير الشعب الهوائية واضطرابات النوم والتنفس وقياس وظائف الرئة.'
      },
      focusAreas: {
        en: [
          'Diagnosis and treatment of chest and respiratory system diseases',
          'Asthma, allergies, and chronic obstructive pulmonary disease (COPD)',
          'Chest infections and bronchitis',
          'Bronchoscopy procedures',
          'Sleep and breathing disorders',
          'Post-COVID-19 follow-up and pulmonary function testing (Spirometry)'
        ],
        ar: [
          'تشخيص وعلاج أمراض الصدر والجهاز التنفسي',
          'الربو، الحساسية، وأمراض الرئة المزمنة (COPD)',
          'التهابات الصدر والقصبات الهوائية',
          'مناظير الشعب الهوائية',
          'اضطرابات النوم والتنفس',
          'المتابعة بعد الإصابة بكوفيد-19 وقياس وظائف الرئة (Spirometry)'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    }
  ];

  function renderDoctorCard(doc, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    return (
      '<article class="card doctor-card reveal is-visible">' +
        '<div class="doctor-card__avatar">' +
          '<div class="doctor-card__monogram" aria-hidden="true">' + pick(doc.initials, lang) + '</div>' +
          '<span class="badge badge--teal">' + pick(doc.badge, lang) + '</span>' +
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
    var sortSelect = document.getElementById('doctor-sort');
    var resetBtn = document.getElementById('doctor-reset');

    function populateFilters() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;

      if (specSelect) {
        var curSpec = specSelect.value;
        var seenSpecs = {};
        var specOptions = [];
        DOCTORS.forEach(function (doc) {
          var key = doc.specialization.en;
          if (!seenSpecs[key]) {
            seenSpecs[key] = true;
            specOptions.push({ value: key, label: pick(doc.specialization, lang) });
          }
        });
        specSelect.innerHTML = '<option value="">' + (lang === 'ar' ? 'جميع التخصصات' : 'All Specializations') + '</option>' +
          specOptions.map(function (s) {
            return '<option value="' + s.value + '">' + s.label + '</option>';
          }).join('');
        specSelect.value = curSpec;
      }

      if (deptSelect && global.YL_DEPARTMENTS) {
        var curDept = deptSelect.value;
        var activeDepts = {};
        DOCTORS.forEach(function (doc) { activeDepts[doc.departmentId] = true; });
        var depts = global.YL_DEPARTMENTS.filter(function (d) { return activeDepts[d.id]; });
        deptSelect.innerHTML = '<option value="">' + t('doctors.filterDept', lang) + '</option>' +
          depts.map(function (d) {
            return '<option value="' + d.id + '">' + pick(d.name, lang) + '</option>';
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
      var sortVal = sortSelect ? sortSelect.value : 'name';

      var filtered = DOCTORS.filter(function (doc) {
        var specMatch = !specVal || doc.specialization.en === specVal;
        var deptMatch = !deptVal || doc.departmentId === deptVal;
        var fields = [
          pick(doc.name, 'en'),
          pick(doc.name, 'ar'),
          pick(doc.specialization, 'en'),
          pick(doc.specialization, 'ar'),
          pick(doc.title, 'en'),
          pick(doc.title, 'ar'),
          pick(doc.shortBio, lang),
          pick(doc.focusAreas, lang).join(' ')
        ];
        return specMatch && deptMatch && global.YemenLabFilters.matchesQuery(fields, query);
      });

      filtered = global.YemenLabFilters.sortByLocale(filtered, function (item) {
        return sortVal === 'spec' ? pick(item.specialization, lang) : pick(item.name, lang);
      }, lang);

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
    if (sortSelect) sortSelect.addEventListener('change', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (specSelect) specSelect.value = '';
        if (deptSelect) deptSelect.value = '';
        if (sortSelect) sortSelect.value = 'name';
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
              '<div class="doctor-card__monogram" style="background:var(--yl-navy);width:88px;height:88px;font-size:1.75rem;">' + pick(doc.initials, lang) + '</div>' +
              '<div>' +
                '<span class="badge badge--teal" style="margin-bottom:0.5rem;">' + pick(doc.badge, lang) + '</span>' +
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

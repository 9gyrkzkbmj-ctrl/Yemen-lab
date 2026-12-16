/**
 * Yemen Lab — Medical Specialists & Consultants Directory
 */
(function (global) {
  'use strict';

  var DOCTORS = [
    {
      id: 'akram-al-hajj',
      initials: { en: 'AH', ar: 'أ.ح' },
      branchId: 'alzubairi',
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
      branchId: 'alzubairi',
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
      branchId: 'alzubairi',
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
      branchId: 'alzubairi',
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
      branchId: 'alzubairi',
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
      branchId: 'alzubairi',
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
    },
    {
      id: 'amr-al-khurasani',
      initials: { en: 'AK', ar: 'ع.خ' },
      branchId: 'alzubairi',
      departmentId: 'clinical-chemistry',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Psychiatry & Addiction Treatment',
        ar: 'الطب النفسي وعلاج الإدمان'
      },
      name: {
        en: 'Dr. Amr Ahmed Al-Khurasani',
        ar: 'د / عمرو أحمد الخرساني'
      },
      title: {
        en: 'Consultant Psychiatrist • General Director of Al-Ta\'afi Hospital • Head of Psychiatry, Al-Hikma University',
        ar: 'استشاري وأخصائي الطب النفسي وعلاج الإدمان • المدير العام لمستشفى التعافي • رئيس قسم الطب النفسي بجامعة الحكمة'
      },
      shortBio: {
        en: 'Consultant in Psychiatry & Addiction Treatment, General Director of Al-Ta\'afi Hospital, Head of Psychiatry at Al-Hikma University, and Head of the Forensic Psychiatry Committee.',
        ar: 'استشاري وأخصائي الطب النفسي وعلاج الإدمان، المدير العام لمستشفى التعافي، رئيس لجنة الطب النفسي الشرعي، ورئيس قسم الطب النفسي بجامعة الحكمة.'
      },
      fullBio: {
        en: 'Dr. Amr Ahmed Al-Khurasani is a graduate of the Faculty of Medicine & Health Sciences at Sana\'a University. He serves as General Director of Al-Ta\'afi Hospital for Psychiatry and Addiction, Head of the Forensic Psychiatry Committee at the Attorney General\'s Office, Vice President of Al-Ihsan Center, Head of the Psychiatry Department at Al-Hikma University, Vice Head of Psychiatry at 21 September University, and former Medical Director of Al-Amal Psychiatric Hospital and Al-Mustawsaf Al-Awwal.',
        ar: 'الدكتور عمرو أحمد الخرساني خريج كلية الطب والعلوم الصحية بجامعة صنعاء، يشغل منصب المدير العام لمستشفى التعافي للطب النفسي والإدمان، ورئيس لجنة الطب النفسي الشرعي في مكتب النائب العام، ونائب رئيس مركز الإحسان، ورئيس قسم الطب النفسي بجامعة الحكمة، ونائب رئيس قسم الطب النفسي بجامعة 21 سبتمبر، والمدير الطبي السابق لمستشفى الأمل للأمراض النفسية والمستوصف الأول.'
      },
      focusAreas: {
        en: [
          'Diagnosis and treatment of psychiatric and mood disorders (including bipolar, psychotic, and behavioral disorders)',
          'Addiction treatment, substance use disorders, and psychological rehabilitation',
          'Management of sleep disorders and chronic insomnia',
          'Psychological assessment for children and adolescents, plus remote consultations'
        ],
        ar: [
          'تشخيص وعلاج الاضطرابات النفسية واضطرابات المزاج (مثل اضطراب ثنائي القطب والاضطرابات الذهانية والسلوكية)',
          'علاج الإدمان واضطرابات استخدام المواد والتأهيل النفسي',
          'علاج اضطرابات النوم والأرق المزمن',
          'التقييم النفسي للأطفال والمراهقين، والاستشارات النفسية عن بُعد'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'waleed-ghailan',
      initials: { en: 'WG', ar: 'و.غ' },
      branchId: 'alzubairi',
      departmentId: 'histopathology',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'General, Oncologic & Laparoscopic Surgery',
        ar: 'الجراحة العامة وجراحة الأورام والمناظير'
      },
      name: {
        en: 'Dr. Waleed Ghailan',
        ar: 'د / وليد غيلان'
      },
      title: {
        en: 'PhD (Assiut, 2011) • Head of Surgery, UST • Director of Arab Board for General Surgery',
        ar: 'دكتوراه الجراحة العامة (أسيوط) • رئيس قسم الجراحة بجامعة العلوم والتكنولوجيا • مدير البورد العربي للجراحة'
      },
      shortBio: {
        en: 'Consultant in General, Oncologic & Laparoscopic Surgery, Head of Surgery at UST Faculty of Medicine, and Director of the Arab Board for General Surgery at Sana\'a University Hospital.',
        ar: 'استشاري جراحة عامة وجراحة أورام وجراحة مناظير، رئيس قسم الجراحة بجامعة العلوم والتكنولوجيا ومدير البورد العربي للجراحة العامة بمستشفى جامعة صنعاء.'
      },
      fullBio: {
        en: 'Dr. Waleed Ghailan holds a PhD in General Surgery from Assiut University (2011), a Master\'s degree in General Surgery from Ain Shams University (2006), and an MBBS from Sana\'a University (2002). He serves as Head of the Surgery Department at the University of Science and Technology Faculty of Medicine and Director of the Arab Board for General Surgery at Sana\'a University Hospital.',
        ar: 'الدكتور وليد غيلان حاصل على دكتوراه في الجراحة العامة من جامعة أسيوط (2011)، وماجستير في الجراحة العامة من جامعة عين شمس (2006)، وبكالوريوس الطب والجراحة من جامعة صنعاء (2002). يشغل منصب رئيس قسم الجراحة في كلية الطب بجامعة العلوم والتكنولوجيا ومدير البورد العربي للجراحة العامة في مستشفى جامعة صنعاء.'
      },
      focusAreas: {
        en: [
          'General, oncologic, and laparoscopic surgical consultations',
          'Comprehensive surgical diagnosis and integrated operative treatment plans'
        ],
        ar: [
          'الجراحة العامة والمناظير وجراحة الأورام',
          'تقديم الاستشارات الطبية والتشخيص والعلاج المتكامل'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'mohammed-al-dhafri',
      initials: { en: 'MD', ar: 'م.ظ' },
      branchId: 'alsafia',
      departmentId: 'clinical-chemistry',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Hepatology, Gastroenterology & GI Endoscopy',
        ar: 'أمراض الكبد والجهاز الهضمي ومناظير الجهاز الهضمي'
      },
      name: {
        en: 'Dr. Mohammed Al-Dhafri',
        ar: 'د / محمد الظفري'
      },
      title: {
        en: 'PhD & Professor at Faculty of Medicine • Assistant Professor (21 September University)',
        ar: 'دكتوراه وأستاذ في كلية الطب • أستاذ مساعد بكلية الطب بجامعة 21 سبتمبر'
      },
      shortBio: {
        en: 'Consultant in Hepatology, Gastroenterology & GI Endoscopy, PhD and Faculty of Medicine Professor diagnosing H. pylori, ulcers, esophageal disorders, and GI tumors.',
        ar: 'استشاري أمراض الكبد والجهاز الهضمي ومناظير الجهاز الهضمي، حاصل على الدكتوراه وأستاذ بكلية الطب بجامعة 21 سبتمبر.'
      },
      fullBio: {
        en: 'Dr. Mohammed Al-Dhafri is a Consultant in Hepatology, Gastroenterology, and GI Endoscopy holding a PhD and academic professorship, serving as Assistant Professor at the Faculty of Medicine, 21 September University. He offers specialized hepatology, diagnostic endoscopy, and comprehensive internal medicine care.',
        ar: 'الدكتور محمد الظفري استشاري أمراض الكبد والجهاز الهضمي ومناظير الجهاز الهضمي، حاصل على درجة الدكتوراه وأستاذ مساعد في كلية الطب بجامعة 21 سبتمبر، ويقدم رعاية متخصصة في أمراض الكبد والمناظير والطب الباطني.'
      },
      focusAreas: {
        en: [
          'Specialized diagnosis and treatment of liver and gastrointestinal diseases',
          'Diagnostic and therapeutic gastrointestinal endoscopy',
          'H. pylori infection, gastric and duodenal ulcers, esophageal disorders, GI tumors, and IBD',
          'Comprehensive internal medicine consultations'
        ],
        ar: [
          'أمراض الكبد والجهاز الهضمي: تشخيص وعلاج متخصص',
          'مناظير الجهاز الهضمي التشخيصية والعلاجية',
          'حالات جرثومة المعدة، قرح المعدة والاثني عشر، أمراض المريء، أورام الجهاز الهضمي، والتهاب الأمعاء',
          'الطب الباطني: رعاية شاملة لمختلف الحالات الطبية الباطنية'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'kamal-al-suroori',
      initials: { en: 'KS', ar: 'ك.س' },
      branchId: 'alsafia',
      departmentId: 'hematology',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Pediatrics, Neonatology & Premature Care',
        ar: 'طب الأطفال وحديثي الولادة والخدج'
      },
      name: {
        en: 'Dr. Kamal Al-Suroori',
        ar: 'د / كمال السروري'
      },
      title: {
        en: 'Consultant Pediatrician & Neonatologist',
        ar: 'استشاري طب الأطفال وحديثي الولادة والخدج'
      },
      shortBio: {
        en: 'Consultant in Pediatrics, Neonatology & Premature Care specializing in pediatric malnutrition, hematology, congenital urinary/GI anomalies, endocrinology, and pediatric cardiology.',
        ar: 'استشاري طب الأطفال وحديثي الولادة والخدج، متخصص في سوء التغذية وأمراض الدم والتشوهات الخلقية والغدد الصماء وأمراض قلب الأطفال.'
      },
      fullBio: {
        en: 'Dr. Kamal Al-Suroori is a Consultant in Pediatrics, Neonatology, and Premature Care. His clinical focus covers malnutrition, newborn and premature infant care, pediatric blood disorders, circumcision, congenital urinary tract and gastrointestinal anomalies, pediatric endocrinology, and pediatric heart conditions.',
        ar: 'الدكتور كمال السروري استشاري طب الأطفال وحديثي الولادة والخدج، متخصص في سوء التغذية، حديثي الولادة والخدج، أمراض دم الأطفال، ختان الأطفال، تشوهات الجهاز البولي والهضمي، أمراض الغدد الصماء للأطفال، وأمراض قلب الأطفال.'
      },
      focusAreas: {
        en: [
          'Neonatology, premature infants, and newborn clinical care',
          'Pediatric malnutrition and growth disorders',
          'Pediatric hematology and congenital urinary & GI anomalies',
          'Pediatric endocrinology, pediatric cardiology, and circumcision'
        ],
        ar: [
          'حديثي الولادة والخدج ورعاية المواليد',
          'سوء التغذية وأمراض الغدد الصماء للأطفال',
          'أمراض دم الأطفال وتشوهات الجهاز البولي والهضمي',
          'أمراض قلب الأطفال وختان الأطفال'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'amal-al-asouli',
      initials: { en: 'AC', ar: 'آ.ع' },
      branchId: 'alsafia',
      departmentId: 'hormonal-testing',
      badge: { en: 'Senior Consultant', ar: 'استشارية أولى' },
      specialization: {
        en: 'Obstetrics, Gynecology & Infertility',
        ar: 'جراحة النساء والتوليد والعقم'
      },
      name: {
        en: 'Dr. Amal Abdulrahman Al-Asouli',
        ar: 'د / آمال عبدالرحمن العسولي'
      },
      title: {
        en: 'Senior Consultant in Obstetrics, Gynecology & Infertility',
        ar: 'استشارية أولى في أمراض وجراحة النساء والتوليد والعقم'
      },
      shortBio: {
        en: 'Senior Consultant in Obstetrics, Gynecology & Infertility specializing in prenatal/fetal care, high-risk pregnancies, infertility, hormonal disorders, family planning, and ultrasound.',
        ar: 'استشارية أولى في أمراض وجراحة النساء والتوليد والعقم، متخصصة في متابعة الحمل الحرج والولادة والهرمونات وطب الأم والجنين والأشعة التلفزيونية.'
      },
      fullBio: {
        en: 'Dr. Amal Abdulrahman Al-Asouli is a Senior Consultant in Obstetrics, Gynecology, and Infertility, recognized for diagnostic precision and objective clinical care across maternal-fetal medicine, high-risk obstetrics, gynecological urology, reproductive endocrinology, gynecologic oncology, and family planning procedures.',
        ar: 'الدكتورة آمال عبدالرحمن العسولي استشارية أولى في أمراض وجراحة النساء والتوليد والعقم، تتميز بالدقة والموضوعية في التشخيص والعلاج، وتغطي متابعة الحمل والولادة، طب الأم والجنين، جراحة الجهاز البولي النسائية، الغدد الصماء التناسلية، ووسائل تنظيم الأسرة.'
      },
      focusAreas: {
        en: [
          'Pregnancy & delivery follow-up, cesarean sections, gestational diabetes, hypertension & preeclampsia',
          'Infertility treatment, hormonal & menstrual disorders, and reproductive endocrinology',
          'Early detection of fetal anomalies, maternal-fetal medicine, and pelvic ultrasound',
          'Family planning: IUD and contraceptive implant insertion/removal; gynecological urology & oncology'
        ],
        ar: [
          'متابعة الحمل والولادة، القيصريات، تسمم الحمل، وسكر وضغط واضطرابات القلب للحوامل',
          'علاج تأخر الحمل والإنجاب، اضطرابات الهرمونات والدورة الشهرية، والغدد الصماء التناسلية',
          'الكشف المبكر لتشوهات الجنين، طب الأم والجنين، والأشعة التلفزيونية',
          'تركيب وخلع اللولب والغرسات وتنظيم الأسرة، جراحة الجهاز البولي النسائية وأورام النساء'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'mohammed-al-sabbari',
      initials: { en: 'MS', ar: 'م.ص' },
      branchId: 'alsafia',
      departmentId: 'parasitology',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Urology, Kidney Surgery, Andrology & Infertility',
        ar: 'جراحة الكلى والمسالك البولية والذكورة والعقم'
      },
      name: {
        en: 'Dr. Mohammed Al-Sabbari',
        ar: 'د / محمد الصباري'
      },
      title: {
        en: 'Consultant Urologist • Head of Department Staff, Al-Thawra Hospital (Sana\'a)',
        ar: 'استشاري جراحة الكلى والمسالك البولية والذكورة والعقم • رئيس هيئة قسم بمستشفى الثورة بصنعاء'
      },
      shortBio: {
        en: 'Consultant in Urology, Kidney Surgery, Andrology & Infertility and Head of Department Staff at Al-Thawra Hospital in Sana\'a.',
        ar: 'استشاري جراحة الكلى والمسالك البولية والذكورة والعقم، ورئيس هيئة قسم بمستشفى الثورة بصنعاء.'
      },
      fullBio: {
        en: 'Dr. Mohammed Al-Sabbari is a Consultant in Urology, Kidney Surgery, Andrology, and Infertility, serving as Head of Department Staff at Al-Thawra Hospital in Sana\'a. He specializes in urinary tract infections, endoscopic stone lithotripsy and extraction, prostate disorders, male infertility, and varicocele surgery.',
        ar: 'الدكتور محمد الصباري استشاري جراحة الكلى والمسالك البولية والذكورة والعقم، ورئيس هيئة قسم مستشفى الثورة بصنعاء، متخصص في أمراض الكلى والمسالك البولية ومناظير الحصوات والبروستاتا وأمراض الذكورة والعقم.'
      },
      focusAreas: {
        en: [
          'Diagnosis and treatment of kidney diseases and urinary tract infections',
          'Lithotripsy and extraction of kidney, ureter, and bladder stones (including endoscopy)',
          'Prostate disorders and voiding dysfunction',
          'Andrology, male infertility, fertility, and varicocele repair'
        ],
        ar: [
          'تشخيص وعلاج أمراض الكلى والتهابات المسالك البولية',
          'تفتيت واستخراج حصوات الكلى والحالب والمثانة (بما في ذلك المناظير)',
          'علاج مشكلات البروستاتا واضطرابات التبول',
          'أمراض الذكورة والعقم والخصوبة، وإزالة دوالي الخصية'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'fahmiyah',
      initials: { en: 'FT', ar: 'ف.ت' },
      branchId: 'alsafia',
      departmentId: 'hormonal-testing',
      badge: { en: 'Consultant', ar: 'استشارية' },
      specialization: {
        en: 'Obstetrics & Gynecology',
        ar: 'أمراض النساء والتوليد'
      },
      name: {
        en: 'Dr. Fahmiyah Al-Tuwaiti',
        ar: 'د / فهمية التويتي'
      },
      title: {
        en: 'Consultant OB/GYN • Medical Director, Al-Um Specialist Hospital (Sana\'a)',
        ar: 'استشارية نسائية وتوليد • المدير الطبي لمستشفى الأم التخصصي بصنعاء'
      },
      shortBio: {
        en: 'Consultant in Obstetrics & Gynecology, Medical Director at Al-Um Specialist Hospital in Sana\'a, and Sana\'a University Faculty of Medicine graduate with Al-Sabeen Hospital experience.',
        ar: 'استشارية أمراض النساء والتوليد، تشغل منصب المدير الطبي في مستشفى الأم التخصصي بصنعاء، وخريجة كلية الطب بجامعة صنعاء بخبرة مرتبطة بمستشفى السبعين.'
      },
      fullBio: {
        en: 'Dr. Fahmiyah is a Consultant in Obstetrics and Gynecology and Medical Director at Al-Um Specialist Hospital in Sana\'a. A graduate of Sana\'a University Faculty of Medicine with clinical experience linked to Al-Sabeen Hospital, she manages normal and high-risk pregnancies, infertility, recurrent miscarriage, PCOS, and general gynecology.',
        ar: 'الدكتورة فهمية استشارية أمراض النساء والتوليد والمدير الطبي في مستشفى الأم التخصصي بصنعاء، خريجة كلية الطب بجامعة صنعاء ولها خبرة عمل مرتبطة بمستشفى السبعين في صنعاء، وتقدم رعاية متكاملة لصحة المرأة والحمل والخصوبة.'
      },
      focusAreas: {
        en: [
          'Normal and high-risk pregnancy monitoring, periodic checkups, and normal/cesarean deliveries',
          'Infertility evaluation and ovulation induction plans',
          'Recurrent miscarriage: medical & genetic workup and pregnancy stabilization protocols',
          'Menstrual irregularities, PCOS, hormonal imbalance, fibroids, ovarian cysts, and family planning'
        ],
        ar: [
          'متابعة الحمل الطبيعي والحرج والفحوصات الدورية والإشراف على الولادات الطبيعية والقيصرية',
          'تشخيص وعلاج تأخر الإنجاب والعقم وخطط تنشيط التبويض',
          'تقييم الأسباب الطبية والوراثية لحالات الإجهاض المتكرر وبروتوكولات تثبيت الحمل',
          'اضطرابات الدورة الشهرية وتكيس المبايض والخلل الهرموني والأورام الليفية وأكياس المبايض وتنظيم الأسرة'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    },
    {
      id: 'bassam-al-azair',
      initials: { en: 'BA', ar: 'ب.ع' },
      branchId: 'alsafia',
      departmentId: 'clinical-chemistry',
      badge: { en: 'Consultant', ar: 'استشاري' },
      specialization: {
        en: 'Nephrology & Renal Internal Medicine',
        ar: 'أمراض وباطنية الكلى'
      },
      name: {
        en: 'Dr. Bassam Al-Azair',
        ar: 'د / بسام العزير'
      },
      title: {
        en: 'Consultant in Nephrology & Internal Kidney Diseases',
        ar: 'استشاري أمراض وباطنية الكلى'
      },
      shortBio: {
        en: 'Consultant in Nephrology & Renal Internal Medicine managing chronic kidney disease, diabetic nephropathy, hypertension/cardiac renal care, dialysis, and kidney transplant evaluation.',
        ar: 'استشاري أمراض وباطنية الكلى، يتابع حالات أمراض الكلى المزمنة والفشل الكلوي السكري والغسيل الكلوي وزراعة الكلى.'
      },
      fullBio: {
        en: 'Dr. Bassam Al-Azair is a Consultant in Nephrology and Internal Kidney Diseases. His clinical care focuses on chronic kidney disease follow-up, renal management for hypertension and cardiac patients, diabetic nephropathy, dialysis monitoring, autoimmune nephritis, and pre/post-transplant evaluation.',
        ar: 'الدكتور بسام العزير استشاري أمراض وباطنية الكلى، يقدم متابعة تخصصية لأمراض الكلى ومرضى الضغط والقلب والفشل الكلوي السكري وحالات الغسيل الكلوي والتهابات الكلى المناعية وتقييم مرضى زراعة الكلى.'
      },
      focusAreas: {
        en: [
          'Follow-up of acute and chronic kidney diseases',
          'Renal internal medicine for hypertension and cardiac patients',
          'Diabetic kidney failure and autoimmune glomerulonephritis',
          'Dialysis monitoring and kidney transplant patient evaluation'
        ],
        ar: [
          'متابعة أمراض الكلى ومرضى الضغط والقلب',
          'متابعة مرضى الفشل الكلوي السكري',
          'متابعة حالات الغسيل الكلوي والتهابات الكلى المناعية',
          'تقييم ومتابعة مرضى زراعة الكلى'
        ]
      },
      availability: { en: 'By Appointment via Yemen Lab Reception', ar: 'بحجز مسبق عبر استقبال يمن لاب' }
    }
  ];

  var BRANCHES = [
    { id: 'alsafia', label: { en: 'Alsafia Branch', ar: 'فرع الصافية' } },
    { id: 'alzubairi', label: { en: 'Al-Zubairi Branch', ar: 'فرع الزبيري' } }
  ];

  function getBranchLabel(branchId, lang) {
    var b = BRANCHES.find(function (item) { return item.id === branchId; });
    return b ? global.YemenLabI18n.pick(b.label, lang) : '';
  }

  function formatTitleLines(titleText) {
    return String(titleText || '')
      .split(/\s*•\s*/)
      .filter(Boolean)
      .map(function (line) {
        return '<span style="display:block;line-height:1.6;">' + line + '</span>';
      })
      .join('');
  }

  function renderDoctorCard(doc, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    var branchLabel = getBranchLabel(doc.branchId, lang);
    var branchClass = doc.branchId === 'alsafia' ? 'badge--red' : 'badge--teal';
    return (
      '<article class="card doctor-card reveal is-visible">' +
      '<div class="doctor-card__avatar">' +
      '<div class="doctor-card__monogram" aria-hidden="true">' + pick(doc.initials, lang) + '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;justify-content:flex-end;">' +
      '<span class="badge ' + branchClass + '">' + branchLabel + '</span>' +
      '<span class="badge badge--teal">' + pick(doc.badge, lang) + '</span>' +
      '</div>' +
      '</div>' +
      '<div class="doctor-card__body">' +
      '<div class="doctor-card__spec">' + pick(doc.specialization, lang) + '</div>' +
      '<h3 class="card__title">' + pick(doc.name, lang) + '</h3>' +
      '<div class="doctor-card__meta" style="display:flex;flex-direction:column;gap:0.2rem;">' + formatTitleLines(pick(doc.title, lang)) + '</div>' +
      '<p class="card__text">' + pick(doc.shortBio, lang) + '</p>' +
      '<div class="card__footer">' +
      '<a class="btn btn--outline btn--sm" href="doctor-details.html?id=' + encodeURIComponent(doc.id) + '">' +
      t('common.viewProfile', lang) +
      '</a>' +
      '<a class="btn btn--primary btn--sm" href="appointment.html?doctor=' + encodeURIComponent(doc.id) + '&branch=' + encodeURIComponent(doc.branchId) + '">' +
      t('common.bookNow', lang) +
      '</a>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  var homeFeaturedDoctors = null;

  function pickHomeDoctors() {
    if (homeFeaturedDoctors) return homeFeaturedDoctors;
    var pool = DOCTORS.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    homeFeaturedDoctors = pool.slice(0, 3);
    return homeFeaturedDoctors;
  }

  function renderHomeDoctors() {
    var container = document.getElementById('home-doctors-grid');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    container.innerHTML = pickHomeDoctors().map(function (doc) {
      return renderDoctorCard(doc, lang);
    }).join('');
  }

  function initDoctorsDirectory() {
    var grid = document.getElementById('doctors-directory-grid');
    if (!grid) return;

    var searchInput = document.getElementById('doctor-search');
    var branchSelect = document.getElementById('doctor-branch-filter');
    var specSelect = document.getElementById('doctor-spec-filter');
    var deptSelect = document.getElementById('doctor-dept-filter');
    var sortSelect = document.getElementById('doctor-sort');
    var resetBtn = document.getElementById('doctor-reset');

    function populateFilters() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;

      if (branchSelect) {
        var curBranch = branchSelect.value;
        branchSelect.innerHTML = '<option value="">' + (lang === 'ar' ? 'جميع الفروع' : 'All Branches') + '</option>' +
          BRANCHES.map(function (b) {
            return '<option value="' + b.id + '">' + pick(b.label, lang) + '</option>';
          }).join('');
        branchSelect.value = curBranch;
      }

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
      var branchVal = branchSelect ? branchSelect.value : '';
      var specVal = specSelect ? specSelect.value : '';
      var deptVal = deptSelect ? deptSelect.value : '';
      var sortVal = sortSelect ? sortSelect.value : 'name';

      var filtered = DOCTORS.filter(function (doc) {
        var branchMatch = !branchVal || doc.branchId === branchVal;
        var specMatch = !specVal || doc.specialization.en === specVal;
        var deptMatch = !deptVal || doc.departmentId === deptVal;
        var fields = [
          pick(doc.name, 'en'),
          pick(doc.name, 'ar'),
          pick(doc.specialization, 'en'),
          pick(doc.specialization, 'ar'),
          getBranchLabel(doc.branchId, 'en'),
          getBranchLabel(doc.branchId, 'ar'),
          pick(doc.title, 'en'),
          pick(doc.title, 'ar'),
          pick(doc.shortBio, lang),
          pick(doc.focusAreas, lang).join(' ')
        ];
        return branchMatch && specMatch && deptMatch && global.YemenLabFilters.matchesQuery(fields, query);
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
    if (branchSelect) branchSelect.addEventListener('change', render);
    if (specSelect) specSelect.addEventListener('change', render);
    if (deptSelect) deptSelect.addEventListener('change', render);
    if (sortSelect) sortSelect.addEventListener('change', render);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        if (branchSelect) branchSelect.value = '';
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
        '<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:1.25rem;padding-bottom:1.75rem;border-bottom:1px solid var(--yl-border);margin-bottom:1.75rem;">' +
        '<div class="doctor-card__monogram" style="background:var(--yl-navy);width:88px;height:88px;font-size:1.75rem;margin-inline:auto;">' + pick(doc.initials, lang) + '</div>' +
        '<div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;justify-content:center;margin-bottom:0.65rem;">' +
        '<span class="badge ' + (doc.branchId === 'alsafia' ? 'badge--red' : 'badge--teal') + '">' + getBranchLabel(doc.branchId, lang) + '</span>' +
        '<span class="badge badge--teal">' + pick(doc.badge, lang) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:0.25rem;color:var(--yl-navy);font-weight:600;font-size:0.95rem;">' + formatTitleLines(pick(doc.title, lang)) + '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:center;">' +
        '<a class="btn btn--primary" href="appointment.html?doctor=' + encodeURIComponent(doc.id) + '&branch=' + encodeURIComponent(doc.branchId) + '">' + t('doctors.bookWith', lang) + '</a>' +
        '<a class="btn btn--outline" href="doctors.html">' + t('doctors.backToDir', lang) + '</a>' +
        '</div>' +
        '</div>' +
        '<div class="grid grid-2">' +
        '<div>' +
        '<h3 style="margin-bottom:0.75rem;">' + t('doctors.bioTitle', lang) + '</h3>' +
        '<p style="color:var(--yl-muted-dark);margin-bottom:1.5rem;">' + pick(doc.fullBio, lang) + '</p>' +
        '<h3 style="margin-bottom:0.5rem;">' + t('doctors.scheduleTitle', lang) + '</h3>' +
        '<p style="font-weight:700;color:var(--yl-navy);">' + getBranchLabel(doc.branchId, lang) + ' — ' + pick(doc.availability, lang) + '</p>' +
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

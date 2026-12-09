/**
 * Yemen Lab — Individual Laboratory Tests & Preventive Health Packages
 * Prices and turnaround notes are structured placeholders ("Price Upon Inquiry")
 * so no unverified Yemen Lab clinical claims or fees are invented.
 */
(function (global) {
  'use strict';

  var TESTS = [
    {
      id: 'cbc',
      departmentId: 'hematology',
      name: { en: 'Complete Blood Count (CBC)', ar: 'تعداد الدم الكامل (CBC)' },
      purpose: {
        en: 'Evaluates red blood cells, white blood cells, hemoglobin, and platelets for anemia or infection screening.',
        ar: 'يقيم خلايا الدم الحمراء والبيضاء والهيموغلوبين والصفائح الدموية للكشف عن فقر الدم أو الالتهابات.'
      },
      fasting: { en: 'No fasting typically required', ar: 'لا يشترط الصيام عادةً' },
      prep: { en: 'Stay well hydrated; inform the phlebotomist of blood-thinning medications.', ar: 'يُفضل شرب الماء بشكل جيد وإبلاغ الفريق بأي أدوية مسيلة للدم.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'coagulation-panel',
      departmentId: 'hematology',
      name: { en: 'Coagulation Profile (PT / APTT / INR)', ar: 'ملف تجلط الدم (PT / APTT / INR)' },
      purpose: {
        en: 'Assesses blood clotting pathways before procedures or during anticoagulant monitoring.',
        ar: 'يقيم مسارات تخثر الدم قبل الإجراءات الجراحية أو لمتابعة أدوية السيولة.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Note current anticoagulant dosage when registering.', ar: 'يرجى ذكر جرعة أدوية السيولة الحالية عند التسجيل.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'ferritin-iron',
      departmentId: 'hematology',
      name: { en: 'Serum Ferritin & Iron Studies', ar: 'مخزون الحديد والفيريتين' },
      purpose: {
        en: 'Measures stored iron reserves and circulating iron to evaluate fatigue or iron deficiency.',
        ar: 'يقيس مخزون الحديد في الجسم والحديد الحر لتقييم الإرهاق أو نقص الحديد.'
      },
      fasting: { en: 'Morning sample often preferred', ar: 'يُفضل أخذ العينة صباحاً' },
      prep: { en: 'Avoid iron supplements for 24 hours if advised by your physician.', ar: 'تجنب مكملات الحديد لمدة 24 ساعة إذا نصح الطبيب بذلك.' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' }
    },
    {
      id: 'lipid-profile',
      departmentId: 'clinical-chemistry',
      name: { en: 'Comprehensive Lipid Profile', ar: 'فحص الدهون والكوليسترول الشامل' },
      purpose: {
        en: 'Checks Total Cholesterol, HDL, LDL, and Triglycerides for cardiovascular risk assessment.',
        ar: 'يفحص الكوليسترول الكلي والنافع والضار والدهون الثلاثية لتقييم صحة القلب والشرايين.'
      },
      fasting: { en: '9–12 hours fasting recommended (water permitted)', ar: 'ينصح بالصيام 9–12 ساعة (مع السماح بشرب الماء)' },
      prep: { en: 'Avoid heavy fatty meals the evening before collection.', ar: 'تجنب الوجبات الدسمة في المساء السابق للسحب.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'hba1c',
      departmentId: 'clinical-chemistry',
      name: { en: 'HbA1c (Glycated Hemoglobin)', ar: 'السكر التراكمي (HbA1c)' },
      purpose: {
        en: 'Reflects average blood sugar control over approximately the past 2–3 months.',
        ar: 'يعكس متوسط مستوى السكر في الدم خلال الشهرين إلى الثلاثة أشهر الماضية.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Can be drawn at any time of day.', ar: 'يمكن سحب العينة في أي وقت من اليوم.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'liver-panel',
      departmentId: 'clinical-chemistry',
      name: { en: 'Liver Function Panel (ALT, AST, Bilirubin)', ar: 'تحليل وظائف الكبد الشامل' },
      purpose: {
        en: 'Evaluates liver enzymes, bilirubin, and protein synthesis.',
        ar: 'يقيم إنزيمات الكبد والبيليروبين وإنتاج البروتينات.'
      },
      fasting: { en: '8–10 hours fasting may be requested', ar: 'قد يُطلب الصيام لمدة 8–10 ساعات' },
      prep: { en: 'Inform staff of regular medications or herbal supplements.', ar: 'أبلغ المختبر بالأدوية أو المكملات المستخدمة بانتظام.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'kidney-panel',
      departmentId: 'clinical-chemistry',
      name: { en: 'Kidney Function Panel (Creatinine, Urea, Electrolytes)', ar: 'تحليل وظائف الكلى والأملاح' },
      purpose: {
        en: 'Monitors renal filtration health and serum electrolyte balance.',
        ar: 'يراقب كفاءة ترشيح الكلى وتوازن الأملاح والمعادن في الدم.'
      },
      fasting: { en: 'No strict fasting required', ar: 'لا يشترط صياماً صارماً' },
      prep: { en: 'Maintain normal hydration prior to testing.', ar: 'حافظ على شرب الماء بشكل طبيعي قبل الفحص.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'thyroid-panel',
      departmentId: 'hormonal-testing',
      name: { en: 'Thyroid Profile (TSH, Free T3, Free T4)', ar: 'تحليل الغدة الدرقية (TSH, FT3, FT4)' },
      purpose: {
        en: 'Assesses thyroid gland activity, metabolism, and hormone balance.',
        ar: 'يقيم نشاط الغدة الدرقية ومعدل الأيض وتوازن الهرمونات.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'If taking thyroid medication, ask your doctor whether to draw before your morning dose.', ar: 'إذا كنت تتناول دواء للغدة، استشر طبيبك حول السحب قبل الجرعة الصباحية.' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' }
    },
    {
      id: 'vitamin-d',
      departmentId: 'immunology',
      name: { en: '25-OH Vitamin D Assay', ar: 'فحص فيتامين د (25-OH Vitamin D)' },
      purpose: {
        en: 'Screens Vitamin D levels important for bone strength, calcium absorption, and immunity.',
        ar: 'يقيس مستوى فيتامين د المهم لصحة العظام وامتصاص الكالسيوم والمناعة.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Standard venous blood sample.', ar: 'عينة دم وريدية اعتيادية.' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' }
    },
    {
      id: 'crp-hs',
      departmentId: 'immunology',
      name: { en: 'High-Sensitivity C-Reactive Protein (hs-CRP)', ar: 'بروتين سي التفاعلي عالي الحساسية (hs-CRP)' },
      purpose: {
        en: 'Detects low-grade systemic inflammation and complements cardiovascular evaluation.',
        ar: 'يكشف عن الالتهابات الجهازية الدقيقة ويدعم تقييم صحة القلب.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Note any recent acute cold or infection.', ar: 'يفضل الإبلاغ عن أي عدوى أو زكام حديث.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'urine-culture',
      departmentId: 'microbiology',
      name: { en: 'Urine Culture & Sensitivity', ar: 'مزرعة البول واختبار الحساسية' },
      purpose: {
        en: 'Identifies urinary tract bacterial pathogens and targeted antibiotic sensitivity.',
        ar: 'يحدد البكتيريا المسببة لالتهاب المسالك البولية والمضادات الحيوية المناسبة لها.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Collect clean-catch midstream specimen in a sterile container before starting antibiotics if possible.', ar: 'تُجمع عينة منتصف التبول في عبوة معقمة قبل بدء المضادات الحيوية إن أمكن.' },
      turnaround: { en: '48–72 hours (Placeholder)', ar: '48–72 ساعة (تقديري)' }
    },
    {
      id: 'pcr-viral-panel',
      departmentId: 'molecular-diagnostics',
      name: { en: 'Real-Time PCR Molecular Screening', ar: 'فحص التشخيص الجزيئي (Real-Time PCR)' },
      purpose: {
        en: 'Highly sensitive nucleic acid detection for targeted infectious or viral load assays.',
        ar: 'كشف فائق الحساسية للأحماض النووية في فحوصات الفيروسات والأحمال الفيروسية.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Confirm required specimen type with our molecular reception desk.', ar: 'يرجى تأكيد نوع العينة المطلوبة مع مكتب استقبال التشخيص الجزيئي.' },
      turnaround: { en: '24–48 hours (Placeholder)', ar: '24–48 ساعة (تقديري)' }
    },
    {
      id: 'stool-analysis',
      departmentId: 'parasitology',
      name: { en: 'Complete Stool Examination', ar: 'تحليل البراز الكامل' },
      purpose: {
        en: 'Microscopic screening for intestinal parasites, digestive markers, and cellular findings.',
        ar: 'فحص مجهري للطفيليات المعوية ومؤشرات الهضم والخلايا.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Deliver fresh sample in a clean leak-proof lab container promptly.', ar: 'تسليم العينة طازجة في عبوة مخبرية نظيفة ومحكمة في أقرب وقت.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'h-pylori-antigen',
      departmentId: 'parasitology',
      name: { en: 'H. pylori Stool Antigen Test', ar: 'فحص مستضد جرثومة المعدة في البراز' },
      purpose: {
        en: 'Non-invasive detection of active Helicobacter pylori antigen.',
        ar: 'كشف غير جراحي عن مستضد جرثومة المعدة النشطة.'
      },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Ask your physician before testing if recently using PPIs or antibiotics.', ar: 'استشر طبيبك إذا كنت قد استخدمت مثبطات الحموضة أو المضادات الحيوية مؤخراً.' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' }
    },
    {
      id: 'histopath-biopsy',
      departmentId: 'histopathology',
      name: { en: 'Tissue Biopsy Histopathology', ar: 'فحص الأنسجة والخزعات المرضية' },
      purpose: {
        en: 'Microscopic diagnostic evaluation of submitted tissue biopsies.',
        ar: 'تقييم تشخيصي مجهري لعينات الخزعات النسيجية المرسلة للمختبر.'
      },
      fasting: { en: 'N/A (Submitted by clinic)', ar: 'لا ينطبق (تُرسل من العيادة)' },
      prep: { en: 'Requires clinical request form and properly labeled formalin container.', ar: 'يتطلب نموذج طلب طبي وعبوة مثبتة بالفورمالين مع بيانات المريض كاملة.' },
      turnaround: { en: '3–5 working days (Placeholder)', ar: '3–5 أيام عمل (تقديري)' }
    }
  ];

  var PACKAGE_CATEGORIES = [
    { id: 'general-health', label: { en: 'General Health Checkup', ar: 'الفحص الصحي العام' } },
    { id: 'complete-body', label: { en: 'Complete Body Checkup', ar: 'الفحص الشامل للجسم' } },
    { id: 'mens-health', label: { en: 'Men\'s Health', ar: 'صحة الرجل' } },
    { id: 'womens-health', label: { en: 'Women\'s Health', ar: 'صحة المرأة' } },
    { id: 'childrens-health', label: { en: 'Children\'s Health', ar: 'صحة الطفل' } },
    { id: 'diabetes-screening', label: { en: 'Diabetes Screening', ar: 'فحص السكري' } },
    { id: 'heart-health', label: { en: 'Heart Health', ar: 'صحة القلب' } },
    { id: 'vitamin-mineral', label: { en: 'Vitamin & Mineral Checkup', ar: 'فحص الفيتامينات والمعادن' } },
    { id: 'senior-health', label: { en: 'Senior Health', ar: 'صحة كبار السن' } }
  ];

  var PACKAGES = [
    {
      id: 'general-wellness-panel',
      categoryId: 'general-health',
      featured: true,
      name: { en: 'Essential Family Wellness Panel', ar: 'باقة الاطمئنان الصحي الأساسية' },
      desc: {
        en: 'Core annual baseline screening covering blood counts, glucose, lipid profile, liver, and kidney markers.',
        ar: 'فحص دوري أساسي يغطي تعداد الدم، السكر، الدهون، ووظائف الكبد والكلى.'
      },
      includedTests: {
        en: ['Complete Blood Count (CBC)', 'Fasting Blood Glucose', 'Lipid Profile', 'Liver & Kidney Function Markers', 'Complete Urine Analysis'],
        ar: ['تعداد الدم الكامل (CBC)', 'سكر الدم الصائم', 'ملف الدهون', 'وظائف الكبد والكلى', 'تحليل البول الكامل']
      },
      fasting: { en: '8–10 hours overnight fasting', ar: 'صيام ليلي من 8 إلى 10 ساعات' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Demo Panel', ar: 'باقة نموذجية' }
    },
    {
      id: 'complete-body-panel',
      categoryId: 'complete-body',
      featured: true,
      name: { en: 'Comprehensive Whole-Body Checkup', ar: 'باقة الفحص الشامل المتكامل' },
      desc: {
        en: 'Broad multi-system evaluation combining hematology, metabolic, thyroid, vitamin D, and iron reserves.',
        ar: 'تقييم شامل لأجهزة الجسم يجمع تحاليل الدم والأيض والغدة الدرقية وفيتامين د ومخزون الحديد.'
      },
      includedTests: {
        en: ['CBC + ESR', 'HbA1c & Fasting Glucose', 'Full Lipid, Liver & Kidney Panels', 'Thyroid Panel (TSH, FT4)', 'Vitamin D, B12 & Ferritin'],
        ar: ['CBC وسرعة الترسيب', 'السكر التراكمي والصائم', 'الدهون والكبد والكلى الشامل', 'الغدة الدرقية (TSH, FT4)', 'فيتامين د وB12 والفيريتين']
      },
      fasting: { en: '9–12 hours fasting recommended', ar: 'ينصح بالصيام 9–12 ساعة' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Popular Choice', ar: 'الأكثر طلباً' }
    },
    {
      id: 'mens-health-panel',
      categoryId: 'mens-health',
      featured: false,
      name: { en: 'Men\'s Preventive Health Panel', ar: 'باقة صحة الرجل الوقائية' },
      desc: {
        en: 'Focused screening for men covering metabolic cardiovascular risks, thyroid balance, and energy markers.',
        ar: 'فحص مخصص للرجل يغطي مؤشرات القلب والأيض وتوازن الغدة الدرقية ومستويات الطاقة.'
      },
      includedTests: {
        en: ['CBC & Iron Studies', 'Lipid Profile & HbA1c', 'Liver & Kidney Function', 'TSH & Vitamin D', 'Age-appropriate Men\'s Screening Markers'],
        ar: ['CBC ومؤشرات الحديد', 'الدهون والسكر التراكمي', 'وظائف الكبد والكلى', 'الغدة الدرقية وفيتامين د', 'مؤشرات وقائية مخصصة حسب العمر']
      },
      fasting: { en: '9–12 hours fasting', ar: 'صيام 9–12 ساعة' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'womens-health-panel',
      categoryId: 'womens-health',
      featured: true,
      name: { en: 'Women\'s Vitality & Balance Panel', ar: 'باقة صحة وتوازن المرأة' },
      desc: {
        en: 'Tailored evaluation of anemia, thyroid balance, Vitamin D, calcium, and metabolic wellness for women.',
        ar: 'تقييم مخصص للمرأة يشمل فقر الدم والغدة الدرقية وفيتامين د والكالسيوم وصحة الأيض.'
      },
      includedTests: {
        en: ['CBC & Ferritin', 'Thyroid Panel (TSH, FT3, FT4)', 'Vitamin D & Vitamin B12', 'Calcium & Phosphorus', 'Glucose & Lipid Screen'],
        ar: ['CBC والفيريتين', 'الغدة الدرقية (TSH, FT3, FT4)', 'فيتامين د وفيتامين B12', 'الكالسيوم والفوسفور', 'فحص السكر والدهون']
      },
      fasting: { en: '8–10 hours fasting', ar: 'صيام 8–10 ساعات' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Family Favorite', ar: 'مفضلة للعائلة' }
    },
    {
      id: 'childrens-health-panel',
      categoryId: 'childrens-health',
      featured: false,
      name: { en: 'Children\'s Growth & Immunity Checkup', ar: 'باقة نمو ومناعة الطفل' },
      desc: {
        en: 'Gentle pediatric screening for blood health, iron stores, Vitamin D, and routine parasitic/urine check.',
        ar: 'فحص لطيف للأطفال يتابع صحة الدم ومخزون الحديد وفيتامين د والفحص الروتيني.'
      },
      includedTests: {
        en: ['Complete Blood Count (CBC)', 'Serum Ferritin & Iron', 'Vitamin D & Calcium', 'Complete Urine & Stool Screening'],
        ar: ['تعداد الدم الكامل (CBC)', 'الفيريتين والحديد', 'فيتامين د والكالسيوم', 'تحليل البول والبراز الروتيني']
      },
      fasting: { en: 'No fasting required for children', ar: 'لا يشترط الصيام للأطفال' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'diabetes-screening-panel',
      categoryId: 'diabetes-screening',
      featured: false,
      name: { en: 'Diabetes & Metabolic Control Panel', ar: 'باقة فحص ومتابعة السكري' },
      desc: {
        en: 'Assesses short-term and 3-month blood sugar control alongside kidney protection and lipid status.',
        ar: 'تقييم سكر الدم اللحظي والتراكمي مع متابعة حماية الكلى ومستوى الدهون.'
      },
      includedTests: {
        en: ['Fasting Blood Glucose', 'HbA1c (3-Month Average)', 'Urine Microalbumin & Creatinine', 'Comprehensive Lipid Profile'],
        ar: ['سكر الدم الصائم', 'السكر التراكمي (HbA1c)', 'زلال البول الدقيق ووظائف الكلى', 'ملف الدهون الشامل']
      },
      fasting: { en: '8–10 hours fasting', ar: 'صيام 8–10 ساعات' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'heart-health-panel',
      categoryId: 'heart-health',
      featured: false,
      name: { en: 'Cardiovascular Wellness Panel', ar: 'باقة صحة القلب والشرايين' },
      desc: {
        en: 'Evaluates lipid fractions, vascular inflammation (hs-CRP), glycemic load, and electrolyte balance.',
        ar: 'تقيس مؤشرات الدهون والالتهاب الوعائي (hs-CRP) ومعدل السكر وتوازن الأملاح.'
      },
      includedTests: {
        en: ['Complete Lipid Profile', 'High-Sensitivity CRP (hs-CRP)', 'HbA1c & Fasting Glucose', 'Electrolytes & Renal Panel'],
        ar: ['ملف الدهون الشامل', 'بروتين الالتهاب hs-CRP', 'السكر التراكمي والصائم', 'الأملاح ووظائف الكلى']
      },
      fasting: { en: '9–12 hours fasting', ar: 'صيام 9–12 ساعة' },
      turnaround: { en: 'Same day (Placeholder)', ar: 'نفس اليوم (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'vitamin-mineral-panel',
      categoryId: 'vitamin-mineral',
      featured: false,
      name: { en: 'Essential Vitamins & Minerals Checkup', ar: 'باقة الفيتامينات والمعادن الأساسية' },
      desc: {
        en: 'Pinpoints nutritional deficiencies behind fatigue, hair thinning, or lowered immunity.',
        ar: 'تكشف عن نقص الفيتامينات والمعادن المرتبط بالإرهاق أو ضعف المناعة.'
      },
      includedTests: {
        en: ['Vitamin D (25-OH)', 'Vitamin B12', 'Ferritin & Serum Iron', 'Calcium, Magnesium & Zinc'],
        ar: ['فيتامين د (25-OH)', 'فيتامين B12', 'الفيريتين والحديد', 'الكالسيوم والمغنيسيوم والزنك']
      },
      fasting: { en: 'Morning sample recommended', ar: 'يفضل السحب في الفترة الصباحية' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'senior-health-panel',
      categoryId: 'senior-health',
      featured: false,
      name: { en: 'Senior Care & Home Monitoring Panel', ar: 'باقة رعاية كبار السن' },
      desc: {
        en: 'Designed for older adults with seamless optional home sample collection and comprehensive organ review.',
        ar: 'مصممة لكبار السن مع خيار السحب المنزلي المريح ومراجعة شاملة لوظائف الجسم الحيوية.'
      },
      includedTests: {
        en: ['CBC & Ferritin', 'Kidney, Liver & Electrolytes', 'HbA1c & Lipid Profile', 'Thyroid TSH & Vitamin D'],
        ar: ['CBC والفيريتين', 'الكلى والكبد والأملاح', 'السكر التراكمي والدهون', 'الغدة الدرقية وفيتامين د']
      },
      fasting: { en: '8–10 hours fasting (Home collection available)', ar: 'صيام 8–10 ساعات (يتوفر السحب المنزلي)' },
      turnaround: { en: 'Within 24 hours (Placeholder)', ar: 'خلال 24 ساعة (تقديري)' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Home Visit Ready', ar: 'متاح بالسحب المنزلي' }
    }
  ];

  function getDeptName(deptId, lang) {
    var dept = (global.YL_DEPARTMENTS || []).find(function (d) { return d.id === deptId; });
    return dept ? global.YemenLabI18n.pick(dept.name, lang) : deptId;
  }

  function getCategoryName(catId, lang) {
    var cat = PACKAGE_CATEGORIES.find(function (c) { return c.id === catId; });
    return cat ? global.YemenLabI18n.pick(cat.label, lang) : catId;
  }

  function renderPackageCard(pkg, lang) {
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    var tests = pick(pkg.includedTests, lang).slice(0, 4);
    var testsHtml = tests.map(function (item) {
      return '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + item + '</span></li>';
    }).join('');

    return (
      '<article class="card package-card' + (pkg.featured ? ' package-card--featured' : '') + ' reveal is-visible">' +
        '<div class="package-card__top">' +
          '<span class="badge badge--teal">' + getCategoryName(pkg.categoryId, lang) + '</span>' +
          (pkg.discountBadge ? '<span class="badge badge--red">' + pick(pkg.discountBadge, lang) + '</span>' : '') +
        '</div>' +
        '<h3 class="card__title">' + pick(pkg.name, lang) + '</h3>' +
        '<p class="card__text">' + pick(pkg.desc, lang) + '</p>' +
        '<ul class="package-card__tests">' + testsHtml + '</ul>' +
        '<div class="package-card__pricing">' +
          '<span class="price-current">' + pick(pkg.priceLabel, lang) + '</span>' +
          '<span class="badge badge--green">' + pick(pkg.turnaround, lang) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.6rem;">' +
          '<a class="btn btn--outline btn--sm" href="package-details.html?id=' + encodeURIComponent(pkg.id) + '">' + t('common.viewDetails', lang) + '</a>' +
          '<a class="btn btn--primary btn--sm" href="appointment.html?package=' + encodeURIComponent(pkg.id) + '">' + t('common.bookPackage', lang) + '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomePackages() {
    var container = document.getElementById('home-packages-grid');
    if (!container) return;
    var lang = global.YemenLabI18n.getLang();
    var featured = PACKAGES.filter(function (p) { return p.featured; }).slice(0, 3);
    container.innerHTML = featured.map(function (pkg) {
      return renderPackageCard(pkg, lang);
    }).join('');
  }

  function openTestModal(testId) {
    var test = TESTS.find(function (item) { return item.id === testId; });
    if (!test || !global.YemenLabModal) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;

    var html =
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
        '<span class="badge badge--teal" style="align-self:flex-start;">' + getDeptName(test.departmentId, lang) + '</span>' +
        '<div><strong>' + t('packages.purposeLabel', lang) + ':</strong><p style="color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(test.purpose, lang) + '</p></div>' +
        '<div class="grid grid-2" style="gap:0.9rem;">' +
          '<div style="background:var(--yl-bg-soft);padding:0.9rem;border-radius:10px;"><strong>' + t('packages.fastingLabel', lang) + '</strong><p style="font-size:0.9rem;color:var(--yl-muted-dark);margin-top:0.2rem;">' + pick(test.fasting, lang) + '</p></div>' +
          '<div style="background:var(--yl-bg-soft);padding:0.9rem;border-radius:10px;"><strong>' + t('packages.turnaroundLabel', lang) + '</strong><p style="font-size:0.9rem;color:var(--yl-muted-dark);margin-top:0.2rem;">' + pick(test.turnaround, lang) + '</p></div>' +
        '</div>' +
        '<div><strong>' + t('packages.prepLabel', lang) + ':</strong><p style="color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(test.prep, lang) + '</p></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;align-items:center;padding-top:1rem;border-top:1px solid var(--yl-border);">' +
          '<span class="badge badge--red-soft">' + t('common.priceInquiry', lang) + '</span>' +
          '<a class="btn btn--primary" href="appointment.html?test=' + encodeURIComponent(test.id) + '">' + t('common.bookNow', lang) + '</a>' +
        '</div>' +
      '</div>';

    global.YemenLabModal.open(pick(test.name, lang), html);
  }

  function initPackagesPage() {
    var testsGrid = document.getElementById('tests-grid');
    var packagesGrid = document.getElementById('packages-grid');
    if (!testsGrid && !packagesGrid) return;

    var tabButtons = document.querySelectorAll('[data-tab-target]');
    var tabPanels = document.querySelectorAll('[data-tab-panel]');
    function activateTab(target) {
      tabButtons.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-tab-target') === target); });
      tabPanels.forEach(function (p) {
        p.hidden = p.getAttribute('data-tab-panel') !== target;
      });
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(btn.getAttribute('data-tab-target'));
      });
    });

    if (global.location.hash === '#tests') {
      activateTab('tests');
    }

    var testSearch = document.getElementById('test-search');
    var testDept = document.getElementById('test-dept-filter');
    var testSort = document.getElementById('test-sort');

    var pkgSearch = document.getElementById('package-search');
    var pkgCat = document.getElementById('package-cat-filter');
    var pkgSort = document.getElementById('package-sort');

    function populateSelects() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;

      if (testDept && global.YL_DEPARTMENTS) {
        var curDept = testDept.value;
        testDept.innerHTML = '<option value="">' + t('doctors.filterDept', lang) + '</option>' +
          global.YL_DEPARTMENTS.map(function (d) {
            return '<option value="' + d.id + '">' + pick(d.name, lang) + '</option>';
          }).join('');
        testDept.value = curDept;
      }

      if (pkgCat) {
        var curCat = pkgCat.value;
        pkgCat.innerHTML = '<option value="">' + t('common.all', lang) + '</option>' +
          PACKAGE_CATEGORIES.map(function (c) {
            return '<option value="' + c.id + '">' + pick(c.label, lang) + '</option>';
          }).join('');
        pkgCat.value = curCat;
      }
    }

    function renderTests() {
      if (!testsGrid) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var q = testSearch ? testSearch.value : '';
      var deptVal = testDept ? testDept.value : '';
      var sortVal = testSort ? testSort.value : 'name';

      var filtered = TESTS.filter(function (test) {
        var deptMatch = !deptVal || test.departmentId === deptVal;
        var fields = [pick(test.name, 'en'), pick(test.name, 'ar'), pick(test.purpose, lang), getDeptName(test.departmentId, lang)];
        return deptMatch && global.YemenLabFilters.matchesQuery(fields, q);
      });

      filtered = global.YemenLabFilters.sortByLocale(filtered, function (item) {
        return sortVal === 'dept' ? getDeptName(item.departmentId, lang) : pick(item.name, lang);
      }, lang);

      if (!filtered.length) {
        testsGrid.innerHTML = '<div class="empty-state"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      testsGrid.innerHTML = filtered.map(function (test) {
        return (
          '<article class="card reveal is-visible">' +
            '<span class="badge badge--teal" style="align-self:flex-start;margin-bottom:0.75rem;">' + getDeptName(test.departmentId, lang) + '</span>' +
            '<h3 class="card__title">' + pick(test.name, lang) + '</h3>' +
            '<p class="card__text">' + pick(test.purpose, lang) + '</p>' +
            '<p style="font-size:0.85rem;color:var(--yl-muted-dark);margin-top:0.75rem;"><strong>' + t('packages.fastingLabel', lang) + ':</strong> ' + pick(test.fasting, lang) + '</p>' +
            '<div class="card__footer">' +
              '<span class="badge badge--red-soft">' + t('common.priceInquiry', lang) + '</span>' +
              '<button type="button" class="btn btn--outline btn--sm" data-open-test="' + test.id + '">' + t('common.viewDetails', lang) + '</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    function renderPackages() {
      if (!packagesGrid) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var q = pkgSearch ? pkgSearch.value : '';
      var catVal = pkgCat ? pkgCat.value : '';
      var sortVal = pkgSort ? pkgSort.value : 'name';

      var filtered = PACKAGES.filter(function (pkg) {
        var catMatch = !catVal || pkg.categoryId === catVal;
        var fields = [pick(pkg.name, 'en'), pick(pkg.name, 'ar'), pick(pkg.desc, lang), getCategoryName(pkg.categoryId, lang)];
        return catMatch && global.YemenLabFilters.matchesQuery(fields, q);
      });

      filtered = global.YemenLabFilters.sortByLocale(filtered, function (item) {
        return sortVal === 'category' ? getCategoryName(item.categoryId, lang) : pick(item.name, lang);
      }, lang);

      if (!filtered.length) {
        packagesGrid.innerHTML = '<div class="empty-state"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      packagesGrid.innerHTML = filtered.map(function (pkg) {
        return renderPackageCard(pkg, lang);
      }).join('');
    }

    if (testsGrid) {
      testsGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-open-test]');
        if (btn) openTestModal(btn.getAttribute('data-open-test'));
      });
    }

    [testSearch, testDept, testSort].forEach(function (el) {
      if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', renderTests);
    });
    [pkgSearch, pkgCat, pkgSort].forEach(function (el) {
      if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', renderPackages);
    });

    document.addEventListener('yl:langchange', function () {
      populateSelects();
      renderTests();
      renderPackages();
    });

    populateSelects();
    renderTests();
    renderPackages();
  }

  function initPackageDetails() {
    var target = document.getElementById('package-detail-view');
    if (!target) return;

    function render() {
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var params = new URLSearchParams(global.location.search);
      var id = params.get('id') || PACKAGES[0].id;
      var foundPkg = PACKAGES.find(function (p) { return p.id === id; });
      if (!foundPkg) {
        global.YemenLabFilters.renderNotFound(target, 'packages.html', 'notfound.packages', ['pkg-breadcrumb-name', 'pkg-hero-title', 'pkg-hero-desc']);
        return;
      }
      var pkg = foundPkg;

      var bc = document.getElementById('pkg-breadcrumb-name');
      if (bc) bc.textContent = pick(pkg.name, lang);
      var hTitle = document.getElementById('pkg-hero-title');
      if (hTitle) hTitle.textContent = pick(pkg.name, lang);
      var hDesc = document.getElementById('pkg-hero-desc');
      if (hDesc) hDesc.textContent = getCategoryName(pkg.categoryId, lang);

      var testsHtml = pick(pkg.includedTests, lang).map(function (item) {
        return '<li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>' + item + '</span></li>';
      }).join('');

      target.innerHTML =
        '<div class="split-layout">' +
          '<div class="card" style="padding:clamp(1.75rem,3.5vw,2.5rem);">' +
            '<div class="package-card__top">' +
              '<span class="badge badge--teal">' + getCategoryName(pkg.categoryId, lang) + '</span>' +
              (pkg.discountBadge ? '<span class="badge badge--red">' + pick(pkg.discountBadge, lang) + '</span>' : '') +
            '</div>' +
            '<h2 style="font-size:clamp(1.5rem,2.6vw,2rem);margin-bottom:0.85rem;">' + pick(pkg.name, lang) + '</h2>' +
            '<p style="color:var(--yl-muted-dark);margin-bottom:1.5rem;">' + pick(pkg.desc, lang) + '</p>' +
            '<h3 style="font-size:1.15rem;margin-bottom:0.75rem;">' + t('packages.includedTests', lang) + '</h3>' +
            '<ul class="package-card__tests" style="margin-bottom:1.5rem;">' + testsHtml + '</ul>' +
            '<div class="grid grid-2" style="gap:0.9rem;margin-bottom:1.5rem;">' +
              '<div style="background:var(--yl-bg-soft);padding:1rem;border-radius:10px;"><strong>' + t('packages.fastingLabel', lang) + '</strong><p style="font-size:0.9rem;color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(pkg.fasting, lang) + '</p></div>' +
              '<div style="background:var(--yl-bg-soft);padding:1rem;border-radius:10px;"><strong>' + t('packages.turnaroundLabel', lang) + '</strong><p style="font-size:0.9rem;color:var(--yl-muted-dark);margin-top:0.25rem;">' + pick(pkg.turnaround, lang) + '</p></div>' +
            '</div>' +
            '<div class="package-card__pricing">' +
              '<span class="price-current">' + pick(pkg.priceLabel, lang) + '</span>' +
              '<a class="btn btn--primary" href="appointment.html?package=' + encodeURIComponent(pkg.id) + '">' + t('common.bookPackage', lang) + '</a>' +
            '</div>' +
            '<a class="btn btn--outline btn--sm" style="align-self:flex-start;" href="packages.html">' + t('packages.backToPackages', lang) + '</a>' +
          '</div>' +
          '<div class="media-frame media-frame--tall">' +
            '<img src="assets/images/preventive-care.jpg" alt="' + pick(pkg.name, lang) + '" loading="lazy">' +
            '<div class="media-badge-floating"><span class="media-badge-floating__dot pulse-dot"></span><div><strong>' + t('brand.tagline', lang) + '</strong><span>' + t('brand.address', lang) + '</span></div></div>' +
          '</div>' +
        '</div>';
    }

    document.addEventListener('yl:langchange', render);
    render();
  }

  global.YL_TESTS = TESTS;
  global.YL_PACKAGES = PACKAGES;
  global.YemenLabPackages = {
    renderHome: renderHomePackages,
    initPage: initPackagesPage,
    initDetails: initPackageDetails,
    openTestModal: openTestModal
  };
})(window);

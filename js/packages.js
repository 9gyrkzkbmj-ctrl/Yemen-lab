/**
 * Yemen Lab — Complete Laboratory Tests Catalog & Preventive Health Packages
 * Built from the official Yemen Lab test menu across all clinical departments.
 */
(function (global) {
  'use strict';

  var TEST_GROUPS = [
    {
      sectionKey: 'hematology',
      departmentId: 'hematology',
      icon: 'droplet',
      section: { en: 'Hematology', ar: 'أمراض الدم' },
      fasting: { en: 'No fasting typically required', ar: 'لا يشترط الصيام عادةً' },
      prep: { en: 'Stay well hydrated prior to blood collection; inform staff of any medications.', ar: 'يُفضل شرب الماء جيداً قبل السحب وإبلاغ الفريق بأي أدوية حالية.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Hematology laboratory assay evaluating blood cells, hemoglobin indices, or red cell disorders.',
        ar: 'فحص مخبري في قسم أمراض الدم لتقييم مكونات الدم والهيموغلوبين واضطرابات الخلايا.'
      },
      items: [
        ['cbc', 'CBC', 'تعداد الدم الكامل (CBC)', 'Evaluates red blood cells, white blood cells, hemoglobin, and platelets for anemia or infection.', 'يقيم خلايا الدم الحمراء والبيضاء والهيموغلوبين والصفائح للكشف عن فقر الدم أو الالتهابات.'],
        ['hb', 'Hb', 'الهيموغلوبين (Hb)', 'Measures hemoglobin concentration to screen for and monitor anemia.', 'يقيس تركيز الهيموغلوبين في الدم للكشف عن فقر الدم ومتابعته.'],
        ['pcv', 'PCV', 'تكدس الدم (PCV / الهيماتوكريت)', 'Measures the volume percentage of red blood cells in whole blood.', 'يقيس نسبة حجم خلايا الدم الحمراء في الدم الكامل.'],
        ['wbcs-total', 'WBCs Total', 'العدد الكلي لخلايا الدم البيضاء', 'Determines total white blood cell count to assess infection or immune response.', 'يحدد العدد الكلي لكريات الدم البيضاء لتقييم العدوى أو الاستجابة المناعية.'],
        ['wbcs-diff', 'WBCs Diff', 'التعداد التفريقي لخلايا الدم البيضاء', 'Differentiates neutrophils, lymphocytes, monocytes, eosinophils, and basophils.', 'يفصل أنواع كريات الدم البيضاء لتحديد طبيعة الالتهاب أو الحساسية.'],
        ['rbcs', 'RBCs', 'تعداد خلايا الدم الحمراء (RBCs)', 'Counts red blood cells responsible for oxygen transport.', 'يقيس عدد كريات الدم الحمراء المسؤولة عن نقل الأكسجين.'],
        ['platelets', 'Platelets', 'تعداد الصفائح الدموية', 'Measures platelet count essential for normal blood clotting.', 'يقيس عدد الصفائح الدموية الضرورية لتخثر الدم الطبيعي.'],
        ['esr', 'ESR', 'سرعة ترسيب الدم (ESR)', 'Non-specific marker used to detect and monitor systemic inflammation.', 'مؤشر عام للكشف عن الالتهابات ومتابعة نشاطها في الجسم.'],
        ['blood-film-morphology', 'Blood Film Morphology', 'فحص فيلم الدم المجهري', 'Microscopic inspection of red cells, white cells, and platelet morphology.', 'فحص مجهري لشكل وحجم خلايا الدم الحمراء والبيضاء والصفائح.'],
        ['reticulocyte-count', 'Reticulocyte Count', 'تعداد الخلايا الشبكية', 'Assesses bone marrow red blood cell production rate.', 'يقيم نشاط نخاع العظم في إنتاج كريات الدم الحمراء الجديدة.'],
        ['sickling-test', 'Sickling Test', 'فحص التمنجل (Sickling Test)', 'Screens for hemoglobin S (sickle cell trait or sickle cell disease).', 'فحص مبدئي للكشف عن الخلايا المنجلية (الأنيميا المنجلية).'],
        ['g6pd', 'G6PD', 'فحص أنيميا الفول (G6PD)', 'Measures glucose-6-phosphate dehydrogenase enzyme activity in red blood cells.', 'يقيس نشاط إنزيم G6PD للكشف عن نقص الإنزيم (أنيميا الفول).'],
        ['osmotic-fragility-test', 'Osmotic Fragility Test', 'فحص الهشاشة الأسموزية للكريات', 'Evaluates red blood cell resistance to hemolysis in hypotonic solutions.', 'يقيم قابلية تكسر كريات الدم الحمراء لتشخيص حالات مثل كثرة الكريات المكورة.'],
        ['malaria-blood-film', 'Malaria Blood Film', 'فحص الملاريا بالمجهر (فيلم الدم)', 'Microscopic thick and thin blood smear for detecting and speciating Malaria parasites.', 'فحص مجهري لشريحة الدم للكشف عن طفيل الملاريا وتحديد نوعه.'],
        ['direct-coombs-test', 'Direct Coombs Test', 'اختبار كومبس المباشر', 'Detects antibodies bound directly to red blood cells in autoimmune hemolysis.', 'يكشف عن الأجسام المضادة المرتبطة بكريات الدم الحمراء في حالات الانحلال المناعي.'],
        ['indirect-coombs-test', 'Indirect Coombs Test', 'اختبار كومبس غير المباشر', 'Screens serum for free antibodies against red blood cell antigens.', 'يكشف عن الأجسام المضادة الحرة في المصل قبل نقل الدم أو أثناء الحمل.'],
        ['bone-marrow', 'Bone Marrow', 'فحص نخاع العظم', 'Cellular evaluation of bone marrow aspirate or trephine specimens.', 'فحص خلوي لعينات نخاع العظم لتشخيص أمراض الدم.', '48–72 hours', '48–72 ساعة'],
        ['hb-electrophoresis', 'Hb Electrophoresis', 'الفصل الكهربائي للهيموغلوبين', 'Separates and quantifies hemoglobin variants for thalassemia and hemoglobinopathies.', 'يفصل أنواع الهيموغلوبين لتشخيص الثلاسيميا واعتلالات الهيموغلوبين.', '24–48 hours', '24–48 ساعة']
      ]
    },
    {
      sectionKey: 'homeostasis',
      departmentId: 'hematology',
      icon: 'activity',
      section: { en: 'Homeostasis & Coagulation', ar: 'تخثر الدم والإرقاء' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Inform the laboratory of any anticoagulants (e.g., warfarin, heparin, DOACs).', ar: 'يرجى إبلاغ المختبر بأي أدوية مسيلة للدم مثل الوارفارين أو الهيبارين.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Coagulation and hemostasis assay evaluating clotting factors, bleeding risk, or thrombosis.',
        ar: 'فحص لتقييم عوامل التخثر وسيولة الدم أو مخاطر النزيف والجلطات.'
      },
      items: [
        ['pt-inr', 'PT and INR', 'زمن البروثرومبين (PT & INR)', 'Evaluates extrinsic clotting pathway and monitors oral anticoagulant therapy.', 'يقيم المسار الخارجي للتخثر ويتابع جرعات أدوية السيولة الفموية.'],
        ['ptt', 'PTT', 'زمن الثرومبوبلاستين الجزئي (PTT)', 'Assesses intrinsic clotting pathway and monitors unfractionated heparin therapy.', 'يقيم المسار الداخلي للتخثر ويتابع العلاج بالهيبارين.'],
        ['bt', 'BT', 'زمن النزف (BT)', 'Screens primary hemostasis and platelet plug formation.', 'يقيس سرعة توقف النزف السطحي وتقييم كفاءة الصفائح الدموية.'],
        ['ct', 'CT', 'زمن التجلط (CT)', 'Measures time required for whole blood to form a clot.', 'يقيس الزمن اللازم لتجلط عينة الدم الكامل.'],
        ['fibrinogen', 'Fibrinogen', 'الفيبرينوجين (Fibrinogen)', 'Measures Factor I concentration essential for stable clot formation.', 'يقيس مستوى بروتين الفيبرينوجين الأساسي لتكوين الجلطة الدموية.'],
        ['fibrinogen-degradation-product', 'Fibrinogen Degradation Product', 'نواتج تحلل الفيبرينوجين (FDP)', 'Detects clot breakdown products associated with fibrinolysis or DIC.', 'يكشف عن نواتج تحلل الجلطات وتقييم حالات التجلط المنتشر.'],
        ['thrombin', 'Thrombin', 'زمن الثرومبين (Thrombin Time)', 'Measures conversion of fibrinogen to fibrin.', 'يقيس سرعة تحول الفيبرينوجين إلى فايبرين.'],
        ['antithrombin-iii', 'Antithrombin III', 'مضاد الثرومبين III', 'Evaluates natural anticoagulant deficiency in unexplained thrombosis.', 'يقيس مستوى مضاد الثرومبين الطبيعي لتقييم أسباب الجلطات المتكررة.', '24–48 hours', '24–48 ساعة'],
        ['factor-viii', 'Factor VIII', 'عامل التخثر الثامن (Factor VIII)', 'Quantifies Factor VIII activity for Hemophilia A evaluation.', 'يقيس نشاط العامل الثامن لتشخيص الهيموفيليا (أ).', '24–48 hours', '24–48 ساعة'],
        ['factor-vii', 'Factor VII', 'عامل التخثر السابع (Factor VII)', 'Quantifies Factor VII activity in prolonged PT investigations.', 'يقيس نشاط العامل السابع عند استطالة زمن البروثرومبين.', '24–48 hours', '24–48 ساعة'],
        ['factor-ix', 'Factor IX', 'عامل التخثر التاسع (Factor IX)', 'Quantifies Factor IX activity for Hemophilia B evaluation.', 'يقيس نشاط العامل التاسع لتشخيص الهيموفيليا (ب).', '24–48 hours', '24–48 ساعة'],
        ['factor-x', 'Factor X', 'عامل التخثر العاشر (Factor X)', 'Evaluates common pathway Factor X clotting activity.', 'يقيس نشاط العامل العاشر في مسار التخثر المشترك.', '24–48 hours', '24–48 ساعة'],
        ['factor-v', 'Factor V', 'عامل التخثر الخامس (Factor V)', 'Evaluates Factor V deficiency in bleeding workups.', 'يقيم نشاط العامل الخامس في فحوصات اضطرابات النزف.', '24–48 hours', '24–48 ساعة'],
        ['vwf', 'von Willebrand Factor (vWF)', 'عامل فون ويلبراند (vWF)', 'Assesses von Willebrand factor level/activity in mucocutaneous bleeding.', 'يقيم مستوى عامل فون ويلبراند لتشخيص اضطرابات النزف الوراثية.', '24–48 hours', '24–48 ساعة'],
        ['d-dimer', 'D-dimer', 'تحليل دي دايمر (D-dimer)', 'Sensitive fibrin degradation marker used to help rule out DVT or pulmonary embolism.', 'مؤشر حساس لاستبعاد الجلطات الوريدية العميقة والانصمام الرئوي.']
      ]
    },
    {
      sectionKey: 'biochemistry',
      departmentId: 'clinical-chemistry',
      icon: 'flask',
      section: { en: 'Biochemistry', ar: 'الكيمياء الحيوية' },
      fasting: { en: 'Depends on test (8–12 hrs for FBS & lipids)', ar: 'حسب الفحص (8–12 ساعة للسكر الصائم والدهون)' },
      prep: { en: 'Maintain normal hydration; follow fasting instructions when requested.', ar: 'حافظ على شرب الماء واتبع تعليمات الصيام عند الحاجة.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Clinical biochemistry assay evaluating metabolic, hepatic, renal, cardiac, or electrolyte status.',
        ar: 'تحليل كيمياء سريرية لتقييم وظائف الأيض والكبد والكلى والقلب والأملاح.'
      },
      items: [
        ['fbs', 'FBS', 'سكر الدم الصائم (FBS)', 'Measures blood glucose after 8–10 hours of fasting.', 'يقيس مستوى السكر في الدم بعد صيام 8–10 ساعات.'],
        ['rbs', 'RBS', 'سكر الدم العشوائي (RBS)', 'Measures blood glucose at any time of day regardless of meals.', 'يقيس مستوى السكر في الدم في أي وقت دون اشتراط الصيام.'],
        ['2hpp-glucose', '2hPP Glucose', 'سكر الدم بعد الأكل بساعتين (2hPP)', 'Evaluates post-meal glucose response 2 hours after eating.', 'يقيم استجابة السكر في الدم بعد مرور ساعتين على تناول الوجبة.'],
        ['oral-gtt', 'Oral GTT', 'منحنى تحمل السكر الفموي (OGTT)', 'Serial glucose measurements after a standardized glucose load.', 'قياسات متسلسلة للسكر بعد شرب محلول الجلوكوز لتشخيص السكري أو سكر الحمل.'],
        ['hba1c', 'HbA1C', 'السكر التراكمي (HbA1C)', 'Reflects average blood glucose control over the past 2–3 months.', 'يعكس متوسط مستوى السكر في الدم خلال الشهرين إلى الثلاثة أشهر الماضية.'],
        ['urea', 'Urea', 'اليوريا (Urea)', 'Evaluates protein metabolism and kidney filtration.', 'يقيم نواتج استقلاب البروتين وكفاءة ترشيح الكلى.'],
        ['creatinine', 'Creatinine', 'الكرياتينين (Creatinine)', 'Key serum marker for kidney filtration function (eGFR).', 'مؤشر أساسي لتقييم كفاءة وظائف الكلى ومعدل الترشيح.'],
        ['uric-acid', 'Uric Acid', 'حمض اليوريك (النقرس)', 'Measures uric acid levels associated with gout or kidney stones.', 'يقيس مستوى حمض اليوريك لتشخيص النقرس وحصوات الكلى.'],
        ['lft', 'LFT', 'وظائف الكبد الشاملة (LFT)', 'Complete hepatic panel including transaminases, bilirubin, ALP, and proteins.', 'ملف شامل لوظائف الكبد يشمل الإنزيمات والبيليروبين والبروتينات.'],
        ['alt-gpt', 'ALT/GPT', 'إنزيم الكبد (ALT / GPT)', 'Liver-specific enzyme sensitive to hepatocellular injury.', 'إنزيم كبدي حساس لتقييم التهاب أو إجهاد خلايا الكبد.'],
        ['ast-got', 'AST/GOT', 'إنزيم الكبد (AST / GOT)', 'Enzyme found in liver, heart, and skeletal muscle.', 'إنزيم يوجد في الكبد والقلب والعضلات لتقييم سلامة الأنسجة.'],
        ['bilirubin-total', 'Bilirubin-Total', 'البيليروبين الكلي', 'Measures total bilirubin to evaluate jaundice and liver/biliary function.', 'يقيس البيليروبين الكلي لتقييم الصفراء ووظائف الكبد والمرارة.'],
        ['bilirubin-direct', 'Bilirubin-Direct', 'البيليروبين المباشر', 'Measures conjugated bilirubin for cholestasis or biliary obstruction workup.', 'يقيس البيليروبين المباشر لتقييم انسداد القنوات الصفراوية.'],
        ['alkaline-phosphatase', 'Alkaline Phosphatase', 'الفوسفاتاز القلوي (ALP)', 'Evaluates biliary tract function and bone turnover.', 'يقيم القنوات الصفراوية في الكبد وكذلك نشاط العظام.'],
        ['ggt', 'GGT', 'إنزيم GGT', 'Sensitive marker for hepatobiliary cholestasis and bile duct disorders.', 'مؤشر حساس لاضطرابات القنوات الصفراوية والكبد.'],
        ['total-protein', 'Total Protein', 'البروتين الكلي في الدم', 'Measures total serum albumin and globulins.', 'يقيس إجمالي بروتينات الدم (الألبومين والجلوبيولين).'],
        ['albumin', 'Albumin', 'الألبومين (Albumin)', 'Assesses nutritional status, liver synthetic capacity, and protein loss.', 'يقيم الحالة الغذائية وقدرة الكبد التصنيعية وفقدان البروتين.'],
        ['globulin', 'Globulin', 'الجلوبيولين (Globulin)', 'Evaluates immune and transport protein fractions.', 'يقيم فئة بروتينات الجلوبيولين المرتبطة بالمناعة والالتهابات.'],
        ['ck', 'CK', 'إنزيم العضلات (CK)', 'Measures total creatine kinase for muscle injury evaluation.', 'يقيس إنزيم العضلات الكلي لتقييم إجهاد أو إصابة العضلات.'],
        ['ldh', 'LDH', 'إنزيم LDH', 'General tissue turnover enzyme elevated in hemolysis or cell injury.', 'إنزيم عام يرتفع في حالات تكسر الدم أو تلف الأنسجة.'],
        ['ck-mb-activity', 'CK-MB (activity)', 'إنزيم القلب (CK-MB Activity)', 'Measures CK-MB isoenzyme activity for myocardial injury assessment.', 'يقيس نشاط النظير القلبي CK-MB لتقييم عضلة القلب.'],
        ['myoglobin', 'Myoglobin', 'الميوغلوبين (Myoglobin)', 'Early marker released after skeletal or cardiac muscle injury.', 'مؤشر مبكر لإصابات العضلات الهيكلية أو عضلة القلب.'],
        ['cholesterol', 'Cholesterol', 'الكوليسترول الكلي', 'Measures total blood cholesterol for cardiovascular risk screening.', 'يقيس مستوى الكوليسترول الكلي لتقييم صحة القلب والشرايين.'],
        ['hdlc', 'HDLc', 'الكوليسترول النافع (HDL-C)', 'Measures high-density lipoprotein ("good" protective cholesterol).', 'يقيس الكوليسترول عالي الكثافة (النافع) الحامي للشرايين.'],
        ['ldlc', 'LDLc', 'الكوليسترول الضار (LDL-C)', 'Measures low-density lipoprotein associated with arterial plaque risk.', 'يقيس الكوليسترول منخفض الكثافة (الضار) المرتبط بتصلب الشرايين.'],
        ['triglycerides', 'Triglycerides', 'الدهون الثلاثية', 'Measures serum triglycerides; fasting sample recommended.', 'يقيس مستوى الدهون الثلاثية في الدم (يُفضل الصيام).'],
        ['c3', 'C3', 'المتمم المناعي C3', 'Evaluates complement pathway consumption in autoimmune or renal disease.', 'يقيس بروتين المتمم C3 لتقييم نشاط أمراض المناعة الذاتية والكلى.'],
        ['c4', 'C4', 'المتمم المناعي C4', 'Evaluates classical complement pathway activation.', 'يقيس بروتين المتمم C4 لتقييم تنشيط الجهاز المناعي.'],
        ['ammonia', 'Ammonia', 'الأمونيا (Ammonia)', 'Assesses hepatic encephalopathy and urea cycle disorders; chilled sample required.', 'يقيس مستوى الأمونيا لتقييم الاعتلال الكبدي واضطرابات الأيض.'],
        ['ferritin', 'Ferritin', 'مخزون الحديد (Ferritin)', 'Primary measure of stored body iron reserves.', 'أدق مؤشر لقياس مخزون الحديد في الجسم.'],
        ['lactate', 'Lactate', 'اللاكتات (Lactate)', 'Assesses tissue oxygenation and metabolic acidosis.', 'يقيم التروية الأكسجينية للأنسجة والحماض الاستقلابي.'],
        ['bicarbonate', 'Bicarbonate', 'البيكربونات (HCO3-)', 'Evaluates blood acid-base balance alongside electrolytes.', 'يقيم التوازن الحمضي القاعدي في الدم مع الأملاح.'],
        ['iron', 'Iron', 'الحديد في المصل (Serum Iron)', 'Measures circulating iron bound to transferrin.', 'يقيس مستوى الحديد الحر في الدورة الدموية.'],
        ['tibc', 'TIBC', 'السعة الكلية لربط الحديد (TIBC)', 'Measures blood capacity to bind iron via transferrin.', 'يقيس قدرة الدم على حمل الحديد لتشخيص أنواع فقر الدم.'],
        ['transferrin', 'Transferrin', 'الترانسفيرين (Transferrin)', 'Measures the primary iron-transport glycoprotein.', 'يقيس البروتين الناقل الرئيسي للحديد في الدم.'],
        ['inorganic-phosphorus', 'Inorganic Phosphorus', 'الفوسفور غير العضوي', 'Evaluates bone metabolism, parathyroid, and renal phosphate handling.', 'يقيم أيض العظام والغدة الجار درقية ووظائف الكلى.'],
        ['na-plus', 'Na+', 'الصوديوم (Na+)', 'Measures serum sodium for fluid and electrolyte balance.', 'يقيس مستوى الصوديوم لتوازن السوائل والأملاح في الجسم.'],
        ['k-plus', 'K+', 'البوتاسيوم (K+)', 'Measures serum potassium critical for heart and nerve conduction.', 'يقيس مستوى البوتاسيوم الضروري لوظائف القلب والأعصاب.'],
        ['mg-plus', 'Mg+', 'المغنيسيوم (Mg+)', 'Evaluates magnesium levels supporting neuromuscular and cardiac function.', 'يقيس المغنيسيوم الداعم لوظائف العضلات والأعصاب والقلب.'],
        ['cl-minus', 'Cl-', 'الكلوريد (Cl-)', 'Measures serum chloride for acid-base and hydration assessment.', 'يقيس مستوى الكلوريد لتقييم التوازن الحمضي والسوائل.'],
        ['calcium', 'Calcium', 'الكالسيوم الكلي (Calcium)', 'Measures total blood calcium for bone, parathyroid, and neuromuscular health.', 'يقيس الكالسيوم الكلي لصحة العظام والأعصاب والغدة الجار درقية.'],
        ['ionized-calcium', 'Ionized Calcium', 'الكالسيوم المتأين (Ionized Calcium)', 'Measures physiologically active free calcium fraction.', 'يقيس الكالسيوم الحر النشط حيوياً في الدم.'],
        ['copper-serum', 'Copper Serum', 'النحاس في الدم (Copper Serum)', 'Measures serum copper for trace mineral and Wilson disease evaluation.', 'يقيس مستوى النحاس في المصل لتقييم المعادن النادرة.', '24–48 hours', '24–48 ساعة'],
        ['copper-24h-urine', 'Copper 24 Hours Urine', 'النحاس في بول 24 ساعة', 'Quantifies 24-hour urinary copper excretion.', 'يقيس كمية النحاس المطروحة في البول خلال 24 ساعة.', '24–48 hours', '24–48 ساعة'],
        ['zinc', 'Zinc', 'الزنك (Zinc)', 'Measures serum zinc important for immunity, growth, and wound healing.', 'يقيس مستوى الزنك الضروري للمناعة والنمو والتئام الجروح.'],
        ['ceruloplasmin', 'Ceruloplasmin', 'السيرولوبلازمين (Ceruloplasmin)', 'Copper-binding protein assayed in Wilson disease and copper metabolism.', 'بروتين ناقل للنحاس يُطلب في فحوصات الكبد واستقلاب النحاس.', '24–48 hours', '24–48 ساعة'],
        ['lipase', 'Lipase', 'إنزيم الليباز (Lipase)', 'Specific pancreatic enzyme used in acute pancreatitis diagnosis.', 'إنزيم بنكرياسي متخصص لتشخيص التهاب البنكرياس الحاد.'],
        ['pancreatic-amylase', 'Pancreatic Amylase', 'الأميليز البنكرياسي', 'Measures pancreatic-specific amylase isoenzyme.', 'يقيس الأميليز الخاص بالبنكرياس لتقييم التهاباته.'],
        ['homocysteine', 'Homocysteine', 'الهوموسيستين (Homocysteine)', 'Amino acid marker linked to B-vitamin status and vascular risk.', 'حمض أميني يرتبط بمستوى فيتامينات B وصحة الأوعية الدموية.', '24–48 hours', '24–48 ساعة'],
        ['alpha-amylase', 'Alpha-Amylase', 'ألفا أميليز (Alpha-Amylase)', 'Measures total serum or urine amylase from pancreas and salivary glands.', 'يقيس إنزيم الأميليز الكلي لتقييم البنكرياس والغدد اللعابية.'],
        ['fibro-test', 'Fibro-Test', 'فحص تليف الكبد (Fibro-Test)', 'Non-invasive biochemical score estimating liver fibrosis stage.', 'فحص كيميائي غير جراحي لتقييم درجة تليف الكبد.', '24–48 hours', '24–48 ساعة'],
        ['acti-test', 'Acti-Test', 'فحص نشاط التهاب الكبد (Acti-Test)', 'Biochemical panel estimating necro-inflammatory liver activity.', 'تحليل لتقدير شدة النشاط الالتهابي في أنسجة الكبد.', '24–48 hours', '24–48 ساعة'],
        ['haptoglobin', 'Haptoglobin', 'الهابتوغلوبين (Haptoglobin)', 'Decreases during intravascular hemolysis; acute phase protein.', 'ينخفض عند تكسر الدم داخل الأوعية الدموية لتشخيص الانحلال.', '24–48 hours', '24–48 ساعة'],
        ['alpha-2-macroglobulin', 'Alpha-2 Macroglobulin', 'ألفا-2 ماكروغلوبيولين', 'Plasma protein used in liver fibrosis panels and nephrotic workups.', 'بروتين بلازمي يُستخدم في تقييم تليف الكبد والمتلازمة الكلوية.', '24–48 hours', '24–48 ساعة'],
        ['beta-2-microglobulin', 'β2 Microglobulin', 'بيتا-2 مايكروغلوبيولين', 'Marker used in hematologic oncology and renal tubular assessment.', 'مؤشر يُستخدم في متابعة أمراض الدم ووظائف أنابيب الكلى.', '24–48 hours', '24–48 ساعة'],
        ['apo-lipoprotein-a1', 'Apo-Lipoprotein A1', 'أبو-ليبوبروتين A1', 'Major structural protein of HDL particles for cardiovascular risk.', 'البروتين الرئيسي للدهون النافعة HDL لتقييم صحة الشرايين.', '24–48 hours', '24–48 ساعة'],
        ['iga-total', 'IgA Total', 'الغلوبولين المناعي الكلي IgA', 'Quantifies total serum IgA antibody levels.', 'يقيس المستوى الكلي للأجسام المضادة IgA في الدم.'],
        ['ige-total', 'IgE Total', 'الغلوبولين المناعي الكلي IgE', 'Measures total IgE commonly elevated in allergic conditions.', 'يقيس مستوى IgE الكلي المرتبط بالحساسية والأمراض التحسسية.'],
        ['igg-total', 'IgG Total', 'الغلوبولين المناعي الكلي IgG', 'Quantifies primary serum IgG antibody concentration.', 'يقيس المستوى الكلي للأجسام المضادة IgG المناعية.'],
        ['igm-total', 'IgM Total', 'الغلوبولين المناعي الكلي IgM', 'Quantifies early-response IgM immunoglobulins.', 'يقيس المستوى الكلي للأجسام المضادة IgM في الدم.'],
        ['micro-albumin-urine', 'Micro-Albumin Urine', 'زلال البول الدقيق (Micro-Albumin)', 'Detects early tiny amounts of albumin in urine for diabetic kidney care.', 'يكشف عن كميات دقيقة مبكرة من الزلال في البول لحماية الكلى.'],
        ['albumin-creatinine-ratio', 'Albumin / Creatinine Ratio', 'نسبة الألبومين إلى الكرياتينين (ACR)', 'Gold-standard spot urine ratio screening early nephropathy.', 'النسبة المعيارية في البول للكشف المبكر عن اعتلال الكلى.'],
        ['calcium-creatinine-ratio', 'Calcium / Creatinine Ratio', 'نسبة الكالسيوم إلى الكرياتينين في البول', 'Evaluates urinary calcium excretion relative to creatinine.', 'يقيم طرح الكالسيوم في البول مقارنة بالكرياتينين.'],
        ['urine-creatinine', 'Urine Creatinine (24 hr / Spot)', 'الكرياتينين في البول (24 ساعة / عينة)', 'Measures urinary creatinine for renal clearance and ratio calculations.', 'يقيس الكرياتينين في البول لحساب التصفية والنسب الكلوية.'],
        ['urine-albumin', 'Urine Albumin (24 hr / Spot)', 'الألبومين في البول (24 ساعة / عينة)', 'Quantifies urinary albumin excretion.', 'يقيس كمية الألبومين المطروحة في البول.'],
        ['urine-protein', 'Urine Protein (24 hr / Spot)', 'البروتين في البول (24 ساعة / عينة)', 'Measures total protein excreted in spot or 24-hour urine.', 'يقيس إجمالي البروتين المطروح في البول خلال 24 ساعة أو عينة عشوائية.'],
        ['creatinine-clearance', 'Creatinine Clearance', 'تصفية الكرياتينين (Creatinine Clearance)', 'Combines 24-hour urine and serum creatinine to measure GFR.', 'يقيس معدل ترشيح الكلى باستخدام بول 24 ساعة وعينة الدم.'],
        ['bence-jones-protein', 'Bence Jones Protein', 'بروتين بنس جونز في البول', 'Detects urinary free light chains in plasma cell disorders.', 'يكشف عن السلاسل الخفيفة في البول لتقييم اضطرابات خلايا البلازما.'],
        ['spot-urine-ca', 'Spot Urine Ca+ (24 hr / Spot)', 'الكالسيوم في البول (24 ساعة / عينة)', 'Quantifies calcium excretion for kidney stone and bone workups.', 'يقيس طرح الكالسيوم في البول لتقييم حصوات الكلى والعظام.'],
        ['oxalate', 'Oxalate', 'الأوكسالات في البول (Oxalate)', 'Evaluates urinary oxalate levels in recurrent calcium oxalate stones.', 'يقيس مستوى الأوكسالات لتقييم أسباب حصوات الكلى المتكررة.', '24–48 hours', '24–48 ساعة'],
        ['serum-protein-electrophoresis', 'Serum Protein Electrophoresis', 'الفصل الكهربائي لبروتينات المصل', 'Separates albumin and alpha/beta/gamma globulin fractions.', 'يفصل بروتينات المصل لتشخيص اضطرابات المناعة والبروتينات.', '48 hours', '48 ساعة'],
        ['urine-protein-electrophoresis', 'Urine Protein Electrophoresis', 'الفصل الكهربائي لبروتينات البول', 'Evaluates monoclonal or tubular proteins excreted in urine.', 'يفصل البروتينات المطروحة في البول لتشخيص اضطرابات الكلى والبلازما.', '48 hours', '48 ساعة'],
        ['stone-analysis', 'Stone Analysis', 'تحليل حصوات الكلى والمجاري البولية', 'Determines chemical composition of passed or extracted urinary stones.', 'يحدد التركيب الكيميائي لحصوات الكلى للوقاية من تكرارها.', '24–48 hours', '24–48 ساعة']
      ]
    },
    {
      sectionKey: 'virology-elisa',
      departmentId: 'immunology',
      icon: 'shield',
      section: { en: 'Virology (by ELISA)', ar: 'الفيروسات بتقنية ELISA' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Standard venous blood draw; no special preparation needed.', ar: 'سحب عينة دم وريدية عادية دون تحضير خاص.' },
      turnaround: { en: 'Same day / 24 hours', ar: 'نفس اليوم / 24 ساعة' },
      defaultPurpose: {
        en: 'ELISA immunoassay detecting viral antigens or IgG/IgM antibodies.',
        ar: 'فحص مناعي بتقنية ELISA للكشف عن المستضدات الفيروسية أو الأجسام المضادة.'
      },
      items: [
        ['hbs-ag', 'HBs Ag', 'مستضد التهاب الكبد ب السطحي (HBs Ag)', 'Screens for active Hepatitis B surface antigen.', 'يكشف عن وجود عدوى نشطة بفيروس التهاب الكبد (ب).'],
        ['hcv-ab', 'HCV Ab', 'الأجسام المضادة لالتهاب الكبد ج (HCV Ab)', 'Screens for Hepatitis C virus antibodies.', 'فحص مسحي للكشف عن الأجسام المضادة لفيروس التهاب الكبد (ج).'],
        ['hiv-1-2-ab', 'HIV 1,2 Ab', 'الأجسام المضادة لفيروس نقص المناعة (HIV 1,2)', 'Combined ELISA screening for HIV-1 and HIV-2 antibodies.', 'فحص مسحي للأجسام المضادة لفيروس نقص المناعة البشرية النوعين 1 و2.'],
        ['hav-igm', 'HAV IgM', 'أجسام مضادة التهاب الكبد أ الحاد (HAV IgM)', 'Detects acute Hepatitis A infection.', 'يكشف عن الإصابة الحادة الحديثة بفيروس التهاب الكبد (أ).'],
        ['hav-igg', 'HAV IgG', 'أجسام مضادة التهاب الكبد أ (HAV IgG)', 'Indicates past Hepatitis A infection or immunity.', 'يدل على مناعة سابقة أو تطعيم ضد التهاب الكبد (أ).'],
        ['hbe-ag', 'HBe Ag', 'مستضد HBe Ag (التهاب الكبد ب)', 'Marker of active Hepatitis B viral replication and infectivity.', 'مؤشر على نشاط تكاثر فيروس التهاب الكبد (ب).'],
        ['hbc-igg', 'HBc IgG', 'أجسام مضادة نواة التهاب الكبد ب (HBc IgG)', 'Indicates prior or chronic exposure to Hepatitis B virus.', 'يدل على تعرض حالي أو سابق لفيروس التهاب الكبد (ب).'],
        ['hbc-igm', 'HBc IgM', 'أجسام مضادة نواة التهاب الكبد ب الحاد (HBc IgM)', 'Helps identify acute Hepatitis B infection.', 'يساعد في تشخيص الإصابة الحادة بفيروس التهاب الكبد (ب).'],
        ['hbe-ab', 'HBe Ab', 'الأجسام المضادة HBe Ab', 'Indicates seroconversion and reduced HBV replication.', 'يدل على استجابة مناعية وانخفاض نشاط تكاثر فيروس التهاب الكبد (ب).'],
        ['hbs-ab', 'HBs Ab', 'الأجسام المضادة السطحية (HBs Ab)', 'Measures protective immunity following Hepatitis B recovery or vaccination.', 'يقيس المناعة الوقائية بعد التطعيم أو الشفاء من التهاب الكبد (ب).'],
        ['cmv-igg', 'CMV IgG', 'الفيروس المضخم للخلايا (CMV IgG)', 'Detects past exposure/immunity to Cytomegalovirus.', 'يكشف عن تعرض سابق ومناعة ضد الفيروس المضخم للخلايا.'],
        ['cmv-igm', 'CMV IgM', 'الفيروس المضخم للخلايا الحاد (CMV IgM)', 'Screens for recent or active Cytomegalovirus infection.', 'يكشف عن إصابة حديثة أو نشطة بالفيروس المضخم للخلايا.'],
        ['hsv-1-2-igg', 'Herpes Simplex (HSV 1&2) IgG', 'الهربس البسيط (HSV 1&2) IgG', 'Detects IgG antibodies indicating prior HSV-1 or HSV-2 exposure.', 'يكشف عن الأجسام المضادة المزمنة لفيروس الهربس البسيط 1 و2.'],
        ['hsv-1-2-igm', 'Herpes Simplex (HSV 1&2) IgM', 'الهربس البسيط الحاد (HSV 1&2) IgM', 'Screens for acute or recent Herpes Simplex infection.', 'يكشف عن الإصابة الحادة أو الحديثة بفيروس الهربس البسيط 1 و2.'],
        ['ebv-igg', 'Epstein-Barr Virus (EBV) IgG', 'فيروس إبشتاين بار (EBV IgG)', 'Detects past Epstein-Barr virus infection.', 'يكشف عن تعرض سابق لفيروس إبشتاين بار.'],
        ['ebv-igm', 'Epstein-Barr Virus (EBV) IgM', 'فيروس إبشتاين بار الحاد (EBV IgM)', 'Screens for acute infectious mononucleosis caused by EBV.', 'يكشف عن الإصابة الحادة بفيروس إبشتاين بار.'],
        ['dengue-igg', 'Dengue Fever IgG', 'حمى الضنك (Dengue IgG)', 'Detects IgG antibodies to Dengue virus (past or secondary infection).', 'يكشف عن الأجسام المضادة لحمى الضنك (إصابة سابقة أو ثانوية).'],
        ['dengue-igm', 'Dengue Fever IgM', 'حمى الضنك الحادة (Dengue IgM)', 'Detects acute Dengue virus IgM antibodies.', 'يكشف عن الإصابة الحادة الحديثة بفيروس حمى الضنك.']
      ]
    },
    {
      sectionKey: 'immunofluorescence',
      departmentId: 'immunology',
      icon: 'microscope',
      section: { en: 'Immunofluorescence (IFA)', ar: 'التألق المناعي (IFA)' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'No special preparation needed prior to venous sampling.', ar: 'لا يتطلب تحضيراً خاصاً قبل سحب الدم.' },
      turnaround: { en: '24–48 hours', ar: '24–48 ساعة' },
      defaultPurpose: {
        en: 'Indirect immunofluorescence assay for autoimmune antibodies.',
        ar: 'فحص التألق المناعي للكشف الدقيق عن الأجسام المضادة لأمراض المناعة الذاتية.'
      },
      items: [
        ['ana', 'ANA', 'الأجسام المضادة للنواة (ANA)', 'Primary screening test for systemic autoimmune connective tissue disorders.', 'الفحص المرجعي الأولي لأمراض المناعة الذاتية والنسيج الضام.'],
        ['ama', 'AMA', 'الأجسام المضادة للميتوكوندريا (AMA)', 'Key marker for primary biliary cholangitis evaluation.', 'مؤشر رئيسي لتقييم التهاب القنوات الصفراوية الأولي.'],
        ['asma', 'ASMA', 'الأجسام المضادة للعضلات الملساء (ASMA)', 'Evaluates autoimmune hepatitis.', 'يُطلب في تشخيص التهاب الكبد المناعي الذاتي.'],
        ['lkm', 'LKM', 'أجسام مضادة الكبد والكلى (LKM)', 'Supports autoimmune hepatitis subtyping.', 'يساعد في تصنيف التهاب الكبد المناعي الذاتي.'],
        ['anti-endomysial', 'Anti-Endomysial (IFA)', 'الأجسام المضادة لغمد العضلات (EMA)', 'Highly specific immunofluorescence marker for celiac disease.', 'فحص عالي التخصص لحساسية القمح (السيلياك).'],
        ['anti-parietal-cell', 'Anti-Parietal Cell', 'الأجسام المضادة للخلايا الجدارية', 'Evaluates autoimmune gastritis and pernicious anemia (B12 deficiency).', 'يقيم التهاب المعدة المناعي وفقر الدم الخبيث (نقص B12).'],
        ['ena-profile', 'ENA Profile', 'ملف الأجسام المضادة للنواة القابلة للاستخلاص (ENA)', 'Panel of extractable nuclear antigens (SSA, SSB, Sm, RNP, Scl-70, Jo-1).', 'مجموعة شاملة لتمييز أمراض المناعة الذاتية المختلفة بدقة.']
      ]
    },
    {
      sectionKey: 'vitamins',
      departmentId: 'clinical-chemistry',
      icon: 'sun',
      section: { en: 'Vitamins', ar: 'الفيتامينات' },
      fasting: { en: 'Morning sample preferred', ar: 'يُفضل السحب صباحاً' },
      prep: { en: 'Avoid taking high-dose vitamin supplements immediately before testing if advised.', ar: 'تجنب الجرعات العالية من المكملات قبل الفحص مباشرة إذا نصح الطبيب.' },
      turnaround: { en: 'Same day / 24 hours', ar: 'نفس اليوم / 24 ساعة' },
      defaultPurpose: {
        en: 'Quantitative vitamin assay evaluating nutritional reserves and hematologic/bone health.',
        ar: 'قياس دقيق لمستوى الفيتامينات لتقييم صحة العظام والأعصاب والدم.'
      },
      items: [
        ['vit-d3', 'Vit D3', 'فيتامين د3 (25-OH Vitamin D3)', 'Measures 25-hydroxyvitamin D3 status for bone strength and immunity.', 'يقيس مخزون فيتامين د3 الضروري لصحة العظام والمناعة.'],
        ['vit-b12', 'Vit B12', 'فيتامين ب12 (Vit B12)', 'Assesses Vitamin B12 essential for nerve function and red blood cell production.', 'يقيس فيتامين ب12 الضروري للأعصاب وتكوين خلايا الدم.'],
        ['folate', 'Folate', 'حمض الفوليك في المصل (Folate)', 'Measures serum folic acid levels.', 'يقيس مستوى حمض الفوليك في المصل.'],
        ['folate-rbcs', 'Folate (RBCs)', 'حمض الفوليك في الكريات الحمراء', 'Reflects long-term tissue folate stores inside red blood cells.', 'يعكس المخزون طويل الأمد لحمض الفوليك داخل كريات الدم الحمراء.', '24–48 hours', '24–48 ساعة']
      ]
    },
    {
      sectionKey: 'drug-monitoring',
      departmentId: 'clinical-chemistry',
      icon: 'pill',
      section: { en: 'Drug Monitoring', ar: 'مراقبة مستوى الأدوية (TDM)' },
      fasting: { en: 'Trough level prior to next dose', ar: 'سحب العينة قبل الجرعة التالية مباشرة' },
      prep: { en: 'Record exact time and dosage of your last medication dose.', ar: 'يرجى تسجيل وقت وجرعة آخر دواء بدقة.' },
      turnaround: { en: 'Same day / 24 hours', ar: 'نفس اليوم / 24 ساعة' },
      defaultPurpose: {
        en: 'Therapeutic drug monitoring (TDM) ensuring safe and effective medication concentration.',
        ar: 'مراقبة التركيز العلاجي للدواء في الدم لضمان الفعالية وتجنب السمية.'
      },
      items: [
        ['cyclosporine', 'Cyclosporine', 'السيكلوسبورين (Cyclosporine)', 'Monitors immunosuppressant drug trough levels.', 'يتابع تركيز دواء السيكلوسبورين المثبط للمناعة.'],
        ['digoxin', 'Digoxin', 'الديجوكسين (Digoxin)', 'Monitors cardiac glycoside levels to ensure therapeutic safety.', 'يتابع مستوى دواء الديجوكسين القلبي لتجنب الجرعات الزائدة.'],
        ['phenobarbital', 'Phenobarbital', 'الفينوباربيتال (Phenobarbital)', 'Monitors anticonvulsant blood concentration.', 'يتابع مستوى دواء الفينوباربيتال المضاد للتشنجات.'],
        ['phenytoin', 'Phenytoin', 'الفينيتوين (Phenytoin)', 'Monitors phenytoin therapeutic window in seizure management.', 'يتابع التركيز العلاجي لدواء الفينيتوين.'],
        ['prograf-tacrolimus', 'Prograf (Tacrolimus)', 'بروغراف / تاكروليمس (Tacrolimus)', 'Monitors transplant immunosuppressant trough levels.', 'يتابع مستوى دواء التاكروليمس لمرضى زراعة الأعضاء.'],
        ['depakin-valproic-acid', 'Depakin (Valproic Acid)', 'ديباكين / حمض الفالبرويك', 'Monitors valproate therapeutic concentration.', 'يتابع تركيز دواء الديباكين في الدم.'],
        ['tegretol-carbamazepine', 'Tegretol (Carbamazepine)', 'تجريتول / كاربامازيبين', 'Monitors carbamazepine levels for seizure or neuralgia control.', 'يتابع مستوى دواء التجريتول لضمان الجرعة المثالية.']
      ]
    },
    {
      sectionKey: 'serology',
      departmentId: 'immunology',
      icon: 'shield',
      section: { en: 'Serology', ar: 'الأمصال (Serology)' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'No special preparation needed unless specified for stool tests.', ar: 'لا يتطلب تحضيراً خاصاً إلا في عينات البراز.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Serological or rapid diagnostic screening for infectious, inflammatory, or blood group markers.',
        ar: 'فحص مصلي أو سريع للكشف عن العدوى أو مؤشرات الالتهاب أو فصيلة الدم.'
      },
      items: [
        ['pregnancy-test', 'Pregnancy Test', 'اختبار الحمل (دم / بول)', 'Detects hCG hormone to confirm early pregnancy.', 'يكشف عن هرمون الحمل لتأكيد الحمل المبكر.'],
        ['aso', 'ASO', 'مضاد الستربتوليسين (ASO)', 'Measures antistreptolysin O antibodies following streptococcal infection.', 'يقيس الأجسام المضادة للبكتيريا العقدية (ASO).'],
        ['crp', 'CRP', 'بروتين سي التفاعلي (CRP)', 'Sensitive quantitative marker of acute inflammation or infection.', 'مؤشر حساس للالتهابات الحادة والعدوى في الجسم.'],
        ['rf', 'RF', 'عامل الروماتويد (RF)', 'Screens for rheumatoid factor associated with rheumatoid arthritis.', 'يكشف عن عامل الروماتويد لتقييم التهابات المفاصل.'],
        ['widal-test', 'Widal Test', 'فحص فيدال (التيفوئيد)', 'Serological agglutination test aiding Typhoid/Paratyphoid evaluation.', 'فحص مصلي مساعد في تقييم حمى التيفوئيد.'],
        ['brucella-test', 'Brucella Test', 'فحص البروسيلا (الحمى المالطية)', 'Agglutination screening for Brucella antibodies.', 'فحص مسحي للكشف عن أجسام مضادة للحمى المالطية.'],
        ['h-pylori-ag-stool', 'H. pylori Ag in Stool', 'مستضد جرثومة المعدة في البراز', 'Non-invasive detection of active Helicobacter pylori antigen in stool.', 'كشف دقيق غير جراحي عن جرثومة المعدة النشطة في البراز.'],
        ['h-pylori-ab', 'H. pylori Ab Screening Test', 'الأجسام المضادة لجرثومة المعدة', 'Blood screening test for Helicobacter pylori antibodies.', 'فحص مسحي بالدم للأجسام المضادة لجرثومة المعدة.'],
        ['malaria-ag', 'Malaria Ag', 'مستضد الملاريا السريع (Malaria Ag)', 'Rapid antigen detection for Plasmodium species.', 'فحص سريع للكشف عن مستضد طفيل الملاريا في الدم.'],
        ['malaria-ab', 'Malaria Ab', 'الأجسام المضادة للملاريا (Malaria Ab)', 'Detects antibodies indicating exposure to Malaria.', 'يكشف عن الأجسام المضادة لطفيل الملاريا.'],
        ['tb-mantoux', 'TB Rapid Test (Mantoux)', 'اختبار السل السريع / مانتو (Mantoux)', 'Tuberculin skin / rapid screening for Mycobacterium tuberculosis exposure.', 'فحص مسحي للكشف عن التعرض لبكتيريا السل.'],
        ['blood-group', 'Blood Group', 'فصيلة الدم وعامل ريسس (ABO / Rh)', 'Determines ABO blood type and Rh(D) factor.', 'يحدد فصيلة الدم (A, B, AB, O) وعامل ريسس (موجب/سالب).'],
        ['formal-gel', 'Formal Gel', 'اختبار فورمول جل (Formal Gel)', 'Screening test associated with hypergammaglobulinemia and visceral leishmaniasis.', 'فحص مساعد مرتبط بارتفاع الغلوبيولينات والليشمانيا الحشوية.'],
        ['occult-blood', 'Occult Blood', 'فحص الدم الخفي في البراز', 'Detects microscopic hidden gastrointestinal bleeding.', 'يكشف عن وجود دم خفي مجهري في البراز.'],
        ['mono-spot-test', 'Monospot Test', 'اختبار كثرة الوحيدات (Monospot)', 'Rapid heterophile antibody screening for infectious mononucleosis.', 'فحص سريع للكشف عن داء كثرة الوحيدات العدوائي.']
      ]
    },
    {
      sectionKey: 'pcr',
      departmentId: 'molecular-diagnostics',
      icon: 'dna',
      section: { en: 'PCR (Molecular Diagnostics)', ar: 'فحوصات PCR الجزيئية' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Confirm required specimen type with molecular reception.', ar: 'يرجى تأكيد نوع العينة المطلوبة مع استقبال التشخيص الجزيئي.' },
      turnaround: { en: '24–72 hours', ar: '24–72 ساعة' },
      defaultPurpose: {
        en: 'Real-Time PCR molecular assay for viral load quantification, genotyping, or pathogen DNA/RNA.',
        ar: 'فحص جزيئي بتقنية Real-Time PCR لقياس الحمل الفيروسي أو التنميط الجيني أو كشف الأحماض النووية.'
      },
      items: [
        ['hbv-viral-load', 'HBV Viral Load', 'الحمل الفيروسي لالتهاب الكبد ب (HBV PCR)', 'Quantifies Hepatitis B virus DNA copies in blood.', 'يقيس كمية الحمض النووي لفيروس التهاب الكبد (ب) بدقة عالية.'],
        ['hbv-genotype', 'HBV Genotype', 'التنميط الجيني لالتهاب الكبد ب (HBV Genotype)', 'Identifies Hepatitis B viral genotype for treatment planning.', 'يحدد النمط الجيني لفيروس التهاب الكبد (ب) لخطة العلاج.'],
        ['hcv-viral-load', 'HCV Viral Load', 'الحمل الفيروسي لالتهاب الكبد ج (HCV PCR)', 'Quantifies Hepatitis C RNA viral load to confirm active infection and therapy response.', 'يقيس الحمل الفيروسي لالتهاب الكبد (ج) لتأكيد العدوى ومتابعة العلاج.'],
        ['hcv-genotype', 'HCV Genotype', 'التنميط الجيني لالتهاب الكبد ج (HCV Genotype)', 'Determines HCV genotype (1–6) prior to antiviral therapy.', 'يحدد النمط الجيني لفيروس التهاب الكبد (ج) قبل بدء العلاج.'],
        ['hiv-pcr', 'HIV Ab / Molecular', 'فحص فيروس نقص المناعة الجزيئي (HIV)', 'High-sensitivity molecular / confirmatory assay for HIV.', 'فحص تأكيدي عالي الحساسية لفيروس نقص المناعة البشرية.'],
        ['tb-pcr', 'TB (PCR)', 'فحص السل بتقنية PCR', 'Rapid molecular detection of Mycobacterium tuberculosis complex DNA.', 'كشف جزيئي سريع ودقيق عن بكتيريا الدرن (السل).']
      ]
    },
    {
      sectionKey: 'elisa',
      departmentId: 'immunology',
      icon: 'shield',
      section: { en: 'ELISA (Infectious, Autoimmune & Cardiac)', ar: 'فحوصات ELISA المناعية والقلبية' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Standard serum or stool specimen depending on assay.', ar: 'عينة دم أو براز حسب نوع الفحص المحدد.' },
      turnaround: { en: '24–48 hours', ar: '24–48 ساعة' },
      defaultPurpose: {
        en: 'Specialized ELISA assay for infectious serology, autoimmune antibodies, or cardiac biomarkers.',
        ar: 'فحص ELISA متخصص للأمراض المعدية أو الأجسام المضادة الذاتية أو مؤشرات القلب.'
      },
      items: [
        ['anti-schistosoma-igg', 'Anti-Schistosoma IgG', 'الأجسام المضادة للبلهارسيا (IgG)', 'Detects IgG antibodies against Schistosoma species.', 'يكشف عن الأجسام المضادة لطفيل البلهارسيا.'],
        ['anti-leishmania-igg', 'Anti-Leishmania IgG', 'الأجسام المضادة لليشمانيا (IgG)', 'Detects antibodies against Leishmania infection.', 'يكشف عن الأجسام المضادة لطفيل الليشمانيا.'],
        ['toxo-igg', 'Toxo IgG', 'داء المقوسات / التوكسوبلازما (Toxo IgG)', 'Indicates past Toxoplasma gondii exposure and immunity.', 'يدل على تعرض سابق ومناعة ضد داء المقوسات (القطط).'],
        ['toxo-igm', 'Toxo IgM', 'التوكسوبلازما الحاد (Toxo IgM)', 'Screens for acute Toxoplasma gondii infection, especially during pregnancy.', 'يكشف عن الإصابة الحادة بالتوكسوبلازما خاصة أثناء الحمل.'],
        ['syphilis-ab', 'Syphilis Ab', 'الأجسام المضادة للزهري (Syphilis Ab)', 'ELISA antibody screening for Treponema pallidum.', 'فحص ELISA مسحي للأجسام المضادة لمرض الزهري.'],
        ['brucella-igg', 'Brucella IgG', 'البروسيلا المزمنة (Brucella IgG)', 'Detects IgG antibodies in chronic or past brucellosis.', 'يكشف عن الأجسام المضادة IgG للحمى المالطية.'],
        ['brucella-igm', 'Brucella IgM', 'البروسيلا الحادة (Brucella IgM)', 'Detects IgM antibodies in acute brucellosis.', 'يكشف عن الإصابة الحادة بالحمى المالطية.'],
        ['rubella-igg', 'Rubella IgG', 'الحصبة الألمانية (Rubella IgG)', 'Assesses protective immunity against Rubella virus.', 'يقيم المناعة ضد فيروس الحصبة الألمانية.'],
        ['rubella-igm', 'Rubella IgM', 'الحصبة الألمانية الحادة (Rubella IgM)', 'Screens for recent acute Rubella infection.', 'يكشف عن الإصابة الحديثة الحادة بالحصبة الألمانية.'],
        ['cmv-igg-elisa', 'CMV IgG (ELISA)', 'الفيروس المضخم للخلايا IgG (ELISA)', 'Quantitative ELISA for Cytomegalovirus IgG immunity.', 'فحص كمي للمناعة ضد الفيروس المضخم للخلايا.'],
        ['cmv-igm-elisa', 'CMV IgM (ELISA)', 'الفيروس المضخم للخلايا IgM (ELISA)', 'Quantitative ELISA for acute Cytomegalovirus IgM.', 'فحص كمي للكشف عن الإصابة الحادة بالفيروس المضخم للخلايا.'],
        ['torch', 'TORCH', 'باقة فحص TORCH الكاملة', 'Combined prenatal panel (Toxoplasma, Rubella, CMV, HSV 1&2 IgG/IgM).', 'فحص شامل قبل وأثناء الحمل للعدوى المؤثرة على الجنين (TORCH).'],
        ['h-pylori-iga', 'H. pylori IgA', 'أجسام مضادة جرثومة المعدة (IgA)', 'Detects mucosal IgA response to Helicobacter pylori.', 'يكشف عن الأجسام المضادة IgA لجرثومة المعدة.'],
        ['h-pylori-igg', 'H. pylori IgG', 'أجسام مضادة جرثومة المعدة (IgG)', 'Detects systemic IgG antibodies to Helicobacter pylori.', 'يكشف عن الأجسام المضادة IgG لجرثومة المعدة.'],
        ['quantiferon', 'QuantiFERON', 'فحص الدرن المتقدم (QuantiFERON)', 'Interferon-gamma release assay (IGRA) for latent or active TB.', 'فحص دم دقيق للكشف عن الدرن (السل) الكامن أو النشط.'],
        ['ada-elisa', 'Adenosine Deaminase (Serum)', 'إنزيم ADA في المصل', 'Supports evaluation of tuberculous and immune effusions.', 'يساعد في تقييم الالتهابات والانصبابات السلية والمناعية.'],
        ['calprotectin-serum', 'Calprotectin Serum', 'الكالبروتكتين في المصل', 'Assesses systemic neutrophil inflammatory activity.', 'يقيم نشاط الالتهابات المناعية في الدم.'],
        ['calprotectin-stool', 'Calprotectin Stool', 'الكالبروتكتين في البراز', 'Non-invasive intestinal inflammation marker distinguishing IBD from IBS.', 'مؤشر دقيق لالتهابات الأمعاء وتفريق القولون التقرحي وكرونز عن القولون العصبي.'],
        ['panca-anti-mpo', '(pANCA) Anti-MPO', 'الأجسام المضادة pANCA (Anti-MPO)', 'Evaluates microscopic polyangiitis and autoimmune vasculitis.', 'يكشف عن التهابات الأوعية الدموية المناعية (pANCA).'],
        ['canca-anti-pr3', '(cANCA) Anti-PR3', 'الأجسام المضادة cANCA (Anti-PR3)', 'Evaluates granulomatosis with polyangiitis and vasculitis.', 'يكشف عن التهابات الأوعية الدموية المناعية (cANCA).'],
        ['anti-endomysial-iga', 'Anti-Endomysial IgA', 'مضاد غمد العضلات IgA (سيلياك)', 'Specific IgA antibody test for celiac disease.', 'فحص عالي التخصص لحساسية القمح (السيلياك).'],
        ['anti-endomysial-igg', 'Anti-Endomysial IgG', 'مضاد غمد العضلات IgG (سيلياك)', 'IgG celiac marker useful in IgA-deficient patients.', 'فحص حساسية القمح عند المرضى ذوي نقص IgA.'],
        ['anti-gliadin-iga', 'Anti-Gliadin IgA', 'مضاد الغليادين IgA', 'Assesses immune reaction to gluten gliadin peptides.', 'يقيم حساسية الغلوتين (الغليادين) من نوع IgA.'],
        ['anti-gliadin-igg', 'Anti-Gliadin IgG', 'مضاد الغليادين IgG', 'Assesses IgG immune response to dietary gliadin.', 'يقيم استجابة IgG التحسسية لبروتين الغلوتين.'],
        ['anti-ttg-igg', 'Anti-Tissue-Transglutaminase IgG', 'مضاد ناقل الجلوتامين النسيجي IgG (tTG)', 'Celiac disease screen useful when total IgA is low.', 'فحص السيلياك من نوع IgG عند انخفاض IgA الكلي.'],
        ['anti-ttg-iga', 'Anti-Tissue-Transglutaminase IgA', 'مضاد ناقل الجلوتامين النسيجي IgA (tTG)', 'First-line serological screening for celiac disease.', 'الفحص المبدئي الأول لتشخيص حساسية القمح (السيلياك).'],
        ['anti-ds-dna', 'Anti-dsDNA', 'مضاد الحمض النووي ثنائي السلسلة (Anti-dsDNA)', 'Highly specific marker for Systemic Lupus Erythematosus (SLE).', 'مؤشر عالي التخصص لمرض الذئبة الحمراء الجهازية.'],
        ['lupus-anticoagulant', 'Lupus Anticoagulant', 'مضاد التخثر الذئبي (Lupus Anticoagulant)', 'Evaluates antiphospholipid syndrome in recurrent thrombosis or miscarriage.', 'يقيم متلازمة الفوسفوليبيد في حالات التجلط أو الإجهاض المتكرر.'],
        ['anti-phospholipid-igg', 'Anti-Phospholipid IgG', 'مضادات الفوسفوليبيد IgG', 'Detects IgG antiphospholipid antibodies.', 'يكشف عن الأجسام المضادة للفوسفوليبيد IgG.'],
        ['anti-phospholipid-igm', 'Anti-Phospholipid IgM', 'مضادات الفوسفوليبيد IgM', 'Detects IgM antiphospholipid antibodies.', 'يكشف عن الأجسام المضادة للفوسفوليبيد IgM.'],
        ['anti-gad-abs', 'Anti-GAD Abs', 'مضادات GAD (السكري المناعي)', 'Detects glutamic acid decarboxylase antibodies in Type 1 / LADA diabetes.', 'يكشف عن الأجسام المضادة للبنكرياس في السكري المناعي.'],
        ['anti-cardiolipin-igm', 'Anti-Cardiolipin IgM', 'مضادات الكارديوليبين IgM', 'Evaluates antiphospholipid syndrome (IgM class).', 'يقيم متلازمة مضادات الفوسفوليبيد (نوع IgM).'],
        ['anti-cardiolipin-igg', 'Anti-Cardiolipin IgG', 'مضادات الكارديوليبين IgG', 'Evaluates antiphospholipid syndrome (IgG class).', 'يقيم متلازمة مضادات الفوسفوليبيد (نوع IgG).'],
        ['asca-igm', 'ASCA IgM', 'أجسام مضادة ASCA IgM (كرونز)', 'Supports Crohn disease differentiation in inflammatory bowel workups.', 'يساعد في تقييم وتشخيص مرض كرونز المعوي.'],
        ['asca-igg', 'ASCA IgG', 'أجسام مضادة ASCA IgG (كرونز)', 'IgG antibody marker associated with Crohn disease.', 'مؤشر مصلي مساعد لتشخيص داء كرونز.'],
        ['nt-probnp', 'NT-proBNP', 'مؤشر قصور القلب (NT-proBNP)', 'Quantitative biomarker aiding heart failure diagnosis and severity tracking.', 'مؤشر قلبي دقيق لتشخيص ومتابعة قصور عضلة القلب.', 'Same day', 'نفس اليوم'],
        ['troponin-i', 'Troponin I', 'تروبونين القلب I (Troponin I)', 'High-sensitivity cardiac marker for acute myocardial infarction.', 'فحص طارئ عالي الحساسية للكشف عن الجلطة القلبية.', 'Same day', 'نفس اليوم'],
        ['troponin-t', 'Troponin T', 'تروبونين القلب T (Troponin T)', 'Cardiac troponin T assay for acute myocardial injury.', 'يقيس بروتين تروبونين T لتقييم إصابات عضلة القلب.', 'Same day', 'نفس اليوم'],
        ['ckmb-mass', 'CK-MB (Mass)', 'إنزيم القلب الكمي CK-MB (Mass)', 'Quantitative mass assay of CK-MB for cardiac injury evaluation.', 'قياس كمي دقيق لإنزيم القلب CK-MB.', 'Same day', 'نفس اليوم']
      ]
    },
    {
      sectionKey: 'hormones',
      departmentId: 'hormonal-testing',
      icon: 'activity',
      section: { en: 'Hormones & Endocrinology', ar: 'الهرمونات والغدد الصماء' },
      fasting: { en: 'Morning sample often preferred (check timing)', ar: 'يُفضل السحب صباحاً (التأكد من التوقيت لبعض الهرمونات)' },
      prep: { en: 'Note menstrual cycle day or hormone collection time (AM/PM) when relevant.', ar: 'يرجى تحديد يوم الدورة الشهرية أو وقت السحب (صباحاً/مساءً) عند اللزوم.' },
      turnaround: { en: 'Same day / 24 hours', ar: 'نفس اليوم / 24 ساعة' },
      defaultPurpose: {
        en: 'Endocrine hormone assay assessing thyroid, reproductive, adrenal, growth, or calcium regulation.',
        ar: 'تحليل هرموني لتقييم الغدة الدرقية أو الخصوبة أو الغدة الكظرية أو النمو.'
      },
      items: [
        ['ft3', 'FT3', 'هرمون الغدة الدرقية الحر FT3', 'Measures active free triiodothyronine hormone.', 'يقيس هرمون الغدة الدرقية النشط الحر FT3.'],
        ['ft4', 'FT4', 'هرمون الغدة الدرقية الحر FT4', 'Measures free thyroxine to assess thyroid hormone output.', 'يقيس هرمون الثيروكسين الحر FT4 لتقييم نشاط الغدة الدرقية.'],
        ['tsh', 'TSH', 'هرمون تحفيز الغدة الدرقية (TSH)', 'Primary screening test for hypothyroidism and hyperthyroidism.', 'الفحص الأساسي للكشف عن كسل أو نشاط الغدة الدرقية.'],
        ['fsh', 'FSH', 'الهرمون المنشط للحويصلات (FSH)', 'Evaluates ovarian reserve, fertility, and pituitary-gonadal axis.', 'يقيم الخصوبة ومخزون المبيض ووظائف الغدة النخامية.'],
        ['lh', 'LH', 'الهرمون الملوتن (LH)', 'Evaluates ovulation, PCOS, and reproductive hormone balance.', 'يقيم التبويض وتكيس المبايض وتوازن هرمونات الخصوبة.'],
        ['prolactin', 'Prolactin', 'هرمون الحليب (Prolactin)', 'Measures prolactin; morning resting sample preferred.', 'يقيس هرمون البرولاكتين (يُفضل السحب صباحاً في وضع الراحة).'],
        ['progesterone', 'Progesterone', 'هرمون البروجسترون', 'Evaluates ovulation confirmation (typically day 21) and luteal function.', 'يقيم حدوث التبويض ووظيفة الجسم الأصفر.'],
        ['estradiol', 'Estradiol', 'هرمون الإستراديول (E2)', 'Measures primary estrogen hormone in fertility and endocrine workups.', 'يقيس هرمون الإستروجين الرئيسي لتقييم الخصوبة والبلوغ.'],
        ['testosterone', 'Testosterone', 'هرمون الذكورة الكلي (Testosterone)', 'Measures total serum testosterone; morning sample recommended.', 'يقيس هرمون التستوستيرون الكلي (يُفضل السحب صباحاً).'],
        ['free-testosterone', 'Free Testosterone', 'التستوستيرون الحر (Free Testosterone)', 'Measures bioavailable unbound testosterone fraction.', 'يقيس الجزء الحر النشط من هرمون التستوستيرون.'],
        ['shbg', 'SHBG', 'الجلوبيولين الرابط للهرمونات الجنسية (SHBG)', 'Helps calculate free androgen index alongside total testosterone.', 'يساعد في تقييم التستوستيرون الحر ومؤشر الأندروجين.'],
        ['dhea-s', 'DHEA-S', 'هرمون الغدة الكظرية (DHEA-S)', 'Evaluates adrenal androgen production in PCOS or adrenal workups.', 'يقيم إنتاج الأندروجينات من الغدة الكظرية.'],
        ['beta-hcg', 'β-HCG', 'هرمون الحمل الرقمي (β-HCG)', 'Quantitative beta-hCG for early pregnancy tracking or trophoblastic follow-up.', 'قياس رقمي دقيق لهرمون الحمل لمتابعة تطور الحمل المبكر.'],
        ['thyroglobulin', 'Thyroglobulin', 'الثايروغلوبيولين (Thyroglobulin)', 'Monitors thyroid tissue status following thyroid surgery or therapy.', 'مؤشر لمتابعة أنسجة الغدة الدرقية بعد الجراحة أو العلاج.', '24–48 hours', '24–48 ساعة'],
        ['anti-tg', 'Anti-TG', 'الأجسام المضادة للثايروغلوبيولين (Anti-TG)', 'Detects autoimmune thyroid antibodies.', 'يكشف عن الأجسام المضادة المناعية للغدة الدرقية.'],
        ['anti-tpo', 'Anti-TPO', 'الأجسام المضادة للبيروكسيداز (Anti-TPO)', 'Key marker for Hashimoto thyroiditis and autoimmune thyroid disease.', 'المؤشر الأهم لتشخيص التهاب الغدة الدرقية المناعي (هاشيموتو).'],
        ['anti-tsh-receptor', 'Anti-TSH Receptor', 'أجسام مضادة مستقبلات TSH (TRAb)', 'Evaluates Graves disease in hyperthyroidism.', 'يكشف عن مرض جريفز المسبب لفرط نشاط الغدة الدرقية.', '24–48 hours', '24–48 ساعة'],
        ['calcitonin', 'Calcitonin', 'هرمون الكالسيتونين (Calcitonin)', 'Thyroid C-cell hormone marker.', 'مؤشر هرموني لمتابعة خلايا الغدة الدرقية.', '24–48 hours', '24–48 ساعة'],
        ['acth', 'ACTH', 'الهرمون الموجه لقشر الكظر (ACTH)', 'Morning chilled sample evaluating pituitary-adrenal axis.', 'يقيم محور الغدة النخامية والكظرية (يتطلب سحباً صباحياً مبرداً).', '24–48 hours', '24–48 ساعة'],
        ['cortisol-am', 'Cortisol AM', 'الكورتيزول الصباحي (Cortisol AM)', 'Measures peak morning cortisol (8:00–9:00 AM).', 'يقيس مستوى الكورتيزول الصباحي بين الساعة 8 و9 صباحاً.'],
        ['cortisol-pm', 'Cortisol PM', 'الكورتيزول المسائي (Cortisol PM)', 'Measures afternoon/evening cortisol diurnal drop.', 'يقيس مستوى الكورتيزول المسائي لتقييم الإيقاع اليومي للغدة الكظرية.'],
        ['urine-cortisol-24hr', '24 hr Urine Cortisol', 'الكورتيزول في بول 24 ساعة', 'Measures total free cortisol excreted over 24 hours.', 'يقيس إجمالي الكورتيزول الحر المطروح في بول 24 ساعة.', '24–48 hours', '24–48 ساعة'],
        ['insulin', 'Insulin', 'هرمون الأنسولين (Insulin)', 'Evaluates fasting insulin resistance and hypoglycemia.', 'يقيم مقاومة الأنسولين وحالات هبوط السكر.'],
        ['c-peptide', 'C-Peptide', 'الببتيد الرابط (C-Peptide)', 'Measures endogenous pancreatic insulin production.', 'يقيس إنتاج البنكرياس الذاتي للأنسولين.'],
        ['pth', 'Parathyroid Hormone (PTH)', 'هرمون الغدة الجار درقية (PTH)', 'Evaluates calcium regulation alongside serum calcium and Vitamin D.', 'يقيس هرمون الجار درقية لتقييم اضطرابات الكالسيوم والعظام.'],
        ['gh', 'Growth Hormone (GH)', 'هرمون النمو (GH)', 'Measures basal pituitary growth hormone.', 'يقيس المستوى القاعدي لهرمون النمو من الغدة النخامية.'],
        ['gh-after-exercise', 'Growth Hormone After Exercise', 'هرمون النمو بعد المجهود الرياضي', 'Dynamic stimulation screening for growth hormone reserve.', 'فحص تحفيزي لتقييم مخزون هرمون النمو بعد التمرين.'],
        ['igf-1', 'IGF-1', 'عامل النمو الشبيه بالأنسولين (IGF-1)', 'Stable integrated marker of growth hormone activity.', 'مؤشر مستقر يعكس نشاط هرمون النمو في الجسم.', '24–48 hours', '24–48 ساعة'],
        ['vma', 'VMA', 'حمض الفانيليل ماندليك (VMA)', '24-hour urine catecholamine metabolite assay.', 'يقيس نواتج استقلاب الأدرينالين في البول.', '48 hours', '48 ساعة'],
        ['epinephrine', 'Epinephrine', 'الأدرينالين (Epinephrine)', 'Measures catecholamine hormone in adrenal evaluation.', 'يقيس هرمون الأدرينالين في تقييم الغدة الكظرية.', '48 hours', '48 ساعة'],
        ['nor-epinephrine', 'Nor-epinephrine', 'النورأدرينالين (Nor-epinephrine)', 'Measures norepinephrine catecholamine levels.', 'يقيس مستوى هرمون النورأدرينالين.', '48 hours', '48 ساعة'],
        ['aldosterone', 'Aldosterone', 'هرمون الألدوستيرون (Aldosterone)', 'Evaluates sodium/blood pressure regulation and adrenal adenoma.', 'يقيم توازن الصوديوم والضغط ووظيفة الغدة الكظرية.', '24–48 hours', '24–48 ساعة'],
        ['renin', 'Renin', 'إنزيم الرينين (Renin)', 'Assesses renin-angiotensin system in secondary hypertension.', 'يقيم نظام الرينين في حالات ارتفاع ضغط الدم الثانوي.', '24–48 hours', '24–48 ساعة'],
        ['aldosterone-renin-ratio', 'Aldosterone / Renin Ratio', 'نسبة الألدوستيرون إلى الرينين (ARR)', 'Primary screening ratio for primary hyperaldosteronism.', 'النسبة المعيارية للكشف عن فرط الألدوستيرون الأولي.', '24–48 hours', '24–48 ساعة'],
        ['erythropoietin', 'Erythropoietin', 'الإريثروبويتين (EPO)', 'Measures kidney hormone stimulating red blood cell production.', 'يقيس الهرمون الكلوي المحفز لإنتاج كريات الدم الحمراء.', '24–48 hours', '24–48 ساعة'],
        ['amh', 'Anti-Müllerian Hormone (AMH)', 'مخزون المبيض (AMH)', 'Reliable day-independent marker of ovarian reserve.', 'أدق مؤشر لتقييم مخزون المبيض في أي يوم من الدورة.'],
        ['17-hydroxyprogesterone', '17-Hydroxyprogesterone', '17-هيدروكسي بروجسترون', 'Screens for congenital adrenal hyperplasia (CAH).', 'فحص أساسي لتشخيص فرط تنسج الكظر الخلقي.', '24–48 hours', '24–48 ساعة']
      ]
    },
    {
      sectionKey: 'tumor-markers',
      departmentId: 'immunology',
      icon: 'target',
      section: { en: 'Tumor Markers (Oncology)', ar: 'دلالات الأورام' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'For PSA, avoid vigorous cycling or prostate manipulation for 48 hours prior.', ar: 'لفحص البروستات (PSA)، يُنصح بتجنب ركوب الدراجة أو الإجراءات البولية قبل 48 ساعة.' },
      turnaround: { en: 'Same day / 24 hours', ar: 'نفس اليوم / 24 ساعة' },
      defaultPurpose: {
        en: 'Oncology tumor marker immunoassay used alongside clinical and imaging evaluation for monitoring.',
        ar: 'مؤشر مخبري لدلالات الأورام يُستخدم للمتابعة والتقييم السريري بالتنسيق مع الطبيب.'
      },
      items: [
        ['afp', 'AFP', 'دلالة أورام الكبد والجنين (AFP)', 'Alpha-fetoprotein marker used in liver/germ-cell and prenatal screening.', 'يقيس بروتين ألفا فيتو لمتابعة الكبد والفحوصات المتخصصة.'],
        ['ca125', 'CA125', 'دلالة الأورام CA125', 'Marker used in ovarian and pelvic clinical monitoring.', 'مؤشر يُستخدم في المتابعة السريرية لأورام المبيض والحوض.'],
        ['ca15-3', 'CA15-3', 'دلالة الأورام CA15-3', 'Marker used in breast oncology follow-up.', 'مؤشر يُستخدم في متابعة أورام الثدي.'],
        ['ca-19-9', 'CA 19-9', 'دلالة الأورام CA 19-9', 'Marker associated with pancreatic and biliary tract monitoring.', 'مؤشر مرتبط بمتابعة أورام البنكرياس والقنوات الصفراوية.'],
        ['ca-72-4', 'CA 72-4', 'دلالة الأورام CA 72-4', 'Marker associated with gastric and gastrointestinal monitoring.', 'مؤشر مرتبط بمتابعة أورام المعدة والجهاز الهضمي.'],
        ['cea', 'CEA', 'المستضد السرطاني الجنيني (CEA)', 'Carcinoembryonic antigen used in colorectal and oncology follow-up.', 'مؤشر يُستخدم في متابعة القولون والأورام.'],
        ['psa-free', 'PSA-Free', 'مستضد البروستات الحر (Free PSA)', 'Measured with Total PSA to calculate Free/Total PSA ratio.', 'يُقاس مع PSA الكلي لحساب النسبة لتقييم البروستات بدقة.'],
        ['psa-total', 'PSA-Total', 'مستضد البروستات الكلي (Total PSA)', 'Prostate-specific antigen screening and monitoring marker for men.', 'فحص البروستات الكلي للرجال للكشف والمتابعة.']
      ]
    },
    {
      sectionKey: 'body-fluids',
      departmentId: 'clinical-chemistry',
      icon: 'droplet',
      section: { en: 'Body Fluids', ar: 'فحص سوائل الجسم' },
      fasting: { en: 'N/A (Submitted by physician)', ar: 'لا ينطبق (تُرسل من الطبيب)' },
      prep: { en: 'Deliver properly labeled sterile specimen immediately to reception.', ar: 'تسليم العينة المعقمة والموسومة فوراً إلى استقبال المختبر.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Biochemical and cellular analysis of ascitic, pleural, CSF, or synovial body fluids.',
        ar: 'تحليل كيميائي وخلوي لسوائل الجسم (الاستسقاء، الجنب، النخاع الشوكي، أو المفاصل).'
      },
      items: [
        ['bf-glucose', 'Body Fluid Glucose', 'الجلوكوز في سوائل الجسم', 'Measures glucose concentration in CSF, pleural, or ascitic fluid.', 'يقيس مستوى السكر في السائل الشوكي أو البلوري أو البطني.'],
        ['bf-protein', 'Body Fluid Protein', 'البروتين في سوائل الجسم', 'Distinguishes exudative vs transudative body fluid effusions.', 'يميز بين السوائل النضحية والارتشاحية.'],
        ['bf-albumin', 'Body Fluid Albumin', 'الألبومين في سوائل الجسم', 'Measures fluid albumin for SAAG calculation.', 'يقيس الألبومين في السائل لحساب معامل SAAG.'],
        ['bf-ada', 'Body Fluid Adenosine Deaminase', 'إنزيم ADA في سوائل الجسم', 'Supports diagnosis of tuberculous pleural, peritoneal, or CSF effusions.', 'يساعد في تشخيص الانصبابات السلية في السوائل.'],
        ['bf-albumin-gradient', 'Albumin Gradient (SAAG)', 'فرق الألبومين (SAAG)', 'Serum-ascites albumin gradient differentiating portal hypertension.', 'يحسب الفرق بين ألبومين المصل والسائل البطني لتحديد سبب الاستسقاء.'],
        ['bf-ldh', 'Body Fluid LDH', 'إنزيم LDH في سوائل الجسم', 'Applies Light criteria to classify pleural/body fluid effusions.', 'يقيس LDH في السوائل لتطبيق معايير لايت التفريقية.'],
        ['bf-cell-count-diff', 'Cell Count and Diff (Body Fluid)', 'تعداد وتفريق خلايا سوائل الجسم', 'Counts red and white blood cells with differential in body fluids.', 'يحصي خلايا الدم البيضاء والحمراء وتفريقها في سوائل الجسم.']
      ]
    },
    {
      sectionKey: 'routine-tests',
      departmentId: 'parasitology',
      icon: 'microscope',
      section: { en: 'Routine Tests', ar: 'الفحوصات الروتينية والطفيليات' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Use a clean sterile container; semen analysis requires 3–5 days abstinence.', ar: 'استخدم عبوة نظيفة؛ تحليل السائل المنوي يتطلب امتناعاً من 3 إلى 5 أيام.' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      defaultPurpose: {
        en: 'Routine microscopic and physical examination of urine, stool, or semen specimens.',
        ar: 'فحص مجهري وفيزيائي روتيني لعينات البول أو البراز أو السائل المنوي.'
      },
      items: [
        ['urine-analysis', 'Urine Analysis', 'تحليل البول الكامل (Urine Analysis)', 'Physical, chemical, and microscopic evaluation for urinary tract infection or renal markers.', 'فحص شامل للبول يكشف التهابات المسالك البولية والأملاح والخلايا.'],
        ['stool-analysis', 'Stool Analysis', 'تحليل البراز الكامل (Stool Analysis)', 'Microscopic screening for intestinal parasites, ova, cysts, and digestive markers.', 'فحص مجهري للطفيليات المعوية والديدان ومؤشرات الهضم.'],
        ['seminal-analysis', 'Seminal Analysis (WHO Method)', 'تحليل السائل المنوي (منهجية WHO)', 'Standardized WHO evaluation of sperm count, motility, vitality, and morphology.', 'فحص شامل للسائل المنوي وفق معايير منظمة الصحة العالمية (العدد، الحركة، الشكل).']
      ]
    },
    {
      sectionKey: 'microbiology',
      departmentId: 'microbiology',
      icon: 'microscope',
      section: { en: 'Microbiology & Cultures (C/S)', ar: 'الأحياء الدقيقة والمزارع البكتيرية' },
      fasting: { en: 'No fasting required', ar: 'لا يشترط الصيام' },
      prep: { en: 'Collect in a sterile container before starting antibiotics when possible.', ar: 'يُفضل جمع العينة في عبوة معقمة قبل بدء المضادات الحيوية إن أمكن.' },
      turnaround: { en: '48–72 hours (Stains: Same day)', ar: '48–72 ساعة (الصبغات: نفس اليوم)' },
      defaultPurpose: {
        en: 'Microbiological stain or culture and antibiotic sensitivity testing (C/S).',
        ar: 'صبغة مجهرية أو مزرعة بكتيرية مع اختبار الحساسية للمضادات الحيوية (C/S).'
      },
      items: [
        ['gram-stain', 'Gram Stain', 'صبغة جرام (Gram Stain)', 'Rapid microscopic classification of Gram-positive and Gram-negative bacteria.', 'فحص مجهري سريع لتصنيف البكتيريا موجبة وسالبة الجرام.', 'Same day', 'نفس اليوم'],
        ['ziehl-neelsen-stain', 'Ziehl-Neelsen Stain', 'صبغة زيل نيلسن (AFB)', 'Acid-fast bacilli microscopy for Mycobacterium tuberculosis.', 'فحص مجهري لعصيات الدرن (السل) المقاومة للحمض.', 'Same day', 'نفس اليوم'],
        ['albert-stain', 'Albert Stain', 'صبغة ألبرت (Albert Stain)', 'Special stain screening for Corynebacterium diphtheriae.', 'صبغة مجهرية متخصصة للكشف عن بكتيريا الدفتيريا.', 'Same day', 'نفس اليوم'],
        ['ascitic-fluid-cs', 'Ascitic Fluid for C/S', 'مزرعة سائل الاستسقاء البطني (C/S)', 'Bacterial culture and antibiotic sensitivity of ascitic fluid.', 'زراعة سائل الاستسقاء وتحديد المضاد الحيوي المناسب.'],
        ['blood-cs', 'Blood C/S', 'مزرعة الدم (Blood Culture)', 'Automated culture detecting bacteremia or fungemia with susceptibility testing.', 'زراعة الدم للكشف عن تجرثم الدم وتحديد المضادات الفعالة.', '3–5 days', '3–5 أيام'],
        ['breast-discharge-cs', 'Breast Discharge C/S', 'مزرعة إفرازات الثدي (C/S)', 'Culture and sensitivity of breast discharge specimens.', 'زراعة إفرازات الثدي وتحديد الحساسية للمضادات.'],
        ['csf-cs', 'CSF for C/S', 'مزرعة السائل النخاعي الشوكي (CSF C/S)', 'Urgent culture and sensitivity of cerebrospinal fluid.', 'زراعة عاجلة للسائل الشوكي للكشف عن التهاب السحايا.'],
        ['deep-abscess-cs', 'Deep Abscess for C/S', 'مزرعة الخراج العميق (C/S)', 'Aerobic/anaerobic culture and sensitivity from deep abscess aspirate.', 'زراعة عينات الخراج العميق وتحديد المضادات الحيوية.'],
        ['discharge-cs', 'Discharge for C/S', 'مزرعة الإفرازات (C/S)', 'Bacterial culture and antibiotic sensitivity of clinical discharge.', 'زراعة الإفرازات السريرية واختبار الحساسية الدوائية.'],
        ['ear-swab-cs', 'Ear Swab for C/S', 'مزرعة مسحة الأذن (C/S)', 'Identifies bacterial or fungal pathogens in otitis.', 'تحديد الميكروبات المسببة لالتهاب الأذن والمضاد المناسب.'],
        ['nasal-swab-cs', 'Nasal Swab for C/S', 'مزرعة مسحة الأنف (C/S)', 'Screens nasal carriage (such as MRSA) and respiratory pathogens.', 'زراعة مسحة الأنف للكشف عن البكتيريا والمكورات المقاومة.'],
        ['pharyngeal-swab-cs', 'Pharyngeal Swab for C/S', 'مزرعة مسحة البلعوم (C/S)', 'Culture and sensitivity for pharyngeal infections.', 'زراعة مسحة البلعوم لتحديد الميكروبات والمضاد المناسب.'],
        ['pleural-fluid-cs', 'Pleural Fluid for C/S', 'مزرعة سائل الجنب الصدري (C/S)', 'Culture and antibiotic sensitivity of pleural effusion.', 'زراعة سائل الجنب وتحديد الحساسية للمضادات.'],
        ['prostatic-fluid-cs', 'Prostatic Fluid for C/S', 'مزرعة سائل البروستات (C/S)', 'Culture and sensitivity for bacterial prostatitis evaluation.', 'زراعة سائل البروستات للكشف عن التهاب البروستات البكتيري.'],
        ['pus-cs', 'Pus for C/S', 'مزرعة الصديد / القيح (C/S)', 'Identifies wound/abscess bacteria and antibiotic sensitivities.', 'زراعة عينة الصديد وتحديد المضاد الحيوي الأنسب.'],
        ['semen-cs', 'Semen for C/S', 'مزرعة السائل المنوي (C/S)', 'Culture and sensitivity for male genital tract infection.', 'زراعة السائل المنوي للكشف عن الالتهابات البكتيرية.'],
        ['skin-scraping-fungus', 'Skin Scraping for Fungus', 'فحص قشور الجلد للفطريات (KOH / Culture)', 'Microscopic and culture screening for dermatophyte fungal infections.', 'فحص مجهري ومزرعة للكشف عن الفطريات الجلدية.'],
        ['skin-scraping-leishmania', 'Skin Scraping for Leishmania', 'فحص قشور الجلد لليشمانيا', 'Microscopic smear for cutaneous Leishmaniasis amastigotes.', 'فحص مجهري للكشف عن طفيلي الليشمانيا الجلدية.', 'Same day', 'نفس اليوم'],
        ['sputum-cs', 'Sputum for C/S', 'مزرعة البلغم (Sputum C/S)', 'Identifies lower respiratory bacterial pathogens and sensitivities.', 'زراعة البلغم لتحديد بكتيريا الجهاز التنفسي والمضادات الفعالة.'],
        ['sputum-afb', 'Sputum for AFB', 'فحص البلغم لعصيات السل (Sputum AFB)', 'Microscopic AFB smear screening for pulmonary tuberculosis.', 'فحص البلغم للكشف عن عصيات الدرن الرئوي.', 'Same day', 'نفس اليوم'],
        ['stool-cs', 'Stool for C/S', 'مزرعة البراز (Stool C/S)', 'Culture for enteric pathogens such as Salmonella and Shigella.', 'زراعة البراز للكشف عن البكتيريا المعوية مثل السالمونيلا والشيجيلا.'],
        ['throat-swab-cs', 'Throat Swab for C/S', 'مزرعة مسحة الحلق (C/S)', 'Detects Group A Streptococcus and throat pathogens.', 'زراعة مسحة الحلق للكشف عن التهاب الحلق البكتيري.'],
        ['urethral-discharge-cs', 'Urethral Discharge C/S', 'مزرعة إفرازات الإحليل (C/S)', 'Culture and antibiotic sensitivity of urethral discharge.', 'زراعة إفرازات الإحليل وتحديد المضاد الحيوي المناسب.'],
        ['urethral-discharge-gram', 'Urethral Discharge for Gram Stain', 'صبغة جرام لإفرازات الإحليل', 'Rapid microscopy for intracellular diplococci and inflammation.', 'فحص مجهري سريع بصبغة جرام لإفرازات الإحليل.', 'Same day', 'نفس اليوم'],
        ['urine-cs', 'Urine for C/S', 'مزرعة البول (Urine C/S)', 'Quantifies urinary bacteria and determines effective antibiotics.', 'زراعة البول لتحديد البكتيريا المسببة للالتهاب والمضاد الفعال.'],
        ['vaginal-swab-cs', 'Vaginal Swab for C/S', 'مزرعة مسحة مهبلية (C/S)', 'Identifies bacterial or yeast pathogens with susceptibility testing.', 'زراعة المسحة المهبلية لتحديد البكتيريا أو الفطريات والمضاد المناسب.'],
        ['urine-24hr-afb', '24 hr Urine for AFB', 'بول 24 ساعة لعصيات السل (AFB)', 'Screens for renal or genitourinary tuberculosis.', 'فحص بول 24 ساعة للكشف عن درن المسالك البولية.', 'Same day / Culture', 'نفس اليوم / مزرعة']
      ]
    },
    {
      sectionKey: 'histopathology',
      departmentId: 'histopathology',
      icon: 'layers',
      section: { en: 'Histopathology & Cytology', ar: 'علم الأنسجة والخلايا' },
      fasting: { en: 'N/A (Submitted by clinic / FNA)', ar: 'لا ينطبق (عينة جراحية أو سحب بالإبرة)' },
      prep: { en: 'Submit with clinical history and properly labeled formalin or slide container.', ar: 'يُرسل مع التاريخ السريري وفي عبوة فورمالين أو شرائح موسومة بالكامل.' },
      turnaround: { en: '3–5 working days', ar: '3–5 أيام عمل' },
      defaultPurpose: {
        en: 'Microscopic histopathological or cytopathological diagnostic examination.',
        ar: 'فحص مجهري تشخيصي لعينات الأنسجة أو الخلايا.'
      },
      items: [
        ['biopsy', 'Biopsy', 'فحص الخزعة النسيجية (Biopsy)', 'Complete histopathological evaluation of surgical or endoscopic tissue biopsies.', 'تقييم نسيجي دقيق لعينات الخزعات الجراحية أو التنظيرية.'],
        ['pap-smear', 'Pap Smear', 'مسحة عنق الرحم (Pap Smear)', 'Cervical cytology screening for cellular changes and preventive health.', 'فحص خلوي لعنق الرحم للكشف المبكر والوقاية.'],
        ['body-fluid-cytology', 'Body Fluid Cytology', 'الفحص الخلوي لسوائل الجسم', 'Cytological assessment of pleural, ascitic, or CSF fluids for abnormal cells.', 'فحص خلايا سوائل الجسم للكشف عن أي تغيرات غير طبيعية.'],
        ['cytology', 'Cytology', 'علم الخلايا العام (Cytology)', 'Microscopic evaluation of exfoliated or brushed cell specimens.', 'فحص مجهري للعينات الخلوية المتنوعة.'],
        ['fna-thyroid', 'FNA from Thyroid', 'خزعة الإبرة الدقيقة للغدة الدرقية (FNA)', 'Fine-needle aspiration cytology for thyroid nodule evaluation.', 'فحص خلوي لعينة السحب بالإبرة الدقيقة من عقيدات الغدة الدرقية.'],
        ['fna-breast', 'FNA from Breast', 'خزعة الإبرة الدقيقة للثدي (FNA)', 'Fine-needle aspiration cytology for breast lump assessment.', 'فحص خلوي لعينة السحب بالإبرة الدقيقة من كتل الثدي.'],
        ['splenic-puncture', 'Splenic Puncture', 'فحص عينة بزل الطحال', 'Microscopic evaluation of splenic aspirate (including Leishmania / cytology).', 'فحص مجهري لعينة الطحال لتشخيص الليشمانيا أو الأمراض الخلوية.']
      ]
    }
  ];

  var TESTS = [];
  TEST_GROUPS.forEach(function (group) {
    group.items.forEach(function (item) {
      TESTS.push({
        id: item[0],
        departmentId: group.departmentId,
        sectionKey: group.sectionKey,
        section: group.section,
        name: { en: item[1], ar: item[2] },
        purpose: {
          en: item[3] || group.defaultPurpose.en,
          ar: item[4] || group.defaultPurpose.ar
        },
        fasting: group.fasting,
        prep: group.prep,
        turnaround: {
          en: item[5] || group.turnaround.en,
          ar: item[6] || group.turnaround.ar
        }
      });
    });
  });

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
        en: 'Core annual baseline screening covering blood counts, glucose, lipid profile, liver, kidney, and routine urine analysis.',
        ar: 'فحص دوري أساسي يغطي تعداد الدم، السكر الصائم، الدهون، وظائف الكبد والكلى، وتحليل البول الكامل.'
      },
      includedTests: {
        en: ['CBC (Complete Blood Count)', 'FBS (Fasting Blood Sugar)', 'Cholesterol, HDLc, LDLc & Triglycerides', 'ALT/GPT, AST/GOT, Urea & Creatinine', 'Urine Analysis'],
        ar: ['تعداد الدم الكامل (CBC)', 'سكر الدم الصائم (FBS)', 'الكوليسترول والدهون الثلاثية', 'إنزيمات الكبد ووظائف الكلى', 'تحليل البول الكامل']
      },
      fasting: { en: '8–10 hours overnight fasting', ar: 'صيام ليلي من 8 إلى 10 ساعات' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Essential', ar: 'الأساسية' }
    },
    {
      id: 'complete-body-panel',
      categoryId: 'complete-body',
      featured: true,
      name: { en: 'Comprehensive Whole-Body Checkup', ar: 'باقة الفحص الشامل المتكامل' },
      desc: {
        en: 'Broad multi-system evaluation combining hematology, metabolic, thyroid, vitamins, iron reserves, and viral screening.',
        ar: 'تقييم شامل لأجهزة الجسم يجمع تحاليل الدم والأيض والغدة الدرقية والفيتامينات ومخزون الحديد.'
      },
      includedTests: {
        en: ['CBC + ESR', 'FBS & HbA1C', 'LFT, Urea, Creatinine & Uric Acid', 'Cholesterol, HDLc, LDLc & Triglycerides', 'TSH, FT4, Vit D3, Vit B12 & Ferritin'],
        ar: ['CBC وسرعة الترسيب (ESR)', 'السكر الصائم والتراكمي (HbA1C)', 'وظائف الكبد والكلى وحمض اليوريك', 'ملف الدهون الكامل', 'الغدة الدرقية وفيتامين D3 وB12 والفيريتين']
      },
      fasting: { en: '9–12 hours fasting recommended', ar: 'ينصح بالصيام 9–12 ساعة' },
      turnaround: { en: 'Within 24 hours', ar: 'خلال 24 ساعة' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Popular Choice', ar: 'الأكثر طلباً' }
    },
    {
      id: 'mens-health-panel',
      categoryId: 'mens-health',
      featured: false,
      name: { en: 'Men\'s Preventive Health Panel', ar: 'باقة صحة الرجل الوقائية' },
      desc: {
        en: 'Focused screening for men covering cardiovascular lipids, diabetes, liver/kidney function, prostate (PSA), and testosterone.',
        ar: 'فحص مخصص للرجل يغطي القلب والدهون والسكري والكبد والكلى وفحص البروستات (PSA) والهرمونات.'
      },
      includedTests: {
        en: ['CBC & Ferritin', 'FBS, HbA1C & Lipid Profile', 'ALT/GPT, AST/GOT, Urea & Creatinine', 'TSH & Vit D3', 'PSA-Total & Testosterone'],
        ar: ['CBC والفيريتين', 'السكر الصائم والتراكمي والدهون', 'وظائف الكبد والكلى', 'الغدة الدرقية وفيتامين D3', 'مستضد البروستات (PSA-Total) والتستوستيرون']
      },
      fasting: { en: '9–12 hours fasting', ar: 'صيام 9–12 ساعة' },
      turnaround: { en: 'Within 24 hours', ar: 'خلال 24 ساعة' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'womens-health-panel',
      categoryId: 'womens-health',
      featured: true,
      name: { en: 'Women\'s Vitality & Balance Panel', ar: 'باقة صحة وتوازن المرأة' },
      desc: {
        en: 'Tailored evaluation of anemia, thyroid balance, Vitamin D3, B12, calcium, and metabolic wellness for women.',
        ar: 'تقييم مخصص للمرأة يشمل فقر الدم والغدة الدرقية وفيتامين D3 وB12 والكالسيوم وصحة الأيض.'
      },
      includedTests: {
        en: ['CBC, Ferritin, Iron & TIBC', 'FT3, FT4 & TSH', 'Vit D3 & Vit B12', 'Calcium & Inorganic Phosphorus', 'FBS & Lipid Profile'],
        ar: ['CBC والفيريتين والحديد وTIBC', 'الغدة الدرقية (TSH, FT3, FT4)', 'فيتامين D3 وفيتامين B12', 'الكالسيوم والفوسفور', 'السكر الصائم وملف الدهون']
      },
      fasting: { en: '8–10 hours fasting', ar: 'صيام 8–10 ساعات' },
      turnaround: { en: 'Within 24 hours', ar: 'خلال 24 ساعة' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: { en: 'Family Favorite', ar: 'مفضلة للعائلة' }
    },
    {
      id: 'childrens-health-panel',
      categoryId: 'childrens-health',
      featured: false,
      name: { en: 'Children\'s Growth & Immunity Checkup', ar: 'باقة نمو ومناعة الطفل' },
      desc: {
        en: 'Gentle pediatric screening for blood health, iron stores, Vitamin D3, calcium, and routine stool/urine check.',
        ar: 'فحص لطيف للأطفال يتابع صحة الدم ومخزون الحديد وفيتامين D3 والكالسيوم وتحليل البول والبراز.'
      },
      includedTests: {
        en: ['CBC & Blood Film Morphology', 'Ferritin & Iron', 'Vit D3 & Calcium', 'Urine Analysis & Stool Analysis'],
        ar: ['تعداد الدم الكامل وفحص الفيلم المجهري', 'الفيريتين والحديد', 'فيتامين D3 والكالسيوم', 'تحليل البول والبراز الكامل']
      },
      fasting: { en: 'No fasting required for children', ar: 'لا يشترط الصيام للأطفال' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'diabetes-screening-panel',
      categoryId: 'diabetes-screening',
      featured: false,
      name: { en: 'Diabetes & Metabolic Control Panel', ar: 'باقة فحص ومتابعة السكري' },
      desc: {
        en: 'Assesses short-term and 3-month blood sugar control, insulin resistance, kidney micro-albumin, and lipid status.',
        ar: 'تقييم سكر الدم الصائم والتراكمي والأنسولين وزلال البول الدقيق ومستوى الدهون.'
      },
      includedTests: {
        en: ['FBS & 2hPP Glucose', 'HbA1C (3-Month Average)', 'Insulin & C-Peptide', 'Micro-Albumin Urine, Albumin/Creatinine Ratio & Creatinine', 'Cholesterol, HDLc, LDLc & Triglycerides'],
        ar: ['السكر الصائم وبعد الأكل بساعتين', 'السكر التراكمي (HbA1C)', 'الأنسولين والببتيد الرابط (C-Peptide)', 'زلال البول الدقيق ونسبة الألبومين/الكرياتينين', 'ملف الدهون الكامل']
      },
      fasting: { en: '8–10 hours fasting', ar: 'صيام 8–10 ساعات' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'heart-health-panel',
      categoryId: 'heart-health',
      featured: false,
      name: { en: 'Cardiovascular Wellness Panel', ar: 'باقة صحة القلب والشرايين' },
      desc: {
        en: 'Evaluates lipid fractions, cardiac enzymes, inflammatory markers (CRP), glycemic load, and electrolyte balance.',
        ar: 'تقيس مؤشرات الدهون وإنزيمات القلب وبروتين الالتهاب (CRP) والسكر وتوازن الأملاح.'
      },
      includedTests: {
        en: ['Cholesterol, HDLc, LDLc & Triglycerides', 'CRP & Homocysteine', 'CK, CK-MB & LDH', 'HbA1C & FBS', 'Na+, K+, Mg+, Cl- & Creatinine'],
        ar: ['الكوليسترول والدهون الثلاثية', 'CRP والهوموسيستين', 'إنزيمات القلب CK وCK-MB وLDH', 'السكر التراكمي والصائم', 'الأملاح ووظائف الكلى']
      },
      fasting: { en: '9–12 hours fasting', ar: 'صيام 9–12 ساعة' },
      turnaround: { en: 'Same day', ar: 'نفس اليوم' },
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
        ar: 'تكشف عن نقص الفيتامينات والمعادن المرتبط بالإرهاق أو تساقط الشعر أو ضعف المناعة.'
      },
      includedTests: {
        en: ['Vit D3 & Vit B12', 'Folate', 'Ferritin, Iron & TIBC', 'Calcium, Mg+ & Zinc'],
        ar: ['فيتامين D3 وفيتامين B12', 'حمض الفوليك (Folate)', 'الفيريتين والحديد وTIBC', 'الكالسيوم والمغنيسيوم والزنك']
      },
      fasting: { en: 'Morning sample recommended', ar: 'يفضل السحب في الفترة الصباحية' },
      turnaround: { en: 'Within 24 hours', ar: 'خلال 24 ساعة' },
      priceLabel: { en: 'Price Upon Inquiry', ar: 'السعر عند الاستفسار' },
      discountBadge: null
    },
    {
      id: 'senior-health-panel',
      categoryId: 'senior-health',
      featured: false,
      name: { en: 'Senior Care & Home Monitoring Panel', ar: 'باقة رعاية كبار السن' },
      desc: {
        en: 'Designed for older adults with optional home sample collection and comprehensive organ review.',
        ar: 'مصممة لكبار السن مع خيار السحب المنزلي المريح ومراجعة شاملة لوظائف الجسم الحيوية.'
      },
      includedTests: {
        en: ['CBC & Ferritin', 'Urea, Creatinine, Na+, K+ & LFT', 'HbA1C & Lipid Profile', 'TSH, Vit D3 & Calcium'],
        ar: ['CBC والفيريتين', 'الكلى والكبد والأملاح', 'السكر التراكمي والدهون', 'الغدة الدرقية وفيتامين D3 والكالسيوم']
      },
      fasting: { en: '8–10 hours fasting (Home collection available)', ar: 'صيام 8–10 ساعات (يتوفر السحب المنزلي)' },
      turnaround: { en: 'Within 24 hours', ar: 'خلال 24 ساعة' },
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

  function openTestModal(testId, fromSectionKey) {
    var test = TESTS.find(function (item) { return item.id === testId; });
    if (!test || !global.YemenLabModal) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    var isAr = lang === 'ar';

    var sectionLabel = test.section ? pick(test.section, lang) : '';
    var deptLabel = getDeptName(test.departmentId, lang);

    var backBtnHtml = fromSectionKey
      ? '<button type="button" class="btn btn--outline btn--sm" data-back-section="' + fromSectionKey + '">' + (isAr ? '→ العودة إلى ' + sectionLabel : '← Back to ' + sectionLabel) + '</button>'
      : '';

    var html =
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;">' +
            '<span class="badge badge--teal">' + deptLabel + '</span>' +
            (sectionLabel ? '<span class="badge badge--green">' + sectionLabel + '</span>' : '') +
          '</div>' +
          backBtnHtml +
        '</div>' +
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

    var modalBody = document.getElementById('yl-modal-body');
    if (modalBody && fromSectionKey) {
      var backBtn = modalBody.querySelector('[data-back-section]');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          openCategoryModal(fromSectionKey);
        });
      }
    }
  }

  function openCategoryModal(sectionKey) {
    var group = TEST_GROUPS.find(function (g) { return g.sectionKey === sectionKey; });
    if (!group || !global.YemenLabModal) return;
    var lang = global.YemenLabI18n.getLang();
    var pick = global.YemenLabI18n.pick;
    var t = global.YemenLabI18n.t;
    var isAr = lang === 'ar';

    var groupTests = TESTS.filter(function (item) { return item.sectionKey === sectionKey; });
    var countText = isAr ? groupTests.length + ' فحص' : groupTests.length + (groupTests.length === 1 ? ' Test' : ' Tests');
    var placeholder = isAr ? 'ابحث داخل هذا القسم...' : 'Search within this category...';

    var html =
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.65rem;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;">' +
            '<span class="badge badge--teal">' + getDeptName(group.departmentId, lang) + '</span>' +
            '<span class="badge badge--green">' + countText + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="search-input-wrap" style="flex:0 0 auto;">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
            '<circle cx="11" cy="11" r="8" />' +
            '<line x1="21" y1="21" x2="16.65" y2="16.65" />' +
          '</svg>' +
          '<input type="search" class="input" id="modal-cat-search" placeholder="' + placeholder + '" aria-label="' + placeholder + '">' +
        '</div>' +
        '<div class="modal-test-list" id="modal-cat-test-list"></div>' +
      '</div>';

    global.YemenLabModal.open(pick(group.section, lang), html);

    var modalBody = document.getElementById('yl-modal-body');
    if (!modalBody) return;
    var listEl = modalBody.querySelector('#modal-cat-test-list');
    var searchEl = modalBody.querySelector('#modal-cat-search');

    function renderModalList() {
      var q = searchEl ? searchEl.value.trim() : '';
      var matches = groupTests.filter(function (item) {
        if (!q) return true;
        return global.YemenLabFilters.matchesQuery([
          pick(item.name, 'en'),
          pick(item.name, 'ar'),
          pick(item.purpose, lang)
        ], q);
      });

      if (!matches.length) {
        listEl.innerHTML = '<div class="empty-state" style="padding:1.5rem;"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      listEl.innerHTML = matches.map(function (item) {
        return (
          '<div class="modal-test-item">' +
            '<div class="modal-test-item__info">' +
              '<h4 class="modal-test-item__title">' + pick(item.name, lang) + '</h4>' +
              '<p class="modal-test-item__desc">' + pick(item.purpose, lang) + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn--outline btn--sm" data-open-test="' + item.id + '">' + t('common.viewDetails', lang) + '</button>' +
          '</div>'
        );
      }).join('');
    }

    renderModalList();

    if (searchEl) {
      searchEl.addEventListener('input', renderModalList);
    }

    listEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-open-test]');
      if (btn) {
        openTestModal(btn.getAttribute('data-open-test'), sectionKey);
      }
    });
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
    var testsCountEl = document.getElementById('tests-count');
    var catGrid = document.getElementById('test-categories-grid');
    var activeBar = document.getElementById('tests-active-bar');

    var activeSectionKey = null;

    function getCategoryIconSvg(icon) {
      var map = {
        droplet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
        flask: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6"/><path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3"/></svg>',
        microscope: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/></svg>',
        shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        activity: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        dna: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993"/><path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"/></svg>',
        sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
        pill: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
        target: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        layers: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>'
      };
      return map[icon] || map.flask;
    }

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

    function renderCategoryWidgets() {
      if (!catGrid) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var isAr = lang === 'ar';

      catGrid.innerHTML = TEST_GROUPS.map(function (group) {
        var count = group.items.length;
        var previewNames = group.items.slice(0, 3).map(function (it) {
          return isAr ? it[2] : it[1];
        }).join(' • ');
        var countLabel = isAr ? count + ' فحص' : count + (count === 1 ? ' Test' : ' Tests');
        var browseLabel = isAr ? 'عرض الفحوصات ←' : 'View Tests →';

        return (
          '<button type="button" class="test-cat-card" data-section-key="' + group.sectionKey + '">' +
          '<div class="test-cat-card__top">' +
          '<span class="test-cat-card__icon">' + getCategoryIconSvg(group.icon) + '</span>' +
          '<span class="badge badge--teal">' + countLabel + '</span>' +
          '</div>' +
          '<h3 class="test-cat-card__title">' + pick(group.section, lang) + '</h3>' +
          '<p class="test-cat-card__preview">' + previewNames + (count > 3 ? '…' : '') + '</p>' +
          '<div class="test-cat-card__footer">' +
          '<span>' + getDeptName(group.departmentId, lang) + '</span>' +
          '<span>' + browseLabel + '</span>' +
          '</div>' +
          '</button>'
        );
      }).join('');
    }

    function renderTests() {
      if (!testsGrid) return;
      var lang = global.YemenLabI18n.getLang();
      var pick = global.YemenLabI18n.pick;
      var t = global.YemenLabI18n.t;
      var isAr = lang === 'ar';
      var q = testSearch ? testSearch.value.trim() : '';
      var deptVal = testDept ? testDept.value : '';
      var sortVal = testSort ? testSort.value : 'name';

      // Show Category Widgets overview when no category is clicked and no search/dept filter is active
      if (!activeSectionKey && !q && !deptVal && catGrid) {
        renderCategoryWidgets();
        catGrid.hidden = false;
        if (activeBar) activeBar.hidden = true;
        if (testsCountEl) testsCountEl.hidden = true;
        testsGrid.hidden = true;
        testsGrid.innerHTML = '';
        return;
      }

      if (catGrid) catGrid.hidden = true;
      testsGrid.hidden = false;

      var filtered = TESTS.filter(function (test) {
        var secMatch = !activeSectionKey || test.sectionKey === activeSectionKey;
        var deptMatch = !deptVal || test.departmentId === deptVal;
        var secEn = test.section ? test.section.en : '';
        var secAr = test.section ? test.section.ar : '';
        var fields = [pick(test.name, 'en'), pick(test.name, 'ar'), pick(test.purpose, lang), secEn, secAr, getDeptName(test.departmentId, lang)];
        return secMatch && deptMatch && global.YemenLabFilters.matchesQuery(fields, q);
      });

      filtered = global.YemenLabFilters.sortByLocale(filtered, function (item) {
        return sortVal === 'dept' ? getDeptName(item.departmentId, lang) : pick(item.name, lang);
      }, lang);

      if (activeBar) {
        var activeGroup = activeSectionKey ? TEST_GROUPS.find(function (g) { return g.sectionKey === activeSectionKey; }) : null;
        var barTitle = activeGroup
          ? pick(activeGroup.section, lang)
          : (deptVal ? getDeptName(deptVal, lang) : (isAr ? 'نتائج البحث' : 'Search Results'));
        var backText = isAr ? '→ جميع الفئات' : '← All Categories';
        var countText = isAr ? filtered.length + ' فحص' : filtered.length + (filtered.length === 1 ? ' Test' : ' Tests');

        activeBar.hidden = false;
        activeBar.innerHTML =
          '<div class="tests-active-bar__left">' +
          '<button type="button" class="btn btn--outline btn--sm" id="tests-back-categories">' + backText + '</button>' +
          '<h3 class="tests-active-bar__title">' + barTitle + '</h3>' +
          '</div>' +
          '<span class="badge badge--teal">' + countText + '</span>';
      }

      if (testsCountEl) {
        testsCountEl.hidden = true;
      }

      if (!filtered.length) {
        testsGrid.innerHTML = '<div class="empty-state"><p>' + t('common.noResults', lang) + '</p></div>';
        return;
      }

      testsGrid.innerHTML = filtered.map(function (test) {
        var badgeLabel = test.section ? pick(test.section, lang) : getDeptName(test.departmentId, lang);
        return (
          '<article class="card reveal is-visible">' +
          '<span class="badge badge--teal" style="align-self:flex-start;margin-bottom:0.75rem;">' + badgeLabel + '</span>' +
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

    if (catGrid) {
      catGrid.addEventListener('click', function (e) {
        var card = e.target.closest('[data-section-key]');
        if (!card) return;
        openCategoryModal(card.getAttribute('data-section-key'));
      });
    }

    if (activeBar) {
      activeBar.addEventListener('click', function (e) {
        if (e.target.closest('#tests-back-categories')) {
          activeSectionKey = null;
          if (testSearch) testSearch.value = '';
          if (testDept) testDept.value = '';
          renderTests();
        }
      });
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

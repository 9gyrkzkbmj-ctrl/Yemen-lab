/**
 * Yemen Lab — Bilingual Translation Dictionary & i18n Engine (EN / AR)
 * Supports dynamic LTR / RTL switching, localStorage persistence, and Lato / Alexandria fonts.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'yl_lang';
  var currentLang = null;

  var TRANSLATIONS = {
    en: {
      'brand.name': 'Yemen Lab',
      'brand.arabicSubtitle': 'Yemen Lab for Medical Diagnostics',
      'brand.tagline': 'It is about Family.',
      'brand.address': 'Alsafia, Abu Dhabi St., above Al-Kuraimi Bank • Al-Zubairi St., In front of Gaza Roundabout Bridge (formerly KFC), next to Adhban Building',
      'brand.phone': '+967 781 010 451',
      'brand.email': 'info@yemenlab.net',
      'brand.hours': 'Open 24 Hours (Thu & Fri until 11:00 PM)',

      'nav.home': 'Home',
      'nav.doctors': 'Doctors',
      'nav.departments': 'Departments',
      'nav.packages': 'Tests & Packages',
      'nav.offers': 'Offers',
      'nav.about': 'About Us',
      'nav.contact': 'Contact Us',
      'nav.appointment': 'Book an Appointment',
      'nav.menu': 'Menu',
      'nav.close': 'Close menu',
      'nav.skip': 'Skip to main content',
      'nav.allDepartments': 'All Medical Departments',
      'nav.individualTests': 'Individual Tests',
      'nav.healthPackages': 'Health Packages',

      'common.learnMore': 'Learn More',
      'common.viewDetails': 'View Details',
      'common.viewProfile': 'View Profile',
      'common.viewDepartment': 'View Department',
      'common.bookNow': 'Book Now',
      'common.bookPackage': 'Book Package',
      'common.requestHome': 'Request Home Collection',
      'common.exploreServices': 'Explore Our Services',
      'common.discoverPackages': 'Discover Our Packages',
      'common.contactUs': 'Contact Us',
      'common.whatsapp': 'WhatsApp Us',
      'common.search': 'Search',
      'common.all': 'All',
      'common.resetFilters': 'Reset Filters',
      'common.noResults': 'No matching items found. Try adjusting your search or filter.',
      'common.sortBy': 'Sort by:',
      'common.demoNoticeTitle': 'Demonstration Content Notice',
      'common.backToTop': 'Back to top',
      'common.priceInquiry': 'Price Upon Inquiry',
      'common.sampleProfileBadge': 'Sample Specialist Profile',
      'common.demoOfferBadge': 'Sample Campaign',
      'common.closeModal': 'Close',

      'hero.pill': 'It is about Family.',
      'hero.title': 'Your Health.',
      'hero.titleAccent': 'Our Priority.',
      'hero.brandMain': 'Yemen Lab',
      'hero.brandSub': 'Medical Laboratory.',
      'hero.desc': 'Yemen Lab',
      'hero.trust1': 'High-Precision Diagnostics',
      'hero.trust2': 'Family-Centered Care',
      'hero.trust3': 'Home Sample Collection',
      'hero.floatingTitle': 'Trusted Family Diagnostics',
      'hero.floatingSub': 'Alsafia Branch • Al-Zubairi Branch, Sana\'a',

      'home.welcomeEyebrow': 'Welcome to Yemen Lab',
      'home.welcomeTitle': 'A Diagnostic Partner Built Around Your Family\'s Health',
      'home.welcomeP1': 'Yemen Lab is committed to providing reliable results and accurate diagnoses—a welcoming place where you can entrust your family and loved ones with confidence.',
      'home.welcomeP2': 'By continuously implementing modern laboratory technologies and international quality practices, we deliver attentive, patient-centered care that makes every visitor feel respected, informed, and supported.',
      'home.welcomeHighlight1': 'Reliable & Accurate Results',
      'home.welcomeHighlight2': 'Modern Laboratory Technologies',
      'home.welcomeHighlight3': 'Transparent & Compassionate Care',

      'home.whyEyebrow': 'Why Choose Yemen Lab?',
      'home.whyTitle': 'Six Pillars of Diagnostic Excellence',
      'home.whyLead': 'Guided by our brand values—quality, transparency, innovation, accessibility, trust, and accountability.',
      'why.1.title': 'Accurate Results',
      'why.1.desc': 'Strict internal quality verification and precision workflows designed to support confident clinical decisions.',
      'why.2.title': 'Qualified Professionals',
      'why.2.desc': 'Dedicated medical laboratory specialists and caring staff committed to respectful, attentive service.',
      'why.3.title': 'Modern Technology',
      'why.3.desc': 'Automated diagnostic platforms and contemporary analytical instruments supporting consistent turnaround.',
      'why.4.title': 'Quality Standards',
      'why.4.desc': 'Structured laboratory procedures, careful specimen handling, and continuous operational review.',
      'why.5.title': 'Patient-Centered Care',
      'why.5.desc': 'Clear explanations, accessible pricing clarity, and supportive guidance from sample draw to report.',
      'why.6.title': 'Family-Focused Healthcare',
      'why.6.desc': 'Comprehensive checkups tailored for children, parents, and seniors—because truly, it is about Family.',

      'home.deptsEyebrow': 'Medical Departments',
      'home.deptsTitle': 'Specialized Laboratory Divisions',
      'home.deptsLead': 'Explore our core diagnostic units supporting routine checkups and specialized clinical investigations.',
      'home.deptsBtn': 'All Departments',

      'home.doctorsEyebrow': 'Our Medical Team',
      'home.doctorsTitle': 'Our Doctors',
      'home.doctorsLead': 'Representative directory profiles ready to be populated with confirmed Yemen Lab physician credentials.',
      'home.doctorsBtn': 'View All Doctors',

      'home.packagesEyebrow': 'Featured Packages',
      'home.packagesTitle': 'Preventive Checkup Panels for Every Stage',
      'home.packagesLead': 'Curated laboratory screening packages designed for proactive family health monitoring.',
      'home.packagesBtn': 'All Tests & Packages',

      'home.offersEyebrow': 'Special Offers',
      'home.offersTitle': 'Seasonal Health Campaigns & Promotions',
      'home.offersLead': 'Illustrative promotional offers demonstrating how Yemen Lab highlights seasonal screening initiatives.',
      'home.offersBtn': 'Explore All Offers',

      'home.collectionEyebrow': 'Home Sample Collection',
      'home.collectionTitle': 'Trusted Laboratory Care in the Comfort of Your Home',
      'home.collectionDesc': 'Whether caring for elderly parents, young children, or managing a busy family schedule, our mobile phlebotomy team brings sterile, gentle sample collection directly to your doorstep in Sana\'a.',
      'home.collectionB1': 'Sterile single-use collection kits & temperature-controlled transport',
      'home.collectionB2': 'Gentle, trained phlebotomists respecting family privacy and comfort',
      'home.collectionB3': 'Convenient morning & evening appointment windows',
      'home.collectionB4': 'Digital result notification for peace of mind',

      'home.statsEyebrow': 'At a Glance',
      'home.statsTitle': 'Measuring Our Commitment to Community Health',
      'home.statsLead': 'Metrics below are editable demonstration placeholders ready for verified Yemen Lab operational figures.',
      'stat.1.val': '8+',
      'stat.1.label': 'Specialized Lab Units',
      'stat.1.note': 'Core diagnostic disciplines',
      'stat.2.val': '100+',
      'stat.2.label': 'Diagnostic Tests (Placeholder)',
      'stat.2.note': 'Update with verified catalog count',
      'stat.3.val': '9',
      'stat.3.label': 'Family Health Panel Categories',
      'stat.3.note': 'Preventive screening pathways',
      'stat.4.val': '24h',
      'stat.4.label': 'Standard Turnaround Goal',
      'stat.4.note': 'Varies by clinical assay',

      'home.testiEyebrow': 'Patient Stories',
      'home.testiTitle': 'What Families Say About Their Experience',
      'home.testiLead': 'Demonstration patient feedback illustrating our service values until approved testimonials are published.',

      'home.faqEyebrow': 'Frequently Asked Questions',
      'home.faqTitle': 'Helpful Answers Before Your Visit',
      'home.faqLead': 'Quick guidance on fasting, home sample collection, appointments, and receiving your laboratory reports.',

      'home.ctaTitle': 'Your Health Deserves the Best Care.',
      'home.ctaDesc': 'Speak with our patient care team to schedule a visit, arrange home sample collection, or choose the right family screening panel.',

      'footer.desc': 'Committed to reliable results, accurate diagnostics, and compassionate healthcare for every family in Yemen.',
      'footer.quickLinks': 'Quick Links',
      'footer.departments': 'Departments',
      'footer.contactTitle': 'Contact & Hours',
      'footer.copyright': '© 2026 Yemen Lab. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms & Conditions',

      'doctors.heroTitle': 'Our Doctors',
      'doctors.heroDesc': 'Meet the clinical leadership and laboratory professionals guiding accurate diagnostics and patient care.',
      'doctors.notice': 'Directory Transparency: Specialist profiles below are structured demonstration templates with placeholder names and credentials. Replace entries in js/doctors.js with verified Yemen Lab physician profiles.',
      'doctors.searchPlaceholder': 'Search by specialist name, role, or focus...',
      'doctors.filterSpec': 'All Specializations',
      'doctors.filterDept': 'All Departments',
      'doctors.bioTitle': 'Professional Overview',
      'doctors.focusTitle': 'Areas of Clinical Focus',
      'doctors.scheduleTitle': 'Consultation Availability',
      'doctors.bookWith': 'Request Consultation',
      'doctors.backToDir': 'Back to Doctors Directory',

      'depts.heroTitle': 'Medical Departments',
      'depts.heroDesc': 'Eight specialized diagnostic divisions combining modern instrumentation with careful clinical oversight.',
      'depts.notice': 'Department Directory: Services and representative tests listed below serve as clear clinical overviews subject to official Yemen Lab catalog confirmation.',
      'depts.searchPlaceholder': 'Search departments, procedures, or tests...',
      'depts.servicesTitle': 'Core Laboratory Services',
      'depts.relatedTestsTitle': 'Representative Diagnostic Tests',
      'depts.backToAll': 'Back to All Departments',
      'depts.bookDept': 'Book a Test in This Department',

      'packages.heroTitle': 'Tests & Health Packages',
      'packages.heroDesc': 'Browse individual laboratory investigations and comprehensive preventive packages for every family member.',
      'packages.notice': 'Pricing & Clinical Guidance Notice: No unverified prices or clinical claims are fabricated. Pricing is displayed as an editable placeholder ("Price Upon Inquiry") and preparation notes are general guidance—always confirm fasting or medication instructions with your physician or our lab team.',
      'packages.tabTests': 'Individual Tests',
      'packages.tabPackages': 'Health Packages',
      'packages.searchTests': 'Search test name, purpose, or department...',
      'packages.searchPackages': 'Search package name or category...',
      'packages.sortNameAsc': 'Name (A–Z)',
      'packages.sortDept': 'Department',
      'packages.sortCategory': 'Category',
      'packages.fastingLabel': 'Fasting Guidance',
      'packages.turnaroundLabel': 'Estimated Turnaround',
      'packages.prepLabel': 'Preparation Notes',
      'packages.purposeLabel': 'Test Purpose',
      'packages.includedTests': 'Representative Included Parameters',
      'packages.backToPackages': 'Back to Tests & Packages',

      'offers.heroTitle': 'Special Offers & Campaigns',
      'offers.heroDesc': 'Seasonal preventive health promotions designed to make regular screening accessible for every household.',
      'offers.notice': 'Demonstration Campaigns: Promotional banners and expiry dates shown below are sample campaigns ready to be updated with official Yemen Lab seasonal offers.',
      'offers.featuredBadge': 'Featured Campaign',
      'offers.termsLabel': 'Terms & Conditions',
      'offers.validUntil': 'Campaign Validity',

      'about.heroTitle': 'Yemen Lab Medical Laboratory',
      'about.heroDesc': 'Built on our Brand Guidelines Manual—dedicated to trust, accuracy, innovation, and family-first medical diagnostics.',
      'about.storyEyebrow': 'Our Story & Identity',
      'about.storyTitle': 'Putting Patient Health Ahead of Everything Else',
      'about.visionTitle': 'Our Vision',
      'about.missionTitle': 'Our Mission',
      'about.goalsTitle': 'Our Goals',
      'about.valuesTitle': 'Our Core Values',
      'about.qualityTitle': 'Quality Standards',
      'about.techTitle': 'Laboratory Technology',
      'about.facilitiesTitle': 'Our Facilities',
      'about.trustTitle': 'Why Families Trust Us',

      'contact.heroTitle': 'Contact Yemen Lab',
      'contact.heroDesc': 'Reach our Sana\'a team by phone, WhatsApp, email, or visit Alsafia Branch and Al-Zubairi Branch.',
      'contact.infoTitle': 'Direct Contact & Branches',
      'contact.formTitle': 'Send Us a Message',
      'contact.formLead': 'Enter your inquiry details and click Send via WhatsApp to message our team directly.',
      'contact.fullName': 'Full Name',
      'contact.phone': 'Phone Number',
      'contact.email': 'Email Address',
      'contact.subject': 'Subject',
      'contact.message': 'Your Message',
      'contact.submit': 'Send via WhatsApp',
      'contact.mapTitle': 'Our Locations',

      'appt.heroTitle': 'Request an Appointment',
      'appt.heroDesc': 'Schedule a lab visit or request home sample collection in Sana\'a in a few simple steps.',
      'appt.notice': 'WhatsApp Appointment Handoff: Completing this form builds a ready-to-send WhatsApp draft from your details and opens WhatsApp (+967 777 710 071) when you confirm—no data is sent through a backend server.',
      'appt.branch': 'Branch',
      'appt.branchPlaceholder': '-- Select Branch --',
      'appt.branchAlsafia': 'Alsafia Branch — Alsafia, Abu Dhabi St., above Al-Kuraimi Bank',
      'appt.branchZubairi': 'Al-Zubairi Branch — Al-Zubairi St., In front of Gaza Roundabout Bridge (formerly KFC), next to Adhban Building',
      'appt.serviceType': 'Service Type',
      'appt.serviceLab': 'In-Lab Diagnostic Visit',
      'appt.serviceHome': 'Home Sample Collection',
      'appt.serviceConsult': 'Specialist Consultation',
      'appt.selection': 'Preferred Department, Package, or Doctor',
      'appt.multiTests': 'Laboratory Tests (Select one or more)',
      'appt.multiTestsPlaceholder': 'Search tests (e.g. CBC, Vit D3, TSH, FBS)...',
      'appt.date': 'Preferred Date',
      'appt.time': 'Preferred Time Window',
      'appt.notes': 'Reason for Examination / Additional Notes (Symptoms, fasting status, home collection address, etc.)',
      'appt.submit': 'Confirm Appointment Request',

      'notfound.title': 'We couldn\'t find that page',
      'notfound.desc': 'The profile, department or package you opened may have been renamed or is no longer listed. Please choose from the full directory.',
      'notfound.doctors': 'Browse All Doctors',
      'notfound.departments': 'Browse All Departments',
      'notfound.packages': 'Browse Tests & Packages',
      'carousel.goto': 'Go to testimonial',

      'error404.title': 'Page Not Found',
      'error404.desc': 'The page you are looking for may have moved or is no longer available. Return home or browse our diagnostic services.',
      'error404.homeBtn': 'Return to Homepage'
    },

    ar: {
      'brand.name': 'يمن لاب',
      'brand.arabicSubtitle': 'يمن لاب للتحاليل الطبية',
      'brand.tagline': 'من اجل عائلتك.',
      'brand.address': 'الصافية شارع ابوظبي فوق بنك الكريمي • شارع الزبيري امام جسر جولة غزة( كنتاكي سابقا) بجوار عمارة عذبان',
      'brand.phone': '+967 781 010 451',
      'brand.email': 'info@yemenlab.net',
      'brand.hours': 'مفتوح 24 ساعة (ما عدا الخميس والجمعة إلى 11:00 مساءً)',

      'nav.home': 'الرئيسية',
      'nav.doctors': 'الأطباء',
      'nav.departments': 'الأقسام الطبية',
      'nav.packages': 'الفحوصات والباقات',
      'nav.offers': 'العروض',
      'nav.about': 'من نحن',
      'nav.contact': 'تواصل معنا',
      'nav.appointment': 'احجز موعداً',
      'nav.menu': 'القائمة',
      'nav.close': 'إغلاق القائمة',
      'nav.skip': 'الانتقال إلى المحتوى الرئيسي',
      'nav.allDepartments': 'جميع الأقسام الطبية',
      'nav.individualTests': 'الفحوصات الفردية',
      'nav.healthPackages': 'الباقات الصحية',

      'common.learnMore': 'اعرف المزيد',
      'common.viewDetails': 'عرض التفاصيل',
      'common.viewProfile': 'عرض الملف',
      'common.viewDepartment': 'عرض القسم',
      'common.bookNow': 'احجز الآن',
      'common.bookPackage': 'احجز الباقة',
      'common.requestHome': 'اطلب سحب عينة منزلي',
      'common.exploreServices': 'استكشف خدماتنا',
      'common.discoverPackages': 'اكتشف باقاتنا',
      'common.contactUs': 'تواصل معنا',
      'common.whatsapp': 'راسلنا عبر واتساب',
      'common.search': 'بحث',
      'common.all': 'الكل',
      'common.resetFilters': 'إعادة ضبط البحث',
      'common.noResults': 'لم يتم العثور على نتائج مطابقة. جرّب تعديل كلمة البحث أو التصفية.',
      'common.sortBy': 'ترتيب حسب:',
      'common.demoNoticeTitle': 'تنويه حول المحتوى التوضيحي',
      'common.backToTop': 'العودة للأعلى',
      'common.priceInquiry': 'السعر عند الاستفسار',
      'common.sampleProfileBadge': 'ملف تعريفي نموذجي',
      'common.demoOfferBadge': 'حملة توضيحية',
      'common.closeModal': 'إغلاق',

      'hero.pill': 'من اجل عائلتك.',
      'hero.title': 'صحتك.',
      'hero.titleAccent': 'أولويتنا.',
      'hero.brandMain': 'يمن لاب',
      'hero.brandSub': 'للتحاليل الطبية.',
      'hero.desc': 'يمن لاب للتحاليل الطبية.',
      'hero.trust1': 'تشخيص مخبري عالي الدقة',
      'hero.trust2': 'رعاية محورها الأسرة',
      'hero.trust3': 'خدمة السحب المنزلي',
      'hero.floatingTitle': 'من اجل عائلتك',
      'hero.floatingSub': 'فرع الصافية وفرع الزبيري • صنعاء',

      'home.welcomeEyebrow': 'مرحباً بكم في يمن لاب',
      'home.welcomeTitle': 'شريك تشخيصي مبني حول صحة عائلتك',
      'home.welcomeP1': 'يلتزم مختبر يمن لاب بتقديم نتائج موثوقة وتشخيصات دقيقة، ليكون المكان الذي تأتمنون فيه صحة عائلتكم وأحبائكم بكل ثقة واطمئنان.',
      'home.welcomeP2': 'من خلال تطبيق أحدث التقنيات المخبرية والمعايير العالمية باستمرار، نقدم رعاية صحية متمحورة حول المريض تجعل كل زائر يشعر بالاهتمام والوضوح والاحترام.',
      'home.welcomeHighlight1': 'نتائج موثوقة ودقيقة',
      'home.welcomeHighlight2': 'أحدث التقنيات المخبرية',
      'home.welcomeHighlight3': 'شفافية ورعاية إنسانية',

      'home.whyEyebrow': 'لماذا يمن لاب؟',
      'home.whyTitle': 'ست ركائز للتميز التشخيصي',
      'home.whyLead': 'نسترشد بقيم علامتنا التجارية: الجودة، الشفافية، الابتكار، سهولة الوصول، الثقة، والمسؤولية.',
      'why.1.title': 'نتائج دقيقة',
      'why.1.desc': 'مراجعة جودة داخلية صارمة ومسارات عمل دقيقة تدعم القرارات الطبية الواثقة.',
      'why.2.title': 'كادر مؤهل',
      'why.2.desc': 'أخصائيو مختبرات طبية متمرسون وطاقم رعاية ملتزم بخدمة راقية ومحترمة.',
      'why.3.title': 'تقنية حديثة',
      'why.3.desc': 'أنظمة تحليل آلية وأجهزة تشخيصية متطورة تضمن دقة القراءات وسرعة الإنجاز.',
      'why.4.title': 'معايير الجودة',
      'why.4.desc': 'إجراءات مخبرية منظمة، عناية فائقة بالعينات، وتدقيق مستمر لجودة العمليات.',
      'why.5.title': 'رعاية محورها المريض',
      'why.5.desc': 'شرح واضح، شفافية كاملة في الرسوم، ومتابعة لطيفة من سحب العينة حتى استلام النتيجة.',
      'why.6.title': 'رعاية صحية للعائلة',
      'why.6.desc': 'فحوصات شاملة مصممة للأطفال والآباء وكبار السن—لأن الأمر حقاً يتعلق بالعائلة.',

      'home.deptsEyebrow': 'الأقسام الطبية',
      'home.deptsTitle': 'وحدات مخبرية متخصصة',
      'home.deptsLead': 'استكشف أقسامنا التشخيصية الرئيسية التي تغطي الفحوصات الروتينية والاستقصاءات الطبية المتقدمة.',
      'home.deptsBtn': 'جميع الأقسام',

      'home.doctorsEyebrow': 'فريقنا الطبي',
      'home.doctorsTitle': 'الأطباء الاستشاريين والاخصائيين',
      'home.doctorsLead': 'نماذج تعريفية تمهيدية جاهزة للتحديث بأسماء ومؤهلات الكادر الطبي المعتمد لدى يمن لاب.',
      'home.doctorsBtn': 'عرض جميع الأطباء',

      'home.packagesEyebrow': 'الباقات المميزة',
      'home.packagesTitle': 'باقات الفحص الوقائي لكل مراحل الحياة',
      'home.packagesLead': 'مجموعات فحوصات مخبرية مصممة لمتابعة صحة الأسرة بشكل دوري واستباقي.',
      'home.packagesBtn': 'جميع الفحوصات والباقات',

      'home.offersEyebrow': 'العروض الخاصة',
      'home.offersTitle': 'حملات ومبادرات صحية موسمية',
      'home.offersLead': 'عروض ترويجية توضيحية تستعرض أسلوب يمن لاب في تقديم حملات الفحص الوقائي.',
      'home.offersBtn': 'استكشف جميع العروض',

      'home.collectionEyebrow': 'خدمة السحب المنزلي',
      'home.collectionTitle': 'رعاية مخبرية موثوقة في راحة منزلك',
      'home.collectionDesc': 'سواء كنت تعتني بكبار السن أو الأطفال أو تبحث عن توفير وقت العائلة، يصل فريق السحب المنزلي المؤهل إلى منزلك في صنعاء بأدوات معقمة ورعاية لطيفة.',
      'home.collectionB1': 'أدوات سحب معقمة تُستخدم لمرة واحدة ونقل مبرد ومضبوط',
      'home.collectionB2': 'فنيو سحب عينات مدربون يراعون خصوصية وراحة الأسرة',
      'home.collectionB3': 'مواعيد مرنة صباحية ومسائية حسب جدولك',
      'home.collectionB4': 'إشعار إلكتروني جاهز فور صدور النتائج لراحة بالك',

      'home.statsEyebrow': 'نظرة سريعة',
      'home.statsTitle': 'التزامنا بصحة المجتمع بالأرقام',
      'home.statsLead': 'الأرقام أدناه عناصر نموذجية قابلة للتعديل حتى يتم تزويدنا بالإحصائيات الرسمية المعتمدة ليمن لاب.',
      'stat.1.val': '+8',
      'stat.1.label': 'أقسام مخبرية متخصصة',
      'stat.1.note': 'تخصصات تشخيصية رئيسية',
      'stat.2.val': '+100',
      'stat.2.label': 'فحص مخبري (نموذجي)',
      'stat.2.note': 'يُحدّث بالعدد الرسمي المعتمد',
      'stat.3.val': '9',
      'stat.3.label': 'فئات باقات صحة الأسرة',
      'stat.3.note': 'مسارات فحص وقائي شاملة',
      'stat.4.val': '24 ساعة',
      'stat.4.label': 'هدف زمن إنجاز الفحوصات',
      'stat.4.note': 'يختلف حسب نوع التحليل',

      'home.testiEyebrow': 'آراء المراجعين',
      'home.testiTitle': 'تجارب العائلات مع خدماتنا',
      'home.testiLead': 'آراء توضيحية تمثل تجربة المراجعين إلى حين اعتماد ونشر شهادات العملاء الرسمية.',

      'home.faqEyebrow': 'الأسئلة الشائعة',
      'home.faqTitle': 'إجابات واضحة قبل زيارتك',
      'home.faqLead': 'إرشادات سريعة حول الصيام، السحب المنزلي، حجز المواعيد، واستلام التقارير المخبرية.',

      'home.ctaTitle': 'صحتك تستحق أفضل رعاية.',
      'home.ctaDesc': 'تواصل مع فريق رعاية المرضى لحجز موعد في المختبر، طلب السحب المنزلي، أو اختيار الباقة الأنسب لعائلتك.',

      'footer.desc': 'ملتزمون بتقديم نتائج موثوقة، تشخيص دقيق، ورعاية صحية إنسانية لكل عائلة في اليمن.',
      'footer.quickLinks': 'روابط سريعة',
      'footer.departments': 'الأقسام الطبية',
      'footer.contactTitle': 'التواصل وساعات العمل',
      'footer.copyright': '© 2026 يمن لاب. جميع الحقوق محفوظة.',
      'footer.privacy': 'سياسة الخصوصية',
      'footer.terms': 'الشروط والأحكام',

      'doctors.heroTitle': 'الأطباء الاستشاريين والاخصائيين',
      'doctors.heroDesc': 'تعرّف على الكفاءات المخبرية والاستشارية التي تشرف على دقة النتائج وسلامة التشخيص.',
      'doctors.notice': 'تنويه الشفافية: الملفات المعروضة أدناه قوالب توضيحية بأدوار تخصصية نموذجية ولا تمثل أسماء أو شهادات مختلقة. يمكن استبدالها ببيانات الكادر الطبي المعتمد في ملف js/doctors.js.',
      'doctors.searchPlaceholder': 'ابحث باسم التخصص أو الدور الطبي...',
      'doctors.filterSpec': 'جميع التخصصات',
      'doctors.filterDept': 'جميع الأقسام',
      'doctors.bioTitle': 'نبذة مهنية',
      'doctors.focusTitle': 'مجالات التركيز التشخيصي',
      'doctors.scheduleTitle': 'أوقات التواجد',
      'doctors.bookWith': 'اطلب استشارة',
      'doctors.backToDir': 'العودة إلى دليل الأطباء',

      'depts.heroTitle': 'الأقسام الطبية المخبرية',
      'depts.heroDesc': 'ثماني وحدات تشخيصية متخصصة تجمع بين الأجهزة الحديثة والإشراف العلمي الدقيق.',
      'depts.notice': 'دليل الأقسام: الخدمات والفحوصات المذكورة تمثل نظرة عامة استرشادية قابلة للتأكيد وفق القائمة الرسمية لمختبر يمن لاب.',
      'depts.searchPlaceholder': 'ابحث في الأقسام أو الخدمات أو الفحوصات...',
      'depts.servicesTitle': 'الخدمات المخبرية الأساسية',
      'depts.relatedTestsTitle': 'أبرز الفحوصات المرتبطة بالقسم',
      'depts.backToAll': 'العودة إلى جميع الأقسام',
      'depts.bookDept': 'احجز فحصاً في هذا القسم',

      'packages.heroTitle': 'الفحوصات والباقات الصحية',
      'packages.heroDesc': 'استعرض الفحوصات المخبرية الفردية وباقات الفحص الوقائي الشاملة لكل أفراد الأسرة.',
      'packages.notice': 'تنويه الأسعار والإرشادات: لا يتم اختلاق أسعار أو مزاعم سريرية غير مؤكدة. تظهر الأسعار كخانة توضيحية ("السعر عند الاستفسار")، وتعليمات التحضير عامة ويجب تأكيدها مع الطبيب أو فريق المختبر.',
      'packages.tabTests': 'الفحوصات الفردية',
      'packages.tabPackages': 'الباقات الصحية',
      'packages.searchTests': 'ابحث باسم الفحص أو القسم أو الغرض...',
      'packages.searchPackages': 'ابحث باسم الباقة أو الفئة...',
      'packages.sortNameAsc': 'الاسم (أ–ي)',
      'packages.sortDept': 'القسم',
      'packages.sortCategory': 'الفئة',
      'packages.fastingLabel': 'إرشادات الصيام',
      'packages.turnaroundLabel': 'زمن النتيجة المتوقع',
      'packages.prepLabel': 'تعليمات التحضير',
      'packages.purposeLabel': 'الغرض من الفحص',
      'packages.includedTests': 'أبرز المؤشرات المشمولة',
      'packages.backToPackages': 'العودة إلى الفحوصات والباقات',

      'offers.heroTitle': 'العروض والحملات الصحية',
      'offers.heroDesc': 'مبادرات فحص موسمية مصممة لتشجيع الكشف المبكر وجعل الرعاية الوقائية في متناول كل أسرة.',
      'offers.notice': 'حملات توضيحية: اللافتات الترويجية وتواريخ الصلاحية أدناه بيانات عرض نموذجية جاهزة للتحديث بعروض يمن لاب الفعلية.',
      'offers.featuredBadge': 'الحملة المميزة',
      'offers.termsLabel': 'الشروط والأحكام',
      'offers.validUntil': 'فترة الصلاحية',

      'about.heroTitle': 'يمن لاب للتحاليل الطبية',
      'about.heroDesc': 'مبني وفق دليل الهوية البصرية الرسمي ليمن لاب—التزام بالثقة والدقة والابتكار ورعاية العائلة.',
      'about.storyEyebrow': 'قصتنا وهويتنا',
      'about.storyTitle': 'صحة المريض وعائلته أولاً قبل أي اعتبار آخر',
      'about.visionTitle': 'رؤيتنا',
      'about.missionTitle': 'رسالتنا',
      'about.goalsTitle': 'أهدافنا',
      'about.valuesTitle': 'قيمنا الأساسية',
      'about.qualityTitle': 'معايير الجودة',
      'about.techTitle': 'التقنيات المخبرية',
      'about.facilitiesTitle': 'مرافقنا وبيئة الاستقبال',
      'about.trustTitle': 'لماذا تثق بنا العائلات',

      'contact.heroTitle': 'تواصل مع يمن لاب',
      'contact.heroDesc': 'تواصل مع فريقنا في صنعاء عبر الهاتف أو واتساب أو البريد الإلكتروني، أو تفضل بزيارة فرع الصافية وفرع الزبيري.',
      'contact.infoTitle': 'بيانات التواصل والفروع',
      'contact.formTitle': 'أرسل لنا رسالة',
      'contact.formLead': 'أدخل تفاصيل استفسارك واضغط إرسال عبر واتساب لمراسلة فريقنا مباشرة.',
      'contact.fullName': 'الاسم الكامل',
      'contact.phone': 'رقم الهاتف',
      'contact.email': 'البريد الإلكتروني',
      'contact.subject': 'الموضوع',
      'contact.message': 'رسالتك',
      'contact.submit': 'إرسال عبر واتساب',
      'contact.mapTitle': 'مواقعنا في صنعاء',

      'appt.heroTitle': 'طلب حجز موعد',
      'appt.heroDesc': 'احجز زيارة للمختبر أو اطلب خدمة السحب المنزلي في صنعاء بخطوات سريعة وواضحة.',
      'appt.notice': 'إرسال الحجز عبر واتساب: عند تعبئة هذا النموذج يتم تجهيز مسودة رسالة واتساب من بياناتك وفتح واتساب (+967 777 710 071) عند تأكيد الموعد دون إرسال البيانات عبر خادم خارجي.',
      'appt.branch': 'الفرع',
      'appt.branchPlaceholder': '-- اختر الفرع --',
      'appt.branchAlsafia': 'فرع الصافية — الصافية شارع ابوظبي فوق بنك الكريمي',
      'appt.branchZubairi': 'فرع الزبيري — شارع الزبيري امام جسر جولة غزة( كنتاكي سابقا) بجوار عمارة عذبان',
      'appt.serviceType': 'نوع الخدمة',
      'appt.serviceLab': 'زيارة المختبر للفحص',
      'appt.serviceHome': 'خدمة السحب المنزلي',
      'appt.serviceConsult': 'استشارة طبية',
      'appt.selection': 'القسم أو الباقة أو التخصص المطلوب',
      'appt.multiTests': 'الفحوصات المخبرية (يمكنك اختيار أكثر من فحص)',
      'appt.multiTestsPlaceholder': 'ابحث عن فحص (مثل: CBC، فيتامين D3، TSH، السكر)...',
      'appt.date': 'التاريخ المفضل',
      'appt.time': 'الفترة الزمنية المفضلة',
      'appt.notes': 'سبب الفحص / ملاحظات إضافية (الأعراض، حالة الصيام، العنوان للسحب المنزلي، إلخ)',
      'appt.submit': 'تأكيد طلب الموعد',

      'notfound.title': 'تعذّر العثور على الصفحة المطلوبة',
      'notfound.desc': 'ربما تغيّر اسم الملف أو القسم أو الباقة التي فتحتها أو لم تعد مدرجة. يرجى الاختيار من الدليل الكامل.',
      'notfound.doctors': 'تصفح جميع الأطباء',
      'notfound.departments': 'تصفح جميع الأقسام',
      'notfound.packages': 'تصفح الفحوصات والباقات',
      'carousel.goto': 'الانتقال إلى التقييم',

      'error404.title': 'الصفحة غير موجودة',
      'error404.desc': 'قد تكون الصفحة التي تبحث عنها قد نُقلت أو لم تعد متوفرة. يمكنك العودة إلى الرئيسية أو تصفح خدماتنا.',
      'error404.homeBtn': 'العودة إلى الرئيسية'
    }
  };

  function persistLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // ignore storage errors
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // ignore storage errors
    }
    try {
      global.name = STORAGE_KEY + '=' + lang;
    } catch (e) {
      // ignore window.name errors
    }
    try {
      var sp = new URLSearchParams(global.location.search);
      if (sp.has('lang') && sp.get('lang') !== lang && global.history && global.history.replaceState) {
        sp.set('lang', lang);
        var nextUrl = global.location.pathname + '?' + sp.toString() + global.location.hash;
        global.history.replaceState(null, '', nextUrl);
      }
    } catch (e) {
      // ignore history errors
    }
  }

  function getLang() {
    if (currentLang === 'ar' || currentLang === 'en') return currentLang;
    try {
      var params = new URLSearchParams(global.location.search);
      var urlLang = params.get('lang');
      if (urlLang === 'ar' || urlLang === 'en') {
        currentLang = urlLang;
        persistLang(urlLang);
        return currentLang;
      }
    } catch (e) {
      // ignore URL parsing errors
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        currentLang = saved;
        return currentLang;
      }
    } catch (e) {
      // ignore storage errors
    }
    try {
      var sess = sessionStorage.getItem(STORAGE_KEY);
      if (sess === 'ar' || sess === 'en') {
        currentLang = sess;
        return currentLang;
      }
    } catch (e) {
      // ignore storage errors
    }
    try {
      if (typeof global.name === 'string' && global.name.indexOf(STORAGE_KEY + '=') === 0) {
        var winLang = global.name.split('=')[1];
        if (winLang === 'ar' || winLang === 'en') {
          currentLang = winLang;
          return currentLang;
        }
      }
    } catch (e) {
      // ignore window.name errors
    }
    currentLang = 'ar';
    return currentLang;
  }

  function t(key, lang) {
    var active = lang || getLang();
    var dict = TRANSLATIONS[active] || TRANSLATIONS.en;
    return dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] || key);
  }

  function pick(biObj, lang) {
    if (!biObj) return '';
    if (typeof biObj === 'string') return biObj;
    var active = lang || getLang();
    return biObj[active] !== undefined ? biObj[active] : (biObj.en || '');
  }

  function applyTranslations(lang) {
    var active = lang || getLang();
    document.documentElement.lang = active;
    document.documentElement.dir = active === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key, active);
    });

    document.querySelectorAll('[data-en][data-ar]').forEach(function (el) {
      el.textContent = el.getAttribute(active === 'ar' ? 'data-ar' : 'data-en');
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key, active));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key, active));
    });

    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      var btnLang = btn.getAttribute('data-lang');
      btn.classList.toggle('is-active', btnLang === active);
      btn.setAttribute('aria-pressed', String(btnLang === active));
    });

    var pageTitleKey = document.body ? document.body.getAttribute('data-page-title-key') : null;
    if (pageTitleKey) {
      var brand = t('brand.name', active);
      document.title = t(pageTitleKey, active) + ' — ' + brand;
    }

    // Propagate ?lang= on internal .html links when running via file:// so language persists across pages
    if (global.location.protocol === 'file:') {
      document.querySelectorAll('a[href]').forEach(function (link) {
        var rawHref = link.getAttribute('href');
        if (!rawHref || rawHref.indexOf('http') === 0 || rawHref.indexOf('mailto:') === 0 || rawHref.indexOf('tel:') === 0 || rawHref.charAt(0) === '#') {
          return;
        }
        var hashParts = rawHref.split('#');
        var baseAndQuery = hashParts[0].split('?');
        var path = baseAndQuery[0];
        if (!/\.html$/i.test(path)) return;
        var sp = new URLSearchParams(baseAndQuery[1] || '');
        sp.set('lang', active);
        var nextHref = path + '?' + sp.toString() + (hashParts[1] ? '#' + hashParts[1] : '');
        link.setAttribute('href', nextHref);
      });
    }
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ar') return;
    currentLang = lang;
    persistLang(lang);
    applyTranslations(lang);
    document.dispatchEvent(new CustomEvent('yl:langchange', { detail: { lang: lang } }));
  }

  // Ensure dynamically rendered internal links preserve ?lang= on file://
  if (global.location.protocol === 'file:') {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href]');
      if (!link) return;
      var rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.indexOf('http') === 0 || rawHref.indexOf('mailto:') === 0 || rawHref.indexOf('tel:') === 0 || rawHref.charAt(0) === '#') {
        return;
      }
      var hashParts = rawHref.split('#');
      var baseAndQuery = hashParts[0].split('?');
      if (!/\.html$/i.test(baseAndQuery[0])) return;
      var sp = new URLSearchParams(baseAndQuery[1] || '');
      sp.set('lang', getLang());
      link.setAttribute('href', baseAndQuery[0] + '?' + sp.toString() + (hashParts[1] ? '#' + hashParts[1] : ''));
    });
  }

  // Apply lang & dir immediately on script load to minimize flash across page transitions
  (function initEarlyDir() {
    var initial = getLang();
    document.documentElement.lang = initial;
    document.documentElement.dir = initial === 'ar' ? 'rtl' : 'ltr';
  })();

  global.YemenLabI18n = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    pick: pick,
    applyTranslations: applyTranslations
  };
})(window);

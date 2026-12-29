// Arabic copy for the /ar homepage, header and footer.
// Same facts as the English site — only owner-confirmed prices and claims.
// Links point to the English pages until Arabic versions exist.

export const AR_PHONE = '+966 57 580 6733';
export const AR_EMAIL = 'booking@haramtaxiservice.com';
export const AR_WA_NUMBER = '966575806733';
export const arWa = (msg: string) => `https://wa.me/${AR_WA_NUMBER}?text=${encodeURIComponent(msg)}`;
export const AR_WA_DEFAULT = arWa('السلام عليكم، أرغب في معرفة سعر رحلة تاكسي.');

export const AR_NAV = [
    { name: 'الرئيسية', href: '/ar' },
    { name: 'الخدمات', href: '/services' },
    { name: 'المسارات والأسعار', href: '/routes' },
    { name: 'المدونة', href: '/blog' },
];

export const AR_FLEET_ITEMS = [
    { name: 'جي إم سي يوكن', href: '/fleet/gmc-yukon' },
    { name: 'تويوتا كامري', href: '/fleet/toyota-camry' },
    { name: 'هيونداي ستاريا', href: '/fleet/hyundai-staria' },
    { name: 'تويوتا هايس', href: '/fleet/toyota-hiace' },
    { name: 'تويوتا كوستر', href: '/fleet/toyota-coaster' },
    { name: 'هيونداي ستاركس', href: '/fleet/hyundai-starex' },
];

export const AR_LOCATION_ITEMS = [
    { name: 'مكة المكرمة', href: '/locations/makkah' },
    { name: 'المدينة المنورة', href: '/locations/madinah' },
    { name: 'جدة', href: '/locations/jeddah' },
    { name: 'الطائف', href: '/locations/taif' },
    { name: 'الرياض', href: '/locations/riyadh' },
    { name: 'الدمام', href: '/locations/dammam' },
    { name: 'العلا', href: '/locations/al-ula' },
    { name: 'تبوك', href: '/locations/tabuk' },
];

export const AR_FOOTER_COLUMNS = [
    {
        title: 'الخدمات',
        links: [
            { name: 'التوصيل من وإلى المطار', href: '/services/airport-transfers' },
            { name: 'تاكسي العمرة', href: '/services/umrah-taxi' },
            { name: 'التنقل بين المدن', href: '/services/intercity-taxi' },
            { name: 'جولات الزيارة', href: '/services/ziyarat-tours' },
            { name: 'سيارة مع سائق بالساعة', href: '/services/hourly-chauffeur' },
            { name: 'نقل المجموعات', href: '/services/group-transport' },
            { name: 'الرحلات إلى دول الخليج', href: '/gcc-cross-border-taxi' },
            { name: 'جميع الخدمات', href: '/services', all: true },
        ],
    },
    {
        title: 'أشهر المسارات',
        links: [
            { name: 'مطار جدة ← مكة المكرمة', href: '/routes/jeddah-airport-to-makkah' },
            { name: 'مكة المكرمة ← المدينة المنورة', href: '/routes/makkah-to-madinah' },
            { name: 'المدينة المنورة ← مكة المكرمة', href: '/routes/madinah-to-makkah' },
            { name: 'مطار جدة ← المدينة المنورة', href: '/routes/jeddah-airport-to-madinah' },
            { name: 'الرياض ← جدة', href: '/routes/riyadh-to-jeddah' },
            { name: 'الرياض ← البحرين', href: '/routes/riyadh-to-bahrain' },
            { name: 'جميع المسارات', href: '/routes', all: true },
        ],
    },
    {
        title: 'المدن',
        links: [
            { name: 'مكة المكرمة', href: '/locations/makkah' },
            { name: 'المدينة المنورة', href: '/locations/madinah' },
            { name: 'جدة', href: '/locations/jeddah' },
            { name: 'الرياض', href: '/locations/riyadh' },
            { name: 'الدمام', href: '/locations/dammam' },
            { name: 'الطائف', href: '/locations/taif' },
            { name: 'العلا', href: '/locations/al-ula' },
            { name: 'تبوك', href: '/locations/tabuk' },
            { name: 'أبها', href: '/locations/abha' },
            { name: 'جميع المواقع', href: '/locations', all: true },
        ],
    },
    {
        title: 'السيارات',
        links: [
            { name: 'تويوتا كامري · سيدان', href: '/fleet/toyota-camry' },
            { name: 'هيونداي ستاريا · عائلية', href: '/fleet/hyundai-staria' },
            { name: 'جي إم سي يوكن · دفع رباعي', href: '/fleet/gmc-yukon' },
            { name: 'تويوتا هايس · فان للمجموعات', href: '/fleet/toyota-hiace' },
            { name: 'تويوتا كوستر · حافلة صغيرة', href: '/fleet/toyota-coaster' },
            { name: 'هيونداي ستاركس · فان', href: '/fleet/hyundai-starex' },
            { name: 'قارن بين السيارات', href: '/fleet', all: true },
        ],
    },
    {
        title: 'الشركة',
        links: [
            { name: 'من نحن', href: '/about' },
            { name: 'الأسعار', href: '/pricing' },
            { name: 'احجز عبر الإنترنت', href: '/booking' },
            { name: 'الأسئلة الشائعة', href: '/faq' },
            { name: 'المدونة', href: '/blog' },
            { name: 'أدوات السفر', href: '/tools' },
            { name: 'معرض الصور', href: '/gallery' },
            { name: 'تواصل معنا', href: '/contact' },
        ],
    },
];

export const AR_FAQS = [
    {
        question: 'كيف أحجز تاكسي خاص؟',
        answer: 'استخدم نموذج طلب السعر في أعلى هذه الصفحة، أو أرسل تفاصيل رحلتك عبر واتساب على الرقم ‎+966 57 580 6733‎: مكان الانطلاق والوجهة والتاريخ والوقت وعدد الركاب والحقائب. نتحقق من التوفر ونؤكد لك السيارة والسعر، ويُعتمد الحجز بعد موافقتك.',
    },
    {
        question: 'كم سعر التاكسي من مطار جدة إلى مكة المكرمة؟',
        answer: 'تبدأ الأسعار من 300 ريال بسيارة سيدان تويوتا كامري، ومن 450 ريالاً بسيارة جي إم سي يوكن. أما السيارات العائلية وفانات المجموعات والحافلات الصغيرة فيُحدد سعرها عند الطلب. ويعتمد السعر النهائي على نوع السيارة والتاريخ وأي توقفات إضافية.',
    },
    {
        question: 'كم سعر التاكسي من مكة المكرمة إلى المدينة المنورة؟',
        answer: 'من 400 ريال بسيارة تويوتا كامري، ومن 550 ريالاً بسيارة هيونداي ستاريا، ومن 1,000 ريال بسيارة جي إم سي يوكن. والرحلة عبر بدر من 500 ريال (كامري) أو 1,200 ريال (جي إم سي يوكن). السيارات الأكبر يُحدد سعرها عند الطلب. المسافة نحو 435–450 كم، وتستغرق عادة 4–5 ساعات بالإضافة إلى التوقفات.',
    },
    {
        question: 'هل يمكن التوقف للصلاة أو الطعام في الرحلات الطويلة؟',
        answer: 'نعم. أخبرنا عند الحجز إن كنت تريد التوقف للصلاة أو الطعام أو الاستراحة حتى نخطط لذلك ضمن الرحلة. التوقفات الإضافية أو الطويلة قد تغيّر السعر، ونؤكد ذلك معك مسبقاً.',
    },
    {
        question: 'كيف أدفع؟',
        answer: 'نقبل الدفع بالبطاقة. ونتفق معك على طريقة الدفع وموعده عند تأكيد الحجز.',
    },
    {
        question: 'هل يتحدث السائقون الإنجليزية؟',
        answer: 'نعم، يتوفر سائقون يتحدثون الإنجليزية. اذكر ذلك عند الحجز وسنؤكده لك مع عرض السعر.',
    },
    {
        question: 'هل تتوفر مقاعد أطفال؟',
        answer: 'يمكن طلب مقاعد الأطفال، وهي حسب التوفر. أخبرنا بأعمار الأطفال عند الحجز لنؤكد لك قبل الرحلة.',
    },
    {
        question: 'هل توفرون رحلات إلى البحرين وقطر والإمارات ودول الخليج الأخرى؟',
        answer: 'يمكن طلب الرحلات العابرة للحدود. ويعتمد توفرها على المسار وتصاريح السيارة، أما وثائق السفر والتأشيرات فهي مسؤولية المسافر. أرسل لنا مسارك لنرسل لك السعر.',
    },
];

export const AR_GUIDES = [
    {
        title: 'من مطار جدة إلى مكة المكرمة: دليل تاكسي العمرة',
        excerpt: 'كيف تخطط لرحلتك من صالة الوصول إلى فندقك في مكة، وما الذي تحتاج معرفته قبل الحجز.',
        image: '/jeddah-airport-terminal-taxi.webp',
        href: '/blog/jeddah-airport-to-makkah-umrah-taxi',
    },
    {
        title: 'من مكة المكرمة إلى المدينة المنورة: رحلة مريحة مع الزيارات',
        excerpt: 'المسافة والمدة والتوقفات المقترحة على الطريق بين الحرمين بسيارة خاصة.',
        image: '/masjid-nabawi-madinah.webp',
        href: '/blog/makkah-to-madinah-vip-taxi-ziyarat',
    },
    {
        title: 'من مكة المكرمة إلى الطائف: جولة يوم في الهدا والشفا',
        excerpt: 'أفكار لرحلة يوم واحد إلى الطائف، والطريق الجبلي، وما يمكن زيارته هناك.',
        image: '/taif-al-hada.webp',
        href: '/blog/makkah-to-taif-taxi-ziyarat-tour',
    },
];

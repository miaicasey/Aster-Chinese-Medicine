export const BOOKING_URL = 'https://client.fogo365.com/booking/astertcm';
export const PHONE = '0458 186 888';
export const PHONE_TEL = 'tel:0458186888';
export const EMAIL = 'astertcm@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/Aster-Chinese-Medicine-2427904220571131';
export const LINKEDIN = 'https://au.linkedin.com/in/tess-chang-896061108';

export const clinics = [
  {
    name: 'South Yarra',
    address: '2 Chambers St, South Yarra VIC 3141',
    phone: '0458 186 888',
    tel: 'tel:0458186888',
    hours: [
      ['Monday', '10:00 AM – 6:00 PM'],
      ['Wednesday', '10:00 AM – 6:00 PM'],
      ['Thursday', '10:00 AM – 6:00 PM'],
      ['Saturday', '10:00 AM – 6:00 PM'],
    ],
    map: 'https://www.google.com/maps/search/?api=1&query=2+Chambers+St+South+Yarra+VIC+3141',
    blurb: 'Nestled in the heart of South Yarra—one of Melbourne’s most vibrant and sophisticated inner-eastern suburbs.',
  },
  {
    name: 'Whittlesea',
    address: '33 Church Street, Whittlesea, VIC 3757',
    phone: '(03) 9716 2411',
    tel: 'tel:0397162411',
    hours: [['Tuesday only', '9:30 AM – 6:00 PM']],
    map: 'https://www.google.com/maps/search/?api=1&query=33+Church+Street+Whittlesea+VIC+3757',
    blurb: 'Tucked away in the scenic northern corridor of Melbourne, Whittlesea is a beautiful historic town that serves as a gateway to the great outdoors.',
  },
];

export const therapies = [
  { slug: 'acupuncture', name: 'Acupuncture', image: 'acupuncture', excerpt: 'Acupuncture is believed to have originated 2000 years ago in China,…' },
  { slug: 'chinese-herbal-medicine', name: 'Chinese Herbal Medicine', image: 'herbal-sachet', excerpt: 'Chinese Herbal Medicine is the oldest system of medicine in China…' },
  { slug: 'cupping-therapy', name: 'Cupping', image: 'cupping', excerpt: 'This involves using suction cups on skin to increase blood circulation…' },
  { slug: 'moxibustion-therapy', name: 'Moxibustion', image: 'moxibustion', excerpt: 'Moxibustion is a form of heat therapy involving the burning of “moxa”…' },
  { slug: 'gua-sha-massage-therapy', name: 'Gua Sha Massage Therapy', image: 'gua-sha', excerpt: 'Gua Sha involves scrubbing the skin with a scrubbing board…' },
];

export const treatments = [
  { slug: 'treatment', name: 'Treatment' },
  { slug: 'pain-management-treatments', name: 'Pain Management Treatments' },
  { slug: 'immunity-support-treatment', name: 'Immunity Support Treatment' },
  { slug: 'cosmetic-acupuncture-treatment', name: 'Cosmetic Acupuncture Treatment' },
  { slug: 'emotional-disorder-treatment', name: 'Emotional Disorder Treatment' },
  { slug: 'fertility-clinic', name: 'Fertility Support Clinic' },
  { slug: 'fees', name: 'Fees' },
];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Therapies', children: therapies.map((t) => ({ label: t.name === 'Gua Sha Massage Therapy' ? 'Gua Sha' : t.name, href: `/${t.slug}/` })) },
  { label: 'Treatments', children: treatments.map((t) => ({ label: t.name, href: `/${t.slug}/` })) },
  { label: 'Blog', href: '/blog/' },
  { label: '中文', href: '/中文/', lang: 'zh' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const areas = [
  ['Acupuncture Hawthorn', '/acupuncture-hawthorn/'],
  ['Acupuncture Kew', '/acupuncture-kew/'],
  ['Acupuncture Richmond', '/acupuncture-richmond/'],
  ['Acupuncture St Kilda', '/acupuncture-st-kilda/'],
  ['Acupuncture Malvern', '/acupuncture-malvern/'],
  ['Acupuncture South Melbourne', '/acupuncture-south-melbourne/'],
  ['Acupuncture Toorak', '/acupuncture-clinic-toorak/'],
  ['Acupuncture Armadale', '/acupuncture-armadale/'],
  ['Acupuncture South Yarra', '/acupuncture-south-yarra/'],
  ['Acupuncture Prahran', '/acupuncture-clinic-prahran/'],
];

export const pricing = [
  {
    title: 'Consultation',
    image: 'acupoint-model',
    focus: '30% 45%',
    items: [
      ['Initial Acupuncture Consultation', '60 mins', '$160'],
      ['Initial Herbal Consultation (not incl. Herbs)', '45 mins', '$100'],
      ['Initial Cupping Therapies + Massage', '45 mins', '$130'],
      ['Initial Short Consultation (not incl. treatment)', '30 mins', '$80'],
    ],
  },
  {
    title: 'Treatment',
    image: 'herb-shop',
    focus: '50% 62%',
    items: [
      ['Standard Acupuncture Consultation', '45 mins', '$125'],
      ['Standard Acupuncture Consultation + Cupping', '60 mins', '$155'],
      ['Standard Herbal Medicine Consultation (not incl. herbs)', '45 mins', '$80'],
      ['Standard Cupping Therapies + Massage', '45 mins', '$100'],
      ['Cosmetic Acupuncture', '75 mins', '$250'],
    ],
  },
  {
    title: 'Herbs',
    image: 'herb-market',
    items: [
      ['Herbal medicine powder per day', '', '$10–15'],
      ['Herbal medicine Pills', '', '$25–45'],
      ['Online consultation', '30 mins', '$75'],
    ],
  },
];

export const homeConditions: Record<string, string[]> = {
  Respiratory: ['Enhance Immunity', 'Common Cold, Flu', 'Cough', 'Asthma', 'Sinusitis, Allergic Rhinitis', 'Acute / Chronic Bronchitis', 'Tonsillitis', 'Hay Fever', 'Quit Smoking'],
  'Women’s Health': ['Menstrual Disorders', 'Menopausal Syndrome', 'Gynaecological Disorder', 'Premenstrual Syndrome', 'Infertility', 'IVF Support', 'Pregnancy Support', 'Miscarriage', 'Hyperplasia of Mammary Gland'],
  'Pain Management': ['Headache, Migraine', 'Dizziness, Vertigo', 'Muscle, Joint Pain', 'Neck, Shoulder, Back Pain', 'Bursitis, Tendonitis', 'Knee, Elbow Pain', 'Sciatic', 'Arthritis', 'Sports Injury', 'Fibromyalgia'],
  Others: ['Emotional Support', 'Skin Conditions', 'Facial Palsy, Paralysis', 'Cosmetic Acupuncture', 'Post-Stroke Rehabilitation', 'High Blood Pressure', 'Diabetes', 'Allergy', 'Bladder and Kidney Problems'],
};

export const treatmentConditions: Record<string, string[]> = {
  Respiratory: homeConditions.Respiratory,
  'Women’s Health': homeConditions['Women’s Health'],
  'Pain Management': homeConditions['Pain Management'],
  'Digestive Disorder': ['Bowel Movement Disorder (Diarrhoea / Constipation)', 'Low Appetite', 'Nausea / Vomiting', 'Stomach Ache / Abdominal Pain', 'Indigestion (Bloating)', 'Gastritis', 'Acid Reflux (Heartburn)', 'Metabolic Issues (High Cholesterol, High Blood Sugar/Blood Pressure/ Chronic Fatigue)', 'Irritable Bowel Syndrome (IBS)', 'Gallstones'],
  'Emotional Issues': ['Anxiety / Depression', 'Stress / Irritation', 'Mood Balance', 'Enhance Energy Level', 'Panic Attack', 'Insomnia', 'Heart Palpitation', 'Clarity of Mind'],
  Others: ['Emotional Support', 'Skin Conditions', 'Facial Palsy, Paralysis', 'Cosmetic Acupuncture', 'Post-Stroke Rehabilitation', 'High Blood Pressure', 'Diabetes', 'Allergy', 'Bladder and Other Kidney Problems'],
};

export const homeFaqs = [
  { q: 'Is TCM safe?', a: 'Yes, TCM is generally considered safe when administered by qualified and licensed practitioners.' },
  { q: 'How do I find a qualified TCM practitioner?', a: 'Finding a qualified TCM practitioner involves researching their credentials, experience, and reputation. At our clinic, our practitioners are licensed and have extensive experience in their respective fields.' },
  { q: 'How long does it take to see results with TCM?', a: 'The time it takes to see results with TCM can vary depending on the condition being treated and the individual’s response to therapy.' },
  { q: 'Can TCM be used alongside Western medicine?', a: 'Yes, TCM can be used alongside Western medicine. Many individuals choose to integrate both approaches for a complementary and comprehensive treatment plan.' },
];

/** Hero photo per page slug; falls back by kind. */
export const pageImages: Record<string, string> = {
  acupuncture: 'acupuncture',
  'chinese-herbal-medicine': 'herbal-sachet',
  'cupping-therapy': 'cupping',
  'moxibustion-therapy': 'moxibustion',
  'gua-sha-massage-therapy': 'gua-sha',
  'pain-management-treatments': 'massage',
  'immunity-support-treatment': 'tea',
  'cosmetic-acupuncture-treatment': 'gua-sha',
  'emotional-disorder-treatment': 'stones',
  'fertility-clinic': 'care',
  'about-us': 'herb-jars',
  中文: 'tea',
  'acupuncture-for-sports-injuries': 'blog-sports-injuries',
  'silent-but-deadly-unmasking-the-hidden-dangers-of-high-blood-pressure-and-how-to-take-control': 'blog-blood-pressure',
  'endometriosis-the-hidden-pain-in-a-womans-body': 'blog-endometriosis',
  'how-does-acupuncture-work-to-relieve-pain': 'blog-acupuncture-pain',
  'how-much-does-acupuncture-cost': 'blog-acupuncture-cost',
  'natural-remedies-for-chronic-pain-exploring-traditional-chinese-medicine': 'blog-chronic-pain',
  'detoxification-weight-loss-clearing-toxins-for-a-healthy-body-shape': 'blog-detox',
  'enhance-ovarian-reserve-with-chinese-medicine': 'blog-ovarian-reserve',
  'traditional-and-alternative-therapies-for-optimal-reproductive-health': 'blog-reproductive-health',
  'understanding-fluctuations-in-hcg-levels': 'blog-hcg',
  'male-infertility-factors-and-advanced-treatments': 'blog-male-infertility',
  'prodromal-signs-of-stroke-and-strategies-for-prevention': 'blog-stroke',
  'navigate-endometriosis-pain-with-tcm-and-acupuncture': 'blog-endometriosis-tcm',
  'understanding-the-increase-in-infertility-rates-in-australia': 'blog-infertility-rates',
  'the-role-of-hormonal-imbalances-in-ovulatory-disorders-and-infertility': 'blog-hormones',
  'integrative-approaches-to-pcos-treatment-with-chinese-medicine': 'blog-pcos',
  'unravelling-the-reasons-behind-infertility': 'blog-infertility',
  'acupuncture-aftercare': 'blog-aftercare',
  'tcm-treatment-for-chronic-fatigue-syndrome': 'blog-chronic-fatigue',
  'period-pain-can-be-effectively-treated-with-acupuncture': 'blog-period-pain',
  'tcm-treatment-for-nosebleeds': 'blog-nosebleeds',
  'tcm-for-frozen-shoulder': 'blog-frozen-shoulder',
  'chinese-herbs-to-enhance-body-immunitysystem-aster-chinese-medicine': 'blog-immunity',
  'depression-what-it-is-symptoms-and-causes': 'blog-depression',
  'how-does-acupuncture-help-with-pain-management': 'blog-pain-management',
  'how-does-acupuncture-help-with-bloating': 'blog-bloating',
};
export const kindImages: Record<string, string> = { area: 'hero-tea', post: 'tea', page: 'stones', therapy: 'herbal', treatment: 'care' };

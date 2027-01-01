export type Locale = "en" | "ar";

export const SITE_URL = "https://aladdin-dev.vercel.app";

export const links = {
  email: "alaa4455@gmail.com",
  linkedin: "https://www.linkedin.com/in/alaa-aldeen-alhaddad",
  github: "https://github.com/proalaa",
  resume: "/Alaa_AldeenAlHaddad_Resume.pdf",
  mazeed: "https://mazeed.sa",
  ngo: "https://ngo.zid.sa",
};

/** Home and case study paths per language; the switcher pairs them up. */
export const paths = {
  home: { en: "/", ar: "/ar/" },
  mazeed: { en: "/work/mazeed/", ar: "/ar/work/mazeed/" },
} satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof paths;

interface SiteContent {
  meta: { title: string; description: string };
  name: string;
  fullName: string;
  city: string;
  nav: { label: string; work: string; experience: string; about: string };
  skipToContent: string;
  toggleTheme: string;
  switchLanguage: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    dashboard: {
      meta: string;
      title: string;
      body: string;
      stack: string;
      figuresLabel: string;
      figures: { value: string; label: string }[];
    };
    mazeed: {
      meta: string;
      output: string;
      title: string;
      body: string;
      cta: string;
      stack: string;
      imageAlt: string;
    };
    more: {
      meta: string;
      result?: string;
      title: string;
      body: string;
      stack: string;
      link?: { label: string; href: string };
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    roles: { period: string; place: string; title: string; body: string }[];
  };
  personal: {
    eyebrow: string;
    title: string;
    name: string;
    status: string;
    body: string;
    meta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    emailLabel: string;
    linkedin: string;
    github: string;
    resume: string;
  };
  footer: { start: string; end: string };
  caseStudy: {
    meta: { title: string; description: string };
    back: string;
    eyebrow: string;
    title: string;
    lead: string;
    facts: { label: string; value: string }[];
    videoLabel: string;
    videoCaption: string;
    problem: { title: string; paragraphs: string[] };
    decisions: { title: string; items: { title: string; body: string }[] };
    cartAlt: string;
    cartCaption: string;
    outcome: { title: string; body: string };
    allWork: string;
    visit: string;
    discuss: string;
  };
}

const en: SiteContent = {
  meta: {
    title: "Alaa Aldeen Al-Haddad — Software Engineer",
    description:
      "Software engineer in Riyadh. Six years at Zid building and modernizing e-commerce software used by more than 12,000 merchants every day.",
  },
  name: "Alaa Aldeen",
  fullName: "Alaa Aldeen Al-Haddad",
  city: "Riyadh",
  nav: {
    label: "Primary",
    work: "Work",
    experience: "Experience",
    about: "About",
  },
  skipToContent: "Skip to content",
  toggleTheme: "Switch between light and dark theme",
  switchLanguage: "العربية",
  hero: {
    eyebrow: "Software Engineer · Front-End & Product Systems · Riyadh",
    title:
      "I'm Alaa, a software engineer who cares about how software works, how it feels, and the people who use it.",
    lead: "For the past six years at Zid, I've built and modernized e-commerce software that more than 12,000 merchants use every day. I work across front-end architecture, product thinking, and interface craft, taking ideas from an open specification to dependable production code.",
    primary: "Explore selected work",
    secondary: "Get in touch",
  },
  work: {
    eyebrow: "01 — SELECTED WORK",
    title: "Production systems & product stories",
    intro:
      "The platforms I helped architect, modernize, and ship, each shaped by what merchants actually needed.",
    dashboard: {
      meta: "2020 — PRESENT · ZID",
      title: "Zid Merchant Dashboard",
      body: "Where merchants across Saudi Arabia and the region run their stores. I owned features across orders, dynamic product bundles, pre-orders, customer return requests, and multi-location inventory, working in the dashboard, the storefront SDK, and the Django and PHP services behind them.",
      stack: "React · Vue · TypeScript · Django · PHP",
      figuresLabel: "ACROSS MY WORK AT ZID",
      figures: [
        { value: "12,000+", label: "merchants on the dashboard daily" },
        { value: "587", label: "merged pull requests" },
        { value: "321", label: "code reviews" },
        { value: "5", label: "repositories in a single feature" },
      ],
    },
    mazeed: {
      meta: "2023 LAUNCH · MARKETPLACE",
      output: "200+ PRs",
      title: "Mazeed.sa",
      body: "I led the front end of Zid's consumer marketplace from the first commit to its 2023 launch: sign-in, product discovery, cart and checkout, loyalty rewards, technical SEO, and error monitoring.",
      cta: "Read full case study",
      stack: "Vue · Nuxt · GraphQL",
      imageAlt:
        "Mazeed.sa product listing in Arabic: a grid of ceramic cups with prices and add-to-cart buttons, beside store filters",
    },
    more: [
      {
        meta: "ARCHITECTURE",
        title: "Merchant Dashboard modernization",
        body: "Rebuilt core merchant workflows in React, TypeScript, and Remix: order drafts, subscription checkout, custom reports, and a shared money input. Added global time zones for regional expansion.",
        stack: "React · TypeScript · Remix",
      },
      {
        meta: "GROWTH & UX",
        result: "+18% conversion",
        title: "Product-led growth at Zid",
        body: "Built guided onboarding, purchasable themes, and upgrade flows that contributed to an 18% lift in store conversion.",
        stack: "Onboarding · Checkout · PostHog",
      },
      {
        meta: "SOCIAL IMPACT",
        title: "Zad, non-profit commerce",
        body: "Adapted Zid's commerce infrastructure into a Laravel marketplace for charitable organizations, with its own donation flows and a flexible theming layer.",
        stack: "Laravel · Visual theming",
        link: { label: "ngo.zid.sa", href: links.ngo },
      },
    ],
  },
  experience: {
    eyebrow: "02 — EXPERIENCE",
    title: "Growth, ownership & craft",
    roles: [
      {
        period: "JUN 2026 — PRESENT",
        place: "Zid · Riyadh",
        title: "Software Engineer",
        body: "Moved from front end into full-stack delivery. Built product customization images end to end across five repositories, from the Django backend to the storefront theme. Delivered customer return requests backed by a 116-scenario test matrix, and a drag-and-resize homepage editor with RTL and touch support. Introduced spec-driven development with coding agents, verified with Playwright.",
      },
      {
        period: "JUN 2022 — JUN 2026",
        place: "Zid · Riyadh",
        title: "Senior Frontend Developer",
        body: "Built Mazeed.sa from first commit to production launch, then kept extending it. Owned dynamic bundles and pre-orders across the React dashboard, the storefront, and its SDK. Shipped subscription checkout, guided merchant onboarding, and time zone support across the whole dashboard.",
      },
      {
        period: "OCT 2020 — JUN 2022",
        place: "Zid · Riyadh",
        title: "Frontend Developer",
        body: "Shipped dashboard features in Vue.js and PHP, including abandoned carts, customer import, and VAT certificate display, and integrated payment and logistics partners: Tabby, ZidPay, and ZidShip.",
      },
      {
        period: "DESIGN & EDUCATION",
        place: "Cradis · Sana'a University",
        title: "UI/UX Design Bootcamp · B.Sc. IT",
        body: "Trained in user research, visual hierarchy, and interaction design at Cradis, on top of a B.Sc. in Information Technology from Sana'a University (2017–2021).",
      },
    ],
  },
  personal: {
    eyebrow: "03 — PERSONAL PROJECT",
    title: "Curiosity outside work",
    name: "Sakina",
    status: "In progress",
    body: "A mobile app exploring calm, thoughtful technology for everyday life. It is designed around quiet moments, few notifications, and gentle typography instead of attention-seeking feeds.",
    meta: "Mobile product · Interaction design",
  },
  about: {
    eyebrow: "04 — ABOUT & CONTACT",
    title: "Clarity before code",
    paragraphs: [
      "I believe great software comes from caring about the details people only notice when they're missing: predictable keyboard and RTL behavior, honest loading states, clean API contracts, and interfaces that respect people's time.",
      "If you're building an ambitious product, modernizing a front-end architecture, or just want to talk about design engineering in Riyadh, I'd love to hear from you.",
    ],
    emailLabel: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    resume: "Resume (PDF)",
  },
  footer: { start: "Alaa Aldeen Al-Haddad", end: "Riyadh · 2027" },
  caseStudy: {
    meta: {
      title: "Building Mazeed.sa — Alaa Aldeen Al-Haddad",
      description:
        "How I led the front-end engineering of Zid's consumer marketplace from the first commit to its 2023 launch.",
    },
    back: "Back to selected work",
    eyebrow: "CASE STUDY · MARKETPLACE ARCHITECTURE",
    title: "Building Mazeed.sa from the first commit to production launch",
    lead: "How I led the front-end engineering of Zid's consumer marketplace, delivering discovery, checkout, loyalty rewards, and technical SEO across more than 200 merged pull requests.",
    facts: [
      { label: "ROLE", value: "Front-end lead" },
      { label: "LAUNCH", value: "2023" },
      { label: "STACK", value: "Vue · Nuxt · GraphQL" },
      { label: "OUTPUT", value: "200+ merged PRs" },
    ],
    videoLabel: "Screen recording of browsing and shopping on Mazeed.sa",
    videoCaption:
      "A walk through the live site: home, categories, cart, and filtered listings.",
    problem: {
      title: "The problem & starting point",
      paragraphs: [
        "Zid already powered thousands of independent storefronts, but Mazeed.sa needed a single consumer-facing marketplace: catalogs from many merchants combined into one shopping experience, with shared authentication, cart, checkout, and loyalty rewards.",
        "Unlike an internal dashboard, a consumer marketplace lives or dies by first-load speed, search indexability, and a mobile checkout that feels natural in Arabic. We needed a foundation one engineer could stand up quickly without giving up long-term maintainability.",
      ],
    },
    decisions: {
      title: "Key engineering & design decisions",
      items: [
        {
          title: "Nuxt SSR & technical SEO",
          body: "Chose Nuxt for server-side rendering, so product pages, category trees, and dynamic metadata reach search crawlers fully rendered and the first paint comes quickly.",
        },
        {
          title: "Typed GraphQL data layer",
          body: "Shaped queries around what each screen needs, which avoids over-fetching on listings and keeps cart and order mutations predictable.",
        },
        {
          title: "End-to-end checkout & loyalty",
          body: "Built sign-in, a multi-merchant cart, checkout, orders, and loyalty rewards as one continuous shopping flow.",
        },
        {
          title: "Observability in production",
          body: "Added error monitoring and analytics, so production issues can be traced and fixed at their root cause.",
        },
      ],
    },
    cartAlt:
      "Mazeed.sa cart in Arabic: items grouped by merchant, with an order summary and Tabby and Tamara instalment options",
    cartCaption:
      "The cart groups items by merchant and shows instalment options before checkout.",
    outcome: {
      title: "Outcome & reflections",
      body: "Taking Mazeed.sa from its first commit to a live launch, then extending it across more than 200 merged pull requests, sharpened my instinct for technical independence. Ownership meant more than writing Vue components: it meant working with backend, product, and design to keep the whole storefront fast, observable, and dependable.",
    },
    allWork: "All selected work",
    visit: "Visit mazeed.sa",
    discuss: "Discuss a project",
  },
};

const ar: SiteContent = {
  meta: {
    title: "علاء الدين الحداد — مهندس برمجيات",
    description:
      "مهندس برمجيات في الرياض. ست سنوات في زد أبني وأطوّر برمجيات تجارة إلكترونية يستخدمها أكثر من 12,000 تاجر يوميًا.",
  },
  name: "علاء الدين الحداد",
  fullName: "علاء الدين الحداد",
  city: "الرياض",
  nav: {
    label: "التنقل الرئيسي",
    work: "الأعمال",
    experience: "الخبرة",
    about: "عنّي",
  },
  skipToContent: "انتقل إلى المحتوى",
  toggleTheme: "التبديل بين الوضع الفاتح والداكن",
  switchLanguage: "English",
  hero: {
    eyebrow: "مهندس برمجيات · هندسة الواجهات والمنتجات الرقمية · الرياض",
    title:
      "أنا علاء، مهندس برمجيات أهتم بكيفية عمل البرمجيات، وبتجربة استخدامها، وبالناس الذين تُبنى لأجلهم.",
    lead: "على مدى ست سنوات في زد، بنيت وطوّرت برمجيات تجارة إلكترونية يعتمد عليها أكثر من 12,000 تاجر يوميًا. أجمع بين هندسة الواجهات وفهم المنتج والعناية بتفاصيل التصميم، لأحوّل المتطلبات المعقدة إلى برمجيات متماسكة وموثوقة.",
    primary: "استكشف أبرز الأعمال",
    secondary: "تواصل معي",
  },
  work: {
    eyebrow: "01 — أعمال مختارة",
    title: "منصات حيّة وقصص من داخل المنتج",
    intro:
      "مختارات من المنصات التي ساهمت في هندستها وتحديثها وإطلاقها، ولكل منها احتياج حقيقي عند التجار انطلقت منه.",
    dashboard: {
      meta: "2020 — الآن · زد",
      title: "لوحة تحكم التاجر في زد",
      body: "من هنا يدير التجار متاجرهم في السعودية والمنطقة. توليت ميزات محورية تشمل الطلبات، والباقات الديناميكية، والطلب المسبق، وطلبات الاسترجاع، والمخزون متعدد المواقع، عبر لوحة التحكم وحزمة تطوير المتاجر وخدمات Django وPHP خلفها.",
      stack: "React · Vue · TypeScript · Django · PHP",
      figuresLabel: "من مجمل عملي في زد",
      figures: [
        { value: "12,000+", label: "تاجر على اللوحة يوميًا" },
        { value: "587", label: "طلب دمج مكتمل" },
        { value: "321", label: "مراجعة كود" },
        { value: "5", label: "مستودعات في ميزة واحدة" },
      ],
    },
    mazeed: {
      meta: "إطلاق 2023 · سوق إلكتروني",
      output: "\u2066200+\u2069 طلب دمج",
      title: "مزيد",
      body: "قدتُ بناء الواجهة الأمامية لسوق زد الموجّه للمستهلك من أول سطر برمجي حتى إطلاقه في 2023: تسجيل الدخول، واستكشاف المنتجات، والسلة وإتمام الشراء، وبرنامج الولاء، وتحسين الظهور في محركات البحث، ومراقبة الأخطاء.",
      cta: "اقرأ دراسة الحالة",
      stack: "Vue · Nuxt · GraphQL",
      imageAlt:
        "صفحة منتجات في مزيد تعرض أكوابًا خزفية مع أسعارها وأزرار الإضافة للسلة، وبجانبها فلاتر المتاجر",
    },
    more: [
      {
        meta: "تحديث البنية",
        title: "تحديث لوحة تحكم التاجر",
        body: "أعدت بناء مسارات عمل أساسية باستخدام React وTypeScript وRemix: مسودات الطلبات، واشتراكات التجار، والتقارير المخصصة، وحقل المبالغ المشترك، مع دعم المناطق الزمنية للتوسع الإقليمي.",
        stack: "React · TypeScript · Remix",
      },
      {
        meta: "النمو وتجربة المستخدم",
        result: "\u2066+18%\u2069 تحوّل",
        title: "النمو المدفوع بالمنتج في زد",
        body: "بنيت تجربة التهيئة الإرشادية، ومتجر الثيمات، ومسارات الترقية، وساهمت في رفع نسبة تحوّل المتاجر بمقدار 18%.",
        stack: "Onboarding · Checkout · PostHog",
      },
      {
        meta: "أثر اجتماعي",
        title: "زاد، التجارة للقطاع غير الربحي",
        body: "كيّفت البنية التجارية في زد لتصبح منصة للجمعيات الخيرية مبنية على Laravel، بمسارات تبرع خاصة ونظام سمات مرن يراعي هوية كل جهة.",
        stack: "Laravel · Visual theming",
        link: { label: "ngo.zid.sa", href: links.ngo },
      },
    ],
  },
  experience: {
    eyebrow: "02 — الخبرة المهنية",
    title: "نمو ومسؤولية وإتقان",
    roles: [
      {
        period: "يونيو 2026 — الآن",
        place: "زد · الرياض",
        title: "مهندس برمجيات",
        body: "انتقلت من الواجهات إلى التطوير المتكامل. بنيت ميزة صور تخصيص المنتجات كاملة عبر خمسة مستودعات، من خدمة Django إلى ثيم المتجر. وأنجزت طلبات الاسترجاع بمصفوفة اختبار من 116 حالة، ومحررًا للصفحة الرئيسية بالسحب وتغيير الحجم يدعم العربية واللمس. وأدخلت أسلوب التطوير المبني على المواصفات مع وكلاء البرمجة، والتحقق باستخدام Playwright.",
      },
      {
        period: "يونيو 2022 — يونيو 2026",
        place: "زد · الرياض",
        title: "مطور واجهات أمامية أول",
        body: "بنيت مزيد من الصفر حتى الإطلاق، ثم واصلت تطويره. وتوليت الباقات الديناميكية والطلب المسبق في لوحة React والمتجر وحزمة تطويره. وأطلقت الدفع لاشتراكات التجار، والتهيئة الإرشادية، ودعم المناطق الزمنية في كامل اللوحة.",
      },
      {
        period: "أكتوبر 2020 — يونيو 2022",
        place: "زد · الرياض",
        title: "مطور واجهات أمامية",
        body: "طورت ميزات في لوحة التحكم باستخدام Vue.js وPHP، مثل السلات المتروكة واستيراد العملاء وعرض شهادة الضريبة، وربطت شركاء الدفع والشحن: تابي وزد باي وزد شيب.",
      },
      {
        period: "التصميم والتعليم",
        place: "كراديس · جامعة صنعاء",
        title: "معسكر تصميم UI/UX · بكالوريوس تقنية معلومات",
        body: "تدربت في كراديس على أبحاث المستخدم والتسلسل البصري وتصميم التفاعل، إضافة إلى بكالوريوس في تقنية المعلومات من جامعة صنعاء (2017–2021).",
      },
    ],
  },
  personal: {
    eyebrow: "03 — مشروع شخصي",
    title: "فضول خارج العمل",
    name: "سكينة",
    status: "قيد التطوير",
    body: "تطبيق جوال يستكشف تقنية هادئة ومتأنية للحياة اليومية، مصمم حول لحظات السكون وقلة الإشعارات وتجربة قراءة مريحة، لا حول جذب الانتباه.",
    meta: "تطبيق جوال · تصميم تفاعل",
  },
  about: {
    eyebrow: "04 — عنّي والتواصل",
    title: "الوضوح قبل كتابة الكود",
    paragraphs: [
      "أؤمن أن البرمجيات المتقنة تبدأ بالاهتمام بتفاصيل لا يلاحظها المستخدم إلا عند غيابها: سلاسة التنقل بلوحة المفاتيح، ودعم حقيقي للعربية، ووضوح حالات التحميل، ودقة عقود البيانات، وواجهات تحترم وقت الإنسان.",
      "إن كنت تبني منتجًا طموحًا، أو تحدّث معمارية واجهاتك، أو تود تبادل الأفكار حول التصميم والهندسة في الرياض، يسعدني أن أسمع منك.",
    ],
    emailLabel: "البريد الإلكتروني",
    linkedin: "لينكدإن",
    github: "جيت هب",
    resume: "السيرة الذاتية (PDF)",
  },
  footer: { start: "علاء الدين الحداد", end: "الرياض · 2027" },
  caseStudy: {
    meta: {
      title: "بناء مزيد — علاء الدين الحداد",
      description:
        "كيف قدت هندسة الواجهة الأمامية لسوق زد الموجّه للمستهلك من أول سطر برمجي حتى إطلاقه في 2023.",
    },
    back: "العودة إلى الأعمال",
    eyebrow: "دراسة حالة · معمارية سوق إلكتروني",
    title: "بناء مزيد من أول سطر برمجي حتى الإطلاق",
    lead: "كيف قدت هندسة الواجهة الأمامية لسوق زد الموجّه للمستهلك، من استكشاف المنتجات وإتمام الشراء إلى برنامج الولاء وتحسين الظهور في محركات البحث، عبر أكثر من 200 طلب دمج.",
    facts: [
      { label: "الدور", value: "قائد الواجهة الأمامية" },
      { label: "الإطلاق", value: "2023" },
      { label: "التقنيات", value: "Vue · Nuxt · GraphQL" },
      { label: "الإنتاج", value: "أكثر من 200 طلب دمج" },
    ],
    videoLabel: "تسجيل شاشة للتصفح والتسوق في مزيد",
    videoCaption:
      "جولة في الموقع الفعلي: الرئيسية، والتصنيفات، والسلة، وقوائم المنتجات مع الفلاتر.",
    problem: {
      title: "المشكلة ونقطة البداية",
      paragraphs: [
        "كانت زد تشغّل آلاف المتاجر المستقلة، لكن مزيد احتاج سوقًا واحدًا موجّهًا للمستهلك: منتجات من تجار كُثر في تجربة تسوق واحدة، بتسجيل دخول وسلة وإتمام شراء وبرنامج ولاء مشترك.",
        "السوق الموجّه للمستهلك ليس كلوحة تحكم داخلية؛ نجاحه مرهون بسرعة التحميل الأول، وظهوره في محركات البحث، وشراء سلس من الجوال بالعربية. احتجنا أساسًا يستطيع مهندس واحد إطلاقه بسرعة دون التضحية بسهولة صيانته لاحقًا.",
      ],
    },
    decisions: {
      title: "أهم القرارات الهندسية والتصميمية",
      items: [
        {
          title: "عرض من الخادم وتهيئة لمحركات البحث",
          body: "اخترت Nuxt للعرض من جهة الخادم، لتصل صفحات المنتجات والتصنيفات وبياناتها الوصفية جاهزة إلى محركات البحث، ويظهر المحتوى بسرعة.",
        },
        {
          title: "طبقة بيانات GraphQL محددة الأنواع",
          body: "صممت الاستعلامات حول ما تحتاجه كل شاشة، فلا تُجلب بيانات زائدة في القوائم، وتبقى عمليات السلة والطلبات متوقعة.",
        },
        {
          title: "الشراء والولاء من البداية للنهاية",
          body: "بنيت تسجيل الدخول، وسلة متعددة التجار، وإتمام الشراء، والطلبات، وبرنامج الولاء كرحلة تسوق واحدة متصلة.",
        },
        {
          title: "مراقبة في بيئة الإنتاج",
          body: "أضفت مراقبة الأخطاء وأدوات التحليل، ليسهل تتبع مشاكل الإنتاج ومعالجتها من جذورها.",
        },
      ],
    },
    cartAlt:
      "سلة مزيد بمنتجات مجمّعة حسب المتجر، مع ملخص الطلب وخيارات التقسيط عبر تابي وتمارا",
    cartCaption:
      "تجمع السلة المنتجات حسب المتجر، وتعرض خيارات التقسيط قبل إتمام الشراء.",
    outcome: {
      title: "النتيجة والدروس",
      body: "أخذُ مزيد من أول سطر برمجي إلى إطلاق حي، ثم تطويره عبر أكثر من 200 طلب دمج، صقل قدرتي على العمل باستقلالية تقنية. الملكية لم تكن كتابة مكونات Vue فقط، بل العمل مع فرق الخلفية والمنتج والتصميم ليبقى السوق سريعًا وقابلًا للمراقبة وموثوقًا.",
    },
    allWork: "كل الأعمال",
    visit: "زيارة mazeed.sa",
    discuss: "لنتحدث عن مشروعك",
  },
};

export const content: Record<Locale, SiteContent> = { en, ar };

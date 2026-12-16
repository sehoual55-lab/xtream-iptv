import type { Dict } from "./tr";

const en: Dict = {
  meta: {
    home: {
      title: "Xtream IPTV | Premium 4K IPTV Subscription with Xtream Codes 2026",
      description:
        "Xtream IPTV: 130,000+ channels and 140,000+ movies & series in 4K. Xtream Codes login, works with every IPTV player, instant activation and 24/7 support.",
    },
    preise: {
      title: "Xtream IPTV Pricing & Plans | From €39.99",
      description:
        "Xtream IPTV from €39.99: Bronze, Gold, Platinum & Exclusive. 25,000 to 130,000+ channels, 4K quality, instant delivery. Pick your number of connections with the + / − selector.",
    },
    installation: {
      title: "Xtream IPTV Setup Guide – On Every Device",
      description:
        "How to set up Xtream IPTV: Fire TV Stick, Smart TV, Android, iOS, MAG and PC. Start watching in minutes with your Xtream Codes.",
    },
    faq: {
      title: "FAQ – Frequently Asked Questions about Xtream IPTV",
      description:
        "Frequently asked questions about Xtream IPTV: delivery, devices, Xtream Codes, connections, server stability and support. Everything important at a glance.",
    },
    kontakt: {
      title: "Contact – Support & Advice",
      description:
        "Get in touch with Xtream IPTV: 24/7 support via WhatsApp. We're happy to help with any question about Xtream IPTV.",
    },
    agb: {
      title: "Terms of Use",
      description: "Xtream IPTV Terms of Use: services, prices, delivery, use and liability.",
    },
    datenschutz: {
      title: "Privacy Policy",
      description: "Xtream IPTV Privacy Policy: how we process your data and what your rights are.",
    },
  },

  common: {
    home: "Home",
    whatsapp: "WhatsApp Support",
    toPrices: "See pricing",
    whatsappDefault: "Hi! I'm interested in an Xtream IPTV subscription. Can you help me?",
  },

  hero: {
    rating: "{rating}/5 · {count} verified reviews",
    titleA: "Xtream IPTV:",
    titleB: "unlimited movies, series and live TV",
    subtitle:
      "130,000+ live channels and 140,000+ movies & series in true 4K. Xtream Codes login, instant activation and player support on every device.",
    priceFrom: "From",
    pricePeriod: "/ 12 months",
    cta: "See plans",
    chips: ["Instant activation", "4K / FHD quality", "24/7 support"],
    stats: [
      { value: "130,000+", label: "Live Channels" },
      { value: "140,000+", label: "Movies & Series" },
      { value: "99.9%", label: "Server Uptime" },
      { value: "24/7", label: "WhatsApp Support" },
    ],
  },

  film: {
    titleA: "New in your",
    titleB: "library",
    subtitle:
      "A rotating selection of the most popular titles in our library – updated every week, always in 4K.",
    posterAlt: "{title} poster",
    posterAltFallback: "Movie and series poster",
  },

  dashboard: {
    titleA: "Why",
    titleB: "Xtream IPTV?",
    subtitle: "Premium quality, a fair price and a service that actually works. Here's what you get.",
    features: [
      { title: "99.9% Stable Servers", text: "Anti-freeze infrastructure and redundant servers for smooth streaming, even at peak times." },
      { title: "True 4K / FHD / HD", text: "Crystal-clear picture in true 4K, with no buffering." },
      { title: "130,000+ Live Channels", text: "Sports, news, kids, documentaries and international channels in one app." },
      { title: "140,000+ Movies & Series", text: "A huge, up-to-date VOD library with titles from Netflix, Prime Video and Disney+." },
      { title: "Instant Activation", text: "Your login details arrive within minutes of ordering." },
      { title: "Safe & Legal", text: "Set up with official player apps – no cracks needed." },
      { title: "Synced Across Devices", text: "One account on Smart TV, Fire TV, Apple TV, phone and computer." },
      { title: "Coverage in 50+ Countries", text: "Servers around the world for fast, stable access wherever you are." },
      { title: "24/7 Support", text: "From setup to any question, our team is always there for you on WhatsApp." },
    ],
  },

  trusted: {
    titleA: "Real-time",
    titleB: "performance stats",
    subtitle: "A high-performance streaming infrastructure trusted by thousands of users.",
    stats: [
      { value: "48,000+", label: "Active Users", sub: "In 50+ countries" },
      { value: "99.9%", label: "Server Uptime", sub: "Anti-freeze infrastructure" },
      { value: "8+", label: "Years of Experience", sub: "Uninterrupted service" },
      { value: "98%", label: "Satisfaction Rate", sub: "Verified reviews" },
    ],
  },

  devices: {
    titleA: "Streaming on",
    titleB: "every device",
    subtitle: "One subscription, every screen: works on Smart TVs, streaming sticks, consoles, phones and computers.",
  },

  categories: {
    titleA: "Everything you want to watch –",
    titleB: "in one place",
    subtitle: "From live sports to documentaries: every category in one sleek app.",
    items: [
      { title: "Sports", desc: "Premier League, Champions League, Formula 1 & more", count: "6,000+ channels" },
      { title: "Movies", desc: "Latest box-office hits & classics in 4K", count: "90,000+ titles" },
      { title: "Series", desc: "Every season, available instantly", count: "50,000+ episodes" },
      { title: "Kids", desc: "Safe entertainment for the little ones", count: "3,000+ channels" },
      { title: "International", desc: "Channels from 50+ countries", count: "40,000+ channels" },
      { title: "News", desc: "Up-to-the-minute news, 24/7", count: "2,500+ channels" },
      { title: "Entertainment", desc: "Shows, music & lifestyle", count: "12,000+ channels" },
      { title: "Documentaries", desc: "Science, nature & history", count: "4,000+ channels" },
    ],
  },

  pricing: {
    titleA: "Choose your plan and",
    titleB: "start watching",
    subtitle:
      "Transparent prices, no hidden fees. Set how many devices can stream at once with the + / − selector – the price updates automatically.",
    connection: "connection",
    connections: "connections",
    connLess: "Remove a connection",
    connMore: "Add a connection",
    savings: "save {amount}",
    connNoteA: "1st connection at full price · each extra one",
    connNoteB: "10% cheaper",
    discount: "−10%",
    order: "Order now",
    orderMessage:
      "Hi! I'd like to order the {plan} plan ({duration}) with {connections} connection(s) for {price}. Please send me the next steps.",
    orderTool: "Order the {plan} plan ({duration}) via WhatsApp",
    note: "Ordering is quick and secure via WhatsApp. Your login details are delivered right after payment.",
    badges: { popular: "Most Popular", value: "Best Value" },
    plans: {
      bronze: {
        name: "Bronze",
        duration: "12 Months",
        bonus: "+3 Months Free",
        features: [
          "25,000+ TV Channels", "100,000+ Movies & Series", "4K / FHD / HD Quality", "All US & international channels",
          "Works on all devices", "TV Guide (EPG)", "Netflix, Prime Video & more", "100% stable servers",
          "24/7 technical support", "Instant delivery",
        ],
      },
      gold: {
        name: "Gold",
        duration: "15 Months",
        bonus: "+3 Months Free",
        features: [
          "25,000+ TV Channels", "100,000+ Movies & Series", "4K / FHD / HD Quality", "All US & international channels",
          "Works on all devices", "TV Guide (EPG)", "Netflix, Prime Video & more", "100% stable servers",
          "24/7 technical support", "Instant delivery",
        ],
      },
      platinum: {
        name: "Platinum",
        duration: "15 Months",
        bonus: "+3 Months Free",
        features: [
          "25,000+ TV Channels", "100,000+ Movies & Series", "4K / FHD / HD Quality", "All US & international channels",
          "Works on all devices", "TV Guide (EPG)", "Netflix, Prime Video & more", "100% stable servers",
          "24/7 technical support", "Instant delivery",
        ],
      },
      exclusive: {
        name: "Exclusive",
        duration: "24 Months",
        bonus: "",
        features: [
          "130,000+ TV Channels", "140,000+ Movies & Series", "4K / FHD / HD Quality", "All international channels",
          "Works on all devices", "TV Guide (EPG)", "Netflix, Prime Video & more", "100% stable servers",
          "24/7 technical support", "Instant delivery",
        ],
      },
    },
  },

  install: {
    titleA: "Setup for",
    titleB: "every device",
    subtitle:
      "Legal and crack-free: pick your device and follow the short steps. You'll be watching in minutes.",
    app: "App",
    more: "Detailed guides",
    guides: [
      { title: "Smart TV", steps: ["Install the app from the TV store", "Enter the m3u link or your login details", "Load the channel list & EPG"] },
      { title: "Fire TV Stick", steps: ["Install Downloader", "Download Smarters Pro", "Enter your login details"] },
      { title: "Android TV", steps: ["Get TiviMate from the Play Store", "Add the playlist with the m3u link", "Turn on the EPG & start watching"] },
      { title: "MAG Box", steps: ["Enter the portal URL in the menu", "Send us the MAC address", "Restart & watch"] },
      { title: "Apple TV", steps: ["Get Smarters Pro from the App Store", "Log in with Xtream Codes API", "Stream in 4K"] },
      { title: "Windows", steps: ["Install Smarters Pro or VLC", "Open the m3u link", "Watch channels & VOD"] },
      { title: "macOS", steps: ["Install the app", "Enter your login details or m3u link", "Stream on your Mac"] },
      { title: "iPhone & iPad", steps: ["Get the app from the App Store", "Enter your login details", "Watch anywhere"] },
      { title: "Android", steps: ["Get the app from the Play Store", "Add the m3u playlist", "Start right away"] },
    ],
  },

  testimonials: {
    titleA: "{count} happy",
    titleB: "customers",
    subtitle: "Average of {rating} / 5 stars from {reviews} verified reviews.",
    plan: "{plan} Plan",
    avatarAlt: "{name}, {city}",
    scroll: "← Swipe to see more →",
    texts: [
      "This service completely won me over. I entered my login on the Fire TV Stick and the football ran in 4K without a single freeze. The most stable provider I've had.",
      "Setting up the player took five minutes. The movie and series library is huge – we watch something new every evening. Support answered on WhatsApp within minutes.",
      "Finally a serious provider with real 4K. The TV guide (EPG) is complete and the login works flawlessly. Highly recommended.",
      "I hesitated at first, but this service really delivers. Logging in with the codes worked perfectly on my Samsung TV. No comparison to my old provider.",
      "130,000 channels sounds like a lot, but it's true. Sports, international channels and everything else in one place. On Apple TV it all runs buttery smooth.",
      "I took the 12-month plan to start and I'm very happy. Great picture quality, not a single freeze on Champions League night. I'll definitely renew.",
      "Fast support, fair price and a huge channel list. I installed the APK on my Android box and it works perfectly with TiviMate. The best service I know.",
      "Everything is smooth, no buffering in the evenings. Channels play reliably in HD and 4K in the player. Highly recommended.",
    ],
  },

  home: {
    faqTitleA: "Everything you",
    faqTitleB: "want to know",
    faqSubtitle: "The key answers at a glance. Got another question? Our support team is always ready to help.",
    allFaq: "All FAQs",
    contactTitleA: "Got a question?",
    contactTitleB: "Message us",
    contactSubtitle:
      "Ask about setup, choosing a plan or device compatibility – your message opens in WhatsApp and gets an answer within minutes.",
  },

  contactForm: {
    aria: "Contact form",
    toolDescription: "Send a question to the WhatsApp support team with name, topic and message",
    name: "Name",
    namePlaceholder: "Your name",
    nameFallback: "[Name]",
    topic: "Topic",
    topics: ["General question", "Subscription / order", "Setup help", "Technical issue", "Renewal / upgrade"],
    message: "Message",
    messagePlaceholder: "How can we help you?",
    send: "Send via WhatsApp",
    note: "When you send, WhatsApp opens with your message already filled in.",
    composed: "Hi, my name is {name}.\nTopic: {topic}\n\n{message}",
  },

  cta: {
    titleA: "Ready to",
    titleB: "start watching?",
    text: "Start premium 4K streaming today. Instant delivery, stable servers and 24/7 support – thousands of happy customers.",
    choose: "Choose a plan",
  },

  faqs: [
    {
      question: "What is Xtream IPTV and how does it work?",
      answer:
        "It's a premium streaming service that delivers live TV, movies and series over the internet – no cable or satellite needed. After purchase you get login details (username, password and server address) plus an m3u link; enter them in a player app and start watching right away, in up to 4K.",
    },
    {
      question: "How do I get my login details after buying?",
      answer:
        "Once your order is completed on WhatsApp, you receive your details right away – usually within a few minutes. The delivery includes a login set (username, password, server address) that works in all popular apps, plus an m3u link.",
    },
    {
      question: "Which player app should I use?",
      answer:
        "Any app that works with your login details will do. The most popular choices are IPTV Smarters Pro, TiviMate and XCIPTV; they run smoothly on Android, iOS, Smart TV, Fire TV and more.",
    },
    {
      question: "How do I install the Android APK?",
      answer:
        "On Android devices and Android TV / Fire TV boxes you can install an official app such as IPTV Smarters or TiviMate. Install the app, choose 'Login with Xtream Codes API' and enter your details. Only use official apps – no cracks or unsafe sources are needed.",
    },
    {
      question: "Which devices are supported?",
      answer:
        "The service works on almost every device: Smart TVs (Samsung, LG, Sony), Amazon Fire TV Stick, Android TV, MAG boxes, Apple TV, iPhone, iPad, Android phones and Windows / macOS computers. All you need is a compatible player such as IPTV Smarters or TiviMate.",
    },
    {
      question: "How long are the codes valid?",
      answer:
        "The validity depends on the plan you choose (12 to 24 months). When it ends you can easily renew with a new payment. There is no automatic renewal – you stay in full control.",
    },
    {
      question: "How many channels and movies are included?",
      answer:
        "Depending on the plan, you get access to 25,000 to 130,000+ live TV channels and 100,000 to 140,000+ movies & series – in 4K, Full HD and HD. Sports, news, kids, documentaries and international channels are all included.",
    },
    {
      question: "Is there content from Netflix and Prime Video too?",
      answer:
        "Yes, our plans include a huge VOD library with content from Netflix, Prime Video, Disney+ and more. You'll find the latest releases right in your player app, with no separate subscription.",
    },
    {
      question: "Why choose this provider?",
      answer:
        "We combine true 4K quality, 99.9% server uptime, instant delivery, a well-maintained infrastructure and 24/7 support. Thousands of happy customers trust us.",
    },
    {
      question: "Can I test before buying?",
      answer:
        "Just message us on WhatsApp. Our team will tell you about the current options, so you can see the quality and stability of our servers for yourself before you buy.",
    },
  ],

  pages: {
    preise: {
      crumb: "Pricing",
      titleA: "Xtream IPTV",
      titleB: "at fair prices",
      description:
        "Transparent plans, no hidden fees. Every price includes 4K streaming, a huge channel line-up and 24/7 support.",
      faqTitle: "Frequently asked questions about pricing & ordering",
      productDescription: "Xtream IPTV {plan} Plan – {duration}",
    },
    installation: {
      crumb: "Setup",
      titleA: "Set up Xtream IPTV",
      titleB: "in minutes",
      titleC: "",
      description:
        "After purchase you receive your Xtream Codes and m3u link. Choose your device below and follow the steps.",
      helpTitle: "Need help with setup?",
      helpText: "Our support team helps you 24/7 on WhatsApp – step by step, until everything works.",
      helpMessage: "Hi! I need help setting up Xtream IPTV.",
    },
    faq: {
      crumb: "FAQ",
      titleA: "Xtream IPTV:",
      titleB: "frequently asked questions",
      description:
        "Find answers to the most common questions here. Can't find yours? Message us on WhatsApp any time.",
    },
    kontakt: {
      crumb: "Contact",
      titleA: "Always",
      titleB: "here for you",
      description: "Questions about Xtream IPTV, setup or your subscription? Our team is here to help 24/7.",
      waTitle: "WhatsApp Support",
      waValue: "Instant chat · fast reply",
      deliveryTitle: "Instant Delivery",
      deliveryValue: "Xtream Codes within minutes",
      deliveryMessage: "Hi! I'd like to order Xtream IPTV. Please send me the next steps.",
      availTitle: "Availability",
      availValue: "24 hours · 7 days a week",
    },
    legal: {
      updated: "Last updated: July 2026",
      agbTitle: "Terms of Use",
      agbNote:
        "Note: these terms are a general template and do not replace individual legal advice. Please adapt them to your own situation.",
      agb: [
        { title: "1. Scope", body: "These terms of use apply to all orders and contracts made through the website. By placing an order you accept these terms." },
        { title: "2. Services", body: "We provide Xtream IPTV streaming access to live TV channels, movies and series. The scope depends on the plan you choose. A stable internet connection and a compatible device are required." },
        { title: "3. Prices & Payment", body: "The prices shown at the time of ordering apply. Payment and order processing take place through the channels offered during the ordering process." },
        { title: "4. Delivery & Activation", body: "After successful payment you usually receive your Xtream Codes within a few minutes. Delivery is digital (e.g. via WhatsApp)." },
        { title: "5. Term", body: "The term depends on the plan you choose. When it ends, access can be extended with a new payment. There is no automatic renewal." },
        { title: "6. Use", body: "Access is for private use only. Sharing login details with third parties or using them commercially is prohibited." },
        { title: "7. Availability", body: "We aim for the highest possible availability (99.9%). However, short interruptions due to maintenance or technical faults cannot be completely ruled out." },
        { title: "8. Liability", body: "We are not liable for interruptions beyond our control, in particular problems with the customer's internet connection or third-party devices." },
        { title: "9. Support", body: "Our support team is available 24/7 on WhatsApp to help with setup and use." },
        { title: "10. Contact", body: "If you have questions about these terms, contact us through our WhatsApp support." },
      ],
      privacyTitle: "Privacy Policy",
      privacyNote:
        "Note: this privacy policy is a general template and does not replace individual legal advice. Please adapt it to your own situation.",
      privacy: [
        { title: "1. Data Controller", body: "The operator of {domain} is responsible for data processing on this website. For privacy questions, contact us through our WhatsApp support." },
        { title: "2. Data Collection", body: "We only collect personal data when you share it voluntarily, for example when contacting us on WhatsApp. When you visit the site, technically necessary data (e.g. IP address, browser type) is processed to deliver the page." },
        { title: "3. Purpose of Processing", body: "We use your data only to answer your request, process your order and provide support. Your data is not shared with third parties unless this is necessary to fulfil the contract or required by law." },
        { title: "4. WhatsApp Communication", body: "When you contact us on WhatsApp, WhatsApp's privacy terms also apply. We process your messages and phone number for communication and order processing." },
        { title: "5. Cookies & Analytics", body: "This website uses technically necessary cookies. Analytics or marketing tools are only used with your consent, which you can withdraw at any time." },
        { title: "6. Your Rights", body: "You have the right to access, rectification, erasure, restriction of processing, data portability and objection. To exercise your rights, contact us through our WhatsApp support." },
        { title: "7. Retention", body: "We keep personal data only as long as necessary for the stated purposes or legal retention periods." },
      ],
    },
  },
};

export default en;

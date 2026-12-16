import type { Dict } from "./tr";

const es: Dict = {
  meta: {
    home: {
      title: "Xtream IPTV | Suscripción IPTV Premium 4K con Xtream Codes 2026",
      description:
        "Xtream IPTV: más de 130.000 canales y más de 140.000 películas y series en 4K. Acceso con Xtream Codes, compatible con cualquier reproductor IPTV, activación inmediata y soporte 24/7.",
    },
    preise: {
      title: "Precios y planes de Xtream IPTV | Desde 39,99 €",
      description:
        "Xtream IPTV desde 39,99 €: Bronce, Oro, Platino y Exclusivo. De 25.000 a más de 130.000 canales, calidad 4K, entrega inmediata. Elige el número de conexiones con el selector + / −.",
    },
    installation: {
      title: "Guía de instalación de Xtream IPTV – en todos los dispositivos",
      description:
        "Cómo instalar Xtream IPTV: Fire TV Stick, Smart TV, Android, iOS, MAG y PC. Con tus Xtream Codes, empiezas a ver en minutos.",
    },
    faq: {
      title: "Preguntas frecuentes sobre Xtream IPTV",
      description:
        "Preguntas frecuentes sobre Xtream IPTV: entrega, dispositivos, Xtream Codes, conexiones, estabilidad de los servidores y soporte. Todo lo importante de un vistazo.",
    },
    kontakt: {
      title: "Contacto – Soporte y asesoramiento",
      description:
        "Contacta con Xtream IPTV: soporte 24/7 por WhatsApp. Te ayudamos encantados con cualquier pregunta sobre Xtream IPTV.",
    },
    agb: {
      title: "Términos de uso",
      description: "Términos de uso de Xtream IPTV: servicios, precios, entrega, uso y responsabilidad.",
    },
    datenschutz: {
      title: "Política de privacidad",
      description: "Política de privacidad de Xtream IPTV: cómo tratamos tus datos y cuáles son tus derechos.",
    },
  },

  common: {
    home: "Inicio",
    whatsapp: "Soporte WhatsApp",
    toPrices: "Ver precios",
    whatsappDefault: "¡Hola! Me interesa una suscripción a Xtream IPTV. ¿Me pueden ayudar?",
  },

  hero: {
    rating: "{rating}/5 · {count} opiniones verificadas",
    titleA: "Xtream IPTV:",
    titleB: "películas, series y TV en directo sin límites",
    subtitle:
      "Más de 130.000 canales en directo y más de 140.000 películas y series en auténtico 4K. Acceso con Xtream Codes, activación inmediata y compatible con reproductores en todos tus dispositivos.",
    priceFrom: "Desde",
    pricePeriod: "/ 12 meses",
    cta: "Ver planes",
    chips: ["Activación inmediata", "Calidad 4K / FHD", "Soporte 24/7"],
    stats: [
      { value: "130.000+", label: "Canales en directo" },
      { value: "140.000+", label: "Películas y series" },
      { value: "99,9 %", label: "Disponibilidad del servidor" },
      { value: "24/7", label: "Soporte WhatsApp" },
    ],
  },

  film: {
    titleA: "Novedades en",
    titleB: "tu videoteca",
    subtitle:
      "Una selección rotativa de los títulos más populares de nuestro catálogo – actualizada cada semana, siempre en 4K.",
    posterAlt: "Póster de {title}",
    posterAltFallback: "Póster de película o serie",
  },

  dashboard: {
    titleA: "¿Por qué",
    titleB: "Xtream IPTV?",
    subtitle: "Calidad premium, precio justo y un servicio que funciona de verdad. Esto es lo que te espera.",
    features: [
      { title: "Servidores estables al 99,9 %", text: "Infraestructura anti-congelamiento y servidores redundantes: emisión sin cortes incluso en hora punta." },
      { title: "Auténtico 4K / FHD / HD", text: "Imagen nítida en auténtico 4K, sin almacenamiento en búfer." },
      { title: "Más de 130.000 canales en directo", text: "Deportes, noticias, infantiles, documentales y canales internacionales en una sola app." },
      { title: "Más de 140.000 películas y series", text: "Una enorme videoteca VOD actualizada con contenido de Netflix, Prime Video y Disney+." },
      { title: "Activación inmediata", text: "Recibes tus datos de acceso pocos minutos después del pedido." },
      { title: "Seguro y legal", text: "Se instala con apps de reproducción oficiales – sin cracks." },
      { title: "Sincronizado en todos tus dispositivos", text: "La misma cuenta en Smart TV, Fire TV, Apple TV, móvil y ordenador." },
      { title: "Cobertura en más de 50 países", text: "Servidores repartidos por todo el mundo para un acceso rápido y estable estés donde estés." },
      { title: "Soporte 24/7", text: "Desde la instalación hasta cualquier duda, nuestro equipo está siempre disponible por WhatsApp." },
    ],
  },

  trusted: {
    titleA: "Indicadores de rendimiento",
    titleB: "en tiempo real",
    subtitle: "Una infraestructura de streaming de alto rendimiento en la que confían miles de usuarios.",
    stats: [
      { value: "48.000+", label: "Usuarios activos", sub: "En más de 50 países" },
      { value: "99,9 %", label: "Disponibilidad del servidor", sub: "Infraestructura anti-congelamiento" },
      { value: "8+", label: "Años de experiencia", sub: "Servicio sin interrupciones" },
      { value: "98 %", label: "Índice de satisfacción", sub: "Opiniones verificadas" },
    ],
  },

  devices: {
    titleA: "Disponible en",
    titleB: "todos tus dispositivos",
    subtitle: "Una suscripción, todas las pantallas: funciona en Smart TV, sticks de streaming, consolas, móviles y ordenadores.",
  },

  categories: {
    titleA: "Todo lo que quieres ver –",
    titleB: "en un solo lugar",
    subtitle: "Del deporte en directo a los documentales: todas las categorías en una sola app elegante.",
    items: [
      { title: "Deportes", desc: "LaLiga, Champions League, Fórmula 1 y más", count: "6.000+ canales" },
      { title: "Películas", desc: "Últimos estrenos y clásicos en 4K", count: "90.000+ títulos" },
      { title: "Series", desc: "Todas las temporadas, disponibles al instante", count: "50.000+ episodios" },
      { title: "Infantil", desc: "Entretenimiento seguro para los más pequeños", count: "3.000+ canales" },
      { title: "Internacional", desc: "Canales de más de 50 países", count: "40.000+ canales" },
      { title: "Noticias", desc: "Actualidad al minuto, 24/7", count: "2.500+ canales" },
      { title: "Entretenimiento", desc: "Programas, música y estilo de vida", count: "12.000+ canales" },
      { title: "Documentales", desc: "Ciencia, naturaleza e historia", count: "4.000+ canales" },
    ],
  },

  pricing: {
    titleA: "Elige tu plan y",
    titleB: "empieza a ver",
    subtitle:
      "Precios transparentes, sin costes ocultos. Elige cuántos dispositivos ven a la vez con el selector + / − y el precio se actualiza automáticamente.",
    connection: "conexión",
    connections: "conexiones",
    connLess: "Quitar una conexión",
    connMore: "Añadir una conexión",
    savings: "ahorras {amount}",
    connNoteA: "1.ª conexión a precio normal · cada conexión extra",
    connNoteB: "un 10 % más barata",
    discount: "−10 %",
    order: "Comprar ahora",
    orderMessage:
      "¡Hola! Quiero contratar el plan {plan} ({duration}) con {connections} conexión(es) por {price}. Por favor, indíquenme los siguientes pasos.",
    orderTool: "Contratar el plan {plan} ({duration}) por WhatsApp",
    note: "El pedido se completa de forma fácil y segura por WhatsApp. Tras el pago, recibes tus datos de acceso al instante.",
    badges: { popular: "El más popular", value: "Mejor precio" },
    plans: {
      bronze: {
        name: "Bronce",
        duration: "12 meses",
        bonus: "+3 meses gratis",
        features: [
          "Más de 25.000 canales de TV", "Más de 100.000 películas y series", "Calidad 4K / FHD / HD", "Todos los canales de EE. UU. e internacionales",
          "Compatible con todos los dispositivos", "Guía de TV (EPG)", "Netflix, Prime Video y más", "Servidores 100 % estables",
          "Soporte técnico 24/7", "Entrega inmediata",
        ],
      },
      gold: {
        name: "Oro",
        duration: "15 meses",
        bonus: "+3 meses gratis",
        features: [
          "Más de 25.000 canales de TV", "Más de 100.000 películas y series", "Calidad 4K / FHD / HD", "Todos los canales de EE. UU. e internacionales",
          "Compatible con todos los dispositivos", "Guía de TV (EPG)", "Netflix, Prime Video y más", "Servidores 100 % estables",
          "Soporte técnico 24/7", "Entrega inmediata",
        ],
      },
      platinum: {
        name: "Platino",
        duration: "15 meses",
        bonus: "+3 meses gratis",
        features: [
          "Más de 25.000 canales de TV", "Más de 100.000 películas y series", "Calidad 4K / FHD / HD", "Todos los canales de EE. UU. e internacionales",
          "Compatible con todos los dispositivos", "Guía de TV (EPG)", "Netflix, Prime Video y más", "Servidores 100 % estables",
          "Soporte técnico 24/7", "Entrega inmediata",
        ],
      },
      exclusive: {
        name: "Exclusivo",
        duration: "24 meses",
        bonus: "",
        features: [
          "Más de 130.000 canales de TV", "Más de 140.000 películas y series", "Calidad 4K / FHD / HD", "Todos los canales internacionales",
          "Compatible con todos los dispositivos", "Guía de TV (EPG)", "Netflix, Prime Video y más", "Servidores 100 % estables",
          "Soporte técnico 24/7", "Entrega inmediata",
        ],
      },
    },
  },

  install: {
    titleA: "Instalación en",
    titleB: "cada dispositivo",
    subtitle:
      "Legal y sin cracks: elige tu dispositivo y sigue los pasos. En pocos minutos estarás viendo.",
    app: "App",
    more: "Guías detalladas",
    guides: [
      { title: "Smart TV", steps: ["Instala la app desde la tienda de la TV", "Introduce el enlace m3u o tus datos de acceso", "Carga la lista de canales y la EPG"] },
      { title: "Fire TV Stick", steps: ["Instala Downloader", "Descarga Smarters Pro", "Introduce tus datos de acceso"] },
      { title: "Android TV", steps: ["Descarga TiviMate desde Play Store", "Añade la lista con el enlace m3u", "Activa la EPG y empieza a ver"] },
      { title: "MAG Box", steps: ["Introduce la URL del portal en el menú", "Envíanos la dirección MAC", "Reinicia y disfruta"] },
      { title: "Apple TV", steps: ["Descarga Smarters Pro desde App Store", "Inicia sesión con Xtream Codes API", "Disfruta en 4K"] },
      { title: "Windows", steps: ["Instala Smarters Pro o VLC", "Abre el enlace m3u", "Mira canales y VOD"] },
      { title: "macOS", steps: ["Instala la app", "Introduce tus datos de acceso o el enlace m3u", "Disfruta en tu Mac"] },
      { title: "iPhone & iPad", steps: ["Descarga la app desde App Store", "Introduce tus datos de acceso", "Mira donde quieras"] },
      { title: "Android", steps: ["Descarga la app desde Play Store", "Añade la lista m3u", "Empieza al momento"] },
    ],
  },

  testimonials: {
    titleA: "{count} clientes",
    titleB: "satisfechos",
    subtitle: "Media de {rating} / 5 estrellas en {reviews} opiniones verificadas.",
    plan: "Plan {plan}",
    avatarAlt: "{name}, {city}",
    scroll: "← Desliza para ver más →",
    texts: [
      "Este servicio me convenció por completo. Metí mis datos en el Fire TV Stick y el fútbol se vio en 4K sin un solo corte. El proveedor más estable que he tenido.",
      "Configurar el reproductor me llevó cinco minutos. El catálogo de películas y series es enorme, cada noche vemos algo nuevo. El soporte respondió por WhatsApp en minutos.",
      "Por fin un proveedor serio con 4K de verdad. La guía de TV (EPG) está completa y los datos de acceso funcionan sin problemas. Lo recomiendo totalmente.",
      "Al principio dudaba, pero el servicio cumple de verdad. El acceso con los códigos funcionó perfecto en mi TV Samsung. Nada que ver con mi proveedor anterior.",
      "130.000 canales parecen muchos, pero es verdad. Deportes, canales internacionales y todo el contenido en un solo sitio. En el Apple TV todo va finísimo.",
      "Para empezar cogí el plan de 12 meses y estoy encantado. La imagen es genial, ni un corte en la noche de Champions. Sin duda renovaré.",
      "Soporte rápido, buen precio y una lista de canales enorme. Instalé el APK en mi box Android y con TiviMate va perfecto. El mejor servicio que conozco.",
      "Todo va fluido, sin búfer por las noches. Los canales se ven de forma fiable en HD y 4K en el reproductor. Muy recomendable.",
    ],
  },

  home: {
    faqTitleA: "Todo lo que",
    faqTitleB: "quieres saber",
    faqSubtitle: "Las respuestas clave de un vistazo. ¿Tienes otra pregunta? Nuestro equipo de soporte siempre está listo para ayudarte.",
    allFaq: "Todas las preguntas",
    contactTitleA: "¿Tienes alguna pregunta?",
    contactTitleB: "Escríbenos",
    contactSubtitle:
      "Pregunta sobre la instalación, el plan o la compatibilidad: tu mensaje se abre en WhatsApp y te respondemos en minutos.",
  },

  contactForm: {
    aria: "Formulario de contacto",
    toolDescription: "Enviar una pregunta al equipo de soporte por WhatsApp con nombre, tema y mensaje",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    nameFallback: "[Nombre]",
    topic: "Tema",
    topics: ["Pregunta general", "Suscripción / pedido", "Ayuda con la instalación", "Problema técnico", "Renovación / mejora de plan"],
    message: "Mensaje",
    messagePlaceholder: "¿Cómo podemos ayudarte?",
    send: "Enviar por WhatsApp",
    note: "Al enviarlo, WhatsApp se abre con tu mensaje ya escrito.",
    composed: "Hola, me llamo {name}.\nTema: {topic}\n\n{message}",
  },

  cta: {
    titleA: "¿Listo para",
    titleB: "empezar a ver?",
    text: "Empieza hoy con streaming premium en 4K. Entrega inmediata, servidores estables y soporte 24/7 – miles de clientes satisfechos.",
    choose: "Elegir plan",
  },

  faqs: [
    {
      question: "¿Qué es Xtream IPTV y cómo funciona?",
      answer:
        "Es un servicio de streaming premium que transmite TV en directo, películas y series por internet, sin cable ni satélite. Tras la compra recibes tus datos de acceso (usuario, contraseña y dirección del servidor) y un enlace m3u; los introduces en una app de reproducción y empiezas a ver al instante, hasta en 4K.",
    },
    {
      question: "¿Cómo recibo mis datos de acceso después de comprar?",
      answer:
        "Cuando completas el pedido por WhatsApp, recibes tus datos al momento – normalmente en pocos minutos. La entrega incluye unos datos de acceso (usuario, contraseña, dirección del servidor) que funcionan en todas las apps populares, además de un enlace m3u.",
    },
    {
      question: "¿Qué app de reproducción debo usar?",
      answer:
        "Sirve cualquier app compatible con tus datos de acceso. Las más populares son IPTV Smarters Pro, TiviMate y XCIPTV; funcionan sin problemas en Android, iOS, Smart TV, Fire TV y más.",
    },
    {
      question: "¿Cómo se instala el APK de Android?",
      answer:
        "En dispositivos Android y boxes Android TV / Fire TV puedes instalar una app oficial como IPTV Smarters o TiviMate. Instala la app, elige «Iniciar sesión con Xtream Codes API» e introduce tus datos. Usa solo apps oficiales: no hacen falta cracks ni fuentes inseguras.",
    },
    {
      question: "¿Qué dispositivos son compatibles?",
      answer:
        "El servicio funciona en casi todos los dispositivos: Smart TV (Samsung, LG, Sony), Amazon Fire TV Stick, Android TV, boxes MAG, Apple TV, iPhone, iPad, móviles Android y ordenadores Windows / macOS. Solo necesitas un reproductor compatible como IPTV Smarters o TiviMate.",
    },
    {
      question: "¿Cuánto tiempo son válidos los códigos?",
      answer:
        "La validez depende del plan que elijas (de 12 a 24 meses). Al terminar, puedes renovar fácilmente con un nuevo pago. No hay renovación automática: tú tienes el control.",
    },
    {
      question: "¿Cuántos canales y películas incluye?",
      answer:
        "Según el plan, tienes acceso a entre 25.000 y más de 130.000 canales de TV en directo y entre 100.000 y más de 140.000 películas y series, en 4K, Full HD y HD. Incluye deportes, noticias, infantiles, documentales y canales internacionales.",
    },
    {
      question: "¿Hay también contenido de Netflix y Prime Video?",
      answer:
        "Sí, nuestros planes incluyen una enorme videoteca VOD con contenido de Netflix, Prime Video, Disney+ y más. Encuentras los últimos estrenos directamente en tu app de reproducción, sin suscripción aparte.",
    },
    {
      question: "¿Por qué elegir este proveedor?",
      answer:
        "Combinamos auténtica calidad 4K, un 99,9 % de disponibilidad de los servidores, entrega inmediata, una infraestructura bien cuidada y soporte 24/7. Miles de clientes satisfechos confían en nosotros.",
    },
    {
      question: "¿Puedo probar antes de comprar?",
      answer:
        "Solo tienes que escribirnos por WhatsApp. Nuestro equipo te informa de las opciones actuales para que compruebes la calidad y estabilidad de nuestros servidores antes de comprar.",
    },
  ],

  pages: {
    preise: {
      crumb: "Precios",
      titleA: "Xtream IPTV",
      titleB: "a buen precio",
      description:
        "Planes transparentes, sin costes ocultos. Todos los precios incluyen streaming en 4K, una enorme oferta de canales y soporte 24/7.",
      faqTitle: "Preguntas frecuentes sobre precios y pedidos",
      productDescription: "Plan {plan} de Xtream IPTV – {duration}",
    },
    installation: {
      crumb: "Instalación",
      titleA: "Instala Xtream IPTV",
      titleB: "en minutos",
      titleC: "",
      description:
        "Tras la compra recibes tus Xtream Codes y tu enlace m3u. Elige tu dispositivo abajo y sigue los pasos.",
      helpTitle: "¿Necesitas ayuda con la instalación?",
      helpText: "Nuestro equipo de soporte te ayuda 24/7 por WhatsApp – paso a paso, hasta que todo funcione.",
      helpMessage: "¡Hola! Necesito ayuda para instalar Xtream IPTV.",
    },
    faq: {
      crumb: "Preguntas frecuentes",
      titleA: "Xtream IPTV:",
      titleB: "preguntas frecuentes",
      description:
        "Aquí encontrarás las respuestas a las preguntas más habituales. ¿No está la tuya? Escríbenos cuando quieras por WhatsApp.",
    },
    kontakt: {
      crumb: "Contacto",
      titleA: "Siempre",
      titleB: "a tu lado",
      description: "¿Preguntas sobre Xtream IPTV, la instalación o tu suscripción? Nuestro equipo te ayuda 24/7.",
      waTitle: "Soporte WhatsApp",
      waValue: "Chat inmediato · respuesta rápida",
      deliveryTitle: "Entrega inmediata",
      deliveryValue: "Xtream Codes en pocos minutos",
      deliveryMessage: "¡Hola! Quiero contratar Xtream IPTV. Por favor, indíquenme los siguientes pasos.",
      availTitle: "Disponibilidad",
      availValue: "24 horas · 7 días a la semana",
    },
    legal: {
      updated: "Última actualización: julio de 2026",
      agbTitle: "Términos de uso",
      agbNote:
        "Nota: estos términos son una plantilla general y no sustituyen el asesoramiento jurídico individual. Adáptalos a tu situación.",
      agb: [
        { title: "1. Ámbito", body: "Estos términos de uso se aplican a todos los pedidos y contratos realizados a través del sitio web. Al hacer un pedido, aceptas estos términos." },
        { title: "2. Servicios", body: "Ofrecemos un acceso de streaming Xtream IPTV a canales de TV en directo, películas y series. El alcance depende del plan elegido. Se necesita una conexión a internet estable y un dispositivo compatible." },
        { title: "3. Precios y pago", body: "Se aplican los precios indicados en el momento del pedido. El pago y la tramitación del pedido se realizan por los medios ofrecidos durante el proceso de compra." },
        { title: "4. Entrega y activación", body: "Tras el pago, normalmente recibes tus Xtream Codes en pocos minutos. La entrega es digital (por ejemplo, por WhatsApp)." },
        { title: "5. Duración", body: "La duración depende del plan elegido. Al finalizar, el acceso puede ampliarse con un nuevo pago. No hay renovación automática." },
        { title: "6. Uso", body: "El acceso es solo para uso privado. Está prohibido compartir los datos de acceso con terceros o usarlos con fines comerciales." },
        { title: "7. Disponibilidad", body: "Buscamos la máxima disponibilidad posible (99,9 %). Sin embargo, no se pueden descartar del todo breves interrupciones por mantenimiento o fallos técnicos." },
        { title: "8. Responsabilidad", body: "No somos responsables de interrupciones ajenas a nuestro control, en especial de problemas con la conexión a internet del cliente o con dispositivos de terceros." },
        { title: "9. Soporte", body: "Nuestro equipo de soporte está disponible 24/7 por WhatsApp para ayudarte con la instalación y el uso." },
        { title: "10. Contacto", body: "Si tienes preguntas sobre estos términos, contáctanos a través de nuestro soporte por WhatsApp." },
      ],
      privacyTitle: "Política de privacidad",
      privacyNote:
        "Nota: esta política de privacidad es una plantilla general y no sustituye el asesoramiento jurídico individual. Adáptala a tu situación.",
      privacy: [
        { title: "1. Responsable del tratamiento", body: "El titular de {domain} es responsable del tratamiento de datos en este sitio web. Para preguntas sobre privacidad, contáctanos a través de nuestro soporte por WhatsApp." },
        { title: "2. Recogida de datos", body: "Solo recogemos datos personales cuando nos los facilitas voluntariamente, por ejemplo al contactarnos por WhatsApp. Al visitar el sitio se tratan los datos técnicamente necesarios (por ejemplo, dirección IP, tipo de navegador) para mostrar la página." },
        { title: "3. Finalidad del tratamiento", body: "Usamos tus datos solo para responder a tu consulta, tramitar tu pedido y darte soporte. No se ceden a terceros salvo que sea necesario para cumplir el contrato o lo exija la ley." },
        { title: "4. Comunicación por WhatsApp", body: "Cuando nos contactas por WhatsApp, se aplican además las condiciones de privacidad de WhatsApp. Tratamos tus mensajes y tu número de teléfono para comunicarnos contigo y tramitar tu pedido." },
        { title: "5. Cookies y analítica", body: "Este sitio web usa cookies técnicamente necesarias. Las herramientas de analítica o marketing solo se usan con tu consentimiento, que puedes retirar en cualquier momento." },
        { title: "6. Tus derechos", body: "Tienes derecho de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición. Para ejercerlos, contáctanos a través de nuestro soporte por WhatsApp." },
        { title: "7. Plazo de conservación", body: "Conservamos los datos personales solo el tiempo necesario para los fines indicados o los plazos legales de conservación." },
      ],
    },
  },
};

export default es;

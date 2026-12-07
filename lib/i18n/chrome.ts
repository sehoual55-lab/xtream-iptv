/**
 * Header, footer and WhatsApp bubble texts in every language (small, so the browser gets all of them;
 * the header picks the language from the address).
 * Links are Turkish paths ("/preise"); localePath() turns them into "/fr/preise" etc.
 */
import type { Lang } from "./config";

type Link = { label: string; href: string };

export type Chrome = {
  homeAria: string;
  nav: Link[];
  connect: string;
  whatsapp: string;
  menuOpen: string;
  menuClose: string;
  language: string;
  close: string;
  bubbleTitle: string;
  bubbleText: string;
  chatAria: string;
  whatsappDefault: string;
  footer: {
    badges: { title: string; text: string }[];
    aboutStrong: string;
    about: string;
    reach: string;
    columns: { title: string; links: Link[] }[];
    rights: string;
    updated: string;
    bottom: Link[];
  };
};

export const chrome: Record<Lang, Chrome> = {
  tr: {
    homeAria: "Xtream IPTV Ana Sayfa",
    nav: [
      { label: "Ana Sayfa", href: "/" },
      { label: "Xtream IPTV", href: "/xtream-iptv" },
      { label: "Fiyatlar", href: "/preise" },
      { label: "Kurulum", href: "/installation" },
      { label: "Blog", href: "/blog" },
      { label: "SSS", href: "/faq" },
      { label: "İletişim", href: "/kontakt" },
    ],
    connect: "Sisteme Bağlan",
    whatsapp: "WhatsApp Destek",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    language: "Dil",
    close: "Kapat",
    bubbleTitle: "Xtream IPTV hakkında soru?",
    bubbleText: "Bize yazın – hemen yanıtlıyoruz. 🇹🇷",
    chatAria: "Xtream IPTV ile WhatsApp sohbeti",
    whatsappDefault: "Merhaba! Xtream IPTV aboneliği ile ilgileniyorum. Bana yardımcı olabilir misiniz?",
    footer: {
      badges: [
        { title: "Anında Teslimat", text: "Dakikalar içinde erişim" },
        { title: "%100 Kararlı Sunucu", text: "%99,9 çalışma süresi" },
        { title: "7/24 Destek", text: "WhatsApp üzerinden Türkçe" },
      ],
      aboutStrong: "Platformumuz",
      about:
        ", Türkiye için premium yayın kontrol merkezidir: 130.000+ kanal, 140.000+ film & dizi 4K kalitede, kolay giriş, kararlı sunucular ve 7/24 Türkçe destek.",
      reach: "7/24 erişilebilir · dakikalar içinde yanıt",
      columns: [
        {
          title: "Ürün",
          links: [
            { label: "Xtream IPTV", href: "/xtream-iptv" },
            { label: "Fiyatlar & Paketler", href: "/preise" },
            { label: "Player Uygulamaları", href: "/xtream-iptv-player" },
            { label: "Android APK Kurulumu", href: "/xtream-iptv-apk" },
            { label: "Codes ile Giriş", href: "/xtream-codes" },
          ],
        },
        {
          title: "Bilgi",
          links: [
            { label: "Giriş Kodları", href: "/xtream-iptv-kodlari" },
            { label: "Kurulum Rehberi", href: "/installation" },
            { label: "Blog", href: "/blog" },
            { label: "SSS", href: "/faq" },
          ],
        },
        {
          title: "Kurumsal",
          links: [
            { label: "Hakkımızda", href: "/hakkimizda" },
            { label: "İletişim", href: "/kontakt" },
            { label: "Gizlilik Politikası", href: "/datenschutz" },
            { label: "Kullanım Şartları", href: "/agb" },
          ],
        },
      ],
      rights: "Tüm hakları saklıdır.",
      updated: "Son güncelleme:",
      bottom: [
        { label: "Hakkımızda", href: "/hakkimizda#about" },
        { label: "Gizlilik", href: "/datenschutz" },
        { label: "Kullanım Şartları", href: "/agb" },
        { label: "İletişim", href: "/kontakt" },
      ],
    },
  },

  fr: {
    homeAria: "Xtream IPTV – Accueil",
    nav: [
      { label: "Accueil", href: "/" },
      { label: "Tarifs", href: "/preise" },
      { label: "Installation", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/kontakt" },
    ],
    connect: "Commander",
    whatsapp: "Support WhatsApp",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    language: "Langue",
    close: "Fermer",
    bubbleTitle: "Une question sur Xtream IPTV ?",
    bubbleText: "Écrivez-nous – nous répondons tout de suite.",
    chatAria: "Discuter avec Xtream IPTV sur WhatsApp",
    whatsappDefault: "Bonjour ! L'abonnement Xtream IPTV m'intéresse. Pouvez-vous m'aider ?",
    footer: {
      badges: [
        { title: "Livraison immédiate", text: "Accès en quelques minutes" },
        { title: "Serveurs 100 % stables", text: "99,9 % de disponibilité" },
        { title: "Support 24h/24, 7j/7", text: "Par WhatsApp" },
      ],
      aboutStrong: "Notre plateforme",
      about:
        " est un service de streaming premium : 130 000+ chaînes, 140 000+ films et séries en 4K, connexion simple, serveurs stables et support 24h/24, 7j/7.",
      reach: "Disponible 24h/24, 7j/7 · réponse en quelques minutes",
      columns: [
        {
          title: "Produit",
          links: [
            { label: "Tarifs & abonnements", href: "/preise" },
            { label: "Guide d'installation", href: "/installation" },
            { label: "FAQ", href: "/faq" },
          ],
        },
        {
          title: "Informations",
          links: [
            { label: "Contact", href: "/kontakt" },
            { label: "Politique de confidentialité", href: "/datenschutz" },
            { label: "Conditions d'utilisation", href: "/agb" },
          ],
        },
      ],
      rights: "Tous droits réservés.",
      updated: "Dernière mise à jour :",
      bottom: [
        { label: "Confidentialité", href: "/datenschutz" },
        { label: "Conditions", href: "/agb" },
        { label: "Contact", href: "/kontakt" },
      ],
    },
  },

  de: {
    homeAria: "Xtream IPTV – Startseite",
    nav: [
      { label: "Start", href: "/" },
      { label: "Preise", href: "/preise" },
      { label: "Installation", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Kontakt", href: "/kontakt" },
    ],
    connect: "Jetzt bestellen",
    whatsapp: "WhatsApp-Support",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    language: "Sprache",
    close: "Schließen",
    bubbleTitle: "Fragen zu Xtream IPTV?",
    bubbleText: "Schreib uns – wir antworten sofort.",
    chatAria: "WhatsApp-Chat mit Xtream IPTV",
    whatsappDefault: "Hallo! Ich interessiere mich für ein Xtream IPTV Abo. Können Sie mir helfen?",
    footer: {
      badges: [
        { title: "Sofortige Lieferung", text: "Zugang in wenigen Minuten" },
        { title: "100 % stabile Server", text: "99,9 % Verfügbarkeit" },
        { title: "Support rund um die Uhr", text: "Per WhatsApp" },
      ],
      aboutStrong: "Unsere Plattform",
      about:
        " ist ein Premium-Streamingdienst: 130.000+ Sender, 140.000+ Filme & Serien in 4K, einfache Anmeldung, stabile Server und Support rund um die Uhr.",
      reach: "Rund um die Uhr erreichbar · Antwort in Minuten",
      columns: [
        {
          title: "Produkt",
          links: [
            { label: "Preise & Pakete", href: "/preise" },
            { label: "Installationsanleitung", href: "/installation" },
            { label: "FAQ", href: "/faq" },
          ],
        },
        {
          title: "Rechtliches",
          links: [
            { label: "Kontakt", href: "/kontakt" },
            { label: "Datenschutz", href: "/datenschutz" },
            { label: "Nutzungsbedingungen", href: "/agb" },
          ],
        },
      ],
      rights: "Alle Rechte vorbehalten.",
      updated: "Zuletzt aktualisiert:",
      bottom: [
        { label: "Datenschutz", href: "/datenschutz" },
        { label: "AGB", href: "/agb" },
        { label: "Kontakt", href: "/kontakt" },
      ],
    },
  },

  en: {
    homeAria: "Xtream IPTV home",
    nav: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/preise" },
      { label: "Setup", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/kontakt" },
    ],
    connect: "Order now",
    whatsapp: "WhatsApp Support",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    language: "Language",
    close: "Close",
    bubbleTitle: "Questions about Xtream IPTV?",
    bubbleText: "Message us – we reply right away.",
    chatAria: "WhatsApp chat with Xtream IPTV",
    whatsappDefault: "Hi! I'm interested in an Xtream IPTV subscription. Can you help me?",
    footer: {
      badges: [
        { title: "Instant Delivery", text: "Access within minutes" },
        { title: "100% Stable Servers", text: "99.9% uptime" },
        { title: "24/7 Support", text: "Via WhatsApp" },
      ],
      aboutStrong: "Our platform",
      about:
        " is a premium streaming service: 130,000+ channels, 140,000+ movies & series in 4K, easy login, stable servers and 24/7 support.",
      reach: "Available 24/7 · replies within minutes",
      columns: [
        {
          title: "Product",
          links: [
            { label: "Pricing & Plans", href: "/preise" },
            { label: "Setup Guide", href: "/installation" },
            { label: "FAQ", href: "/faq" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "Contact", href: "/kontakt" },
            { label: "Privacy Policy", href: "/datenschutz" },
            { label: "Terms of Use", href: "/agb" },
          ],
        },
      ],
      rights: "All rights reserved.",
      updated: "Last updated:",
      bottom: [
        { label: "Privacy", href: "/datenschutz" },
        { label: "Terms", href: "/agb" },
        { label: "Contact", href: "/kontakt" },
      ],
    },
  },

  es: {
    homeAria: "Xtream IPTV – Inicio",
    nav: [
      { label: "Inicio", href: "/" },
      { label: "Precios", href: "/preise" },
      { label: "Instalación", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Contacto", href: "/kontakt" },
    ],
    connect: "Comprar ahora",
    whatsapp: "Soporte WhatsApp",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    language: "Idioma",
    close: "Cerrar",
    bubbleTitle: "¿Preguntas sobre Xtream IPTV?",
    bubbleText: "Escríbenos – respondemos al momento.",
    chatAria: "Chat de WhatsApp con Xtream IPTV",
    whatsappDefault: "¡Hola! Me interesa una suscripción a Xtream IPTV. ¿Me pueden ayudar?",
    footer: {
      badges: [
        { title: "Entrega inmediata", text: "Acceso en minutos" },
        { title: "Servidores 100 % estables", text: "99,9 % de disponibilidad" },
        { title: "Soporte 24/7", text: "Por WhatsApp" },
      ],
      aboutStrong: "Nuestra plataforma",
      about:
        " es un servicio de streaming premium: más de 130.000 canales, más de 140.000 películas y series en 4K, acceso sencillo, servidores estables y soporte 24/7.",
      reach: "Disponible 24/7 · respuesta en minutos",
      columns: [
        {
          title: "Producto",
          links: [
            { label: "Precios y planes", href: "/preise" },
            { label: "Guía de instalación", href: "/installation" },
            { label: "Preguntas frecuentes", href: "/faq" },
          ],
        },
        {
          title: "Legal",
          links: [
            { label: "Contacto", href: "/kontakt" },
            { label: "Política de privacidad", href: "/datenschutz" },
            { label: "Términos de uso", href: "/agb" },
          ],
        },
      ],
      rights: "Todos los derechos reservados.",
      updated: "Última actualización:",
      bottom: [
        { label: "Privacidad", href: "/datenschutz" },
        { label: "Términos", href: "/agb" },
        { label: "Contacto", href: "/kontakt" },
      ],
    },
  },

  nl: {
    homeAria: "Xtream IPTV – Home",
    nav: [
      { label: "Home", href: "/" },
      { label: "Prijzen", href: "/preise" },
      { label: "Installatie", href: "/installation" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/kontakt" },
    ],
    connect: "Bestel nu",
    whatsapp: "WhatsApp-support",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
    language: "Taal",
    close: "Sluiten",
    bubbleTitle: "Vragen over Xtream IPTV?",
    bubbleText: "Stuur ons een bericht – we antwoorden direct.",
    chatAria: "WhatsApp-chat met Xtream IPTV",
    whatsappDefault: "Hallo! Ik heb interesse in een Xtream IPTV-abonnement. Kunt u mij helpen?",
    footer: {
      badges: [
        { title: "Directe levering", text: "Toegang binnen enkele minuten" },
        { title: "100% stabiele servers", text: "99,9% uptime" },
        { title: "24/7 support", text: "Via WhatsApp" },
      ],
      aboutStrong: "Ons platform",
      about:
        " is een premium streamingdienst: 130.000+ zenders, 140.000+ films & series in 4K, eenvoudig inloggen, stabiele servers en 24/7 support.",
      reach: "24/7 bereikbaar · antwoord binnen minuten",
      columns: [
        {
          title: "Product",
          links: [
            { label: "Prijzen & pakketten", href: "/preise" },
            { label: "Installatiegids", href: "/installation" },
            { label: "FAQ", href: "/faq" },
          ],
        },
        {
          title: "Informatie",
          links: [
            { label: "Contact", href: "/kontakt" },
            { label: "Privacybeleid", href: "/datenschutz" },
            { label: "Gebruiksvoorwaarden", href: "/agb" },
          ],
        },
      ],
      rights: "Alle rechten voorbehouden.",
      updated: "Laatst bijgewerkt:",
      bottom: [
        { label: "Privacy", href: "/datenschutz" },
        { label: "Voorwaarden", href: "/agb" },
        { label: "Contact", href: "/kontakt" },
      ],
    },
  },
};

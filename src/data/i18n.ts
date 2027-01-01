import type { CurrencyCode } from './tradeData';

export type LocaleCode = 'en' | 'hi' | 'ar' | 'es' | 'fr' | 'de';

export interface LocaleConfig {
  code: LocaleCode;
  short: string;
  name: string;
  nativeName: string;
  country: string;
  dir: 'ltr' | 'rtl';
  suggestedCurrency: CurrencyCode;
}

export const LOCALES: LocaleConfig[] = [
  { code: 'en', short: 'EN', name: 'English', nativeName: 'English', country: 'Global', dir: 'ltr', suggestedCurrency: 'USD' },
  { code: 'hi', short: 'HI', name: 'Hindi', nativeName: 'हिन्दी', country: 'India', dir: 'ltr', suggestedCurrency: 'INR' },
  { code: 'ar', short: 'AR', name: 'Arabic', nativeName: 'العربية', country: 'UAE · GCC', dir: 'rtl', suggestedCurrency: 'AED' },
  { code: 'es', short: 'ES', name: 'Spanish', nativeName: 'Español', country: 'USA · LATAM', dir: 'ltr', suggestedCurrency: 'USD' },
  { code: 'fr', short: 'FR', name: 'French', nativeName: 'Français', country: 'Europe · CA', dir: 'ltr', suggestedCurrency: 'EUR' },
  { code: 'de', short: 'DE', name: 'German', nativeName: 'Deutsch', country: 'Germany · EU', dir: 'ltr', suggestedCurrency: 'EUR' },
];

export interface TranslationPack {
  tagline: string;
  nav: {
    verticals: string;
    consolidation: string;
    process: string;
    compliance: string;
    b2b: string;
    b2c: string;
    quote: string;
    cart: string;
    rfq: string;
    lightMode: string;
    darkMode: string;
    language: string;
    currency: string;
  };
  hero: {
    badgeB2B: string;
    badgeB2C: string;
    titleLine1: string;
    titleEm: string;
    titleLine2: string;
    descB2B: string;
    descB2C: string;
    ctaPrimary: string;
    ctaSecondaryB2B: string;
    ctaSecondaryB2C: string;
    stats: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
  };
  manifesto: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    body: string;
    hubCaption: string;
    cardEyebrow: string;
    cardStat: string;
    cardBody: string;
    pillars: { title: string; desc: string }[];
  };
  catalog: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    viewingB2B: string;
    viewingB2C: string;
    inLabel: string;
    searchPlaceholder: string;
    filters: { all: string; export: string; both: string; import: string };
    moq: string;
    retailPack: string;
    indicativeRate: string;
    samplePrice: string;
    addToContainer: string;
    inLoad: string;
    addToCart: string;
    quickSpec: string;
    noMatches: string;
    resetFilters: string;
  };
  consolidation: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    desc: string;
    allocateLabel: string;
    clearLoad: string;
    quickMix: string;
    manifestEyebrow: string;
    volumeFill: string;
    grossPayload: string;
    emptyBox: string;
    documents: string;
    oneDoc: string;
    totalPallets: string;
    estCargoValue: string;
    requestBtn: string;
    fobNote: string;
  };
  process: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    badge: string;
  };
  compliance: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    desc: string;
    mapEyebrow: string;
    mapTitle: string;
    mapHint: string;
    globeView: string;
    flatMapView: string;
    resetCam: string;
    destTransit: string;
    regulatory: string;
    activeVerticals: string;
    quoteLane: string;
    pkgEyebrow: string;
    pkgTitle: string;
    pkgDesc: string;
    pkgBtn: string;
  };
  footer: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    cta: string;
    desc: string;
    colExport: string;
    colImport: string;
    colPorts: string;
    rights: string;
  };
  quote: {
    eyebrow: string;
    submit: string;
    cancel: string;
    loggedTitle: string;
    returnBtn: string;
  };
  drawer: {
    cartTitle: string;
    rfqTitle: string;
    emptyCart: string;
    emptyRfq: string;
    checkoutB2C: string;
    checkoutB2B: string;
    subtotalB2C: string;
    subtotalB2B: string;
  };
}

export const TRANSLATIONS: Record<LocaleCode, TranslationPack> = {
  en: {
    tagline: 'Global Trade House',
    nav: {
      verticals: 'Verticals',
      consolidation: 'Consolidation',
      process: 'Process',
      compliance: 'Compliance',
      b2b: 'B2B Bulk',
      b2c: 'B2C Samples',
      quote: 'Quote',
      cart: 'Cart',
      rfq: 'RFQ',
      lightMode: 'Light theme',
      darkMode: 'Dark theme',
      language: 'Language',
      currency: 'Currency',
    },
    hero: {
      badgeB2B: 'B2B Export & Container Consolidation',
      badgeB2C: 'B2C Direct Retail & Sample Orders',
      titleLine1: "India's Harvest,",
      titleEm: 'Global',
      titleLine2: 'Cargo.',
      descB2B:
        'One unified Indian trade house across 7 export and import verticals. Mix spices, rice, FMCG, textiles, brassware, engineering spares, and polymer imports into one consolidated shipment under a single Bill of Lading.',
      descB2C:
        'Sample our export-grade commodities, heritage brassware, organic cotton textiles, and artisanal essentials directly—packed in sea-ready retail formats and dispatched worldwide.',
      ctaPrimary: 'Explore 7 Verticals',
      ctaSecondaryB2B: 'Submit Import / Export RFQ',
      ctaSecondaryB2C: 'Request Sample Kit',
      stats: [
        { value: '07', label: 'Core Trade Verticals' },
        { value: 'FCL / LCL', label: 'One B/L Consolidation' },
        { value: '18–24 Mo.', label: 'Fresh Production Shelf' },
        { value: '24 Hr', label: 'Trade Desk Response' },
      ],
    },
    manifesto: {
      eyebrow: '01 — Trade Philosophy',
      titleBefore: 'Trade with trust, ',
      titleEm: 'rooted',
      titleAfter: ' in enduring craft.',
      body: "International buyers shouldn't have to coordinate twelve scattered factories, six brokers, and mismatched shipping paperwork. PRARTHI EXIM replaces vendor fragmentation with a single, transparent supply desk spanning India's finest agricultural exports and precision industrial imports.",
      hubCaption: 'Consolidation Staging Hub',
      cardEyebrow: 'Consolidation Advantage',
      cardStat: '1 B/L',
      cardBody:
        'One commercial invoice, one Bill of Lading, one customs pack—whether shipping 3 pallets or a full 40ft High-Cube.',
      pillars: [
        {
          title: 'Single-Source Consolidation',
          desc: 'Combine spices, rice, FMCG, brassware, textiles, and industrial spares into one FCL or LCL shipment under one invoice and one Bill of Lading.',
        },
        {
          title: 'Zero-Defect Lab QA',
          desc: 'Independent pre-shipment testing for pesticide MRLs, aflatoxins, moisture limits, RoHS, and dimensional tolerances before any container is sealed.',
        },
        {
          title: 'Direct Origin Sourcing',
          desc: 'Procuring directly from farm mandis, audited Indian mills, and global OEM factories—eliminating brokerage layers for sharp landed costs.',
        },
        {
          title: 'Dedicated Export Desk',
          desc: 'One accountable Trade Manager from sample dispatch and custom private labeling through customs documentation and port arrival.',
        },
      ],
    },
    catalog: {
      eyebrow: '02 — Trade Portfolio',
      titleBefore: 'Seven core ',
      titleEm: 'verticals,',
      titleAfter: ' one invoice.',
      viewingB2B: 'B2B wholesale & container specifications',
      viewingB2C: 'B2C retail & sample packs',
      inLabel: 'in',
      searchPlaceholder: 'Search rice, oleoresin, CNC, HS code...',
      filters: {
        all: 'All Verticals',
        export: 'Export Focus',
        both: 'Two-Way Trade',
        import: 'Import Division',
      },
      moq: 'Min. Order (MOQ)',
      retailPack: 'Retail Pack',
      indicativeRate: 'Indicative Rate',
      samplePrice: 'Sample Price',
      addToContainer: 'Add to Container',
      inLoad: 'In Load',
      addToCart: 'Add to Sample Cart',
      quickSpec: 'Quick Spec',
      noMatches: 'No matching trade verticals',
      resetFilters: 'Reset Filters',
    },
    consolidation: {
      eyebrow: '03 — Container Consolidation Studio',
      titleBefore: 'Mix categories. ',
      titleEm: 'One',
      titleAfter: ' Bill of Lading.',
      desc: 'Replace scattered multi-vendor shipments with one coordinated FCL or LCL load—mix agro, FMCG, brassware, textiles, and industrial pallets under a single invoice.',
      allocateLabel: 'Allocate Standard Export Pallets (1.2m × 1.0m)',
      clearLoad: 'Clear Load',
      quickMix: 'Quick Mix:',
      manifestEyebrow: '3D Live Load Manifest',
      volumeFill: 'Volume Fill',
      grossPayload: 'Gross Payload',
      emptyBox: 'Container Empty — Allocate Pallets',
      documents: 'Documents',
      oneDoc: '1 Invoice · 1 B/L',
      totalPallets: 'Total Pallets',
      estCargoValue: 'Est. Cargo Value',
      requestBtn: 'Request Consolidated Quote',
      fobNote: 'Indicative FOB India value · Ocean freight, insurance & CoA confirmed in 24 hrs.',
    },
    process: {
      eyebrow: '04 — End-to-End Workflow',
      titleBefore: 'Origin to ',
      titleEm: 'destination',
      titleAfter: ' port.',
      badge: '5-Stage Audited Chain',
    },
    compliance: {
      eyebrow: '05 — Compliance & Global Corridors',
      titleBefore: 'Cleared for ',
      titleEm: 'strict',
      titleAfter: ' destination ports.',
      desc: 'Every shipment carries audit-ready paperwork tailored to US-FDA, EU MRL, GCC/GSO, UK DEFRA, and Canadian CFIA entry mandates—backed by real-time corridor visibility.',
      mapEyebrow: 'Live 3D Corridor Explorer · deck.gl WebGL',
      mapTitle: 'Nhava Sheva & Mundra → 8 Global Hubs',
      mapHint: 'Drag · Scroll · Click Arc',
      globeView: '3D Globe',
      flatMapView: '3D Map',
      resetCam: 'Reset',
      destTransit: 'Destination & Transit',
      regulatory: 'Regulatory Mandate',
      activeVerticals: 'Active Verticals',
      quoteLane: 'Quote lane',
      pkgEyebrow: 'Sea-Ready Standards',
      pkgTitle: 'Packaging built for long-haul transit.',
      pkgDesc: 'Engineered to protect aroma, tensile finish, and compliance across 30–45 days on water.',
      pkgBtn: 'Request Private-Label Deck',
    },
    footer: {
      eyebrow: 'Ready to Move Cargo?',
      titleBefore: "Let's build your next ",
      titleEm: 'container.',
      cta: 'Open Trade Desk RFQ',
      desc: 'Single-source Indian B2B merchant exporter, specialized industrial importer, and direct sample partner rooted in transparent trade values.',
      colExport: 'Export Verticals',
      colImport: 'Industrial & Import',
      colPorts: 'Ports & Trade Desk',
      rights: '© 2027 PRARTHI EXIM. All Rights Reserved.',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · Trade Desk',
      submit: 'Submit Quotation Request',
      cancel: 'Cancel',
      loggedTitle: 'Quotation Logged',
      returnBtn: 'Return to Trade Hub',
    },
    drawer: {
      cartTitle: 'Sample Cart',
      rfqTitle: 'B2B RFQ Shortlist',
      emptyCart: 'Your sample cart is empty',
      emptyRfq: 'No pallets allocated yet',
      checkoutB2C: 'Proceed to Sample Inquiry',
      checkoutB2B: 'Request Consolidated Proforma',
      subtotalB2C: 'Sample Subtotal',
      subtotalB2B: 'Est. FOB Value',
    },
  },
  hi: {
    tagline: 'ग्लोबल ट्रेड हाउस',
    nav: {
      verticals: 'श्रेणियाँ',
      consolidation: 'कंसॉलिडेशन',
      process: 'प्रक्रिया',
      compliance: 'मानक',
      b2b: 'B2B थोक',
      b2c: 'B2C सैंपल',
      quote: 'कोटेशन',
      cart: 'कार्ट',
      rfq: 'RFQ',
      lightMode: 'लाइट थीम',
      darkMode: 'डार्क थीम',
      language: 'भाषा',
      currency: 'मुद्रा',
    },
    hero: {
      badgeB2B: 'B2B निर्यात एवं कंटेनर कंसॉलिडेशन',
      badgeB2C: 'B2C डायरेक्ट रिटेल व सैंपल ऑर्डर',
      titleLine1: 'भारत की उपज,',
      titleEm: 'वैश्विक',
      titleLine2: 'व्यापार।',
      descB2B:
        '7 प्रमुख निर्यात और आयात श्रेणियों के लिए एक भरोसेमंद भारतीय ट्रेड हाउस। मसाले, चावल, FMCG, टेक्सटाइल, ब्रासवेयर, इंजीनियरिंग पार्ट्स और पॉलीमर आयात को एक ही Bill of Lading में मर्ज करें।',
      descB2C:
        'हमारे एक्सपोर्ट-ग्रेड उत्पाद, हस्तशिल्प ब्रासवेयर, ऑर्गेनिक टेक्सटाइल और सैंपल किट सीधे दुनिया भर में मंगाएँ।',
      ctaPrimary: '7 श्रेणियाँ देखें',
      ctaSecondaryB2B: 'आयात / निर्यात RFQ भेजें',
      ctaSecondaryB2C: 'सैंपल किट मंगाएँ',
      stats: [
        { value: '07', label: 'प्रमुख व्यापार श्रेणियाँ' },
        { value: 'FCL / LCL', label: 'एक B/L कंसॉलिडेशन' },
        { value: '18–24 माह', label: 'ताज़ा बैच शेल्फ़ लाइफ़' },
        { value: '24 घंटे', label: 'ट्रेड डेस्क उत्तर समय' },
      ],
    },
    manifesto: {
      eyebrow: '01 — व्यापार सिद्धांत',
      titleBefore: 'विश्वास का व्यापार, ',
      titleEm: 'मूल्यों',
      titleAfter: ' पर आधारित।',
      body: 'अंतर्राष्ट्रीय खरीदारों को बार-बार अलग-अलग फैक्ट्रियों और अधूरे कागज़ात से जूझने की ज़रूरत नहीं। PRARTHI EXIM एक ही पारदर्शी डेस्क से कृषि निर्यात और औद्योगिक आयात दोनों संभालता है।',
      hubCaption: 'कंसॉलिडेशन स्टेजिंग हब',
      cardEyebrow: 'कंसॉलिडेशन लाभ',
      cardStat: '1 B/L',
      cardBody: 'एक कमर्शियल इनवॉइस, एक Bill of Lading और एक कस्टम पैक—3 पैलेट हो या पूरा 40ft हाई-क्यूब।',
      pillars: [
        {
          title: 'सिंगल-सोर्स कंसॉलिडेशन',
          desc: 'मसाले, चावल, FMCG, ब्रासवेयर और इंडस्ट्रियल पार्ट्स एक ही FCL या LCL शिपमेंट में भेजें।',
        },
        {
          title: 'ज़ीरो-डिफेक्ट लैब QA',
          desc: 'शिपमेंट सील होने से पहले MRL, एफ्लाटॉक्सिन, नमी और RoHS की स्वतंत्र लैब जांच।',
        },
        {
          title: 'सीधी ओरिजिन सोर्सिंग',
          desc: 'सीधे किसान मंडियों, प्रमाणित मिलों और ऑडिटेड OEM फैक्ट्रियों से खरीद।',
        },
        {
          title: 'समर्पित एक्सपोर्ट डेस्क',
          desc: 'सैंपल और प्राइवेट लेबलिंग से लेकर पोर्ट डिलीवरी तक एक ही ज़िम्मेदार मैनेजर।',
        },
      ],
    },
    catalog: {
      eyebrow: '02 — उत्पाद पोर्टफोलियो',
      titleBefore: 'सात प्रमुख ',
      titleEm: 'श्रेणियाँ,',
      titleAfter: ' एक इनवॉइस।',
      viewingB2B: 'B2B थोक एवं कंटेनर स्पेक्स',
      viewingB2C: 'B2C रिटेल एवं सैंपल पैक',
      inLabel: 'मुद्रा:',
      searchPlaceholder: 'चावल, मसाले, CNC, HS कोड खोजें...',
      filters: { all: 'सभी श्रेणियाँ', export: 'निर्यात', both: 'आयात व निर्यात', import: 'आयात डिवीज़न' },
      moq: 'न्यूनतम ऑर्डर (MOQ)',
      retailPack: 'रिटेल पैक',
      indicativeRate: 'अनुमानित दर',
      samplePrice: 'सैंपल कीमत',
      addToContainer: 'कंटेनर में जोड़ें',
      inLoad: 'लोड में',
      addToCart: 'सैंपल कार्ट में जोड़ें',
      quickSpec: 'त्वरित स्पेक',
      noMatches: 'कोई मिलती हुई श्रेणी नहीं मिली',
      resetFilters: 'फ़िल्टर रीसेट करें',
    },
    consolidation: {
      eyebrow: '03 — कंटेनर कंसॉलिडेशन स्टूडियो',
      titleBefore: 'श्रेणियाँ मिलाएँ। ',
      titleEm: 'एक',
      titleAfter: ' Bill of Lading।',
      desc: 'विभिन्न ब्रांड और उत्पाद एक ही FCL या LCL लोड में पैक करें और एकल इनवॉइस पर शिप करें।',
      allocateLabel: 'स्टैंडर्ड एक्सपोर्ट पैलेट चुनें (1.2m × 1.0m)',
      clearLoad: 'लोड खाली करें',
      quickMix: 'क्विक मिक्स:',
      manifestEyebrow: '3D लाइव लोड मैनिफ़ेस्ट',
      volumeFill: 'वॉल्यूम भराव',
      grossPayload: 'कुल वज़न',
      emptyBox: 'कंटेनर खाली है — पैलेट जोड़ें',
      documents: 'दस्तावेज़',
      oneDoc: '1 इनवॉइस · 1 B/L',
      totalPallets: 'कुल पैलेट',
      estCargoValue: 'अनुमानित कार्गो मूल्य',
      requestBtn: 'कंसॉलिडेटेड कोटेशन माँगें',
      fobNote: 'अनुमानित FOB इंडिया मूल्य · फ्रेट व बीमा 24 घंटे में।',
    },
    process: {
      eyebrow: '04 — कार्य प्रणाली',
      titleBefore: 'उद्गम से ',
      titleEm: 'गंतव्य',
      titleAfter: ' बंदरगाह तक।',
      badge: '5-चरणीय ऑडिटेड प्रक्रिया',
    },
    compliance: {
      eyebrow: '05 — प्रमाणन और ग्लोबल कॉरिडोर',
      titleBefore: 'हर सख़्त ',
      titleEm: 'अंतर्राष्ट्रीय',
      titleAfter: ' पोर्ट के लिए तैयार।',
      desc: 'US-FDA, EU MRL, GCC/GSO, UK DEFRA और CFIA मानकों के अनुरूप संपूर्ण दस्तावेज़ीकरण और लाइव 3D कॉरिडोर।',
      mapEyebrow: 'लाइव 3D कॉरिडोर · deck.gl WebGL',
      mapTitle: 'न्हावा शेवा व मुंद्रा → 8 ग्लोबल हब',
      mapHint: 'घुमाएँ · ज़ूम करें · आर्क चुनें',
      globeView: '3D ग्लोब',
      flatMapView: '3D मैप',
      resetCam: 'रीसेट',
      destTransit: 'गंतव्य एवं समय',
      regulatory: 'नियामक मानक',
      activeVerticals: 'सक्रिय श्रेणियाँ',
      quoteLane: 'रेट माँगें',
      pkgEyebrow: 'सी-रेडी मानक',
      pkgTitle: 'लंबी समुद्री यात्रा के लिए सुरक्षित पैकेजिंग।',
      pkgDesc: '30–45 दिन के समुद्री सफ़र में सुगंध और गुणवत्ता सुरक्षित रखने के लिए डिज़ाइन।',
      pkgBtn: 'प्राइवेट-लेबल डेक माँगें',
    },
    footer: {
      eyebrow: 'कार्गो भेजने के लिए तैयार?',
      titleBefore: 'आइए आपका अगला ',
      titleEm: 'कंटेनर',
      cta: 'ट्रेड डेस्क RFQ खोलें',
      desc: 'पारदर्शी मूल्यों पर आधारित भारत का सिंगल-सोर्स B2B निर्यातक, औद्योगिक आयातक और सैंपल पार्टनर।',
      colExport: 'निर्यात श्रेणियाँ',
      colImport: 'औद्योगिक व आयात',
      colPorts: 'बंदरगाह व ट्रेड डेस्क',
      rights: '© 2027 PRARTHI EXIM. सर्वाधिकार सुरक्षित।',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · ट्रेड डेस्क',
      submit: 'कोटेशन अनुरोध भेजें',
      cancel: 'रद्द करें',
      loggedTitle: 'अनुरोध दर्ज हो गया',
      returnBtn: 'पोर्टल पर वापस जाएँ',
    },
    drawer: {
      cartTitle: 'सैंपल कार्ट',
      rfqTitle: 'B2B RFQ सूची',
      emptyCart: 'आपका सैंपल कार्ट खाली है',
      emptyRfq: 'अभी कोई पैलेट नहीं जोड़ा गया',
      checkoutB2C: 'सैंपल ऑर्डर अनुरोध भेजें',
      checkoutB2B: 'कंसॉलिडेटेड प्रोफ़ॉर्मा माँगें',
      subtotalB2C: 'सैंपल कुल मूल्य',
      subtotalB2B: 'अनुमानित FOB मूल्य',
    },
  },
  ar: {
    tagline: 'بيت التجارة العالمية',
    nav: {
      verticals: 'القطاعات',
      consolidation: 'تجميع الشحنات',
      process: 'العملية',
      compliance: 'الامتثال',
      b2b: 'جملة B2B',
      b2c: 'عينات B2C',
      quote: 'عرض سعر',
      cart: 'السلة',
      rfq: 'طلب سعر',
      lightMode: 'الوضع الفاتح',
      darkMode: 'الوضع الداكن',
      language: 'اللغة',
      currency: 'العملة',
    },
    hero: {
      badgeB2B: 'تصدير بالجملة وتجميع الحاويات',
      badgeB2C: 'طلبات العينات والتجزئة المباشرة',
      titleLine1: 'خيرات الهند،',
      titleEm: 'شحن',
      titleLine2: 'عالمي.',
      descB2B:
        'مركز تجاري هندي موحد يضم 7 قطاعات للتصدير والاستيراد. ادمج التوابل والأرز والسلع الاستهلاكية والمنسوجات والنحاسيات وقطع الغيار والبوليمرات في بوليصة شحن واحدة.',
      descB2C:
        'اطلب عيناتنا المعتمدة للتصدير من التوابل والأرز والنحاسيات والمنسوجات العضوية مباشرة إلى باب شركتك.',
      ctaPrimary: 'استكشف 7 قطاعات',
      ctaSecondaryB2B: 'إرسال طلب تسعير',
      ctaSecondaryB2C: 'طلب صندوق عينات',
      stats: [
        { value: '07', label: 'قطاعات تجارية رئيسية' },
        { value: 'FCL / LCL', label: 'تجميع ببوليصة واحدة' },
        { value: '18–24 شهر', label: 'صلاحية إنتاج طازج' },
        { value: '24 ساعة', label: 'رد مكتب التجارة' },
      ],
    },
    manifesto: {
      eyebrow: '01 — فلسفة التجارة',
      titleBefore: 'تجارة بالثقة، ',
      titleEm: 'متجذرة',
      titleAfter: ' في الإتقان.',
      body: 'لا داعي للتنسيق مع عشرات الموردين والوسطاء. يوفر لك PRARTHI EXIM مكتباً واحداً شفافاً لتصدير المنتجات الهندية واستيراد المستلزمات الصناعية.',
      hubCaption: 'مركز تجميع الشحنات',
      cardEyebrow: 'ميزة التجميع',
      cardStat: '1 B/L',
      cardBody: 'فاتورة تجارية واحدة وبوليصة شحن واحدة وملف جمركي موحد لحاوية كاملة أو شحنة جزئية.',
      pillars: [
        {
          title: 'تجميع من مصدر واحد',
          desc: 'ادمج التوابل والأرز والمنتجات الاستهلاكية والمنسوجات في حاوية واحدة.',
        },
        {
          title: 'فحص مخبري دقيق',
          desc: 'اختبارات مستقلة للمبيدات والأفلاتوكسين والرطوبة ومعايير RoHS قبل التحميل.',
        },
        {
          title: 'توريد مباشر من المصدر',
          desc: 'شراء مباشر من المزارع والمصانع المعتمدة بأفضل تكلفة وصول.',
        },
        {
          title: 'مدير حساب مخصص',
          desc: 'متابعة من العينات والتعبئة الخاصة حتى التخليص الجمركي.',
        },
      ],
    },
    catalog: {
      eyebrow: '02 — محفظة القطاعات',
      titleBefore: 'سبعة ',
      titleEm: 'قطاعات،',
      titleAfter: ' فاتورة واحدة.',
      viewingB2B: 'مواصفات الجملة والحاويات B2B',
      viewingB2C: 'باقات العينات والتجزئة B2C',
      inLabel: 'بـ',
      searchPlaceholder: 'ابحث عن الأرز، التوابل، CNC، رمز HS...',
      filters: { all: 'الكل', export: 'تصدير', both: 'استيراد وتصدير', import: 'قسم الاستيراد' },
      moq: 'الحد الأدنى للطلب',
      retailPack: 'عبوة العينة',
      indicativeRate: 'السعر الإرشادي',
      samplePrice: 'سعر العينة',
      addToContainer: 'أضف للحاوية',
      inLoad: 'مضاف',
      addToCart: 'أضف للسلة',
      quickSpec: 'المواصفات',
      noMatches: 'لا توجد قطاعات مطابقة',
      resetFilters: 'إعادة ضبط البحث',
    },
    consolidation: {
      eyebrow: '03 — استوديو تجميع الحاويات',
      titleBefore: 'ادمج الفئات. ',
      titleEm: 'بوليصة',
      titleAfter: ' شحن واحدة.',
      desc: 'خطط لحمولة LCL أو حاوية 40ft High-Cube متعددة الفئات بفاتورة واحدة موحدة.',
      allocateLabel: 'تخصيص المنصات القياسية (1.2m × 1.0m)',
      clearLoad: 'مسح الحمولة',
      quickMix: 'توزيع سريع:',
      manifestEyebrow: 'بيان الحمولة ثلاثي الأبعاد',
      volumeFill: 'نسبة الحجم',
      grossPayload: 'الوزن الإجمالي',
      emptyBox: 'الحاوية فارغة — أضف منصات',
      documents: 'المستندات',
      oneDoc: 'فاتورة واحدة · B/L',
      totalPallets: 'إجمالي المنصات',
      estCargoValue: 'القيمة التقديرية',
      requestBtn: 'طلب عرض شحنة مجمعة',
      fobNote: 'قيمة FOB الهند التقديرية · يتم تأكيد الشحن خلال 24 ساعة.',
    },
    process: {
      eyebrow: '04 — مراحل العمل',
      titleBefore: 'من المصدر إلى ',
      titleEm: 'ميناء',
      titleAfter: ' الوصول.',
      badge: 'سلسلة موثقة من 5 مراحل',
    },
    compliance: {
      eyebrow: '05 — الامتثال والممرات البحرية',
      titleBefore: 'جاهز لأدق ',
      titleEm: 'الموانئ',
      titleAfter: ' العالمية.',
      desc: 'مستندات مطابقة لمتطلبات GCC/GSO وUS-FDA والاتحاد الأوروبي مع خريطة ثلاثية الأبعاد تفاعلية.',
      mapEyebrow: 'خريطة المسارات 3D · deck.gl WebGL',
      mapTitle: 'الهند ← 8 مراكز بحرية عالمية',
      mapHint: 'اسحب · كبّر · اضغط المسار',
      globeView: 'كرة 3D',
      flatMapView: 'خريطة 3D',
      resetCam: 'إعادة ضبط',
      destTransit: 'الوجهة ومدة الشحن',
      regulatory: 'المعايير التنظيمية',
      activeVerticals: 'القطاعات النشطة',
      quoteLane: 'تسعير المسار',
      pkgEyebrow: 'تعبئة بحرية معتمدة',
      pkgTitle: 'تغليف مصمم للرحلات الطويلة.',
      pkgDesc: 'حماية كاملة ضد الرطوبة والحرارة لمدة 30–45 يوماً في البحر.',
      pkgBtn: 'اطلب ملف العلامة الخاصة',
    },
    footer: {
      eyebrow: 'مستعد للشحن؟',
      titleBefore: 'لنجهّز ',
      titleEm: 'حاويتك',
      cta: 'افتح طلب عرض سعر',
      desc: 'شريكك الهندي الموحد للتصدير بالجملة والاستيراد الصناعي والعينات المباشرة.',
      colExport: 'قطاعات التصدير',
      colImport: 'الصناعة والاستيراد',
      colPorts: 'الموانئ ومكتب التجارة',
      rights: '© 2027 PRARTHI EXIM. جميع الحقوق محفوظة.',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · مكتب التجارة',
      submit: 'إرسال طلب العرض',
      cancel: 'إلغاء',
      loggedTitle: 'تم تسجيل الطلب',
      returnBtn: 'العودة إلى الموقع',
    },
    drawer: {
      cartTitle: 'سلة العينات',
      rfqTitle: 'قائمة RFQ',
      emptyCart: 'سلة العينات فارغة',
      emptyRfq: 'لم يتم إضافة منصات بعد',
      checkoutB2C: 'إتمام طلب العينات',
      checkoutB2B: 'طلب فاتورة مبدئية مجمعة',
      subtotalB2C: 'مجموع العينات',
      subtotalB2B: 'قيمة FOB التقديرية',
    },
  },
  es: {
    tagline: 'Casa de Comercio Global',
    nav: {
      verticals: 'Sectores',
      consolidation: 'Consolidación',
      process: 'Proceso',
      compliance: 'Normas',
      b2b: 'B2B Granel',
      b2c: 'Muestras B2C',
      quote: 'Cotizar',
      cart: 'Carrito',
      rfq: 'RFQ',
      lightMode: 'Tema claro',
      darkMode: 'Tema oscuro',
      language: 'Idioma',
      currency: 'Moneda',
    },
    hero: {
      badgeB2B: 'Exportación B2B y Consolidación de Contenedores',
      badgeB2C: 'Venta Directa y Muestras B2C',
      titleLine1: 'Cosecha India,',
      titleEm: 'Carga',
      titleLine2: 'Global.',
      descB2B:
        'Una casa comercial india unificada en 7 sectores. Combine especias, arroz, FMCG, textiles, artesanía, piezas CNC y polímeros bajo un solo Bill of Lading.',
      descB2C:
        'Pruebe directamente nuestras materias primas grado exportación, latón artesanal y textiles orgánicos enviados a todo el mundo.',
      ctaPrimary: 'Explorar 7 Sectores',
      ctaSecondaryB2B: 'Enviar RFQ Import / Export',
      ctaSecondaryB2C: 'Solicitar Kit de Muestras',
      stats: [
        { value: '07', label: 'Sectores Principales' },
        { value: 'FCL / LCL', label: 'Consolidación 1 B/L' },
        { value: '18–24 Mes.', label: 'Producción Fresca' },
        { value: '24 Hr', label: 'Respuesta Comercial' },
      ],
    },
    manifesto: {
      eyebrow: '01 — Filosofía Comercial',
      titleBefore: 'Comercio confiable, ',
      titleEm: 'arraigado',
      titleAfter: ' en valores.',
      body: 'No coordine doce fábricas aisladas. PRARTHI EXIM centraliza exportaciones agrícolas y abastecimiento industrial en una sola mesa transparente.',
      hubCaption: 'Centro de Consolidación',
      cardEyebrow: 'Ventaja de Consolidación',
      cardStat: '1 B/L',
      cardBody: 'Una factura comercial, un conocimiento de embarque y un despacho aduanero.',
      pillars: [
        { title: 'Consolidación Única', desc: 'Mezcle categorías y marcas en un solo contenedor FCL o LCL.' },
        { title: 'Control de Laboratorio', desc: 'Pruebas independientes de MRL, aflatoxinas, humedad y RoHS.' },
        { title: 'Abastecimiento Directo', desc: 'Compra directa en origen y fábricas OEM auditadas.' },
        { title: 'Gestor Dedicado', desc: 'Un único contacto desde la muestra hasta el puerto destino.' },
      ],
    },
    catalog: {
      eyebrow: '02 — Portafolio Comercial',
      titleBefore: 'Siete ',
      titleEm: 'sectores,',
      titleAfter: ' una factura.',
      viewingB2B: 'Especificaciones mayoristas B2B',
      viewingB2C: 'Paquetes de muestras B2C',
      inLabel: 'en',
      searchPlaceholder: 'Buscar arroz, especias, CNC, código HS...',
      filters: { all: 'Todos', export: 'Exportación', both: 'Doble Vía', import: 'Importación' },
      moq: 'Pedido Mín. (MOQ)',
      retailPack: 'Empaque',
      indicativeRate: 'Tarifa Ref.',
      samplePrice: 'Precio Muestra',
      addToContainer: 'Añadir al Contenedor',
      inLoad: 'En Carga',
      addToCart: 'Añadir al Carrito',
      quickSpec: 'Ficha Técnica',
      noMatches: 'Sin resultados',
      resetFilters: 'Restablecer Filtros',
    },
    consolidation: {
      eyebrow: '03 — Estudio de Consolidación',
      titleBefore: 'Mezcle cargas. ',
      titleEm: 'Un',
      titleAfter: ' Bill of Lading.',
      desc: 'Planifique cargas LCL o contenedores 40ft High-Cube multi-categoría bajo una sola factura.',
      allocateLabel: 'Asignar Palets Estándar (1.2m × 1.0m)',
      clearLoad: 'Limpiar Carga',
      quickMix: 'Mezcla Rápida:',
      manifestEyebrow: 'Manifiesto 3D en Vivo',
      volumeFill: 'Ocupación',
      grossPayload: 'Peso Bruto',
      emptyBox: 'Contenedor vacío — Añada palets',
      documents: 'Documentos',
      oneDoc: '1 Factura · 1 B/L',
      totalPallets: 'Palets Totales',
      estCargoValue: 'Valor Estimado',
      requestBtn: 'Cotizar Carga Consolidada',
      fobNote: 'Valor FOB India orientativo · Flete y seguro en 24 h.',
    },
    process: {
      eyebrow: '04 — Flujo Integral',
      titleBefore: 'Del origen al ',
      titleEm: 'puerto',
      titleAfter: ' destino.',
      badge: 'Cadena Auditada en 5 Etapas',
    },
    compliance: {
      eyebrow: '05 — Cumplimiento y Rutas',
      titleBefore: 'Listo para puertos ',
      titleEm: 'exigentes',
      titleAfter: ' del mundo.',
      desc: 'Documentación lista para US-FDA, EU MRL, GCC/GSO y CFIA con visualización 3D en vivo.',
      mapEyebrow: 'Explorador 3D · deck.gl WebGL',
      mapTitle: 'India → 8 Puertos Globales',
      mapHint: 'Arrastrar · Zoom · Clic en Arco',
      globeView: 'Globo 3D',
      flatMapView: 'Mapa 3D',
      resetCam: 'Reiniciar',
      destTransit: 'Destino y Tránsito',
      regulatory: 'Normativa',
      activeVerticals: 'Sectores Activos',
      quoteLane: 'Cotizar ruta',
      pkgEyebrow: 'Estándar Marítimo',
      pkgTitle: 'Empaque para tránsito oceánico.',
      pkgDesc: 'Barrera antihumedad diseñada para 30–45 días en alta mar.',
      pkgBtn: 'Solicitar Marca Privada',
    },
    footer: {
      eyebrow: '¿Listo para Embarcar?',
      titleBefore: 'Armemos su próximo ',
      titleEm: 'contenedor.',
      cta: 'Abrir RFQ Comercial',
      desc: 'Exportador mayorista indio, importador industrial y socio de muestras directas.',
      colExport: 'Exportación',
      colImport: 'Industrial e Import.',
      colPorts: 'Puertos y Mesa',
      rights: '© 2027 PRARTHI EXIM. Todos los derechos reservados.',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · Mesa Comercial',
      submit: 'Enviar Solicitud',
      cancel: 'Cancelar',
      loggedTitle: 'Cotización Registrada',
      returnBtn: 'Volver al Portal',
    },
    drawer: {
      cartTitle: 'Carrito de Muestras',
      rfqTitle: 'Lista RFQ B2B',
      emptyCart: 'Tu carrito está vacío',
      emptyRfq: 'Aún no hay palets asignados',
      checkoutB2C: 'Solicitar Muestras',
      checkoutB2B: 'Solicitar Proforma Consolidada',
      subtotalB2C: 'Subtotal Muestras',
      subtotalB2B: 'Valor FOB Est.',
    },
  },
  fr: {
    tagline: 'Maison de Commerce Global',
    nav: {
      verticals: 'Secteurs',
      consolidation: 'Consolidation',
      process: 'Processus',
      compliance: 'Conformité',
      b2b: 'B2B Gros',
      b2c: 'Échantillons',
      quote: 'Devis',
      cart: 'Panier',
      rfq: 'RFQ',
      lightMode: 'Thème clair',
      darkMode: 'Thème sombre',
      language: 'Langue',
      currency: 'Devise',
    },
    hero: {
      badgeB2B: 'Export B2B & Consolidation de Conteneurs',
      badgeB2C: 'Vente Directe & Échantillons B2C',
      titleLine1: "Récolte d'Inde,",
      titleEm: 'Fret',
      titleLine2: 'Mondial.',
      descB2B:
        'Une maison de négoce indienne unique couvrant 7 secteurs. Regroupez épices, riz, FMCG, textiles, laiton, CNC et polymères sous un seul connaissement.',
      descB2C:
        'Commandez directement nos lots d’évaluation, épices premium, textiles bio et objets artisanaux livrés dans le monde entier.',
      ctaPrimary: 'Voir les 7 Secteurs',
      ctaSecondaryB2B: 'Envoyer un RFQ',
      ctaSecondaryB2C: 'Demander un Kit',
      stats: [
        { value: '07', label: 'Secteurs Clés' },
        { value: 'FCL / LCL', label: 'Consolidation 1 B/L' },
        { value: '18–24 Mois', label: 'Lot de Récolte Frais' },
        { value: '24 H', label: 'Réponse Trade Desk' },
      ],
    },
    manifesto: {
      eyebrow: '01 — Philosophie',
      titleBefore: 'Un commerce ',
      titleEm: 'fiable,',
      titleAfter: ' ancré dans nos valeurs.',
      body: 'Ne gérez plus dix fournisseurs isolés. PRARTHI EXIM regroupe exportations indiennes certifiées et importations industrielles sous un seul guichet.',
      hubCaption: 'Hub de Consolidation',
      cardEyebrow: 'Avantage Consolidation',
      cardStat: '1 B/L',
      cardBody: 'Une facture commerciale, un seul Bill of Lading et un dossier douanier unifié.',
      pillars: [
        { title: 'Consolidation Unique', desc: 'Mélangez épices, riz, textiles et pièces industrielles en un seul envoi.' },
        { title: 'Analyses Laboratoire', desc: 'Contrôles indépendants MRL, aflatoxines, humidité et RoHS.' },
        { title: 'Sourcing Direct', desc: 'Achat direct auprès des producteurs et usines OEM auditées.' },
        { title: 'Interlocuteur Dédié', desc: 'Un responsable unique de l’échantillon jusqu’au port d’arrivée.' },
      ],
    },
    catalog: {
      eyebrow: '02 — Catalogue Commercial',
      titleBefore: 'Sept ',
      titleEm: 'secteurs,',
      titleAfter: ' une facture.',
      viewingB2B: 'Spécifications gros & conteneurs B2B',
      viewingB2C: 'Packs échantillons B2C',
      inLabel: 'en',
      searchPlaceholder: 'Rechercher riz, épices, CNC, code HS...',
      filters: { all: 'Tous', export: 'Export', both: 'Import & Export', import: 'Division Import' },
      moq: 'Commande Min. (MOQ)',
      retailPack: 'Conditionnement',
      indicativeRate: 'Tarif Ind.',
      samplePrice: 'Prix Échantillon',
      addToContainer: 'Ajouter au Conteneur',
      inLoad: 'Ajouté',
      addToCart: 'Ajouter au Panier',
      quickSpec: 'Fiche',
      noMatches: 'Aucun secteur trouvé',
      resetFilters: 'Réinitialiser',
    },
    consolidation: {
      eyebrow: '03 — Studio de Consolidation',
      titleBefore: 'Mixez les lots. ',
      titleEm: 'Un',
      titleAfter: ' Bill of Lading.',
      desc: 'Composez un chargement LCL ou 40ft High-Cube multi-catégories sur une seule facture.',
      allocateLabel: 'Allouer des Palettes Standard (1.2m × 1.0m)',
      clearLoad: 'Vider',
      quickMix: 'Mix Rapide :',
      manifestEyebrow: 'Manifeste 3D en Direct',
      volumeFill: 'Volume Utilisé',
      grossPayload: 'Poids Brut',
      emptyBox: 'Conteneur vide — Ajoutez des palettes',
      documents: 'Documents',
      oneDoc: '1 Facture · 1 B/L',
      totalPallets: 'Total Palettes',
      estCargoValue: 'Valeur Est.',
      requestBtn: 'Demander un Devis Groupé',
      fobNote: 'Valeur FOB Inde indicative · Fret confirmé sous 24h.',
    },
    process: {
      eyebrow: '04 — Chaîne Logistique',
      titleBefore: 'De l’origine au ',
      titleEm: 'port',
      titleAfter: ' de destination.',
      badge: 'Processus Audité en 5 Étapes',
    },
    compliance: {
      eyebrow: '05 — Conformité & Corridors',
      titleBefore: 'Prêt pour les ports ',
      titleEm: 'exigeants.',
      titleAfter: '',
      desc: 'Dossiers conformes US-FDA, EU MRL, GCC/GSO et CFIA avec globe 3D interactif.',
      mapEyebrow: 'Corridors 3D · deck.gl WebGL',
      mapTitle: 'Inde → 8 Ports Mondiaux',
      mapHint: 'Glisser · Zoom · Cliquer Arc',
      globeView: 'Globe 3D',
      flatMapView: 'Carte 3D',
      resetCam: 'Réinitialiser',
      destTransit: 'Destination & Transit',
      regulatory: 'Norme',
      activeVerticals: 'Secteurs Actifs',
      quoteLane: 'Tarif ligne',
      pkgEyebrow: 'Emballage Maritime',
      pkgTitle: 'Protection longue traversée.',
      pkgDesc: 'Barrière anti-humidité conçue pour 30 à 45 jours de mer.',
      pkgBtn: 'Demander Offre Marque Blanche',
    },
    footer: {
      eyebrow: 'Prêt à Expédier ?',
      titleBefore: 'Construisons votre prochain ',
      titleEm: 'conteneur.',
      cta: 'Ouvrir un RFQ',
      desc: 'Exportateur indien B2B, importateur industriel et partenaire échantillons.',
      colExport: 'Export',
      colImport: 'Industrie & Import',
      colPorts: 'Ports & Contact',
      rights: '© 2027 PRARTHI EXIM. Tous droits réservés.',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · Trade Desk',
      submit: 'Envoyer la Demande',
      cancel: 'Annuler',
      loggedTitle: 'Devis Enregistré',
      returnBtn: 'Retour',
    },
    drawer: {
      cartTitle: 'Panier Échantillons',
      rfqTitle: 'Liste RFQ B2B',
      emptyCart: 'Votre panier est vide',
      emptyRfq: 'Aucune palette sélectionnée',
      checkoutB2C: 'Valider la Demande',
      checkoutB2B: 'Demander la Proforma',
      subtotalB2C: 'Sous-total',
      subtotalB2B: 'Valeur FOB Est.',
    },
  },
  de: {
    tagline: 'Globales Handelshaus',
    nav: {
      verticals: 'Bereiche',
      consolidation: 'Konsolidierung',
      process: 'Prozess',
      compliance: 'Konformität',
      b2b: 'B2B Groß',
      b2c: 'B2C Muster',
      quote: 'Angebot',
      cart: 'Warenkorb',
      rfq: 'RFQ',
      lightMode: 'Helles Design',
      darkMode: 'Dunkles Design',
      language: 'Sprache',
      currency: 'Währung',
    },
    hero: {
      badgeB2B: 'B2B-Export & Container-Konsolidierung',
      badgeB2C: 'Direktvertrieb & Musterbestellungen',
      titleLine1: 'Indiens Ernte,',
      titleEm: 'Globale',
      titleLine2: 'Fracht.',
      descB2B:
        'Ein zentrales indisches Handelshaus für 7 Export- und Importbereiche. Gewürze, Reis, FMCG, Textilien, Messing, CNC-Teile und Polymere auf einem Konnossement.',
      descB2C:
        'Bestellen Sie geprüfte Exportmuster, handgefertigte Messingware und Bio-Textilien direkt weltweit.',
      ctaPrimary: '7 Bereiche entdecken',
      ctaSecondaryB2B: 'Import / Export RFQ',
      ctaSecondaryB2C: 'Musterbox anfragen',
      stats: [
        { value: '07', label: 'Kernbereiche' },
        { value: 'FCL / LCL', label: '1 B/L Konsolidierung' },
        { value: '18–24 Mon.', label: 'Frische Charge' },
        { value: '24 Std.', label: 'Antwortzeit' },
      ],
    },
    manifesto: {
      eyebrow: '01 — Handelsphilosophie',
      titleBefore: 'Handel mit ',
      titleEm: 'Vertrauen',
      titleAfter: ' und Präzision.',
      body: 'Sparen Sie sich dutzende einzelne Lieferanten. PRARTHI EXIM bündelt Agrarexporte und Industrieimporte auf einem transparenten Desk.',
      hubCaption: 'Konsolidierungs-Hub',
      cardEyebrow: 'Vorteil Konsolidierung',
      cardStat: '1 B/L',
      cardBody: 'Eine Handelsrechnung, ein Konnossement und ein Zollpaket für FCL oder LCL.',
      pillars: [
        { title: 'Zentrale Bündelung', desc: 'Kombinieren Sie mehrere Warengruppen in einem Container.' },
        { title: 'Labor-QS', desc: 'Unabhängige MRL-, Aflatoxin-, Feuchtigkeits- & RoHS-Prüfungen.' },
        { title: 'Direktbezug', desc: 'Einkauf direkt an Ursprungsmärkten und zertifizierten OEM-Werken.' },
        { title: 'Fester Ansprechpartner', desc: 'Ein Manager vom Muster bis zur Hafenfreigabe.' },
      ],
    },
    catalog: {
      eyebrow: '02 — Portfolio',
      titleBefore: 'Sieben ',
      titleEm: 'Bereiche,',
      titleAfter: ' eine Rechnung.',
      viewingB2B: 'B2B-Großhandels- & Containerdaten',
      viewingB2C: 'B2C-Muster- & Einzelpakete',
      inLabel: 'in',
      searchPlaceholder: 'Reis, Gewürze, CNC, HS-Code suchen...',
      filters: { all: 'Alle', export: 'Export', both: 'Zwei-Wege', import: 'Import' },
      moq: 'Mindestmenge (MOQ)',
      retailPack: 'Musterpaket',
      indicativeRate: 'Richtpreis',
      samplePrice: 'Musterpreis',
      addToContainer: 'In Container',
      inLoad: 'Geladen',
      addToCart: 'In Warenkorb',
      quickSpec: 'Datenblatt',
      noMatches: 'Keine Treffer gefunden',
      resetFilters: 'Filter zurücksetzen',
    },
    consolidation: {
      eyebrow: '03 — Konsolidierungs-Studio',
      titleBefore: 'Kategorien mischen. ',
      titleEm: 'Ein',
      titleAfter: ' Bill of Lading.',
      desc: 'Planen Sie LCL- oder 40ft-High-Cube-Ladungen über mehrere Bereiche mit einer Rechnung.',
      allocateLabel: 'Standard-Exportpaletten (1,2m × 1,0m)',
      clearLoad: 'Leeren',
      quickMix: 'Schnellwahl:',
      manifestEyebrow: '3D Live-Ladeliste',
      volumeFill: 'Volumenfüllung',
      grossPayload: 'Bruttogewicht',
      emptyBox: 'Container leer — Paletten hinzufügen',
      documents: 'Dokumente',
      oneDoc: '1 Rechnung · 1 B/L',
      totalPallets: 'Paletten gesamt',
      estCargoValue: 'Gesch. Warenwert',
      requestBtn: 'Sammelangebot anfordern',
      fobNote: 'Unverbindlicher FOB-Wert Indien · Fracht in 24 Std.',
    },
    process: {
      eyebrow: '04 — Ablauf',
      titleBefore: 'Vom Ursprung bis zum ',
      titleEm: 'Zielhafen.',
      titleAfter: '',
      badge: '5-stufige geprüfte Kette',
    },
    compliance: {
      eyebrow: '05 — Konformität & Routen',
      titleBefore: 'Bereit für strenge ',
      titleEm: 'Zielhäfen.',
      titleAfter: '',
      desc: 'US-FDA-, EU-MRL-, GCC/GSO- und CFIA-konforme Dokumente mit interaktivem 3D-Globus.',
      mapEyebrow: '3D-Korridore · deck.gl WebGL',
      mapTitle: 'Indien → 8 Welthäfen',
      mapHint: 'Ziehen · Zoomen · Bogen klicken',
      globeView: '3D-Globus',
      flatMapView: '3D-Karte',
      resetCam: 'Reset',
      destTransit: 'Ziel & Transit',
      regulatory: 'Vorgabe',
      activeVerticals: 'Aktive Bereiche',
      quoteLane: 'Route anfragen',
      pkgEyebrow: 'Seetaugliche Verpackung',
      pkgTitle: 'Schutz für lange Seefracht.',
      pkgDesc: 'Feuchtigkeitsschutz für 30–45 Tage Seereise.',
      pkgBtn: 'Private-Label anfragen',
    },
    footer: {
      eyebrow: 'Bereit zum Versand?',
      titleBefore: 'Planen wir Ihren nächsten ',
      titleEm: 'Container.',
      cta: 'RFQ öffnen',
      desc: 'Indischer B2B-Exporteur, Industrieimporteur und direkter Musterpartner.',
      colExport: 'Export',
      colImport: 'Industrie & Import',
      colPorts: 'Häfen & Desk',
      rights: '© 2027 PRARTHI EXIM. Alle Rechte vorbehalten.',
    },
    quote: {
      eyebrow: 'PRARTHI EXIM · Trade Desk',
      submit: 'Anfrage senden',
      cancel: 'Abbrechen',
      loggedTitle: 'Anfrage gespeichert',
      returnBtn: 'Zurück',
    },
    drawer: {
      cartTitle: 'Musterkorb',
      rfqTitle: 'B2B RFQ-Liste',
      emptyCart: 'Warenkorb ist leer',
      emptyRfq: 'Noch keine Paletten gewählt',
      checkoutB2C: 'Muster anfragen',
      checkoutB2B: 'Sammel-Proforma anfragen',
      subtotalB2C: 'Zwischensumme',
      subtotalB2B: 'Gesch. FOB-Wert',
    },
  },
};

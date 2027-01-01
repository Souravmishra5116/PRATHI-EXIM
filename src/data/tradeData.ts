export type TradeMode = 'B2B' | 'B2C';
export type TradeDirection = 'EXPORT' | 'IMPORT' | 'BOTH';
export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'AED' | 'GBP';
export type FilterKey = 'ALL' | TradeDirection;

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
  region: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'US Dollar', region: 'United States · Global' },
  INR: { code: 'INR', symbol: '₹', rate: 84, label: 'Indian Rupee', region: 'India' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'Euro', region: 'European Union' },
  AED: { code: 'AED', symbol: 'د.إ ', rate: 3.67, label: 'UAE Dirham', region: 'UAE · GCC' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'British Pound', region: 'United Kingdom' },
};

export interface TradeVertical {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  direction: TradeDirection;
  tagLabel: string;
  hsRange: string;
  image: string;
  imageAlt: string;
  summary: string;
  b2bMoq: string;
  b2bPriceUSD: number;
  b2bUnit: string;
  b2cPack: string;
  b2cPriceUSD: number;
  palletCbm: number;
  palletWeightMt: number;
  palletEstUSD: number;
  accentSwatch: string;
  subProducts: string[];
  packagingOptions: string[];
  complianceDocs: string[];
  keyMarkets: string[];
  shelfOrLead: string;
}

export const VERTICALS: TradeVertical[] = [
  {
    id: 'agro-food',
    index: '01',
    title: 'Agro & Food Commodities',
    shortTitle: 'Agro & Spices',
    direction: 'EXPORT',
    tagLabel: 'Primary Export',
    hsRange: 'HS 0904–1006',
    image: '/images/agro-commodities.jpg',
    imageAlt:
      'Long-grain aged Basmati rice pouring from a woven jute sack alongside green cardamom pods, saffron threads, Kashmiri chillies, star anise, and turmeric roots on dark slate',
    summary:
      '1121 & traditional Basmati rice, whole and ground spices, oleoresins, pulses, dehydrated vegetables, and branded Indian FMCG staples consolidated for ocean transit.',
    b2bMoq: '1×20ft FCL (18–24 MT)',
    b2bPriceUSD: 950,
    b2bUnit: '/ MT',
    b2cPack: '5 kg Export-Grade Retail Pack',
    b2cPriceUSD: 18,
    palletCbm: 1.45,
    palletWeightMt: 1.0,
    palletEstUSD: 950,
    accentSwatch: '#C88A2E',
    subProducts: [
      '1121 Steam & Sella Basmati',
      'Sona Masoori & IR64 Rice',
      'Turmeric, Chilli & Cumin',
      'Green Cardamom & Pepper',
      'Spice Oleoresins (ASTA / SHU)',
      'Pulses, Flours & Ghee',
      'Branded Indian FMCG',
    ],
    packagingOptions: [
      'Multi-wall kraft sacks + LDPE poly-liner',
      'Food-grade PP woven bags (25 / 50 kg)',
      '50g–1kg private-label zipper pouches',
      'Clear PET shaker jars & master cartons',
    ],
    complianceDocs: [
      'APEDA & Spices Board RCMC',
      'Phytosanitary & Fumigation Cert.',
      'Lab CoA (MRL, Aflatoxin, Microbial)',
      'US-FDA / EU / GCC Label Check',
    ],
    keyMarkets: ['USA', 'UAE', 'UK', 'EU', 'Canada', 'Australia'],
    shelfOrLead: '18–24 mo. fresh crop batch',
  },
  {
    id: 'textiles-apparel',
    index: '02',
    title: 'Textiles & Apparel',
    shortTitle: 'Textiles & OEM',
    direction: 'EXPORT',
    tagLabel: 'Export & OEM',
    hsRange: 'HS 5208–6205',
    image: '/images/textiles-apparel.jpg',
    imageAlt:
      'Sculptural folded stacks of raw organic cotton, oatmeal linen, indigo handloom weaves, and saffron silk fabric resting on travertine plinths',
    summary:
      'Organic cotton yardage, knitted essentials, home linens, indigo handloom weaves, and private-label apparel engineered with audited Indian mills.',
    b2bMoq: '500 pcs / 1,000 m',
    b2bPriceUSD: 6.5,
    b2bUnit: '/ pc',
    b2cPack: 'Single Apparel / Swatch Book',
    b2cPriceUSD: 24,
    palletCbm: 1.8,
    palletWeightMt: 0.42,
    palletEstUSD: 1450,
    accentSwatch: '#3B5E7A',
    subProducts: [
      'Organic Cotton Fabrics',
      'Knitted Garments & Tees',
      'Hotel & Home Linens',
      'Indigo Handloom Weaves',
      'Ethnic & Resort Apparel',
      'Custom Private-Label OEM',
    ],
    packagingOptions: [
      'Compressed export bale with inner vapor barrier',
      'Individual biodegradable polybags + barcoding',
      'Hanging garment cartons (GOH ready)',
      'Custom woven labels & hangtags',
    ],
    complianceDocs: [
      'Certificate of Origin (GSP / CEPA)',
      'OEKO-TEX / GOTS Mill Declarations',
      'AQL 2.5 Pre-Shipment Inspection',
      'Colorfastness & Shrinkage Test Report',
    ],
    keyMarkets: ['EU', 'UK', 'USA', 'UAE', 'Japan'],
    shelfOrLead: '21–35 days production',
  },
  {
    id: 'handicrafts-decor',
    index: '03',
    title: 'Handicrafts & Home Decor',
    shortTitle: 'Handicrafts & Brass',
    direction: 'EXPORT',
    tagLabel: 'Export & D2C',
    hsRange: 'HS 8306–6912',
    image: '/images/handicrafts-decor.jpg',
    imageAlt:
      'Hand-hammered antique Indian brass vessels, brass diya lamp, mango-wood bowl, matte cream ceramic tableware, and handwoven wool rug edge on smoked oak',
    summary:
      'Artisan hammered brassware, copperware, sculpted mango-wood decor, ceramic tableware, wool rugs, and traditional pooja essentials curated for global diaspora retail.',
    b2bMoq: '100 units (Mixed Carton)',
    b2bPriceUSD: 14,
    b2bUnit: '/ unit',
    b2cPack: '1 Artisan Decor Piece (Gift Boxed)',
    b2cPriceUSD: 35,
    palletCbm: 1.9,
    palletWeightMt: 0.55,
    palletEstUSD: 1120,
    accentSwatch: '#A6723B',
    subProducts: [
      'Hammered Brass & Copperware',
      'Mango-Wood Table Accents',
      'Ceramic Tableware Sets',
      'Handwoven Wool & Jute Rugs',
      'Traditional Pooja & Brass Diyas',
      'Incense, Dhoop & Camphor Kits',
    ],
    packagingOptions: [
      'ISTA-3A drop-tested corrugated gift boxes',
      'Honeycomb kraft cushioning (plastic-free)',
      'Anti-tarnish tissue wraps for brassware',
      'Palletized ISPM-15 fumigated crates',
    ],
    complianceDocs: [
      'ISPM-15 Wood Packaging Certificate',
      'Lead-Free Brass / Ceramic Lab Test',
      'Artisan Origin & Packing List',
      'EAN/UPC Retail-Ready Labeling',
    ],
    keyMarkets: ['USA', 'UK', 'Canada', 'Australia', 'UAE'],
    shelfOrLead: '14–28 days dispatch',
  },
  {
    id: 'leather-footwear',
    index: '04',
    title: 'Leather & Footwear',
    shortTitle: 'Leather Goods',
    direction: 'EXPORT',
    tagLabel: 'Global Export',
    hsRange: 'HS 4202–6403',
    image: '/images/leather-footwear.jpg',
    imageAlt:
      'Rolled cognac vegetable-tanned full-grain leather hide, stitched leather strap, welt-stitched espresso dress shoe, and solid brushed brass buckles on walnut wood',
    summary:
      'Vegetable-tanned full-grain bags, wallets, belts, welt-stitched formal footwear, and steel-toe industrial safety boots crafted with custom embossing.',
    b2bMoq: '200 pairs / units',
    b2bPriceUSD: 22,
    b2bUnit: '/ pair',
    b2cPack: '1 Pair / Genuine Leather Accessory',
    b2cPriceUSD: 55,
    palletCbm: 1.75,
    palletWeightMt: 0.48,
    palletEstUSD: 1980,
    accentSwatch: '#7A4728',
    subProducts: [
      'Full-Grain Duffle & Messenger Bags',
      'Wallets, Belts & Small Goods',
      'Welt-Stitched Formal Shoes',
      'Industrial Safety Footwear',
      'Vegetable-Tanned Finished Hides',
      'Custom Brass Hardware Branding',
    ],
    packagingOptions: [
      'Cotton dust bags + desiccant sachets',
      'Rigid branded shoeboxes (EU/US sizing)',
      'Moisture-shield export master cartons',
      'Custom blind-deboss & foil stamping',
    ],
    complianceDocs: [
      'REACH & AZO-Free Tannery Cert.',
      'LWG Traceability Support Docs',
      'CE / EN ISO 20345 (Safety Boots)',
      'COO & Pre-Shipment AQL Report',
    ],
    keyMarkets: ['EU', 'UK', 'USA', 'GCC', 'South Africa'],
    shelfOrLead: '28–40 days dispatch',
  },
  {
    id: 'engineering-auto',
    index: '05',
    title: 'Engineering & Auto Parts',
    shortTitle: 'Engineering & CNC',
    direction: 'BOTH',
    tagLabel: 'Import & Export',
    hsRange: 'HS 7318–8708',
    image: '/images/engineering-parts.jpg',
    imageAlt:
      'Precision CNC machined stainless steel gears, brushed brass valves, high-tensile fasteners, and turned aluminum automotive bushings arranged symmetrically on dark basalt',
    summary:
      'Precision CNC machined components, brass valves, high-tensile fasteners, iron castings, agricultural machinery parts, and automotive spares across two-way trade lanes.',
    b2bMoq: '500 units / Pallet Load',
    b2bPriceUSD: 8,
    b2bUnit: '/ unit',
    b2cPack: 'Replacement Spare Kit (1 Set)',
    b2cPriceUSD: 29,
    palletCbm: 1.15,
    palletWeightMt: 1.45,
    palletEstUSD: 2400,
    accentSwatch: '#6D767D',
    subProducts: [
      'CNC Turned Stainless & Brass Parts',
      'High-Tensile Fasteners & Bolts',
      'Ductile & Grey Iron Castings',
      'Hydraulic Valves & Fittings',
      'Agri-Machinery Wear Spares',
      'OE / Aftermarket Auto Spares',
    ],
    packagingOptions: [
      'VCI anti-corrosion poly wraps & oil coat',
      'Heavy-duty plywood ISPM-15 crates',
      'Color-coded SKU tray bins & pallets',
      'Custom laser part-number etching',
    ],
    complianceDocs: [
      'Mill Test Certificate (EN 10204 3.1)',
      'CMM Dimensional Inspection Sheet',
      'Material RoHS / Chemical Cert.',
      'Drawing Confidentiality (NDA)',
    ],
    keyMarkets: ['Germany', 'USA', 'UAE', 'ASEAN', 'India (Import)'],
    shelfOrLead: '18–30 days machining',
  },
  {
    id: 'chemicals-pharma',
    index: '06',
    title: 'Chemicals, Pharma & Personal Care',
    shortTitle: 'Pharma & Botanical',
    direction: 'BOTH',
    tagLabel: 'Import & Export',
    hsRange: 'HS 2901–3304',
    image: '/images/chemicals-pharma.jpg',
    imageAlt:
      'Amber apothecary glass dropper bottles, borosilicate flasks containing golden spice oleoresin and essential oil extracts, turmeric roots, rosemary, and white crystalline mineral samples on pale travertine',
    summary:
      'Industrial specialty chemicals, standardized herbal & Ayurvedic extracts, essential oils, cosmetic formulations, and hygiene essentials sourced under strict lab verification.',
    b2bMoq: '500 kg / 200 L Drum',
    b2bPriceUSD: 4.2,
    b2bUnit: '/ kg',
    b2cPack: 'Ayurvedic Personal Care Combo',
    b2cPriceUSD: 19,
    palletCbm: 1.25,
    palletWeightMt: 1.05,
    palletEstUSD: 2100,
    accentSwatch: '#0F6B50',
    subProducts: [
      'Botanical & Ayurvedic Extracts',
      'Spice Essential Oils & Oleoresins',
      'Industrial Specialty Chemicals',
      'Cosmetic Bases & Serums',
      'Hair Oils (Amla / Bhringraj)',
      'Private-Label Personal Care',
    ],
    packagingOptions: [
      'UN-certified HDPE & epoxy steel drums',
      'Aluminum & amber glass canisters',
      'Temperature-buffered IBC totes',
      'Retail pump bottles & kraft cartons',
    ],
    complianceDocs: [
      'MSDS / SDS & Batch CoA',
      'FSSAI / AYUSH / GMP Certificates',
      'Non-DG / IMDG Hazmat Declaration',
      'Stability & Heavy-Metal Lab Sheet',
    ],
    keyMarkets: ['USA', 'EU', 'GCC', 'SE Asia', 'India (Import)'],
    shelfOrLead: '24 mo. shelf life standard',
  },
  {
    id: 'electronics-plastics',
    index: '07',
    title: 'Electronics & Plastics',
    shortTitle: 'Electronics & Resins',
    direction: 'IMPORT',
    tagLabel: 'Import Division',
    hsRange: 'HS 3901–8542',
    image: '/images/electronics-plastics.jpg',
    imageAlt:
      'Matte obsidian circuit PCB boards with gold traces, glass dishes holding amber and clear virgin engineering polymer resin pellets, LED module optics, and precision molded technical components on dark slate',
    summary:
      'Direct global sourcing and India import division covering LED optics, power electronics, PCB assemblies, virgin engineering polymers, and industrial plastic resins.',
    b2bMoq: '1×20ft FCL / 1,000 units',
    b2bPriceUSD: 1200,
    b2bUnit: '/ lot',
    b2cPack: 'Smart Electronics Evaluation Unit',
    b2cPriceUSD: 42,
    palletCbm: 1.5,
    palletWeightMt: 1.1,
    palletEstUSD: 2850,
    accentSwatch: '#4C648F',
    subProducts: [
      'Consumer Electronics & IoT Modules',
      'LED Drivers, Diodes & Optics',
      'Multi-Layer PCB Assemblies',
      'Virgin PP, HDPE, ABS & PC Resins',
      'Engineering Polymers & Masterbatch',
      'Recycled Post-Industrial Granules',
    ],
    packagingOptions: [
      'ESD anti-static vacuum-sealed reels',
      '25 kg moisture-barrier valve sacks',
      '1 MT jumbo FIBC bulk bags',
      'Shock-monitored palletized air cargo',
    ],
    complianceDocs: [
      'BIS / WPC / RoHS Compliance Docs',
      'MFI & Polymer Datasheet (TDS)',
      'HSN Classification & Duty Sheet',
      'SGS Pre-Loading Port Audit',
    ],
    keyMarkets: ['China → India', 'Taiwan → India', 'Vietnam → India', 'Korea → India'],
    shelfOrLead: '7–21 days air / sea',
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  metric: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Direct Origin Sourcing',
    subtitle: 'Farm mandis, certified mills & vetted OEMs',
    description:
      'We bypass multi-tier brokers by procuring agricultural harvests directly from origin growing belts and sourcing electronics, polymers, and spares straight from audited factories.',
    deliverables: ['Origin traceability', 'Benchmark landed cost', 'Supplier audit log'],
    image: '/images/agro-commodities.jpg',
    imageAlt: 'Direct origin Basmati rice and whole Indian spices staged for sourcing inspection',
    metric: '100% Verified',
  },
  {
    number: '02',
    title: 'Grading & Lab Assurance',
    subtitle: 'Zero-defect batch testing before stuffing',
    description:
      'Every lot undergoes moisture, sieve, and visual grading alongside independent lab testing for pesticide MRLs, aflatoxins, microbial limits, or metallurgical tolerances.',
    deliverables: ['Pesticide MRL & Aflatoxin CoA', 'CMM / MFI industrial check', 'AQL 2.5 lot sign-off'],
    image: '/images/chemicals-pharma.jpg',
    imageAlt: 'Laboratory borosilicate flasks and amber bottles representing batch testing and QA',
    metric: 'SGS / Lab CoA',
  },
  {
    number: '03',
    title: 'Sea-Ready Packaging',
    subtitle: 'Built for 30–45 days of ocean transit',
    description:
      'Moisture-barrier multi-wall kraft sacks, LDPE poly-liners, UN drums, VCI anti-corrosion wraps, and custom private-label retail pouches compliant with destination mandates.',
    deliverables: ['US-FDA / EU / GSO labeling', 'Desiccant & vapor protection', 'Custom private label'],
    image: '/images/textiles-apparel.jpg',
    imageAlt: 'Neatly folded export-grade textiles illustrating precision grading and packing',
    metric: '18–24 Mo. Shelf',
  },
  {
    number: '04',
    title: 'Consolidation Hub',
    subtitle: 'Mix 7 verticals under one Bill of Lading',
    description:
      'At our Navi Mumbai & Mundra staging hubs, we combine spices, staples, FMCG, brassware, textiles, and industrial cartons into a single FCL or LCL load on one commercial invoice.',
    deliverables: ['Single invoice & B/L', 'Weight-balanced stowage', 'Stuffing photo dossier'],
    image: '/images/consolidation-warehouse.jpg',
    imageAlt: 'Sunlit export consolidation warehouse with neatly stacked kraft sacks on wooden pallets',
    metric: 'FCL & LCL',
  },
  {
    number: '05',
    title: 'Customs & Global Transit',
    subtitle: 'Frictionless clearance at destination port',
    description:
      'Our trade desk compiles Commercial Invoices, Packing Lists, Certificates of Origin, Phytosanitary & Fumigation certificates, and tracks vessels through final delivery.',
    deliverables: ['FOB / CIF / DDP Incoterms', 'Digital document vault', '24-hour desk updates'],
    image: '/images/hero-port.jpg',
    imageAlt: 'Container vessel loaded at a deep-sea port ready for international voyage',
    metric: '40+ Markets',
  },
];

export interface ContainerPreset {
  id: 'LCL' | '20FT' | '40HC';
  label: string;
  capacityCbm: number;
  maxWeightMt: number;
  description: string;
}

export const CONTAINER_PRESETS: ContainerPreset[] = [
  {
    id: 'LCL',
    label: 'LCL Mixed Load',
    capacityCbm: 12,
    maxWeightMt: 9,
    description: 'Shared container part-load for trial orders & multi-SKU assortments.',
  },
  {
    id: '20FT',
    label: '20ft FCL Standard',
    capacityCbm: 28,
    maxWeightMt: 24,
    description: 'Optimal for dense agro commodities, resins, chemicals, and auto parts.',
  },
  {
    id: '40HC',
    label: '40ft High-Cube',
    capacityCbm: 68,
    maxWeightMt: 26.5,
    description: 'Maximum cubic volume for consolidated FMCG, textiles, decor & mixed retail.',
  },
];

export interface TradeCorridor {
  id: string;
  hub: string;
  country: string;
  transitDays: string;
  incoterms: string;
  standard: string;
  portType: string;
  /** Real geographic coordinates [longitude, latitude] for deck.gl 3D arcs */
  lngLat: [number, number];
  /** Legacy fallback coordinates */
  x: number;
  y: number;
  highlightVerticals: string;
}

export const INDIA_ORIGIN = {
  x: 642,
  y: 244,
  lngLat: [72.95, 18.95] as [number, number],
  label: 'Nhava Sheva & Mundra, India',
};

export const TRADE_CORRIDORS: TradeCorridor[] = [
  {
    id: 'dubai',
    hub: 'Jebel Ali',
    country: 'UAE · GCC Hub',
    transitDays: '4–6 days sea',
    incoterms: 'CIF · DDP',
    standard: 'GCC / GSO & Halal Ready',
    portType: 'Direct Feeder',
    lngLat: [55.027, 24.985],
    x: 578,
    y: 224,
    highlightVerticals: 'Rice, Spices, FMCG, Brassware & Electronics',
  },
  {
    id: 'rotterdam',
    hub: 'Rotterdam',
    country: 'Netherlands · EU',
    transitDays: '22–28 days sea',
    incoterms: 'FOB · CIF',
    standard: 'EU MRL · REACH Compliant',
    portType: 'Mainline Vessel',
    lngLat: [4.477, 51.924],
    x: 470,
    y: 132,
    highlightVerticals: 'Organic Textiles, Oleoresins, CNC & Leather',
  },
  {
    id: 'felixstowe',
    hub: 'Felixstowe',
    country: 'United Kingdom',
    transitDays: '24–30 days sea',
    incoterms: 'CIF · DAP',
    standard: 'UK DEFRA & FSA Rules',
    portType: 'Mainline Vessel',
    lngLat: [1.351, 51.961],
    x: 446,
    y: 124,
    highlightVerticals: 'Basmati, Spices, Pooja Kits & Apparel',
  },
  {
    id: 'newyork',
    hub: 'New York / Savannah',
    country: 'United States',
    transitDays: '28–36 days sea',
    incoterms: 'FOB · CIF · DDP',
    standard: 'US-FDA Prior Notice & Bioterrorism',
    portType: 'Trans-Ocean Express',
    lngLat: [-74.006, 40.712],
    x: 236,
    y: 162,
    highlightVerticals: 'FMCG Consolidation, Decor, Leather & Spices',
  },
  {
    id: 'singapore',
    hub: 'Singapore / ASEAN',
    country: 'SE Asia & East Asia',
    transitDays: '7–12 days sea',
    incoterms: 'FOB · CFR',
    standard: 'ASEAN FTA / Two-Way Import Hub',
    portType: 'Bi-Directional Corridor',
    lngLat: [103.819, 1.352],
    x: 726,
    y: 292,
    highlightVerticals: 'Polymers, LED Electronics (Import) & Agro',
  },
  {
    id: 'sydney',
    hub: 'Sydney / Melbourne',
    country: 'Australia',
    transitDays: '18–24 days sea',
    incoterms: 'CIF · DDP',
    standard: 'DAFF Biosecurity & Fumigation',
    portType: 'Mainline Vessel',
    lngLat: [151.209, -33.868],
    x: 826,
    y: 378,
    highlightVerticals: 'Basmati, Ethnic Staples, Textiles & Decor',
  },
  {
    id: 'durban',
    hub: 'Durban',
    country: 'South Africa',
    transitDays: '14–18 days sea',
    incoterms: 'CIF · CFR',
    standard: 'SABS & Phytosanitary Cert.',
    portType: 'Southern Africa Express',
    lngLat: [31.021, -29.858],
    x: 528,
    y: 342,
    highlightVerticals: 'Non-Basmati Rice, Textiles, Auto Spares',
  },
  {
    id: 'vancouver',
    hub: 'Vancouver',
    country: 'Canada',
    transitDays: '26–34 days sea',
    incoterms: 'CIF · DDP',
    standard: 'CFIA Safe Food for Canadians',
    portType: 'Trans-Pacific Route',
    lngLat: [-123.12, 49.282],
    x: 152,
    y: 120,
    highlightVerticals: 'Diaspora FMCG, Spices, Pooja & Handicrafts',
  },
];

export const CERTIFICATIONS = [
  { code: 'DGFT · IEC', name: 'Import-Export Code', detail: 'Licensed two-way Indian trade entity' },
  { code: 'APEDA', name: 'Agro Export Council', detail: 'Verified Basmati, staples & organic produce' },
  { code: 'SPICES BOARD', name: 'Spice Quality Seal', detail: 'Whole spices, blends & oleoresin grading' },
  { code: 'FSSAI', name: 'Food Safety License', detail: 'Central export food handling compliance' },
  { code: 'AEO', name: 'Authorized Operator', detail: 'Priority customs clearance & trust lane' },
  { code: 'SGS / LAB', name: 'Pre-Shipment Audit', detail: 'MRL, aflatoxin, CMM & MFI testing per lot' },
];

export const MARQUEE_ITEMS = [
  '1121 Basmati Rice',
  'Whole Spices & Oleoresins',
  'Single B/L Consolidation',
  'Organic Textiles & OEM',
  'Hammered Brass & Decor',
  'Full-Grain Leather',
  'CNC & Auto Components',
  'Ayurvedic & Pharma Extracts',
  'Polymers & Electronics Import',
  'US-FDA · EU · GCC Compliant',
];

export function formatMoney(usdAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const value = usdAmount * cfg.rate;
  const formatted = value.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US', {
    maximumFractionDigits: value >= 100 ? 0 : 2,
    minimumFractionDigits: value < 100 && !Number.isInteger(value) ? 2 : 0,
  });
  return `${cfg.symbol}${formatted}`;
}

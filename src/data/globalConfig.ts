export type LanguageCode = 'en' | 'es' | 'fr' | 'hi' | 'pt' | 'ja';
export type UnitSystem = 'metric' | 'imperial';

export interface GlobalRegion {
  id: string;
  label: string;
  shortCode: string;
  basinTitle: string;
  loraBand: string;
  dialCode: string;
  phonePlaceholder: string;
  emergencyNumber: string;
  dispatchHotline: string;
  defaultUnit: UnitSystem;
  currencySymbol: string;
  pilotNodeCost: string;
  locale: string;
  zonesOverride: Record<
    string,
    {
      name: string;
      shortLabel: string;
      shelter: string;
      route: string;
    }
  >;
}

export const LANGUAGES: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'es', label: 'Español', native: 'ES' },
  { code: 'fr', label: 'Français', native: 'FR' },
  { code: 'hi', label: 'हिन्दी', native: 'HI' },
  { code: 'pt', label: 'Português', native: 'PT' },
  { code: 'ja', label: '日本語', native: 'JA' },
];

export const DIAL_CODES: { code: string; country: string }[] = [
  { code: '+1', country: 'US / CA' },
  { code: '+44', country: 'UK' },
  { code: '+33', country: 'FR / EU' },
  { code: '+49', country: 'DE' },
  { code: '+91', country: 'IN' },
  { code: '+55', country: 'BR' },
  { code: '+52', country: 'MX' },
  { code: '+81', country: 'JP' },
  { code: '+62', country: 'ID' },
  { code: '+63', country: 'PH' },
  { code: '+254', country: 'KE' },
  { code: '+234', country: 'NG' },
  { code: '+61', country: 'AU' },
];

export const GLOBAL_REGIONS: GlobalRegion[] = [
  {
    id: 'global-eu',
    label: 'Europe · EU868',
    shortCode: 'EU868',
    basinTitle: 'Rhine–Danube Corridor',
    loraBand: '868 MHz (EU868)',
    dialCode: '+33',
    phonePlaceholder: '6 12 34 56 78',
    emergencyNumber: '112 (EU Emergency)',
    dispatchHotline: '+800-TECH-112',
    defaultUnit: 'metric',
    currencySymbol: '€',
    pilotNodeCost: '€50 / node',
    locale: 'en-GB',
    zonesOverride: {
      'zone-01': {
        name: 'Upper Alpine Gorge',
        shortLabel: 'ALPINE GORGE',
        shelter: 'Oberland Civic Hall',
        route: 'Alpine Ridge Rd -> Highway B12 North',
      },
      'zone-02': {
        name: 'Rhine Bridge Sector',
        shortLabel: 'BRIDGE SECTOR',
        shelter: 'Rheinblick High School',
        route: 'Nordbrücke Overpass -> Crest Blvd',
      },
      'zone-03': {
        name: 'East Dike Embankment',
        shortLabel: 'EAST DIKE',
        shelter: 'St. Martin Elevated Campus',
        route: 'Dike Access East -> Hilltop Terrace',
      },
      'zone-04': {
        name: 'Lower Valley Basin B',
        shortLabel: 'VALLEY BASIN B',
        shelter: 'Danube Arena Shelter (+24m)',
        route: 'Riverbank Way -> North Overpass -> Arena Hill',
      },
      'zone-05': {
        name: 'Old Port Lowlands',
        shortLabel: 'OLD PORT FLATS',
        shelter: 'Harbor Heights Terminal',
        route: 'Quay North Stairway -> Ridge Ave',
      },
      'zone-06': {
        name: 'Highland Command Ridge',
        shortLabel: 'COMMAND RIDGE',
        shelter: 'Regional Civil Protection Hub',
        route: 'All highland corridors open for evacuees',
      },
    },
  },
  {
    id: 'global-na',
    label: 'Americas · US915',
    shortCode: 'US915',
    basinTitle: 'Mississippi & Gulf Basin',
    loraBand: '915 MHz (US915)',
    dialCode: '+1',
    phonePlaceholder: '(555) 284-9104',
    emergencyNumber: '911 (Emergency)',
    dispatchHotline: '+1-800-TECH-99',
    defaultUnit: 'imperial',
    currencySymbol: '$',
    pilotNodeCost: '$55 / node',
    locale: 'en-US',
    zonesOverride: {
      'zone-01': {
        name: 'Upper Gorge Tributary',
        shortLabel: 'UPPER GORGE',
        shelter: 'Timberline Community Hall',
        route: 'N. Ridge Trail -> Route 9 Northbound',
      },
      'zone-02': {
        name: 'Bridge Corridor',
        shortLabel: 'BRIDGE CORRIDOR',
        shelter: 'Northside High School Gym',
        route: 'Crossway Overpass -> Civic Hill Blvd',
      },
      'zone-03': {
        name: 'East Levee Embankment',
        shortLabel: 'EAST LEVEE',
        shelter: 'St. Jude Elevated Campus',
        route: 'Oakridge Terrace -> East Crest Park',
      },
      'zone-04': {
        name: 'River Basin B',
        shortLabel: 'RIVER BASIN B',
        shelter: 'Westview Civic Arena (+78ft)',
        route: 'Maple St -> North Overpass -> Westview Hill',
      },
      'zone-05': {
        name: 'Old Harbor Flats',
        shortLabel: 'OLD HARBOR FLATS',
        shelter: 'Harbor Heights Ferry Terminal',
        route: 'Beacon Ave -> Harbor Stairway North',
      },
      'zone-06': {
        name: 'Ridge Shelter District',
        shortLabel: 'RIDGE SHELTER',
        shelter: 'Regional Command & Medical Hub',
        route: 'All corridors open for incoming evacuees',
      },
    },
  },
  {
    id: 'global-in',
    label: 'South Asia · IN865',
    shortCode: 'IN865',
    basinTitle: 'Brahmaputra & Himalayan Foothills',
    loraBand: '865–867 MHz (IN865)',
    dialCode: '+91',
    phonePlaceholder: '98765 43210',
    emergencyNumber: '112 / 108 (NDMA)',
    dispatchHotline: '+91-1800-TECH-112',
    defaultUnit: 'metric',
    currencySymbol: '₹',
    pilotNodeCost: '₹4,500 / node',
    locale: 'en-IN',
    zonesOverride: {
      'zone-01': {
        name: 'Upper Catchment Gorge',
        shortLabel: 'UPPER CATCHMENT',
        shelter: 'Hillside Panchayat Bhawan',
        route: 'Upper Ridge Marg -> NH-27 High Ground',
      },
      'zone-02': {
        name: 'Barrage & Bridge Sector',
        shortLabel: 'BRIDGE SECTOR',
        shelter: 'District Relief School Campus',
        route: 'Bypass Flyover -> Civil Lines Hill',
      },
      'zone-03': {
        name: 'East Embankment Bund',
        shortLabel: 'EAST BUND',
        shelter: 'Elevated Community Cyclone Shelter',
        route: 'Bund Access Rd -> East Crest Relief Camp',
      },
      'zone-04': {
        name: 'Lower Floodplain Basin B',
        shortLabel: 'FLOODPLAIN B',
        shelter: 'Central Relief Stadium (+24m)',
        route: 'Station Rd -> North Flyover -> Ridge Relief Hub',
      },
      'zone-05': {
        name: 'Riverside Ghat Flats',
        shortLabel: 'GHAT LOWLANDS',
        shelter: 'Ferry Point Elevated Deck',
        route: 'Ghat Stairway -> North Embankment Rd',
      },
      'zone-06': {
        name: 'Ridge Rescue Command',
        shortLabel: 'RESCUE COMMAND',
        shelter: '110 dB Siren & Medical Relief Hub',
        route: 'All highland evacuation routes clear',
      },
    },
  },
  {
    id: 'global-ap',
    label: 'Asia-Pacific · AS923',
    shortCode: 'AS923',
    basinTitle: 'Mekong & Archipelago Delta',
    loraBand: '923 MHz (AS923)',
    dialCode: '+81',
    phonePlaceholder: '90 1234 5678',
    emergencyNumber: '119 / 112 (Disaster)',
    dispatchHotline: '+81-800-TECH-119',
    defaultUnit: 'metric',
    currencySymbol: '$',
    pilotNodeCost: '$55 / node',
    locale: 'en-US',
    zonesOverride: {
      'zone-01': {
        name: 'Northern Mountain Weir',
        shortLabel: 'MOUNTAIN WEIR',
        shelter: 'Highland Community Center',
        route: 'North Terrace Rd -> Route 4 Overpass',
      },
      'zone-02': {
        name: 'Metro Canal Corridor',
        shortLabel: 'CANAL CORRIDOR',
        shelter: 'Prefectural Evacuation Gym',
        route: 'Skybridge Ramp -> East Terrace',
      },
      'zone-03': {
        name: 'East Delta Levee',
        shortLabel: 'EAST DELTA',
        shelter: 'Coastal Resilience Tower',
        route: 'Levee Spine Rd -> Highland Park',
      },
      'zone-04': {
        name: 'Central Delta Basin B',
        shortLabel: 'DELTA BASIN B',
        shelter: 'Civic Evacuation Deck (+24m)',
        route: 'Canal Bridge -> North Elevated Expressway',
      },
      'zone-05': {
        name: 'Bayfront Harbor Ward',
        shortLabel: 'HARBOR WARD',
        shelter: 'Seawall Terminal Deck',
        route: 'Pier Skywalk -> Harbor Ridge',
      },
      'zone-06': {
        name: 'Upland Shelter District',
        shortLabel: 'UPLAND SHELTER',
        shelter: 'Regional Disaster Command',
        route: 'All upland corridors open for evacuees',
      },
    },
  },
  {
    id: 'global-latam',
    label: 'Latin America · AU915',
    shortCode: 'AU915',
    basinTitle: 'Paraná & Andean Valley',
    loraBand: '915 MHz (AU915)',
    dialCode: '+55',
    phonePlaceholder: '11 98765 4321',
    emergencyNumber: '193 / 911 (Civil Def.)',
    dispatchHotline: '+55-800-TECH-193',
    defaultUnit: 'metric',
    currencySymbol: '$',
    pilotNodeCost: '$55 / node',
    locale: 'en-US',
    zonesOverride: {
      'zone-01': {
        name: 'Upper Valley Tributary',
        shortLabel: 'UPPER VALLEY',
        shelter: 'Mirador Community Hall',
        route: 'Av. Sierra Norte -> Ruta 9',
      },
      'zone-02': {
        name: 'Central Bridge Sector',
        shortLabel: 'BRIDGE SECTOR',
        shelter: 'Polideportivo Municipal',
        route: 'Puente Alto -> Bulevar Cumbre',
      },
      'zone-03': {
        name: 'East Riverbank Dike',
        shortLabel: 'EAST BANK',
        shelter: 'Centro Cívico Elevado',
        route: 'Calle Roble -> Parque Alto',
      },
      'zone-04': {
        name: 'Lower Basin B',
        shortLabel: 'BASIN B',
        shelter: 'Estadio Central (+24m)',
        route: 'Av. Central -> Viaducto Norte',
      },
      'zone-05': {
        name: 'Old Port Lowlands',
        shortLabel: 'OLD PORT',
        shelter: 'Terminal Fluvial Alta',
        route: 'Escalinata Puerto -> Loma Norte',
      },
      'zone-06': {
        name: 'Sierra Shelter Ridge',
        shortLabel: 'SIERRA RIDGE',
        shelter: 'Base Defensa Civil',
        route: 'All ridge access corridors open',
      },
    },
  },
  {
    id: 'global-af',
    label: 'Africa · EU868',
    shortCode: 'AF-868',
    basinTitle: 'Nile–Zambezi Basin',
    loraBand: '868 MHz (ITU Region 1)',
    dialCode: '+254',
    phonePlaceholder: '712 345 678',
    emergencyNumber: '999 / 112 (Rescue)',
    dispatchHotline: '+254-800-TECH-112',
    defaultUnit: 'metric',
    currencySymbol: '$',
    pilotNodeCost: '$55 / node',
    locale: 'en-GB',
    zonesOverride: {
      'zone-01': {
        name: 'Upper Escarpment Gorge',
        shortLabel: 'UPPER GORGE',
        shelter: 'Highland Community Center',
        route: 'Escarpment Rd -> North Ridge Hwy',
      },
      'zone-02': {
        name: 'Crossing Bridge Corridor',
        shortLabel: 'BRIDGE CORRIDOR',
        shelter: 'Regional Secondary School',
        route: 'Overpass Causeway -> Civic Hill',
      },
      'zone-03': {
        name: 'East Floodbank',
        shortLabel: 'EAST BANK',
        shelter: 'Elevated Health & Relief Post',
        route: 'Terrace Track -> East Ridge Camp',
      },
      'zone-04': {
        name: 'Lower Delta Basin B',
        shortLabel: 'BASIN B',
        shelter: 'County Relief Stadium (+24m)',
        route: 'River Road -> North Causeway -> Hill Hub',
      },
      'zone-05': {
        name: 'Lakeside & Port Flats',
        shortLabel: 'PORT FLATS',
        shelter: 'Port Heights Ferry Deck',
        route: 'Harbor Steps -> Beacon Terrace',
      },
      'zone-06': {
        name: 'Plateau Command Ridge',
        shortLabel: 'COMMAND RIDGE',
        shelter: 'National Disaster Relay Hub',
        route: 'All upland corridors clear',
      },
    },
  },
];

export interface TranslationBundle {
  navMesh: string;
  navGuide: string;
  navMap: string;
  navAlerts: string;
  ctaGetAlerts: string;
  heroBadge: string;
  heroTitleA: string;
  heroTitleB: string;
  heroSubtitle: string;
  heroBtnRegister: string;
  heroBtnSimulate: string;
  heroStats: string;
  kpiHeading: string;
  kpiSub: string;
  kpi1Label: string;
  kpi2Label: string;
  kpi3Label: string;
  watchRouting: string;
  simHeading: string;
  simBadge: string;
  scenariosHeading: string;
  mapHeading: string;
  guideHeading1: string;
  guideHeading2: string;
  alertsHeading: string;
  alertsSub: string;
  activateBtn: string;
  testPhoneBtn: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    navMesh: 'LIVE MESH',
    navGuide: 'FLOOD GUIDE',
    navMap: 'RISK MAP',
    navAlerts: 'MOBILE ALERTS',
    ctaGetAlerts: 'Get Mobile Alerts',
    heroBadge: 'GLOBAL BIO-INSPIRED SENSOR MESH · ZERO-GRID RESILIENT',
    heroTitleA: 'Autonomous Flood Warnings.',
    heroTitleB: 'Even When Networks Fall.',
    heroSubtitle:
      'Modeled on ant-colony and slime-mold routing, TECH PLUS deploys a self-healing mesh of solar AI sensor nodes that dynamically reroute around dead towers—delivering pre-flood alerts directly to residents’ phones and 110 dB community sirens worldwide.',
    heroBtnRegister: 'Register Phone for Alerts',
    heroBtnSimulate: 'Simulate Network Blackout',
    heroStats: '2,400+ active solar nodes · 18 countries · 1.2M+ residents protected',
    kpiHeading: 'Before It’s Too Late',
    kpiSub: 'GLOBAL RESILIENCE METRICS',
    kpi1Label: 'Uptime during total cellular & power grid collapse',
    kpi2Label: 'Autonomous mesh rerouting & mobile warning dispatch',
    kpi3Label: 'Localized offline rescue signaling coverage',
    watchRouting: 'Watch How Swarm Routing Works',
    simHeading: 'Bio-Inspired Self-Healing Mesh Simulator',
    simBadge: 'INTERACTIVE SELF-HEALING SANDBOX',
    scenariosHeading: 'Bio-Inspired Nodes & Flood Scenarios',
    mapHeading: 'Live Global Basin Flood Monitor',
    guideHeading1: 'WHAT CAN WE DO?',
    guideHeading2: 'FLOOD PREVENTION & EARLY ACTION',
    alertsHeading: 'Get Geo-Targeted Alerts Before Floodwaters Arrive',
    alertsSub:
      'Enroll any international mobile number for automated SMS, Push, and offline mesh-relay alerts—and test the warning live on screen.',
    activateBtn: 'Activate Early Warnings',
    testPhoneBtn: 'Test Pre-Flood Phone Alert',
  },
  es: {
    navMesh: 'RED EN VIVO',
    navGuide: 'GUÍA',
    navMap: 'MAPA RIESGO',
    navAlerts: 'ALERTAS',
    ctaGetAlerts: 'Recibir Alertas',
    heroBadge: 'RED GLOBAL BIOINSPIRADA · RESILIENTE SIN ENERGÍA',
    heroTitleA: 'Alertas Autónomas de Inundación.',
    heroTitleB: 'Incluso Cuando Caen las Redes.',
    heroSubtitle:
      'Inspirado en colonias de hormigas y moho mucilaginoso, TECH PLUS despliega sensores solares con IA que forman una malla autocurativa—enviando alertas tempranas a teléfonos y sirenas de 110 dB en todo el mundo sin internet.',
    heroBtnRegister: 'Registrar Teléfono',
    heroBtnSimulate: 'Simular Apagón de Red',
    heroStats: '2,400+ nodos solares activos · 18 países · 1.2M+ protegidos',
    kpiHeading: 'Antes de Que Sea Demasiado Tarde',
    kpiSub: 'MÉTRICAS DE RESILIENCIA GLOBAL',
    kpi1Label: 'Disponibilidad durante colapso eléctrico y celular',
    kpi2Label: 'Reenrutamiento autónomo de malla y despacho móvil',
    kpi3Label: 'Cobertura local de rescate sin conexión',
    watchRouting: 'Ver Cómo Funciona el Enrutamiento',
    simHeading: 'Simulador de Malla Autocurativa Bioinspirada',
    simBadge: 'ENTORNO INTERACTIVO EN VIVO',
    scenariosHeading: 'Nodos Bioinspirados y Escenarios de Riesgo',
    mapHeading: 'Monitor Global de Cuencas en Tiempo Real',
    guideHeading1: '¿QUÉ PODEMOS HACER?',
    guideHeading2: 'PREVENCIÓN Y ACCIÓN TEMPRANA',
    alertsHeading: 'Recibe Alertas Geolocalizadas Antes del Agua',
    alertsSub:
      'Registra cualquier número móvil internacional para alertas por SMS, Push y malla sin conexión—y pruébalo en pantalla.',
    activateBtn: 'Activar Alertas Tempranas',
    testPhoneBtn: 'Probar Alerta en Teléfono',
  },
  fr: {
    navMesh: 'RÉSEAU MESH',
    navGuide: 'GUIDE CRUE',
    navMap: 'CARTE RISQUE',
    navAlerts: 'ALERTES',
    ctaGetAlerts: 'Alertes Mobiles',
    heroBadge: 'RÉSEAU MONDIAL BIO-INSPIRÉ · AUTONOME HORS RÉSEAU',
    heroTitleA: 'Alertes Crue Autonomes.',
    heroTitleB: 'Même Sans Réseau Télécom.',
    heroSubtitle:
      'Inspiré par les fourmis et le blob, TECH PLUS déploie des capteurs solaires IA en réseau maillé auto-réparateur—diffusant les alertes vers les téléphones et sirènes 110 dB même lors d’une panne totale.',
    heroBtnRegister: 'Inscrire un Mobile',
    heroBtnSimulate: 'Simuler Coupure Réseau',
    heroStats: '2 400+ balises solaires · 18 pays · 1,2M+ habitants protégés',
    kpiHeading: 'Avant Qu’il Ne Soit Trop Tard',
    kpiSub: 'INDICES DE RÉSILIENCE MONDIAUX',
    kpi1Label: 'Disponibilité lors d’une panne électrique et cellulaire',
    kpi2Label: 'Reroutage autonome et envoi d’alerte mobile',
    kpi3Label: 'Couverture locale de secours hors ligne',
    watchRouting: 'Voir le Routage en Essaim',
    simHeading: 'Simulateur de Réseau Maillé Auto-Réparateur',
    simBadge: 'BAC À SABLE INTERACTIF',
    scenariosHeading: 'Capteurs Bio-Inspirés & Scénarios',
    mapHeading: 'Moniteur Mondial des Bassins en Direct',
    guideHeading1: 'QUE POUVONS-NOUS FAIRE ?',
    guideHeading2: 'PRÉVENTION & ACTION PRÉCOCE',
    alertsHeading: 'Alertes Géociblées Avant la Montée des Eaux',
    alertsSub:
      'Inscrivez tout numéro mobile international pour recevoir SMS, Push et relais hors ligne—et testez l’aperçu en direct.',
    activateBtn: 'Activer les Alertes',
    testPhoneBtn: 'Tester l’Alerte Mobile',
  },
  hi: {
    navMesh: 'लाइव मेश',
    navGuide: 'बाढ़ गाइड',
    navMap: 'जोखिम मानचित्र',
    navAlerts: 'मोबाइल अलर्ट',
    ctaGetAlerts: 'मोबाइल अलर्ट पाएं',
    heroBadge: 'वैश्विक जैव-प्रेरित सेंसर मेश · शून्य-ग्रिड सुरक्षित',
    heroTitleA: 'स्वायत्त बाढ़ चेतावनी।',
    heroTitleB: 'जब नेटवर्क पूरी तरह ठप हो तब भी।',
    heroSubtitle:
      'चींटी-कॉलोनी और स्लाइम-मोल्ड रूटिंग पर आधारित TECH PLUS सोलर AI सेंसरों का सेल्फ-हीलिंग मेश नेटवर्क बनाता है—जो बिना बिजली और टावर के भी फोन और 110 dB सायरन तक पूर्व-चेतावनी पहुंचाता है।',
    heroBtnRegister: 'अलर्ट के लिए फ़ोन जोड़ें',
    heroBtnSimulate: 'नेटवर्क ब्लैकआउट टेस्ट करें',
    heroStats: '2,400+ सक्रिय सोलर नोड्स · 18 देश · 12 लाख+ नागरिक सुरक्षित',
    kpiHeading: 'देर होने से पहले चेतावनी',
    kpiSub: 'वैश्विक विश्वसनीयता मानक',
    kpi1Label: 'कुल बिजली और मोबाइल नेटवर्क ठप होने पर अपटाइम',
    kpi2Label: 'स्वचालित मेश री-रूटिंग और अलर्ट प्रेषण',
    kpi3Label: 'स्थानीय ऑफ़लाइन बचाव सिग्नल कवरेज',
    watchRouting: 'स्वार्म रूटिंग कैसे काम करती है देखें',
    simHeading: 'जैव-प्रेरित सेल्फ-हीलिंग मेश सिम्युलेटर',
    simBadge: 'इंटरैक्टिव मेश सैंडबॉक्स',
    scenariosHeading: 'जैव-प्रेरित नोड्स और बाढ़ परिदृश्य',
    mapHeading: 'लाइव वैश्विक बेसिन बाढ़ मॉनिटर',
    guideHeading1: 'हम क्या कर सकते हैं?',
    guideHeading2: 'बाढ़ रोकथाम और त्वरित कार्रवाई',
    alertsHeading: 'पानी आने से पहले सटीक मोबाइल चेतावनी पाएं',
    alertsSub:
      'किसी भी अंतर्राष्ट्रीय मोबाइल नंबर को SMS, Push और ऑफ़लाइन मेश-रिले के लिए पंजीकृत करें।',
    activateBtn: 'पूर्व चेतावनी सक्रिय करें',
    testPhoneBtn: 'फ़ोन पर लाइव अलर्ट टेस्ट करें',
  },
  pt: {
    navMesh: 'MALHA AO VIVO',
    navGuide: 'GUIA',
    navMap: 'MAPA DE RISCO',
    navAlerts: 'ALERTAS',
    ctaGetAlerts: 'Receber Alertas',
    heroBadge: 'REDE GLOBAL BIOINSPIRADA · RESILIENTE SEM ENERGIA',
    heroTitleA: 'Alertas Autônomos de Enchente.',
    heroTitleB: 'Mesmo Quando as Redes Caem.',
    heroSubtitle:
      'Inspirado em colônias de formigas e fungos, o TECH PLUS opera uma malha autocurativa de sensores solares com IA—entregando avisos antecipados em celulares e sirenes de 110 dB globalmente sem internet.',
    heroBtnRegister: 'Cadastrar Celular',
    heroBtnSimulate: 'Simular Apagão de Rede',
    heroStats: '2.400+ nós solares ativos · 18 países · 1,2M+ protegidos',
    kpiHeading: 'Antes Que Seja Tarde Demais',
    kpiSub: 'MÉTRICAS GLOBAIS DE RESILIÊNCIA',
    kpi1Label: 'Disponibilidade durante colapso elétrico e celular',
    kpi2Label: 'Roteamento autônomo e envio de alerta móvel',
    kpi3Label: 'Cobertura local de resgate offline',
    watchRouting: 'Veja Como Funciona o Roteamento',
    simHeading: 'Simulador de Malha Autocurativa Bioinspirada',
    simBadge: 'SANDBOX INTERATIVO AO VIVO',
    scenariosHeading: 'Sensores Bioinspirados e Cenários',
    mapHeading: 'Monitor Global de Bacias em Tempo Real',
    guideHeading1: 'O QUE PODEMOS FAZER?',
    guideHeading2: 'PREVENÇÃO E AÇÃO ANTECIPADA',
    alertsHeading: 'Alertas Geolocalizados Antes da Água Chegar',
    alertsSub:
      'Cadastre qualquer número internacional para receber SMS, Push e malha offline—e teste no simulador.',
    activateBtn: 'Ativar Alertas Antecipados',
    testPhoneBtn: 'Testar Alerta no Celular',
  },
  ja: {
    navMesh: 'ライブメッシュ',
    navGuide: '防災ガイド',
    navMap: 'リスクマップ',
    navAlerts: 'モバイル警報',
    ctaGetAlerts: '警報を登録',
    heroBadge: 'グローバル自律型センサーメッシュ · インフラ断絶対応',
    heroTitleA: '自律型 洪水早期警報。',
    heroTitleB: '通信網が遮断されても。',
    heroSubtitle:
      'アリや粘菌の経路探索に着想を得たTECH PLUSは、太陽光AIセンサーによる自己修復メッシュ網を構築。停電・基地局停止時でも世界の住民のスマホと110 dBサイレンへ事前警報を届けます。',
    heroBtnRegister: '携帯電話を登録',
    heroBtnSimulate: '通信遮断をシミュレート',
    heroStats: '2,400+ ソーラーノード稼働 · 18カ国 · 120万人以上を保護',
    kpiHeading: '手遅れになる前に',
    kpiSub: 'グローバル耐災害メトリクス',
    kpi1Label: '電力・携帯網の完全停止時の稼働率',
    kpi2Label: '自律メッシュ迂回とモバイル警報配信',
    kpi3Label: 'オフライン局地救助シグナル網羅率',
    watchRouting: '群知能ルーティングの仕組みを見る',
    simHeading: '自己修復型バイオメッシュ・シミュレーター',
    simBadge: 'インタラクティブ検証環境',
    scenariosHeading: 'バイオ着想ノードと洪水シナリオ',
    mapHeading: 'グローバル流域リアルタイム洪水モニター',
    guideHeading1: '今できる避難行動',
    guideHeading2: '洪水予防と早期アクション',
    alertsHeading: '浸水前にエリア別の事前警報を受信',
    alertsSub:
      '世界中の携帯番号を登録してSMS・プッシュ・オフラインメッシュ警報を受信し、画面でテストできます。',
    activateBtn: '早期警報を有効化',
    testPhoneBtn: '事前警報をテスト送信',
  },
};

export function formatElevation(meters: number, unit: UnitSystem, signed = true): string {
  const val = unit === 'imperial' ? meters * 3.28084 : meters;
  const suffix = unit === 'imperial' ? 'ft' : 'm';
  const sign = signed && val > 0 ? '+' : '';
  return `${sign}${val.toFixed(1)}${suffix}`;
}

export function formatSpeed(mps: number, unit: UnitSystem): string {
  const val = unit === 'imperial' ? mps * 3.28084 : mps;
  const suffix = unit === 'imperial' ? 'ft/s' : 'm/s';
  return `${val.toFixed(2)} ${suffix}`;
}

export function formatDistance(km: number, unit: UnitSystem): string {
  const val = unit === 'imperial' ? km * 0.621371 : km;
  const suffix = unit === 'imperial' ? 'mi' : 'km';
  return `${val.toFixed(1)} ${suffix}`;
}

export function formatRainfall(mmHr: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${(mmHr * 0.0393701).toFixed(2)} in/h`;
  }
  return `${Math.round(mmHr)} mm/h`;
}

export function formatDepthCm(cm: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${(cm * 0.393701).toFixed(0)} in`;
  }
  return `${cm} cm`;
}

export function localizeMetricText(text: string, unit: UnitSystem): string {
  if (unit === 'metric') return text;
  return text.replace(/([+-]?)(\d+(?:\.\d+)?)m\b/g, (_match, sign: string, numStr: string) => {
    const val = parseFloat(numStr) * 3.28084;
    const formatted = Number.isInteger(parseFloat(numStr)) && parseFloat(numStr) >= 10
      ? Math.round(val).toString()
      : val.toFixed(1);
    return `${sign}${formatted}ft`;
  });
}

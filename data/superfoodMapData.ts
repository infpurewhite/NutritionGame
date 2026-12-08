export type EcologicalBiome = 'todos' | 'altiplano' | 'valles' | 'yungas' | 'amazonia';

export interface BiomeDefinition {
  id: EcologicalBiome;
  title: string;
  subtitle: string;
  altitudeRange: string;
  colorName: string;
  badgeBg: string;
  borderClass: string;
  textColor: string;
  accentHex: string;
  terrainGradient: string;
  icon: string;
  overview: string;
  climateAndSoil: string;
  physiologicalRole: string;
  keyDepartments: string[];
}

export type ExplorationZoneId = 'altiplano' | 'valles' | 'yungas' | 'amazonia';

export interface ExplorationZone {
  id: ExplorationZoneId;
  name: string;
  shortName: string;
  subtitle: string;
  altitudeRange: string;
  colorName: string;
  badgeBg: string;
  borderClass: string;
  textColor: string;
  accentHex: string;
  icon: string;
  centerCoords: { x: number; y: number };
  viewBox: { x: number; y: number; w: number; h: number };
  superfoodIds: string[];
  overview: string;
  keyDepartments: string[];
  routeTitle: string;
}

export const BOLIVIA_EXPLORATION_ZONES: Record<ExplorationZoneId, ExplorationZone> = {
  altiplano: {
    id: 'altiplano',
    name: 'Altiplano & Salares Ancestrales',
    shortName: 'Altiplano',
    subtitle: 'Meseta Andina, Salares & Cordillera Real',
    altitudeRange: '3.600 - 4.500 msnm',
    colorName: 'amber',
    badgeBg: 'bg-amber-500/20',
    borderClass: 'border-amber-500/50',
    textColor: 'text-amber-300',
    accentHex: '#f59e0b',
    icon: '🏔️',
    centerCoords: { x: 235, y: 430 },
    viewBox: { x: 120, y: 220, w: 230, h: 420 },
    superfoodIds: [
      'muna_khoa',
      'canahua',
      'papa_huaycha',
      'chuno_tunta',
      'oca_andina',
      'quinua_real',
      'maca_andina',
    ],
    overview: 'Tierras altas que desafían el congelamiento nocturno a -15°C, suelos volcánicos y radiación solar extrema.',
    keyDepartments: ['La Paz', 'Oruro', 'Potosí'],
    routeTitle: 'Ruta del Tata Inti y los Salares',
  },
  valles: {
    id: 'valles',
    name: 'Valles Interandinos & Cañones',
    shortName: 'Valles',
    subtitle: 'Quebradas Fértiles & Climas Templados',
    altitudeRange: '1.800 - 3.200 msnm',
    colorName: 'emerald',
    badgeBg: 'bg-emerald-500/20',
    borderClass: 'border-emerald-500/50',
    textColor: 'text-emerald-300',
    accentHex: '#10b981',
    icon: '🌱',
    centerCoords: { x: 375, y: 440 },
    viewBox: { x: 280, y: 340, w: 190, h: 230 },
    superfoodIds: [
      'tarwi_chocho',
      'wakataya_huacatay',
      'aji_nativo_padilla',
      'amaranto_kiwicha',
    ],
    overview: 'Cuencas aluviales con máxima densidad proteica vegetal, leguminosas ancestrales y granos dorados.',
    keyDepartments: ['Cochabamba', 'Chuquisaca', 'Tarija'],
    routeTitle: 'Sendero de las Quebradas Doradas',
  },
  yungas: {
    id: 'yungas',
    name: 'Yungas & Ceja de Selva',
    shortName: 'Yungas',
    subtitle: 'Bosques Nublados & Vertientes Andinas',
    altitudeRange: '800 - 2.500 msnm',
    colorName: 'sky',
    badgeBg: 'bg-sky-500/20',
    borderClass: 'border-sky-500/50',
    textColor: 'text-sky-300',
    accentHex: '#0284c7',
    icon: '🍃',
    centerCoords: { x: 320, y: 285 },
    viewBox: { x: 230, y: 190, w: 200, h: 180 },
    superfoodIds: [
      'copoazu_amazonico',
      'yacon_boliviano',
      'chirimoya_valle',
      'tumbo_andino',
    ],
    overview: 'Laderas de niebla constante donde nacen las frutas más bioactivas y raíces prebióticas sin calorías.',
    keyDepartments: ['La Paz (Nor y Sud Yungas)', 'Cochabamba (Chapare)'],
    routeTitle: 'Travesía de la Niebla Subtropical',
  },
  amazonia: {
    id: 'amazonia',
    name: 'Amazonía & Tierras Bajas',
    shortName: 'Tierras Bajas',
    subtitle: 'Llanos Orientales, Chiquitanía & Selva Virgen',
    altitudeRange: '150 - 1.200 msnm',
    colorName: 'rose',
    badgeBg: 'bg-rose-500/20',
    borderClass: 'border-rose-500/50',
    textColor: 'text-rose-300',
    accentHex: '#f43f5e',
    icon: '🌿',
    centerCoords: { x: 420, y: 310 },
    viewBox: { x: 220, y: 100, w: 360, h: 480 },
    superfoodIds: [
      'castana_amazonica',
      'camu_camu_boliviano',
      'achachairu',
      'chia_chiquitana',
      'mani_criollo',
    ],
    overview: 'Inmensidad de bosques y sabanas con récord mundial de selenio orgánico, mega-dosis de vitamina C y omega-3.',
    keyDepartments: ['Pando', 'Beni', 'Santa Cruz'],
    routeTitle: 'Expedición de los Grandes Bosques y Llanos',
  },
};

export interface SuperfoodMapMarker {
  ingredientId: string;
  name: string;
  commonName: string;
  quechuaAymaraName?: string;
  biome: 'altiplano' | 'valles' | 'yungas' | 'amazonia';
  department: string;
  specificLocation: string;
  altitudeMsnm: number;
  altitudeLabel: string;
  coords: { x: number; y: number }; // SVG coordinates within viewBox 0 0 860 800
  keyBenefit: string;
  microclimateSecret: string;
  traditionalPreparation: string;
}

export const BIOME_DEFINITIONS: Record<EcologicalBiome, BiomeDefinition> = {
  todos: {
    id: 'todos',
    title: 'Todos los Pisos Ecológicos',
    subtitle: 'Mosaico Biocultural de Bolivia',
    altitudeRange: '150 - 4.500 msnm',
    colorName: 'amber',
    badgeBg: 'bg-amber-500/10',
    borderClass: 'border-amber-500/40',
    textColor: 'text-amber-300',
    accentHex: '#f59e0b',
    terrainGradient: 'from-amber-950/40 via-stone-900 to-emerald-950/40',
    icon: '🌐',
    overview: 'Bolivia alberga desde las cumbres heladas de la cordillera hasta las selvas tropicales, permitiendo una gradiente de superalimentos única en el planeta.',
    climateAndSoil: 'De heladas extremas a valles templados y bosques nublados de niebla perenne.',
    physiologicalRole: 'Sinergia metabólica integral: energía celular en hipoxia, fibra prebiótica y defensas antioxidantes.',
    keyDepartments: ['La Paz', 'Oruro', 'Potosí', 'Cochabamba', 'Chuquisaca', 'Tarija', 'Beni', 'Pando', 'Santa Cruz'],
  },
  altiplano: {
    id: 'altiplano',
    title: 'Altiplano & Cordillera',
    subtitle: 'Tierras Altas de Puna Andina',
    altitudeRange: '3.600 - 4.500 msnm',
    colorName: 'amber',
    badgeBg: 'bg-amber-500/20',
    borderClass: 'border-amber-500/50',
    textColor: 'text-amber-300',
    accentHex: '#f59e0b',
    terrainGradient: 'from-amber-950/70 via-stone-900 to-stone-950',
    icon: '🏔️',
    overview: 'Meseta andina rodeada por volcanes y nieves perpetuas. Cuna de cultivos que desafían el congelamiento nocturno a -15°C, radiación UV extrema y suelos salinos.',
    climateAndSoil: 'Suelos volcánicos ricos en ceniza y minerales. Heladas recurrentes, aire seco y presión parcial de oxígeno reducida al 60% del nivel del mar.',
    physiologicalRole: 'Estimula la biosíntesis de almidón resistente tipo 3 (RS3), procianidinas foto-protectoras y proteínas ricas en hierro para el transporte de O2 en hipoxia.',
    keyDepartments: ['La Paz (Altiplano Norte)', 'Oruro', 'Potosí (Salar de Uyuni)'],
  },
  valles: {
    id: 'valles',
    title: 'Valles Interandinos',
    subtitle: 'Quebradas Templadas y Riberas Fértiles',
    altitudeRange: '1.800 - 3.200 msnm',
    colorName: 'emerald',
    badgeBg: 'bg-emerald-500/20',
    borderClass: 'border-emerald-500/50',
    textColor: 'text-emerald-300',
    accentHex: '#10b981',
    terrainGradient: 'from-emerald-950/60 via-stone-900 to-amber-950/30',
    icon: '🌱',
    overview: 'El vergel andino. Quebradas y valles abrigados con microclimas estables y tierra fértil regada por ríos de deshielo. Centro milenario de domesticación de leguminosas proteicas y granos dorados.',
    climateAndSoil: 'Suelos aluviales ricos en fósforo y materia orgánica. Clima templado primaveral casi todo el año, con alternancia de sol generoso y brisas andinas.',
    physiologicalRole: 'Máxima densidad proteica vegetal con perfil aminoacídico completo (Tarwi con 44.3% de proteína), ácidos grasos omega-3 y fitoquímicos hipoglucemiantes.',
    keyDepartments: ['Cochabamba', 'Chuquisaca (Sucre / Valles)', 'Tarija', 'Valles de La Paz'],
  },
  yungas: {
    id: 'yungas',
    title: 'Yungas & Ceja de Selva',
    subtitle: 'Laderas Nubladas de Transición Andino-Amazónica',
    altitudeRange: '800 - 2.500 msnm',
    colorName: 'sky',
    badgeBg: 'bg-sky-500/20',
    borderClass: 'border-sky-500/50',
    textColor: 'text-sky-300',
    accentHex: '#0284c7',
    terrainGradient: 'from-sky-950/60 via-stone-900 to-emerald-950/40',
    icon: '🍃',
    overview: 'Caída vertical de los Andes hacia la cuenca amazónica. Bosques de niebla perenne donde la humedad marina de la Amazonía choca contra las montañas, creando un paraíso de frutas y raíces hiperactivas.',
    climateAndSoil: 'Laderas empinadas con humus profundo de selva nublada. Precipitaciones abundantes, niebla constante y temperaturas subtropicales suaves.',
    physiologicalRole: 'Concentración récord de ácido ascórbico (Vitamina C), fructooligosacáridos (FOS) prebióticos no calóricos en raíces y polifenoles bioactivos protectores.',
    keyDepartments: ['Nor Yungas (Coroico, Caranavi)', 'Sud Yungas (Chulumani, Irupana)', 'Yungas de Cochabamba (Chapare)', 'Alto Beni'],
  },
  amazonia: {
    id: 'amazonia',
    title: 'Amazonía & Tierras Bajas',
    subtitle: 'Llanos Orientales, Chiquitanía & Selva Virgen',
    altitudeRange: '150 - 1.200 msnm',
    colorName: 'rose',
    badgeBg: 'bg-rose-500/20',
    borderClass: 'border-rose-500/50',
    textColor: 'text-rose-300',
    accentHex: '#f43f5e',
    terrainGradient: 'from-rose-950/60 via-stone-900 to-emerald-950/40',
    icon: '🌿',
    overview: 'Inmensas llanuras y selvas con suelos ricos en minerales aluviales, hogar de árboles gigantescos y frutos silvestres con concentraciones astronómicas de micronutrientes.',
    climateAndSoil: 'Clima tropical cálido y húmedo, lluvias abundantes estacionales y suelos fértiles de vega y bosque virgen.',
    physiologicalRole: 'Máxima concentración mundial de selenio antioxidante (Castaña), megadosis de vitamina C natural (Camu Camu) y ácidos grasos poliinsaturados omega-3.',
    keyDepartments: ['Pando', 'Beni', 'Santa Cruz', 'Chaco de Chuquisaca y Tarija'],
  },
};

export const INGREDIENT_ID_MAP_ALIASES: Record<string, string> = {
  quinoa_real: 'quinua_real',
  muna_andina: 'muna_khoa',
  kiwicha_amaranto: 'amaranto_kiwicha',
  mani_chiquitano: 'mani_criollo',
  aji_locoto: 'aji_nativo_padilla',
  huacatay: 'wakataya_huacatay',
  chia_chiquitania: 'chia_chiquitana',
  yacon: 'yacon_boliviano',
  tumbo_costeno: 'tumbo_andino',
  chirimoya: 'chirimoya_valle',
  copoazu: 'copoazu_amazonico',
  camu_camu: 'camu_camu_boliviano',
  castana_bolivia: 'castana_amazonica',
};

export const normalizeMapIngredientId = (id: string): string => {
  return INGREDIENT_ID_MAP_ALIASES[id] || id;
};

export const SUPERFOOD_MAP_MARKERS: SuperfoodMapMarker[] = [
  // -------------------------------------------------------------
  // ALTIPLANO & CORDILLERA (7 Alimentos)
  // -------------------------------------------------------------
  {
    ingredientId: 'quinua_real',
    name: 'Quinua Real Ancestral',
    commonName: 'Quinua Real',
    quechuaAymaraName: 'Jiwaña / Kinwa',
    biome: 'altiplano',
    department: 'Oruro y Potosí',
    specificLocation: 'Inter-Salar de Uyuni y Coipasa',
    altitudeMsnm: 3750,
    altitudeLabel: '3.600 - 4.000 msnm',
    coords: { x: 220, y: 490 },
    keyBenefit: 'Proteína completa con 9 aminoácidos esenciales y fósforo para energía mitocondrial en hipoxia.',
    microclimateSecret: 'Crece únicamente en el suelo salino y volcánico que rodea los salares, bajo radiación UV que estimula su saponina protectora.',
    traditionalPreparation: 'Sopa de quinua real, pesque tradicional con queso criollo y quinua graneada con verduras.',
  },
  {
    ingredientId: 'canahua',
    name: 'Cañahua / Kañiwa',
    commonName: 'Cañahua',
    quechuaAymaraName: 'Qañiwa / Cañawa',
    biome: 'altiplano',
    department: 'La Paz y Oruro',
    specificLocation: 'Altiplano Central (Viacha, Aroma, Toledo)',
    altitudeMsnm: 3950,
    altitudeLabel: '3.800 - 4.300 msnm',
    coords: { x: 215, y: 340 },
    keyBenefit: 'Hierro biodisponible (15mg), flavonoides quercetina e isorhamnetina y resistencia a heladas de -10°C.',
    microclimateSecret: 'Grano andino ultrarresistente que sobrevive a las heladas negras altiplánicas donde otros cultivos perecen.',
    traditionalPreparation: 'Pito de cañahua tostada en batán, refresco andino reconstituyente y mazamorra tibia.',
  },
  {
    ingredientId: 'chuno_tunta',
    name: 'Chuño & Tunta Ancestral',
    commonName: 'Chuño y Tunta',
    quechuaAymaraName: 'Ch\'uñu / Tunta',
    biome: 'altiplano',
    department: 'La Paz, Oruro y Potosí',
    specificLocation: 'Altiplano Norte y Cordillera Oriental',
    altitudeMsnm: 3880,
    altitudeLabel: '3.800 - 4.200 msnm',
    coords: { x: 245, y: 415 },
    keyBenefit: 'Almidón Resistente tipo 3 (RS3) al 95% para alimentar la microbiota y generar butirato colónico.',
    microclimateSecret: 'Tecnología precolombina de liofilización: noches de congelamiento a -8°C y radiación solar diurna intensa.',
    traditionalPreparation: 'Chairo paceño tradicional, chuño phuti con huevo y queso, y caldos vigorizantes de cordillera.',
  },
  {
    ingredientId: 'maca_andina',
    name: 'Maca Andina de Altura',
    commonName: 'Maca Andina',
    quechuaAymaraName: 'Maka',
    biome: 'altiplano',
    department: 'Potosí y La Paz',
    specificLocation: 'Mesetas de Potosí y Cordillera de Apolobamba',
    altitudeMsnm: 4150,
    altitudeLabel: '3.900 - 4.400 msnm',
    coords: { x: 250, y: 550 },
    keyBenefit: 'Macamidas y macamol adaptógenos que modulan el eje adrenal y combaten la fatiga crónica por hipoxia.',
    microclimateSecret: 'Extrae minerales de suelos de alta puna bajo vientos helados incesantes a más de 4.000 metros.',
    traditionalPreparation: 'Hervido de raíz deshidratada con manzana andina y canela, o molida como fortificante matutino.',
  },
  {
    ingredientId: 'papa_huaycha',
    name: 'Papa Huaycha y Papas Nativas',
    commonName: 'Papa Huaycha',
    quechuaAymaraName: 'Waych\'a Ch\'oqe',
    biome: 'altiplano',
    department: 'La Paz y Cochabamba',
    specificLocation: 'Altiplano Norte y Cabeceras de Valle (Achacachi, Colomi)',
    altitudeMsnm: 3400,
    altitudeLabel: '3.000 - 3.800 msnm',
    coords: { x: 270, y: 365 },
    keyBenefit: 'Pigmentos antociánicos antioxidantes y potasio para el equilibrio electrolítico celular.',
    microclimateSecret: 'Cultivada en terrazas andinas protegidas de las heladas directas gracias a la inercia térmica de los lagos.',
    traditionalPreparation: 'Cocida con cáscara en k\'awi, sopa de papa nativa con hierbas y puré rústico andino.',
  },
  {
    ingredientId: 'oca_andina',
    name: 'Oca Andina Asoleada',
    commonName: 'Oca Andina',
    quechuaAymaraName: 'Uqa / Ok\'a',
    biome: 'altiplano',
    department: 'La Paz y Chuquisaca',
    specificLocation: 'Laderas de Cordillera y Valles Altos',
    altitudeMsnm: 3600,
    altitudeLabel: '3.200 - 4.000 msnm',
    coords: { x: 280, y: 445 },
    keyBenefit: 'Azúcares prebióticos, vitamina C y ácido oxálico que se neutraliza mediante la técnica del asoleado solar.',
    microclimateSecret: 'Tradición de asoleo durante 5 a 7 días sobre paja brava para concentrar glucosa y suavizar el sabor.',
    traditionalPreparation: 'Oca asada al horno de barro (wathiya / huatia) o cocida al vapor con canela.',
  },
  {
    ingredientId: 'muna_khoa',
    name: 'Muña Andina',
    commonName: 'Muña Silvestre',
    quechuaAymaraName: 'Muña / Huycha',
    biome: 'altiplano',
    department: 'La Paz y Oruro',
    specificLocation: 'Laderas rocosas de la Cordillera Real',
    altitudeMsnm: 3350,
    altitudeLabel: '2.800 - 3.900 msnm',
    coords: { x: 230, y: 295 },
    keyBenefit: 'Pulegona y mentol antiespasmódico que alivian el sorojchi (mal de altura) y protegen el estómago.',
    microclimateSecret: 'Crece silvestre en pedregales andinos donde concentra aceites aromáticos para resistir la sequía.',
    traditionalPreparation: 'Infusión digestiva poscomida, macerado caliente con limón y hojas frescas para caldos de cordillera.',
  },

  // -------------------------------------------------------------
  // VALLES INTERANDINOS (6 Alimentos)
  // -------------------------------------------------------------
  {
    ingredientId: 'tarwi_chocho',
    name: 'Tarwi / Chocho Andino',
    commonName: 'Tarwi',
    quechuaAymaraName: 'Tawri / Chuchu',
    biome: 'valles',
    department: 'Cochabamba y Chuquisaca',
    specificLocation: 'Valle Alto (Cliza, Tarata) y Valles de Sucre',
    altitudeMsnm: 2850,
    altitudeLabel: '2.500 - 3.400 msnm',
    coords: { x: 355, y: 390 },
    keyBenefit: 'Reina de la proteína vegetal (44.3%), lupenina que estabiliza la glucosa y escasos carbohidratos netos.',
    microclimateSecret: 'Fija nitrógeno atmosférico en los suelos de valle, requiriendo desamargado en aguas cristalinas de río.',
    traditionalPreparation: 'Ají de tarwi con papa nativa, ceviche andino vegetariano y leche fortificante de chocho.',
  },
  {
    ingredientId: 'amaranto_kiwicha',
    name: 'Kiwicha / Amaranto de Valle',
    commonName: 'Kiwicha',
    quechuaAymaraName: 'Kiwicha / Millmi',
    biome: 'valles',
    department: 'Chuquisaca, Tarija y Cochabamba',
    specificLocation: 'Cañón de Cinti y Valles de Tarija',
    altitudeMsnm: 2300,
    altitudeLabel: '1.800 - 3.000 msnm',
    coords: { x: 395, y: 485 },
    keyBenefit: 'Escualeno oxigenador celular, lisina y calcio asimilable para vigor óseo y muscular.',
    microclimateSecret: 'Fotosíntesis C4 de máxima eficiencia energética en los cañones secos y soleados de los valles del sur.',
    traditionalPreparation: 'Amaranto tostado (pop) con miel pura, mazamorra de kiwicha con leche y barras energéticas.',
  },
  {
    ingredientId: 'mani_criollo',
    name: 'Maní Silvestre de Valle y Chaco',
    commonName: 'Maní Criollo',
    quechuaAymaraName: 'Chinkulu / Mani',
    biome: 'amazonia',
    department: 'Chuquisaca y Santa Cruz',
    specificLocation: 'Valles cálidos de Monteagudo y Serranías Chiquitanas',
    altitudeMsnm: 1650,
    altitudeLabel: '1.200 - 2.200 msnm',
    coords: { x: 440, y: 535 },
    keyBenefit: 'Ácidos grasos monoinsaturados, resveratrol cardioprotector y arginina para el endotelio vascular.',
    microclimateSecret: 'Variedades autóctonas de cáscara rojiza adaptadas a suelos arenosos de valles secos y chaco.',
    traditionalPreparation: 'Sopa de maní boliviana con fideos tostados y huacatay, o pasta pura de maní tostado en batán.',
  },
  {
    ingredientId: 'aji_nativo_padilla',
    name: 'Ají Nativo y Locoto de Valle',
    commonName: 'Ají y Locoto',
    quechuaAymaraName: 'Uchú / Luqutu',
    biome: 'valles',
    department: 'Chuquisaca y Cochabamba',
    specificLocation: 'Padilla (capital del ají) y Valles de Cochabamba',
    altitudeMsnm: 2200,
    altitudeLabel: '1.500 - 2.800 msnm',
    coords: { x: 380, y: 440 },
    keyBenefit: 'Capsaicina pura que activa receptores TRPV1, estimula el metabolismo basal y ejerce analgesia natural.',
    microclimateSecret: 'El sol intenso de los valles chuquisaqueños fija los aceites picantes y el color rojo profundo en secado al aire.',
    traditionalPreparation: 'Llajwa fresca molida en batán de piedra con quirquiña, ají desvenado cocido a fuego lento para saice.',
  },
  {
    ingredientId: 'wakataya_huacatay',
    name: 'Huacatay / Menta Andina',
    commonName: 'Huacatay',
    quechuaAymaraName: 'Wakatay',
    biome: 'valles',
    department: 'Cochabamba, Tarija y La Paz',
    specificLocation: 'Huertos de Valle y riveras de Cochabamba',
    altitudeMsnm: 2400,
    altitudeLabel: '1.800 - 2.800 msnm',
    coords: { x: 335, y: 430 },
    keyBenefit: 'Ocimeno y tagetona carminativos que relajan la musculatura digestiva y previenen cólicos.',
    microclimateSecret: 'Hierba anual aromática que prolifera en las orillas de acequias fértiles de los valles templados.',
    traditionalPreparation: 'Salsa verde de huacatay con maní, adobo para carnes magras y aromatizante indispensable de caldos.',
  },
  {
    ingredientId: 'chia_chiquitana',
    name: 'Chía de las Serranías',
    commonName: 'Chía Nativa',
    quechuaAymaraName: 'Chiya',
    biome: 'amazonia',
    department: 'Santa Cruz y Chuquisaca',
    specificLocation: 'Transición de Valles a Chiquitanía (San Ignacio, Roboré)',
    altitudeMsnm: 1100,
    altitudeLabel: '400 - 1.800 msnm',
    coords: { x: 485, y: 450 },
    keyBenefit: 'Ácido Alfa-Linolénico (Omega-3 vegetal al 60%), mucílago soluble que sacia y regula el colesterol.',
    microclimateSecret: 'Suelos arenosos y clima seco que obligan a la semilla a acumular mucílago protector para retener humedad.',
    traditionalPreparation: 'Agua de chía con limón mandarina andino, pudín de chía hidratada con leche de almendras y ensaladas.',
  },

  // -------------------------------------------------------------
  // YUNGAS & CEJA DE SELVA (4 Alimentos)
  // -------------------------------------------------------------
  {
    ingredientId: 'yacon_boliviano',
    name: 'Yacón / Manzana de la Tierra',
    commonName: 'Yacón',
    quechuaAymaraName: 'Ariquma / Yakuñ',
    biome: 'yungas',
    department: 'La Paz (Yungas)',
    specificLocation: 'Nor y Sud Yungas (Coroico, Chulumani)',
    altitudeMsnm: 1800,
    altitudeLabel: '1.200 - 2.500 msnm',
    coords: { x: 285, y: 285 },
    keyBenefit: 'Fructooligosacáridos (FOS) prebióticos no digeribles con dulzor natural y cero impacto en la insulina.',
    microclimateSecret: 'Las laderas húmedas y sombreadas de los Yungas permiten a la raíz acumular jugo puro sin lignificarse.',
    traditionalPreparation: 'Consumido fresco y crujiente como fruta, jarabe concentrado de yacón para endulzar y ensaladas.',
  },
  {
    ingredientId: 'tumbo_andino',
    name: 'Tumbo de Ceja de Selva',
    commonName: 'Tumbo Andino',
    quechuaAymaraName: 'Tumpu / K\'ita Tumpu',
    biome: 'yungas',
    department: 'La Paz y Cochabamba',
    specificLocation: 'Laderas húmedas de Caranavi y Yungas de Vandiola',
    altitudeMsnm: 2100,
    altitudeLabel: '1.500 - 2.800 msnm',
    coords: { x: 315, y: 320 },
    keyBenefit: 'Ácido ascórbico biodisponible (70mg), pasiflorina calmante del sistema nervioso y pectina soluble.',
    microclimateSecret: 'Enredadera que trepa por los árboles del bosque nublado capturando la niebla constante de montaña.',
    traditionalPreparation: 'Refresco ácido de tumbo batido con miel pura, mousse de tumbo y adobo tierno para carnes.',
  },
  {
    ingredientId: 'chirimoya_valle',
    name: 'Chirimoya Real de Valle Cálido',
    commonName: 'Chirimoya',
    quechuaAymaraName: 'Chirimuya',
    biome: 'yungas',
    department: 'La Paz y Cochabamba',
    specificLocation: 'Irupana, Chulumani y Valles de Luribay',
    altitudeMsnm: 1750,
    altitudeLabel: '1.300 - 2.200 msnm',
    coords: { x: 340, y: 295 },
    keyBenefit: 'Potasio, vitamina B6 y fitoquímicos alcaloides que relajan los vasos sanguíneos y vigorizan el ánimo.',
    microclimateSecret: 'Requiere el abrazo térmico de las quebradas yungueñas con noches frescas y días tibios sin heladas.',
    traditionalPreparation: 'Fruta fresca de textura aterciopelada, cremas heladas naturales y licuados con cítricos.',
  },
  {
    ingredientId: 'copoazu_amazonico',
    name: 'Copoazú / Cacao Blanco',
    commonName: 'Copoazú',
    quechuaAymaraName: 'Kupuwassu',
    biome: 'yungas',
    department: 'La Paz y Pando',
    specificLocation: 'Piedemonte Yungueño y Bosques del Norte',
    altitudeMsnm: 450,
    altitudeLabel: '200 - 900 msnm',
    coords: { x: 365, y: 240 },
    keyBenefit: 'Teobromina sinérgica sin cafeína estimulante, polifenoles antioxidantes y manteca de rápida absorción.',
    microclimateSecret: 'Árbol del sotobosque que absorbe la humedad condensada de los contrafuertes andinos.',
    traditionalPreparation: 'Pulpa cremosa para batidos, bombones artesanales con semillas tostadas y manteca emoliente.',
  },

  // -------------------------------------------------------------
  // AMAZONÍA & TIERRAS BAJAS (5 Alimentos)
  // -------------------------------------------------------------
  {
    ingredientId: 'camu_camu_boliviano',
    name: 'Camu Camu Subtropical',
    commonName: 'Camu Camu',
    quechuaAymaraName: 'Camu Camu Nativo',
    biome: 'amazonia',
    department: 'La Paz y Beni',
    specificLocation: 'Riberas de ríos en Alto Beni y Piedemonte',
    altitudeMsnm: 600,
    altitudeLabel: '200 - 1.000 msnm',
    coords: { x: 325, y: 220 },
    keyBenefit: 'La mayor concentración de Vitamina C del reino vegetal (hasta 2.800mg/100g, 40x más que la naranja).',
    microclimateSecret: 'Arbusto ribereño adaptado a inundaciones periódicas en los ríos que bajan de la cordillera.',
    traditionalPreparation: 'Jugo diluido con agua pura y miel, polvo liofilizado en batidos y néctares antioxidantes.',
  },
  {
    ingredientId: 'achachairu',
    name: 'Achachairú Silvestre',
    commonName: 'Achachairú',
    quechuaAymaraName: 'Achachairu',
    biome: 'amazonia',
    department: 'Santa Cruz y Beni',
    specificLocation: 'Laderas orientales de transición de Porongo y Buenavista',
    altitudeMsnm: 550,
    altitudeLabel: '300 - 800 msnm',
    coords: { x: 475, y: 355 },
    keyBenefit: 'Guttiferona A antioxidante, ácido cítrico equilibrante y fibra soluble de bajo índice glucémico.',
    microclimateSecret: 'Árbol endémico boliviano cuya cáscara gruesa protege los nutrientes del calor tropical.',
    traditionalPreparation: 'Fruta fresca succionada al instante, refresco macerado con cáscara y miel, o miel de abejas nativas.',
  },
  {
    ingredientId: 'castana_amazonica',
    name: 'Castaña Amazónica de Altura',
    commonName: 'Castaña de Bolivia',
    quechuaAymaraName: 'Castaña Amazónica',
    biome: 'amazonia',
    department: 'Pando, Beni y Norte de La Paz',
    specificLocation: 'Cuenca del río Madre de Dios e Ixiamas',
    altitudeMsnm: 280,
    altitudeLabel: '150 - 700 msnm',
    coords: { x: 275, y: 170 },
    keyBenefit: 'Fuente número 1 mundial de Selenio orgánico: una sola nuez cubre el 100% de la cuota diaria antioxidante.',
    microclimateSecret: 'Árboles gigantes de más de 40 metros de altura que solo fructifican en bosques vírgenes no talados.',
    traditionalPreparation: 'Consumo crudo como fruto seco, leche vegetal de castaña y rallada sobre ensaladas y postres.',
  },
];

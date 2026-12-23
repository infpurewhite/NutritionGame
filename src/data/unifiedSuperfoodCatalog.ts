/**
 * NutriAndina Bolivia - Catálogo Unificado y Estandarizado de Superalimentos
 * Modelo de datos homogéneo para los 21 superalimentos bolivianos,
 * conectando de forma estricta la Exploración (Aventura) y la Alacena Virtual.
 */

export interface PositiveNutrient {
  nutrient: string;
  metricValue: string;
  impact: string;
  isGreen: boolean;
}

export interface BioactiveCompound {
  name: string;
  mechanism: string;
}

export interface UnifiedSuperfoodData {
  id: string;
  name: string;
  scientificName: string;
  floorId: 'Piso 1' | 'Piso 2' | 'Piso 3';
  elevationRange: string;
  score: number; // 0-100
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado';
  positiveNutrients: PositiveNutrient[];
  bioactiveCompound: BioactiveCompound;
  practicalUsage: string;
}

export const UNIFIED_SUPERFOODS_CATALOG: Record<string, UnifiedSuperfoodData> = {
  // ==========================================
  // PISO 1: TIERRAS BAJAS & AMAZONÍA (140m - 1.200m)
  // ==========================================
  castana_amazonica: {
    id: 'castana_amazonica',
    name: 'Castaña Amazónica',
    scientificName: 'Bertholletia excelsa',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 98,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Selenio Orgánico',
        metricValue: '1.917 mcg / 100g (3.485% VDR)',
        impact: 'El selenio forma parte de enzimas antioxidantes y de la función tiroidea.',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Insaturadas',
        metricValue: '69 g / 100g (Omega-6 y 9)',
        impact: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
        isGreen: true,
      },
      {
        nutrient: 'Proteína Vegetal',
        metricValue: '13 g / 100g',
        impact: 'Aporte de aminoácidos azufrados como metionina y cisteína',
        isGreen: true,
      },
      {
        nutrient: 'Magnesio',
        metricValue: '376 mg / 100g (94% VDR)',
        impact: 'El magnesio participa en la función muscular y nerviosa.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Seleniometionina',
      mechanism: 'Forma orgánica del selenio. El cuerpo la usa en enzimas antioxidantes y en la tiroides.',
    },
    practicalUsage: 'Comer 1 o 2 castañas al día como máximo. Tienen tanto selenio que el exceso continuado puede ser tóxico.',
  },

  yacon_boliviano: {
    id: 'yacon_boliviano',
    name: 'Yacón',
    scientificName: 'Smallanthus sonchifolius',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 95,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Fibra Prebiótica (FOS)',
        metricValue: '12.8 g / 100g',
        impact: 'La fibra llega al colon y alimenta a la microbiota.',
        isGreen: true,
      },
      {
        nutrient: 'Azúcares y FOS',
        metricValue: 'Dulzor en parte no digerible',
        impact: 'Su efecto en la glucosa es bajo, no nulo. No reemplaza el tratamiento de la diabetes.',
        isGreen: true,
      },
      {
        nutrient: 'Polifenoles Antioxidantes',
        metricValue: '210 mg ácido clorogénico',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Agua',
        metricValue: '86% de peso fresco',
        impact: 'Es una raíz muy jugosa.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Fructooligosacáridos (FOS)',
      mechanism: 'Cadenas de fructosa que no digerimos: llegan al colon y alimentan a la microbiota.',
    },
    practicalUsage: 'Comer pelado y crudo, en rodajas o ensaladas, con unas gotas de limón para que no se oscurezca.',
  },

  chia_chiquitana: {
    id: 'chia_chiquitana',
    name: 'Chía Chiquitana',
    scientificName: 'Salvia hispanica',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 97,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Ácido Alfa-Linolénico (Omega-3)',
        metricValue: '17.8 g / 100g',
        impact: 'El cuerpo convierte solo una pequeña parte en EPA y DHA.',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Mucilaginosa Soluble',
        metricValue: '34.4 g / 100g',
        impact: 'Forma gel viscoso que retarda la absorción de carbohidratos',
        isGreen: true,
      },
      {
        nutrient: 'Calcio',
        metricValue: '631 mg / 100g (5x la leche)',
        impact: 'El calcio forma parte de los huesos y los dientes.',
        isGreen: true,
      },
      {
        nutrient: 'Proteína Vegetal sin Gluten',
        metricValue: '16.5 g / 100g',
        impact: 'Aporte de aminoácidos esenciales de fácil digestión',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Ácido Clorogénico y Cafeico',
      mechanism: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
    },
    practicalUsage: 'Hidratar 1 cucharada en agua durante 15 minutos antes de comerla. Seca puede provocar atragantamiento.',
  },

  achachairu: {
    id: 'achachairu',
    name: 'Achachairú Dorado',
    scientificName: 'Garcinia humilis',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 93,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Pulpa Agridulce',
        metricValue: 'Sin tablas confiables',
        impact: 'Los valores de composición de la pulpa son aproximados.',
        isGreen: true,
      },
      {
        nutrient: 'Benzofenonas',
        metricValue: 'En la cáscara y la semilla',
        impact: 'Estudiadas solo en el laboratorio.',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C Tropical',
        metricValue: '35 mg / 100g (39% VDR)',
        impact: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
        isGreen: true,
      },
      {
        nutrient: 'Potasio',
        metricValue: '240 mg / 100g',
        impact: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Gutiferona A (Guttiferone A)',
      mechanism: 'Benzofenona estudiada en el laboratorio. Sin efectos demostrados en personas.',
    },
    practicalUsage: 'Comer la pulpa fresca. No se recomienda preparar infusiones con la cáscara: sus compuestos solo se han probado en el laboratorio.',
  },

  camu_camu_boliviano: {
    id: 'camu_camu_boliviano',
    name: 'Camu Camu Puro',
    scientificName: 'Myrciaria dubia',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 99,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Vitamina C Natural Máxima',
        metricValue: '2.780 mg / 100g (30x la naranja)',
        impact: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
        isGreen: true,
      },
      {
        nutrient: 'Antocianinas',
        metricValue: '120 mg / 100g',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Ácido Elágico',
        metricValue: '64 mg / 100g',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Potasio y Flavonoides',
        metricValue: '85 mg / 100g',
        impact: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Vitamina C',
      mechanism: 'Más de lo que el cuerpo puede usar: el exceso se elimina por la orina.',
    },
    practicalUsage: 'Disolver media cucharadita (2g) de pulpa liofilizada en agua fría; evitar hervir para no desnaturalizar la vitamina C.',
  },

  copoazu_amazonico: {
    id: 'copoazu_amazonico',
    name: 'Copoazú Exótico',
    scientificName: 'Theobroma grandiflorum',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 94,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Grasas Monoinsaturadas',
        metricValue: '48.5 g / 100g en manteca',
        impact: 'Son las grasas de la manteca que se extrae de la semilla.',
        isGreen: true,
      },
      {
        nutrient: 'Teograndinas',
        metricValue: 'En las semillas',
        impact: 'Actividad antioxidante medida solo en el laboratorio.',
        isGreen: true,
      },
      {
        nutrient: 'Fitoesteroles',
        metricValue: '320 mg / 100g',
        impact: 'Presentes en la manteca de la semilla.',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina B1 y B2',
        metricValue: '0.45 mg / 100g',
        impact: 'Participan en la obtención de energía de los alimentos.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Teograndinas',
      mechanism: 'Polifenoles aislados de las semillas. No hay pruebas de efectos en el cerebro, y las fuentes discrepan sobre si la semilla contiene cafeína.',
    },
    practicalUsage: 'Usar la pulpa en batidos, refrescos o postres.',
  },

  tumbo_andino: {
    id: 'tumbo_andino',
    name: 'Tumbo de Yungas',
    scientificName: 'Passiflora tripartita',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 92,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Flavonoides',
        metricValue: 'Identificados en el fruto',
        impact: 'No hay pruebas de un efecto calmante del fruto.',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C Ácida',
        metricValue: '160 mg / 100g',
        impact: 'Ayuda a absorber el hierro vegetal de la misma comida.',
        isGreen: true,
      },
      {
        nutrient: 'Carotenoides Provitamina A',
        metricValue: '1.240 mcg beta-caroteno',
        impact: 'El cuerpo los convierte en vitamina A, necesaria para la vista y las mucosas.',
        isGreen: true,
      },
      {
        nutrient: 'Ácido Cítrico',
        metricValue: '3.8 g / 100g',
        impact: 'Le da su sabor ácido.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Vitamina C',
      mechanism: 'Ayuda a absorber el hierro vegetal de la misma comida.',
    },
    practicalUsage: 'Servir su jugo con cañahua, quinua o legumbres, o usarlo como marinada ácida.',
  },

  // ==========================================
  // PISO 2: VALLES INTERANDINOS (1.600m - 2.700m)
  // ==========================================
  mani_criollo: {
    id: 'mani_criollo',
    name: 'Maní Criollo',
    scientificName: 'Arachis hypogaea',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 95,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Proteína Vegetal',
        metricValue: '25.8 g / 100g',
        impact: 'Aporta proteína con mucha arginina.',
        isGreen: true,
      },
      {
        nutrient: 'Resveratrol',
        metricValue: '5.1 mcg / g en cutícula roja',
        impact: 'La cantidad es muy pequeña y no se ha demostrado un beneficio en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Ácidos Grasos Monoinsaturados',
        metricValue: '24.4 g ácido oleico',
        impact: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
        isGreen: true,
      },
      {
        nutrient: 'Niacina (Vitamina B3)',
        metricValue: '12.1 mg / 100g (75% VDR)',
        impact: 'La niacina participa en la obtención de energía de los alimentos.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Niacina (Vitamina B3)',
      mechanism: 'La niacina participa en la obtención de energía de los alimentos.',
    },
    practicalUsage: 'Tostar y usar en sopa de maní. Es un alérgeno importante; hay que guardarlo seco para evitar mohos.',
  },

  aji_nativo_padilla: {
    id: 'aji_nativo_padilla',
    name: 'Ají de Padilla',
    scientificName: 'Capsicum baccatum',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 94,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Capsaicina',
        metricValue: '2.500 a 8.000 SHU',
        impact: 'Activa el receptor TRPV1, el mismo que detecta el calor.',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C',
        metricValue: '143 mg / 100g seco (158% VDR)',
        impact: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
        isGreen: true,
      },
      {
        nutrient: 'Capsantina y Luteína',
        metricValue: '18 mg / 100g',
        impact: 'Son los pigmentos que le dan el color rojo.',
        isGreen: true,
      },
      {
        nutrient: 'Picante',
        metricValue: 'Según la variedad',
        impact: 'Puede irritar si hay gastritis o reflujo.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Capsaicina',
      mechanism: 'Es la molécula del picante. Activa el receptor TRPV1, el mismo que detecta el calor.',
    },
    practicalUsage: 'Moler en batán con unas gotas de aceite: la capsaicina se disuelve en grasa.',
  },

  oca_andina: {
    id: 'oca_andina',
    name: 'Oca Andina',
    scientificName: 'Oxalis tuberosa',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 93,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Almidón',
        metricValue: 'Una parte resistente al enfriarse',
        impact: 'El almidón resistente llega al colon y allí lo fermentan las bacterias.',
        isGreen: true,
      },
      {
        nutrient: 'Oxalatos',
        metricValue: 'Presentes en la oca',
        impact: 'No está claro cuánto bajan con el sol. Conviene moderarla si hay cálculos renales.',
        isGreen: true,
      },
      {
        nutrient: 'Antocianinas Moradas',
        metricValue: '48 mg / 100g en variedades oscuras',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Hierro y Zinc',
        metricValue: '0.47 mg Fe / 0.14 mg Zn',
        impact: 'Aporta poca cantidad de ambos minerales.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Almidón y Azúcares',
      mechanism: 'Al sol, parte del almidón pasa a azúcares y la oca se endulza.',
    },
    practicalUsage: 'Dejar las ocas al sol unos días para endulzarlas y luego hervirlas.',
  },

  amaranto_kiwicha: {
    id: 'amaranto_kiwicha',
    name: 'Amaranto Kiwicha',
    scientificName: 'Amaranthus caudatus',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 98,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Lisina y Aminoácidos Esenciales',
        metricValue: '13.6 g proteína / 100g',
        impact: 'Aporta lisina, que escasea en otros granos.',
        isGreen: true,
      },
      {
        nutrient: 'Escualeno',
        metricValue: '4.2 g / 100g en su fracción grasa',
        impact: 'No se ha demostrado un beneficio al comerlo.',
        isGreen: true,
      },
      {
        nutrient: 'Calcio y Magnesio',
        metricValue: '159 mg Ca / 248 mg Mg',
        impact: 'El calcio forma parte de los huesos y los dientes.',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Dietética Insoluble',
        metricValue: '6.7 g / 100g',
        impact: 'La fibra llega al colon y alimenta a la microbiota.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Escualeno',
      mechanism: 'Lípido presente en el aceite del grano. No se ha demostrado un beneficio al comerlo.',
    },
    practicalUsage: 'Reventar en sartén seca (pipocas de kiwicha) o cocer con canela en rama como cereal matutino denso en lisina.',
  },

  chirimoya_valle: {
    id: 'chirimoya_valle',
    name: 'Chirimoya Real',
    scientificName: 'Annona cherimola',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 93,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Potasio',
        metricValue: '382 mg / 100g (11% VDR)',
        impact: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
        isGreen: true,
      },
      {
        nutrient: 'Polifenoles',
        metricValue: 'Varían según la fruta',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina B6 (Piridoxina)',
        metricValue: '0.26 mg / 100g (18% VDR)',
        impact: 'La vitamina B6 participa en el metabolismo de las proteínas y en la formación de hemoglobina.',
        isGreen: true,
      },
      {
        nutrient: 'Fibra',
        metricValue: '3 g / 100g',
        impact: 'La fibra llega al colon y alimenta a la microbiota.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Polifenoles',
      mechanism: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
    },
    practicalUsage: 'Comer la pulpa madura fresca. Las semillas son tóxicas: no masticarlas ni triturarlas.',
  },

  wakataya_huacatay: {
    id: 'wakataya_huacatay',
    name: 'Wakataya Sagrada',
    scientificName: 'Tagetes minuta',
    floorId: 'Piso 2',
    elevationRange: '1.600 - 2.700 msnm',
    score: 94,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Aceite Esencial Oximeno',
        metricValue: '1.8 ml / 100g hojas frescas',
        impact: 'Le da su aroma anisado.',
        isGreen: true,
      },
      {
        nutrient: 'Tagetona',
        metricValue: 'Principio terpénico puro',
        impact: 'Su uso digestivo es tradicional; faltan estudios en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Flavonoides',
        metricValue: '62 mg polifenoles',
        impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
        isGreen: true,
      },
      {
        nutrient: 'Clorofila',
        metricValue: '185 mg / 100g',
        impact: 'Es el pigmento verde de la hoja.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'cis-Oximeno y Dihidrotagetona',
      mechanism: 'Aceites esenciales que le dan su aroma intenso.',
    },
    practicalUsage: 'Añadir hojas frescas maceradas en llajwas o sopas al final de la cocción para preservar los terpenos volátiles.',
  },

  // ==========================================
  // PISO 3: ALTIPLANO SAGRADO & CUMBRES (3.400m - 4.300m)
  // ==========================================
  tarwi_chocho: {
    id: 'tarwi_chocho',
    name: 'Tarwi Proteico',
    scientificName: 'Lupinus mutabilis',
    floorId: 'Piso 3',
    elevationRange: '3.400 - 4.300 msnm',
    score: 99,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Proteína Vegetal',
        metricValue: '11.6 g / 100g cocido',
        impact: 'Es la legumbre más proteica de los Andes.',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Insaturadas',
        metricValue: '8.6 g (Omega-9 y 6)',
        impact: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
        isGreen: true,
      },
      {
        nutrient: 'Pocos Carbohidratos',
        metricValue: 'Carbohidratos netos < 8g',
        impact: 'Un ensayo pequeño vio menos glucosa en personas con diabetes tipo 2. No reemplaza ningún tratamiento.',
        isGreen: true,
      },
      {
        nutrient: 'Calcio y Fósforo',
        metricValue: '30 mg Ca / 100g cocido',
        impact: 'El calcio forma parte de los huesos y los dientes.',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Alcaloides amargos (lupanina y esparteína)',
      mechanism: 'Son tóxicos. El desamargado los retira: si el tarwi todavía amarga, no debe comerse.',
    },
    practicalUsage: 'Comer siempre desamargado y cocido, en ensalada con limón o molido como paté.',
  },

  canahua: {
    id: 'canahua',
    name: 'Cañahua Ancestral',
    scientificName: 'Chenopodium pallidicaule',
    floorId: 'Piso 3',
    elevationRange: '3.400 - 4.300 msnm',
    score: 99,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Hierro No Hémico Concentrado',
        metricValue: '10.8 mg / 100g',
        impact: 'Hierro vegetal, que se absorbe mejor con vitamina C',
        isGreen: true,
      },
      {
        nutrient: 'Proteína',
        metricValue: '15.7 g / 100g',
        impact: 'Tiene muy poca saponina y casi no requiere lavado.',
        isGreen: true,
      },
    {
      nutrient: 'Flavonoides Quercetina e Isorhamnetina',
      metricValue: '36–144 mg / 100g (quinua y cañahua)',
      impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      isGreen: true,
    },
    {
      nutrient: 'Fibra',
      metricValue: '11.5 g / 100g',
      impact: 'La fibra llega al colon y alimenta a la microbiota.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Isorhamnetina y Ácido Ferúlico',
    mechanism: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
  },
  practicalUsage: 'Comer como pito tostado con leche o agua, junto a una fruta con vitamina C.',
},

chuno_tunta: {
  id: 'chuno_tunta',
  name: 'Chuño & Tunta',
  scientificName: 'Solanum tuberosum andigenum',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 96,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Almidón',
      metricValue: 'Una parte es resistente',
      impact: 'Falta medir cuánto almidón resistente queda en el plato cocido.',
      isGreen: true,
    },
    {
      nutrient: 'Calcio',
      metricValue: '44 mg / 100g',
      impact: 'El calcio forma parte de los huesos y los dientes.',
      isGreen: true,
    },
    {
      nutrient: 'Conservación',
      metricValue: 'Dura años',
      impact: 'Sin agua, los microbios no crecen. Hay que guardarlo seco.',
      isGreen: true,
    },
    {
      nutrient: 'Carbohidratos',
      metricValue: '72.4 g / 100g',
      impact: 'Aporta carbohidratos, la principal fuente de energía durante el esfuerzo.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Almidón Retrógrado Tipo RS3',
    mechanism: 'Al congelar y secar la papa, una parte del almidón se vuelve más resistente a la digestión.',
  },
  practicalUsage: 'Remojar la noche anterior, trozar y cocinar en chairo u otras sopas.',
},

quinua_real: {
  id: 'quinua_real',
  name: 'Quinua Real Inka',
  scientificName: 'Chenopodium quinoa',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 99,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Proteína Completa',
      metricValue: '14.1 g / 100g (9 esenciales)',
      impact: 'Contiene los nueve aminoácidos esenciales.',
      isGreen: true,
    },
    {
      nutrient: 'Magnesio y Fósforo',
      metricValue: '210 mg Mg / 410 mg P',
      impact: 'El magnesio participa en la función muscular y nerviosa.',
      isGreen: true,
    },
    {
      nutrient: 'Ácidos Grasos Esenciales',
      metricValue: '6.1 g (Omega-6 y 9)',
      impact: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
      isGreen: true,
    },
    {
      nutrient: 'Índice Glucémico Bajo',
      metricValue: 'IG ~ 35 (Carga glicémica controlada)',
      impact: 'Su fibra hace más lenta la digestión de la comida.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Quercetina y Kaempferol',
    mechanism: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
  },
  practicalUsage: 'Lavar frotando suavemente con agua fría para eliminar saponinas residuales; hervir con proporción 1 taza de quinua por 2 de caldo.',
},

maca_andina: {
  id: 'maca_andina',
  name: 'Maca Andina',
  scientificName: 'Lepidium meyenii',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 97,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Macamidas y Macaenos',
      metricValue: 'Lípidos propios de la maca',
      impact: 'Son propios de la maca. Sus efectos en personas no están demostrados.',
      isGreen: true,
    },
    {
      nutrient: 'Glucosinolatos',
      metricValue: '1.2 g / 100g',
      impact: 'También están en el brócoli y la col. Sus efectos en personas están en estudio.',
      isGreen: true,
    },
    {
      nutrient: 'Zinc y Selenio',
      metricValue: '3.8 mg Zn / 85 mcg Se',
      impact: 'Participan en la función inmunitaria.',
      isGreen: true,
    },
    {
      nutrient: 'Hierro Vegetal',
      metricValue: '14.7 mg / 100g',
      impact: 'Hierro vegetal, que se absorbe mejor con vitamina C',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Macamidas (N-bencilamidas)',
    mechanism: 'Compuestos propios de la maca. La evidencia sobre energía, fertilidad o deseo sexual es limitada.',
  },
  practicalUsage: 'Comer siempre cocida, por ejemplo en batidos o mazamorras.',
},

papa_huaycha: {
  id: 'papa_huaycha',
  name: 'Papa Huaycha',
  scientificName: 'Solanum tuberosum andigenum',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 95,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Antocianinas en Pulpa y Cáscara',
      metricValue: '38 mg / 100g',
      impact: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      isGreen: true,
    },
    {
      nutrient: 'Potasio',
      metricValue: '480 mg / 100g (14% VDR)',
      impact: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
      isGreen: true,
    },
    {
      nutrient: 'Vitamina C Andina',
      metricValue: '19.7 mg / 100g',
      impact: 'Al cocerla se pierde una parte; con cáscara se conserva más.',
      isGreen: true,
    },
    {
      nutrient: 'Almidón',
      metricValue: '17.5 g carbohidratos complejos',
      impact: 'Aporta carbohidratos, la principal fuente de energía durante el esfuerzo.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Petunidina y Malvidina',
    mechanism: 'Pigmentos que dan color a algunas papas nativas.',
  },
  practicalUsage: 'Cocer al vapor o hervir con cáscara limpia para evitar la lixiviación de minerales y antocianinas al agua de cocción.',
},

muna_khoa: {
  id: 'muna_khoa',
  name: 'Muña Digestiva',
  scientificName: 'Minthostachys mollis',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 96,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Pulegona y Mentona Terpénica',
      metricValue: '2.4 ml aceite esencial / 100g',
      impact: 'Infusión digestiva tradicional',
      isGreen: true,
    },
    {
      nutrient: 'Calcio Iónico Vegetal',
      metricValue: '2.230 mg / 100g hojas secas',
      impact: 'Una infusión usa muy poca hoja, así que aporta poco calcio.',
      isGreen: true,
    },
    {
      nutrient: 'Fósforo y Hierro Andino',
      metricValue: '269 mg P / 22.4 mg Fe',
      impact: 'Una infusión usa muy poca hoja, así que aporta poco de ambos minerales.',
      isGreen: true,
    },
    {
      nutrient: 'Aceite Esencial',
      metricValue: 'No debe ingerirse',
      impact: 'En dosis altas dañó el hígado en ratas.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Pulegona, Mentol y Carvacrol',
    mechanism: 'Compuestos aromáticos. Su uso digestivo es tradicional.',
  },
  practicalUsage: 'Infusionar 3 a 5 hojas secas en agua recién hervida durante 4 minutos tapado; tomar inmediatamente tras comidas pesadas.',
},

koa_silvestre: {
  id: 'koa_silvestre',
  name: 'Koa Sagrada',
  scientificName: 'Diplostephium tovarii',
  floorId: 'Piso 3',
  elevationRange: '3.400 - 4.300 msnm',
  score: 95,
  novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
  positiveNutrients: [
    {
      nutrient: 'Resinas Terpénicas Balsámicas',
      metricValue: 'Aceites aromáticos de altitud',
      impact: 'Le dan su aroma resinoso.',
      isGreen: true,
    },
    {
      nutrient: 'Uso Ritual',
      metricValue: 'Ofrendas y sahumerios',
      impact: 'Se quema en ceremonias andinas.',
      isGreen: true,
    },
    {
      nutrient: 'Aceite Esencial',
      metricValue: 'Sin medir',
      impact: 'Parte de su aroma al quemarla.',
      isGreen: true,
    },
    {
      nutrient: 'Seguridad',
      metricValue: 'Sin estudios',
      impact: 'No se ha demostrado que sea seguro beberla.',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Resinas Aromáticas',
    mechanism: 'No encontramos estudios confiables sobre su composición ni sobre su seguridad al beberla.',
  },
  practicalUsage: 'Usar en sahumerios, en un lugar ventilado. No se recomienda beberla.',
},
};

/**
 * Obtener perfil unificado de superalimento por ID
 */
export function getUnifiedSuperfoodData(ingredientId: string): UnifiedSuperfoodData {
  if (UNIFIED_SUPERFOODS_CATALOG[ingredientId]) {
    return UNIFIED_SUPERFOODS_CATALOG[ingredientId];
  }
  // Fallback seguro si viene con prefijo o alias
  const cleanId = ingredientId.replace(/^sector_/, '');
  for (const [key, val] of Object.entries(UNIFIED_SUPERFOODS_CATALOG)) {
    if (key.includes(cleanId) || cleanId.includes(key)) {
      return val;
    }
  }
  return UNIFIED_SUPERFOODS_CATALOG.castana_amazonica;
}

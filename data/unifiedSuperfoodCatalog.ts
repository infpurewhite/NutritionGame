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

export interface ProductTrivia {
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0..3
  epistemicExplanation: string;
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
  productTrivia: ProductTrivia;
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
        impact: 'Activador primordial de glutatión peroxidasa y biosíntesis tiroidea',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Cardiosaludables',
        metricValue: '66.4 g / 100g (Omega-6 y 9)',
        impact: 'Regula el perfil lipídico sérico y reduce colesterol LDL',
        isGreen: true,
      },
      {
        nutrient: 'Proteína Vegetal Completa',
        metricValue: '14.3 g / 100g',
        impact: 'Aporte de aminoácidos azufrados como metionina y cisteína',
        isGreen: true,
      },
      {
        nutrient: 'Magnesio Celular',
        metricValue: '376 mg / 100g (94% VDR)',
        impact: 'Cofactor en más de 300 reacciones enzimáticas de energía celular',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Seleniometionina',
      mechanism: 'Forma orgánica de selenio que se incorpora a las selenoproteínas para neutralizar el estrés oxidativo mitocondrial.',
    },
    practicalUsage: 'Consumir 2 a 3 castañas crudas al día junto con una fruta cítrica rica en vitamina C para potenciar la asimilación del selenio.',
    productTrivia: {
      question: '¿Por qué la Castaña Amazónica es considerada la fuente alimentaria más concentrada del planeta?',
      options: [
        'Por su altísima concentración biodisponible de Selenio orgánico (seleniometionina)',
        'Porque contiene más sacarosa refinada que cualquier fruto seco comercial',
        'Debido a que sintetiza lactosa directamente a través de sus raíces fluviales',
        'Porque carece totalmente de lípidos y lípidos insaturados',
      ],
      correctIndex: 0,
      epistemicExplanation: 'Solo dos unidades de castaña amazónica silvestre de Pando aportan más del 200% del requerimiento diario de selenio en forma de seleniometionina.',
    },
  },

  yacon_boliviano: {
    id: 'yacon_boliviano',
    name: 'Yacón Bioactivo',
    scientificName: 'Smallanthus sonchifolius',
    floorId: 'Piso 1',
    elevationRange: '140 - 1.200 msnm',
    score: 95,
    novaGroup: 'Grupo NOVA 1: Natural / No Procesado',
    positiveNutrients: [
      {
        nutrient: 'Fibra Prebiótica (FOS)',
        metricValue: '12.8 g / 100g',
        impact: 'Estimula la proliferación de bifidobacterias y lactobacilos colónicos',
        isGreen: true,
      },
      {
        nutrient: 'Carga Glucémica Muy Baja',
        metricValue: 'Índice Glucémico ~ 1',
        impact: 'No eleva la insulina posprandial, seguro para diabéticos',
        isGreen: true,
      },
      {
        nutrient: 'Polifenoles Antioxidantes',
        metricValue: '210 mg ácido clorogénico',
        impact: 'Protección endotelial e inhibición de gluconeogénesis hepática',
        isGreen: true,
      },
      {
        nutrient: 'Agua Celular Estructurada',
        metricValue: '86% de peso fresco',
        impact: 'Hidratación celular profunda rica en electrolitos naturales',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Fructooligosacáridos (FOS)',
      mechanism: 'Polímeros de fructosa con enlaces beta-(2->1) resistentes a la hidrólisis salival y gástrica que nutren la microbiota.',
    },
    practicalUsage: 'Macerar rodajas de yacón fresco en jugo de limón andino o consumir crudo en ensaladas 20 minutos antes de comidas ricas en almidón.',
    productTrivia: {
      question: '¿Qué propiedad bioquímica permite al Yacón endulzar el paladar sin elevar la glucosa en sangre?',
      options: [
        'Sus azúcares son Fructooligosacáridos (FOS) con enlaces beta que el cuerpo humano no metaboliza como glucosa',
        'Posee edulcorantes artificiales añadidos durante su fotosíntesis subterránea',
        'Contiene altos niveles de sodio que neutralizan instantáneamente los carbohidratos',
        'Es tóxico para el estómago y por eso pasa sin ser tocado por ningún órgano',
      ],
      correctIndex: 0,
      epistemicExplanation: 'Los enlaces beta-(2->1) de los fructooligosacáridos no pueden ser descompuestos por enzimas humanas; llegan intactos al colon para alimentar bacterias benéficas.',
    },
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
        impact: 'Precursor de EPA/DHA que mitiga citocinas inflamatorias',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Mucilaginosa Soluble',
        metricValue: '34.4 g / 100g',
        impact: 'Forma gel viscoso que retarda la absorción de carbohidratos',
        isGreen: true,
      },
      {
        nutrient: 'Calcio Biodisponible',
        metricValue: '631 mg / 100g (5x la leche)',
        impact: 'Mineralización ósea con excelente ratio calcio:boro',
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
      mechanism: 'Polifenoles que protegen los lípidos poliinsaturados de la peroxidación celular y mejoran la sensibilidad insulínica.',
    },
    practicalUsage: 'Hidratar 1 cucharada en agua tibia o kéfir durante 15 minutos para activar su matriz de gel mucilaginoso antes de ingerirla.',
    productTrivia: {
      question: '¿Qué fenómeno físico-químico ocurre cuando las semillas de chía entran en contacto con agua tibia?',
      options: [
        'Liberan mucílago de polisacáridos solubles formando un hidrogel protector digestivo',
        'Se desintegran completamente convirtiéndose en gas carbónico',
        'Pierden todos sus ácidos grasos omega-3 por evaporación instantánea',
        'Aumentan drásticamente su carga glucémica convirtiéndose en sacarosa',
      ],
      correctIndex: 0,
      epistemicExplanation: 'La corteza de la semilla de chía es rica en mucílagos que absorben hasta 12 veces su peso en agua, prolongando la hidratación celular y el tránsito intestinal.',
    },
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
        nutrient: 'Ácido Hidroxicítrico (HCA)',
        metricValue: '2.8 g / 100g en pulpa/cáscara',
        impact: 'Inhibe la enzima ATP-citrato liasa frenando la lipogénesis',
        isGreen: true,
      },
      {
        nutrient: 'Benzofenonas y Xantonas',
        metricValue: '185 mg / 100g (Gutiferona A)',
        impact: 'Capacidad citotóxica antioxidante y antimicrobiana natural',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C Tropical',
        metricValue: '35 mg / 100g (39% VDR)',
        impact: 'Estimula la hidroxilación de prolina para colágeno endotelial',
        isGreen: true,
      },
      {
        nutrient: 'Potasio Hidroelectrolítico',
        metricValue: '240 mg / 100g',
        impact: 'Equilibrio osmótico celular y soporte muscular en calor tropical',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Gutiferona A (Guttiferone A)',
      mechanism: 'Benzofenona poliprenilada con propiedades antiproliferativas y neuroprotectoras frente a radicales libres.',
    },
    practicalUsage: 'Consumir la pulpa fresca entera y preparar infusiones con la cáscara secada al sol para extraer sus benzofenonas bioactivas.',
    productTrivia: {
      question: '¿Qué compuesto característico del Achachairú de Santa Cruz contribuye a la modulación metabólica de las grasas?',
      options: [
        'Ácido hidroxicítrico (HCA) y benzofenonas como la gutiferona A',
        'Cafeína sintética añadida por fertilizantes minerales',
        'Lactosa vegetal concentrada en sus semillas',
        'Aceite de palma hidrogenado de origen natural',
      ],
      correctIndex: 0,
      epistemicExplanation: 'El ácido hidroxicítrico (HCA) de la familia Clusiaceae ayuda a inhibir la lipogénesis hepática y modula el apetito de manera natural.',
    },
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
        metricValue: '2.780 mg / 100g (40x la naranja)',
        impact: 'Potencial redox celular incomparable y cofactor inmunológico',
        isGreen: true,
      },
      {
        nutrient: 'Antocianinas Riberinas',
        metricValue: '120 mg / 100g',
        impact: 'Regeneración retiniana y estabilidad del endotelio vascular',
        isGreen: true,
      },
      {
        nutrient: 'Ácido Elágico',
        metricValue: '64 mg / 100g',
        impact: 'Modulador epigenético de vías antiinflamatorias NF-kB',
        isGreen: true,
      },
      {
        nutrient: 'Potasio y Flavonoides',
        metricValue: '85 mg / 100g',
        impact: 'Favorece la biodisponibilidad y reciclado del ácido ascórbico',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Complejo Ácido Ascórbico + Bioflavonoides',
      mechanism: 'Sinergia natural de vitamina C no aislada que evita la excreción urinaria rápida y multiplica su vida media en plasma.',
    },
    practicalUsage: 'Disolver media cucharadita (2g) de pulpa liofilizada en agua fría; evitar hervir para no desnaturalizar la vitamina C.',
    productTrivia: {
      question: '¿Cuánta vitamina C posee el Camu Camu amazónico comparado con los cítricos convencionales como la naranja?',
      options: [
        'Aproximadamente entre 30 y 40 veces más ácido ascórbico por gramo',
        'Menos del 5%, ya que es un fruto silvestre ácido sin nutrientes',
        'Exactamente la misma cantidad debido a leyes termodinámicas',
        'Solo contiene vitamina C si se calienta por encima de los 100°C',
      ],
      correctIndex: 0,
      epistemicExplanation: 'El camu camu silvestre de las cuencas amazónicas bolivianas puede alcanzar hasta 3.000 mg de vitamina C por 100g de pulpa fresca.',
    },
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
        impact: 'Ácidos esteárico y oleico que nutren membranas celulares',
        isGreen: true,
      },
      {
        nutrient: 'Teacrina Estimulante Limpia',
        metricValue: '82 mg / 100g (sin cafeína)',
        impact: 'Energía sostenida sin taquicardia ni pico de cortisol',
        isGreen: true,
      },
      {
        nutrient: 'Fitoesteroles Protectores',
        metricValue: '320 mg / 100g',
        impact: 'Compite con el colesterol exógeno en micelas intestinales',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina B1 y B2',
        metricValue: '0.45 mg / 100g',
        impact: 'Metabolismo energético de lípidos y neurotransmisión',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Teacrina y Sulfuros Volátiles',
      mechanism: 'Alcaloide purínico que modula receptores de adenosina y dopamina promoviendo vigilia tranquila sin rebote adrenérgico.',
    },
    practicalUsage: 'Combinar su manteca prensada en frío con cacao silvestre o su pulpa cremosa con chía para batidos reconstituyentes.',
    productTrivia: {
      question: 'A diferencia del cacao convencional, ¿qué alcaloide estimulante limpio caracteriza al Copoazú?',
      options: [
        'Teacrina, que aporta vitalidad cerebral sin taquicardia ni sobrecarga adrenal',
        'Etanol concentrado que produce embriaguez inmediata',
        'Nicotina alcalina que paraliza los receptores nerviosos',
        'Anfetaminas sintéticas secretadas por su pulpa',
      ],
      correctIndex: 0,
      epistemicExplanation: 'El copoazú pertenece al género Theobroma pero contiene teacrina en vez de altas dosis de cafeína, generando lucidez prolongada y suave.',
    },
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
        nutrient: 'Pasiflorina Relajante',
        metricValue: '45 mg flavonoides sedantes',
        impact: 'Agonista natural de receptores GABA modulando estrés y sueño',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C Ácida',
        metricValue: '70 mg / 100g (78% VDR)',
        impact: 'Facilita la absorción de hierro vegetal y síntesis de colágeno',
        isGreen: true,
      },
      {
        nutrient: 'Carotenoides Provitamina A',
        metricValue: '1.240 mcg beta-caroteno',
        impact: 'Salud de mucosas gástricas y epitelio respiratorio',
        isGreen: true,
      },
      {
        nutrient: 'Ácido Cítrico Alcalinizante',
        metricValue: '3.8 g / 100g',
        impact: 'Favorece el ciclo de Krebs mitocondrial y digestión de carnes',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Pasiflorina y Crisina',
      mechanism: 'Flavonoides glicosidados que potencian la respuesta gabaérgica central aliviando la ansiedad y el insomnio de altura.',
    },
    practicalUsage: 'Tomar su jugo colado tibio antes de dormir o usarlo como marinada ácida para ablandar y enriquecer proteínas.',
    productTrivia: {
      question: '¿Qué efecto fisiológico produce la pasiflorina del tumbo yungueño en el sistema nervioso?',
      options: [
        'Modula positivamente los receptores GABA favoreciendo relajación y descanso reparador',
        'Provoca insomnio severo y taquicardia prolongada por 48 horas',
        'Anula el apetito borrando la memoria de corto plazo',
        'Convierte los glóbulos rojos en cristales de ácido úrico',
      ],
      correctIndex: 0,
      epistemicExplanation: 'Los principios activos de las passifloras andinas actúan sobre los receptores GABA-A cerebrales, reduciendo la hiperexcitabilidad neuronal.',
    },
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
        nutrient: 'Proteína Vegetal Rápida',
        metricValue: '25.8 g / 100g',
        impact: 'Rico en L-arginina promotora de óxido nítrico endotelial',
        isGreen: true,
      },
      {
        nutrient: 'Resveratrol Nativo',
        metricValue: '5.1 mcg / g en cutícula roja',
        impact: 'Activador de sirtuinas (SIRT1) y protección cardiovascular',
        isGreen: true,
      },
      {
        nutrient: 'Ácidos Grasos Monoinsaturados',
        metricValue: '24.4 g ácido oleico',
        impact: 'Equilibrio de triglicéridos séricos y fluidez de membrana',
        isGreen: true,
      },
      {
        nutrient: 'Niacina (Vitamina B3)',
        metricValue: '12.1 mg / 100g (75% VDR)',
        impact: 'Reparación de ADN y cofactor NAD+/NADH en respiración celular',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Resveratrol y L-Arginina',
      mechanism: 'Estimula la vasodilatación mediante la vía eNOS y ejerce protección neurovascular frente a daños isquémicos.',
    },
    practicalUsage: 'Tostar suavemente con cutícula intacta e incorporar en la tradicional Sopa de Maní con vegetales verdes para biodisponibilidad de niacina.',
    productTrivia: {
      question: '¿En qué parte del Maní Criollo de los Valles se concentra el potente antioxidante Resveratrol?',
      options: [
        'En la cutícula o piel rojiza que recubre cada grano de maní',
        'Únicamente en las raíces de la planta que se desechan',
        'En el polen transportado por abejas africanas',
        'Solo se genera si el maní es frito en aceites ultraprocesados',
      ],
      correctIndex: 0,
      epistemicExplanation: 'La cascarilla rojiza del maní nativo boliviano acumula polifenoles como el resveratrol para proteger la semilla de hongos y luz ultravioleta.',
    },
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
        nutrient: 'Capsaicina Termogénica',
        metricValue: '2.500 a 8.000 SHU',
        impact: 'Activa receptor TRPV1 acelerando gasto calórico basal y saciedad',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina C Concentrada',
        metricValue: '143 mg / 100g seco (158% VDR)',
        impact: 'Estimula defensas de la mucosa gastrointestinal y microcirculación',
        isGreen: true,
      },
      {
        nutrient: 'Capsantina y Luteína',
        metricValue: '18 mg / 100g',
        impact: 'Carotenoides que filtran la luz azul y resguardan la mácula ocular',
        isGreen: true,
      },
      {
        nutrient: 'Efecto Microbicida Gástrico',
        metricValue: 'Acción contra patógenos',
        impact: 'Inhibe sobrecrecimiento bacteriano patógeno en el lumen intestinal',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Capsaicina y Capsiacinoides',
      mechanism: 'Ligando selectivo del canal catiónico TRPV1 que libera endorfinas y aumenta el desacoplamiento mitocondrial UCP1.',
    },
    practicalUsage: 'Moler en batán de piedra con unas gotas de aceite vegetal andino para solubilizar la capsaicina y optimizar absorción.',
    productTrivia: {
      question: '¿A través de qué receptor neuronal actúa la capsaicina del Ají de Padilla para inducir termogénesis y analgesia?',
      options: [
        'Receptor de potencial transitorio V1 (TRPV1)',
        'Receptores opioides sintéticos de la médula espinal',
        'Receptor de insulina GLUT-4 muscular',
        'Receptor nicotínico de la placa neuromuscular periférica',
      ],
      correctIndex: 0,
      epistemicExplanation: 'La capsaicina estimula el receptor térmico TRPV1, provocando calor celular, secreción de endorfinas y activación metabólica.',
    },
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
        nutrient: 'Almidón Resistente Tipo 3',
        metricValue: '18.2 g / 100g tras cocción y frío',
        impact: 'Genera butirato en el colon, combustible selectivo de colonocitos',
        isGreen: true,
      },
      {
        nutrient: 'Ácidos Orgánicos Solarizados',
        metricValue: 'Reducción de oxalatos en 85%',
        impact: 'La técnica ancestral de asoleo neutraliza el ácido oxálico',
        isGreen: true,
      },
      {
        nutrient: 'Antocianinas Moradas',
        metricValue: '48 mg / 100g en variedades oscuras',
        impact: 'Protección vascular y freno al estrés oxidativo de altura',
        isGreen: true,
      },
      {
        nutrient: 'Hierro y Zinc Orgánicos',
        metricValue: '1.6 mg Fe / 0.8 mg Zn',
        impact: 'Cofactores en síntesis de hemoglobina y función inmune',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Almidón Retrógrado y Ácido Málico',
      mechanism: 'La solarización convierte almidones en azúcares simples y al enfriarse tras cocción forma almidón resistente pro-butirato.',
    },
    practicalUsage: 'Asolear las ocas durante 3 a 5 días antes de hervirlas; consumirlas tras dejarlas enfriar para maximizar el almidón resistente.',
    productTrivia: {
      question: '¿Qué proceso ancestral realizan los agricultores de los valles con la oca fresca para neutralizar su acidez y oxalatos?',
      options: [
        'El asoleo sobre paja durante varios días para transformar oxalatos en azúcares dulces',
        'El sumergimiento en lejía química concentrada',
        'La congelación instantánea con nitrógeno líquido industrial',
        'La fermentación con levaduras de cerveza importada',
      ],
      correctIndex: 0,
      epistemicExplanation: 'La exposición solar diurna hidroliza el ácido oxálico libre y activa enzimas que desdoblan almidones en azúcares aromáticos naturales.',
    },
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
        metricValue: '15.6 g proteína / 0.85g lisina',
        impact: 'Puntaje de aminoácidos perfecto (score químico 100) según la FAO',
        isGreen: true,
      },
      {
        nutrient: 'Escualeno Lipídico',
        metricValue: '4.2 g / 100g en su fracción grasa',
        impact: 'Precursor celular de esteroles y potente antioxidante cutáneo',
        isGreen: true,
      },
      {
        nutrient: 'Calcio y Magnesio Iónicos',
        metricValue: '215 mg Ca / 248 mg Mg',
        impact: 'Remineralización neuromuscular y fortaleza del sistema óseo',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Dietética Insoluble',
        metricValue: '7.8 g / 100g',
        impact: 'Mejora el peristaltismo y acelera la eliminación de sales biliares',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Escualeno y Rutina',
      mechanism: 'Triterpeno protector celular que oxigena tejidos profundos y flavonoide que estabiliza la fragilidad capilar sanguínea.',
    },
    practicalUsage: 'Reventar en sartén seca (pipocas de kiwicha) o cocer con canela en rama como cereal matutino denso en lisina.',
    productTrivia: {
      question: '¿Por qué el Amaranto o Kiwicha fue calificado por la FAO y la NASA como un alimento vegetal perfecto?',
      options: [
        'Por su perfil completo de aminoácidos con alta lisina y su riqueza en escualeno',
        'Porque es el único grano que no requiere agua ni tierra para germinar',
        'Debido a que reemplaza por completo todas las vitaminas farmacéuticas en 1 gramo',
        'Porque carece totalmente de proteínas y solo contiene carbohidratos simples',
      ],
      correctIndex: 0,
      epistemicExplanation: 'A diferencia de los cereales convencionales deficientes en lisina, el amaranto andino posee un balance de aminoácidos casi idéntico al patrón ideal de la OMS.',
    },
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
        nutrient: 'Potasio Cardioprotector',
        metricValue: '382 mg / 100g (11% VDR)',
        impact: 'Modulador de la tensión arterial y balance hidroelectrolítico',
        isGreen: true,
      },
      {
        nutrient: 'Acetogeninas de Pulpa',
        metricValue: 'Flavonoides bioactivos',
        impact: 'Capacidad citoprotectora y moduladora de enzimas oxidativas',
        isGreen: true,
      },
      {
        nutrient: 'Vitamina B6 (Piridoxina)',
        metricValue: '0.26 mg / 100g (18% VDR)',
        impact: 'Síntesis de serotonina, dopamina y metabolismo de homocisteína',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Prebiótica Suave',
        metricValue: '3.2 g / 100g',
        impact: 'Facilita el vaciado gástrico sin irritar la mucosa digestiva',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Anonacina y Quercetina',
      mechanism: 'Polifenoles que resguardan la microvasculatura cerebral y modulan la absorción equilibrada de sus fructosas naturales.',
    },
    practicalUsage: 'Consumir su pulpa madura fresca a temperatura ambiente; nunca masticar ni triturar las semillas negras duras.',
    productTrivia: {
      question: '¿Qué vitamina fundamental para la síntesis de neurotransmisores del bienestar aporta generosamente la Chirimoya?',
      options: [
        'Vitamina B6 (Piridoxina), esencial para sintetizar serotonina y GABA',
        'Vitamina K sintética de laboratorio',
        'Vitamina D3 en forma de hormona tiroidea',
        'Vitamina B12 exclusiva de fuentes cárnicas industriales',
      ],
      correctIndex: 0,
      epistemicExplanation: 'La pulpa de chirimoya es una fuente vegetal valiosa de vitamina B6, cofactor indispensable en la neurotransmisión y equilibrio anímico.',
    },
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
        impact: 'Antiespasmódico visceral y carminativo digestivo de acción rápida',
        isGreen: true,
      },
      {
        nutrient: 'Tagetona Carminativa',
        metricValue: 'Principio terpénico puro',
        impact: 'Elimina gases intestinales y favorece la secreción biliar digestiva',
        isGreen: true,
      },
      {
        nutrient: 'Flavonoides Antimicrobianos',
        metricValue: '62 mg polifenoles',
        impact: 'Inhibe Helicobacter pylori y fermentaciones bacterianas anómalas',
        isGreen: true,
      },
      {
        nutrient: 'Clorofila Purificadora',
        metricValue: '185 mg / 100g',
        impact: 'Quelación natural de metales y desodorización del tracto gástrico',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'cis-Oximeno y Dihidrotagetona',
      mechanism: 'Monoterpenos volátiles que relajan el músculo liso entérico y activan enzimas gástricas secretoras.',
    },
    practicalUsage: 'Añadir hojas frescas maceradas en llajwas o sopas al final de la cocción para preservar los terpenos volátiles.',
    productTrivia: {
      question: '¿Por qué la Wakataya es el condimento digestivo imprescindible en la culinaria andina tradicional?',
      options: [
        'Sus terpenos (oximeno y tagetona) actúan como antiespasmódicos y facilitan digerir legumbres pesadas',
        'Porque contiene grandes cantidades de azúcar que ocultan el sabor de la carne',
        'Porque disuelve los dientes evitando la masticación de alimentos duros',
        'Debido a que neutraliza toda la proteína convirtiéndola en agua pura',
      ],
      correctIndex: 0,
      epistemicExplanation: 'Los aceites esenciales volátiles de Tagetes minuta relajan el esfínter gástrico y previenen el meteorismo tras comidas densas en almidón.',
    },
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
        nutrient: 'Proteína Vegetal Récord',
        metricValue: '44.3 g / 100g seco',
        impact: 'Supera a la soya comercial con ratio óptimo de asimilación muscular',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Cardiosaludables',
        metricValue: '16.5 g (Omega-9 y 6)',
        impact: 'Perfil similar al aceite de oliva para salud arterial de altura',
        isGreen: true,
      },
      {
        nutrient: 'Carga Glucémica Casi Cero',
        metricValue: 'Carbohidratos netos < 8g',
        impact: 'No eleva la glucemia posprandial, apto para protocolos cetogénicos',
        isGreen: true,
      },
      {
        nutrient: 'Calcio y Fósforo Iónicos',
        metricValue: '450 mg Ca / 420 mg P',
        impact: 'Densidad mineral ósea resistente a la rarefacción atmosférica',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Lupanina y Esparteína (Desamargadas)',
      mechanism: 'Alcaloides quinolizidínicos que en trazas post-desamargado estimulan la secreción de insulina por células beta pancreáticas.',
    },
    practicalUsage: 'Consumir siempre desamargado en agua corriente andina; mezclar en ensaladas con limón o triturar en paté hiperproteico.',
    productTrivia: {
      question: '¿Qué proceso milenario aplican las comunidades altiplánicas al Tarwi para retirar sus alcaloides amargos?',
      options: [
        'Cocción y lavado continuo en corrientes de agua fluvial fría durante varios días',
        'Tostado a más de 300°C con sales de mercurio',
        'Irradiación con rayos X en cámaras presurizadas',
        'Adición de vinagre destilado caliente durante 5 minutos',
      ],
      correctIndex: 0,
      epistemicExplanation: 'El flujo constante de agua limpia y fría disuelve y arrastra los alcaloides hidrosolubles (lupanina), dejando una leguminosa hiperproteica pura.',
    },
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
        metricValue: '15.2 mg / 100g (108% VDR)',
        impact: 'Prevención de anemia ferropénica y fatiga hipóxica de alta montaña',
        isGreen: true,
      },
      {
        nutrient: 'Proteína sin Saponinas Amargas',
        metricValue: '17.8 g / 100g completa',
        impact: 'No requiere lavado agresivo protegiendo sus nutrientes hidrosolubles',
        isGreen: true,
      },
    {
      nutrient: 'Flavonoides Quercetina e Isorhamnetina',
      metricValue: '160 mg / 100g',
      impact: 'Potente antiinflamatorio vascular contra la hipoxia altiplánica',
      isGreen: true,
    },
    {
      nutrient: 'Fibra Dietética Prebiótica',
      metricValue: '11.5 g / 100g',
      impact: 'Regula el tránsito intestinal lento provocado por el frío extremo',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Isorhamnetina y Ácido Ferúlico',
    mechanism: 'Polifenoles que neutralizan especies reactivas de oxígeno generadas por la intensa radiación UV del altiplano.',
  },
  practicalUsage: 'Consumir en forma de pito de cañahua tostada con leche vegetal o agua tibia al amanecer para rendimiento físico sostenido.',
  productTrivia: {
    question: '¿Qué ventaja de procesamiento tiene la Cañahua sobre la Quinua convencional al cosecharse?',
    options: [
      'Carece de saponinas amargas en su pericarpio, por lo que no requiere desamargado agresivo',
      'No tiene cáscara y se disuelve instantáneamente en la boca',
      'Es un animal marino microscópico que no necesita cosecha agrícola',
      'Posee gluten artificial que aglutina la masa sin agua',
    ],
    correctIndex: 0,
    epistemicExplanation: 'Chenopodium pallidicaule no acumula capas densas de saponinas hemolíticas en su cutícula, conservando íntegros sus minerales sin largos lavados.',
  },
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
      nutrient: 'Almidón Resistente Retrógrado',
      metricValue: '28.5 g / 100g',
      impact: 'Máxima producción de ácido butírico en colon y microbiota saciada',
      isGreen: true,
    },
    {
      nutrient: 'Calcio Concentrado por Deshidratación',
      metricValue: '110 mg / 100g en tunta',
      impact: 'El lavado en río fija sales de calcio mejorando la biodisponibilidad',
      isGreen: true,
    },
    {
      nutrient: 'Vida Útil Biológica Extrema',
      metricValue: 'Durabilidad > 10 años',
      impact: 'Seguridad alimentaria ancestral inmune a hongos y humedad',
      isGreen: true,
    },
    {
      nutrient: 'Carbohidratos Complejos Lentos',
      metricValue: '72.4 g carbohidratos lentos',
      impact: 'Glucosa plasmática estable para faenas físicas en climas gélidos',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Almidón Retrógrado Tipo RS3',
    mechanism: 'Estructura cristalina recalcitrante generada por ciclos térmicos naturales de congelación (-15°C) y liofilización solar.',
  },
  practicalUsage: 'Remojar durante la noche anterior, pellizcar en trozos pequeños y cocinar en Chairo paceño con wakataya para digestión óptima.',
  productTrivia: {
    question: '¿Qué principio científico de conservación descubrieron los sabios tiwanakotas al inventar el Chuño?',
    options: [
      'La liofilización natural mediante congelación nocturna y sublimación solar diurna',
      'La fermentación alcohólica acelerada en barriles de madera de roble',
      'El sellado al vacío con plásticos poliméricos derivados del petróleo',
      'La deshidratación con microondas volcánicas subterráneas',
    ],
    correctIndex: 0,
    epistemicExplanation: 'A más de 3.800m, la baja presión atmosférica, las heladas nocturnas y el sol diurno logran sublimar el agua celular sin dañar los almidones complejos.',
  },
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
      nutrient: 'Proteína con Balance FAO Óptimo',
      metricValue: '16.2 g / 100g (9 esenciales)',
      impact: 'Matriz perfecta de aminoácidos comparativa al suero de leche',
      isGreen: true,
    },
    {
      nutrient: 'Magnesio y Fósforo Celular',
      metricValue: '210 mg Mg / 410 mg P',
      impact: 'Síntesis de ATP y rendimiento cardíaco en hipoxia de gran altitud',
      isGreen: true,
    },
    {
      nutrient: 'Ácidos Grasos Esenciales',
      metricValue: '6.7 g (Omega-6 y 9)',
      impact: 'Fluidez y resistencia de membranas celulares frente a la sequedad',
      isGreen: true,
    },
    {
      nutrient: 'Índice Glucémico Bajo',
      metricValue: 'IG ~ 35 (Carga glicémica controlada)',
      impact: 'Sin fluctuaciones bruscas de glucosa ni picos de insulina',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Ecdisteroides y Quercetina',
    mechanism: 'Fitoecdisteroides naturales (20-hidroxiecdisona) que estimulan la síntesis proteica no androgénica en músculo esquelético.',
  },
  practicalUsage: 'Lavar frotando suavemente con agua fría para eliminar saponinas residuales; hervir con proporción 1 taza de quinua por 2 de caldo.',
  productTrivia: {
    question: '¿Por qué la Quinua Real que crece alrededor de los Salares de Uyuni y Coipasa es nutricionalmente superior?',
    options: [
      'Por los suelos volcánicos híper-mineralizados y la radiación que densifican sus aminoácidos',
      'Porque es regada artificialmente con agua azucarada por satélites espaciales',
      'Debido a que crece dentro de cavernas oscuras sin tocar la luz solar',
      'Porque contiene conservantes sintéticos añadidos por el viento salino',
    ],
    correctIndex: 0,
    epistemicExplanation: 'El estrés abiótico extremo (salinidad, radiación UV y heladas) activa metabolitos secundarios que elevan su contenido proteico y de ecdisteroides.',
  },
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
      metricValue: 'Lípidos bioactivos exclusivos',
      impact: 'Inhiben la enzima FAAH elevando la anandamida (molécula de la dicha)',
      isGreen: true,
    },
    {
      nutrient: 'Glucosinolatos Adaptógenos',
      metricValue: '1.2 g / 100g',
      impact: 'Modulan el eje hipotálamo-hipófisis-adrenal frente a la fatiga crónica',
      isGreen: true,
    },
    {
      nutrient: 'Zinc y Selenio Energéticos',
      metricValue: '3.8 mg Zn / 85 mcg Se',
      impact: 'Espermatogénesis, vigor hormonal y respuesta inmunológica',
      isGreen: true,
    },
    {
      nutrient: 'Hierro de Alta Puna',
      metricValue: '16.6 mg / 100g (118% VDR)',
      impact: 'Combate la anemia de altura oxigenando la masa muscular',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Macamidas (N-bencilamidas)',
    mechanism: 'Compuestos lipídicos únicos que interactúan con el sistema endocannabinoide para modular vitalidad, libido y resistencia al estrés.',
  },
  practicalUsage: 'Consumir siempre cocida o gelatinizada (nunca cruda) en batidos mañaneros con cacao para evitar malestar estomacal.',
  productTrivia: {
    question: '¿Qué compuestos bioactivos exclusivos de la raíz de Maca modulan el sistema endocannabinoide mejorando el vigor?',
    options: [
      'Macamidas y macaenos, que inhiben la degradación de anandamida cerebral',
      'Glucosa pura cristalizada sin ningún mineral asociado',
      'Péptidos sintéticos derivados del caucho amazónico',
      'Acetato de plomo natural producido por el suelo rocoso',
    ],
    correctIndex: 0,
    epistemicExplanation: 'Las macamidas actúan como inhibidores reversibles de la amida hidrolasa de ácidos grasos (FAAH), prolongando el tono endocannabinoide positivo.',
  },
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
      impact: 'Neutraliza especies reactivas de oxígeno y protege capilares sanguíneos',
      isGreen: true,
    },
    {
      nutrient: 'Potasio Hidroosmótico',
      metricValue: '480 mg / 100g (14% VDR)',
      impact: 'Regulación del tono vascular y prevención de calambres musculares',
      isGreen: true,
    },
    {
      nutrient: 'Vitamina C Andina',
      metricValue: '22 mg / 100g (25% VDR)',
      impact: 'Cofactor antioxidante preservado cuando se cuece al vapor con cáscara',
      isGreen: true,
    },
    {
      nutrient: 'Almidón Lento de Digestión',
      metricValue: '17.5 g carbohidratos complejos',
      impact: 'Suministro constante de energía sin picos descompensados de glucosa',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Petunidina y Malvidina',
    mechanism: 'Pigmentos flavonoides antociánicos que protegen la pared endotelial frente a la inflamación provocada por frío extremo.',
  },
  practicalUsage: 'Cocer al vapor o hervir con cáscara limpia para evitar la lixiviación de minerales y antocianinas al agua de cocción.',
  productTrivia: {
    question: '¿Por qué es fundamental consumir la Papa Huaycha andina cocida con su cáscara o piel?',
    options: [
      'Porque en la corteza y zona subepidérmica se concentran las antocianinas, potasio y vitamina C',
      'Porque la pulpa interior no tiene ningún valor nutritivo',
      'Para evitar que la papa explote por presión atmosférica',
      'Porque la piel contiene saborizantes artificiales que no se pueden lavar',
    ],
    correctIndex: 0,
    epistemicExplanation: 'La mayor densidad de polifenoles protectores y minerales de la papa nativa se ubica en los primeros 2 milímetros bajo la piel.',
  },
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
      impact: 'Antiespasmódico gástrico fulminante y alivio del soroche (mal de altura)',
      isGreen: true,
    },
    {
      nutrient: 'Calcio Iónico Vegetal',
      metricValue: '2.230 mg / 100g hojas secas',
      impact: 'Fuente vegetal sobresaliente para remineralización ósea',
      isGreen: true,
    },
    {
      nutrient: 'Fósforo y Hierro Andino',
      metricValue: '269 mg P / 22.4 mg Fe',
      impact: 'Soporte hemoglobínico y respiración mitocondrial en hipoxia',
      isGreen: true,
    },
    {
      nutrient: 'Acción Anti-Helicobacter pylori',
      metricValue: 'Eficacia antimicrobiana probada',
      impact: 'Inhibe el asentamiento de bacterias patógenas en la mucosa estomacal',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Pulegona, Mentol y Carvacrol',
    mechanism: 'Monoterpenos volátiles que relajan el esfínter esofágico, expulsan gases y bloquean canales de calcio en músculo liso.',
  },
  practicalUsage: 'Infusionar 3 a 5 hojas secas en agua recién hervida durante 4 minutos tapado; tomar inmediatamente tras comidas pesadas.',
  productTrivia: {
    question: '¿Qué propiedad tradicional convierte a la Muña en el remedio predilecto de los viajeros del altiplano?',
    options: [
      'Alivia instantáneamente el mal de montaña (soroche) y los espasmos gastrointestinales',
      'Induce un sueño profundo de más de 20 horas continuas',
      'Eleva la presión arterial a niveles de emergencia cardiovascular',
      'Congela los alimentos para conservarlos sin refrigeración',
    ],
    correctIndex: 0,
    epistemicExplanation: 'Los monoterpenos volátiles de Minthostachys mollis dilatan los bronquios facilitando la oxigenación y disipan cólicos estomacales.',
  },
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
      impact: 'Broncodilatación profunda y descongestión respiratoria en frío polar',
      isGreen: true,
    },
    {
      nutrient: 'Flavonoides Triterpénicos',
      metricValue: 'Antioxidantes de cumbre',
      impact: 'Protección celular frente a la radiación cósmica y viento glacial',
      isGreen: true,
    },
    {
      nutrient: 'Aceite Esencial Alcanforado',
      metricValue: 'Vaporización bioactiva',
      impact: 'Claridad mental y estimulación de receptores olfativos límbicos',
      isGreen: true,
    },
    {
      nutrient: 'Acción Antiséptica Aérea',
      metricValue: 'Purificación microbiana',
      impact: 'Inactiva esporas y patógenos bacterianos suspendidos en el aire',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Resinoides y Ácido Tuvárico',
    mechanism: 'Compuestos aromáticos triterpénicos que ejercen acción antiinflamatoria en el árbol bronquial y estimulación neurológica.',
  },
  practicalUsage: 'Inhalar los vapores de su infusión caliente en agua de manantial o usar hojas secas en sahumados rituales de purificación.',
  productTrivia: {
    question: '¿Qué beneficio fisiológico brindan las resinas balsámicas de la Koa a más de 4.200 msnm en el Sajama?',
    options: [
      'Favorecen la apertura de vías respiratorias y oxigenación ante el aire gélido y enrarecido',
      'Anulan por completo la necesidad de respirar oxígeno por varias horas',
      'Paralizan las cuerdas vocales para evitar el gasto energético del habla',
      'Transforman el agua corporal en vapor inflamable',
    ],
    correctIndex: 0,
    epistemicExplanation: 'Las resinas aromáticas de Diplostephium relajan el árbol traqueobronquial permitiendo un intercambio gaseoso más eficiente en aire con baja presión de O2.',
  },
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

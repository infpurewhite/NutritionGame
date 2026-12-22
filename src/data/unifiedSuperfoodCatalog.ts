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
        impact: 'Activador primordial de glutatión peroxidasa y biosíntesis tiroidea',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Cardiosaludables',
        metricValue: '69 g / 100g (Omega-6 y 9)',
        impact: 'Regula el perfil lipídico sérico y reduce colesterol LDL',
        isGreen: true,
      },
      {
        nutrient: 'Proteína Vegetal Completa',
        metricValue: '13 g / 100g',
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
      mechanism: 'Benzofenona estudiada en el laboratorio. Sin efectos demostrados en personas.',
    },
    practicalUsage: 'Consumir la pulpa fresca entera y preparar infusiones con la cáscara secada al sol para extraer sus benzofenonas bioactivas.',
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
        metricValue: '160 mg / 100g',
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
        metricValue: '0.47 mg Fe / 0.14 mg Zn',
        impact: 'Cofactores en síntesis de hemoglobina y función inmune',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Almidón Retrógrado y Ácido Málico',
      mechanism: 'La solarización convierte almidones en azúcares simples y al enfriarse tras cocción forma almidón resistente pro-butirato.',
    },
    practicalUsage: 'Asolear las ocas durante 3 a 5 días antes de hervirlas; consumirlas tras dejarlas enfriar para maximizar el almidón resistente.',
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
        metricValue: '159 mg Ca / 248 mg Mg',
        impact: 'Remineralización neuromuscular y fortaleza del sistema óseo',
        isGreen: true,
      },
      {
        nutrient: 'Fibra Dietética Insoluble',
        metricValue: '6.7 g / 100g',
        impact: 'Mejora el peristaltismo y acelera la eliminación de sales biliares',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Escualeno y Rutina',
      mechanism: 'Triterpeno protector celular que oxigena tejidos profundos y flavonoide que estabiliza la fragilidad capilar sanguínea.',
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
        metricValue: '3 g / 100g',
        impact: 'Facilita el vaciado gástrico sin irritar la mucosa digestiva',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Anonacina y Quercetina',
      mechanism: 'Polifenoles que resguardan la microvasculatura cerebral y modulan la absorción equilibrada de sus fructosas naturales.',
    },
    practicalUsage: 'Consumir su pulpa madura fresca a temperatura ambiente; nunca masticar ni triturar las semillas negras duras.',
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
        metricValue: '11.6 g / 100g cocido',
        impact: 'Supera a la soya comercial con ratio óptimo de asimilación muscular',
        isGreen: true,
      },
      {
        nutrient: 'Grasas Cardiosaludables',
        metricValue: '8.6 g (Omega-9 y 6)',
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
        metricValue: '30 mg Ca / 100g cocido',
        impact: 'Densidad mineral ósea resistente a la rarefacción atmosférica',
        isGreen: true,
      },
    ],
    bioactiveCompound: {
      name: 'Lupanina y Esparteína (Desamargadas)',
      mechanism: 'Alcaloides quinolizidínicos que en trazas post-desamargado estimulan la secreción de insulina por células beta pancreáticas.',
    },
    practicalUsage: 'Consumir siempre desamargado en agua corriente andina; mezclar en ensaladas con limón o triturar en paté hiperproteico.',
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
        nutrient: 'Proteína sin Saponinas Amargas',
        metricValue: '15.7 g / 100g',
        impact: 'No requiere lavado agresivo protegiendo sus nutrientes hidrosolubles',
        isGreen: true,
      },
    {
      nutrient: 'Flavonoides Quercetina e Isorhamnetina',
      metricValue: '36–144 mg / 100g (quinua y cañahua)',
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
      metricValue: '44 mg / 100g',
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
      metricValue: '14.1 g / 100g (9 esenciales)',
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
      metricValue: '6.1 g (Omega-6 y 9)',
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
      metricValue: '14.7 mg / 100g',
      impact: 'Hierro vegetal, que se absorbe mejor con vitamina C',
      isGreen: true,
    },
  ],
  bioactiveCompound: {
    name: 'Macamidas (N-bencilamidas)',
    mechanism: 'Compuestos lipídicos únicos que interactúan con el sistema endocannabinoide para modular vitalidad, libido y resistencia al estrés.',
  },
  practicalUsage: 'Consumir siempre cocida o gelatinizada (nunca cruda) en batidos mañaneros con cacao para evitar malestar estomacal.',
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
      metricValue: '19.7 mg / 100g',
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

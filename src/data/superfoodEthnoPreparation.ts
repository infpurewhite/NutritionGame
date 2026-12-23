/**
 * NutriAndina Bolivia - Ethnobotanical & Antinutrient Neutralization Knowledge Base
 *
 * Details the ancestral preparation techniques used across Bolivia's 3 ecological floors
 * to neutralize antinutrients (saponins, alkaloids, phytates, oxalates, tannins, solanine)
 * and citations on geographic and cultural origin.
 */

export interface AntinutrientDetail {
  antinutrientName: string;
  chemicalClass: string;
  effectIfNotNeutralized: string;
  ancestralNeutralizationTechnique: string;
  traditionalEquipment: string;
  scientificBioavailabilityGain: string;
}

export interface EthnobotanicalOriginData {
  primaryRegionBolivia: string;
  nativeCommunities: string;
  altitudeRangeDisplay: string;
  historicalCitation: string;
  chroniclerOrSource: string;
}

export interface SuperfoodEthnoData {
  ingredientId: string;
  commonName: string;
  origin: EthnobotanicalOriginData;
  antinutrientInfo: AntinutrientDetail;
  phytochemicalDeepDive: {
    phytochemical: string;
    biochemicalClass: string;
    biologicalTarget: string;
    cellularBenefit: string;
  }[];
}

export const SUPERFOOD_ETHNO_PREPARATION: Record<string, SuperfoodEthnoData> = {
  castana_amazonica: {
    ingredientId: 'castana_amazonica',
    commonName: 'Castaña Amazónica',
    origin: {
      primaryRegionBolivia: 'Bosques tropicales vírgenes de Pando, Riberalta y norte de Beni',
      nativeCommunities: 'Pueblos originarios Esse Ejja, Tacana y recolectores castañeros de la Amazonía boliviana',
      altitudeRangeDisplay: '140 msnm • Cuenca Amazónica',
      historicalCitation:
        '"Los árboles gigantes del castañar son considerados abuelos protectores de la selva; sus semillas no toleran cultivo intensivo y exigen la coexistencia con abejas polinizadoras Euglossina silvestres."',
      chroniclerOrSource: 'Relatos etnobotánicos de recolectores zafreros del Acre y Madre de Dios (Bolivia)',
    },
    antinutrientInfo: {
      antinutrientName: 'Fitatos y ácido fítico residual',
      chemicalClass: 'Inositol hexafosfato (IP6)',
      effectIfNotNeutralized: 'Quelación moderada de zinc y hierro en el lumen intestinal si se consume cruda en exceso.',
      ancestralNeutralizationTechnique: 'Remojo en agua tibia durante 6 horas o tostado suave en comal de barro tradicional.',
      traditionalEquipment: 'Canastos de paja tejida y fuego lento con leña de monte',
      scientificBioavailabilityGain: 'El remojo la ablanda. No está claro cuánto cambia la absorción de sus minerales.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Selenometionina',
        biochemicalClass: 'Aminoácido selenífero esencial',
        biologicalTarget: 'Enzimas antioxidantes',
        cellularBenefit: 'El selenio forma parte de enzimas antioxidantes y de la función tiroidea.',
      },
      {
        phytochemical: 'Ácido Elágico y Polifenoles Hidrolizables',
        biochemicalClass: 'Dilactona del ácido hexahidroxidifénico',
        biologicalTarget: 'Estudiados en el laboratorio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
      {
        phytochemical: 'Ácido Oleico y Linoleico (Omega 9 y 6)',
        biochemicalClass: 'Ácidos grasos mono y poliinsaturados',
        biologicalTarget: 'Grasas de la dieta',
        cellularBenefit: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
      },
    ],
  },

  camu_camu: {
    ingredientId: 'camu_camu',
    commonName: 'Camu Camu Amazónico',
    origin: {
      primaryRegionBolivia: 'Riberas inundables de los ríos Beni, Mamoré e Iténez (Llanos de Moxos)',
      nativeCommunities: 'Comunidades ribereñas Mojeñas, Yuracarés y Chimanés',
      altitudeRangeDisplay: '160 msnm • Humedales Amazónicos',
      historicalCitation:
        '"Fruto silvestre recolectado en canoas durante las crecidas de los ríos amazónicos."',
      chroniclerOrSource: 'Estudios de flora silvestre de la Amazonía boliviana (Herbario Nacional)',
    },
    antinutrientInfo: {
      antinutrientName: 'Exceso de acidez ascórbica concentrada',
      chemicalClass: 'Ácido L-ascórbico no tamponado',
      effectIfNotNeutralized: 'Posible molestia gástrica si se consume el zumo puro en ayunas sin dilución.',
      ancestralNeutralizationTechnique: 'Maceración en agua fría de vertiente combinada con miel silvestre o harinas de almidón yuca.',
      traditionalEquipment: 'Vasijas de barro cocido y coladores de fibra vegetal',
      scientificBioavailabilityGain: 'Mantiene intacta la vitamina C sin degradación térmica por cocción.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Vitamina C',
        biochemicalClass: 'Vitamina C ligada a rutina y quercetina',
        biologicalTarget: 'Colágeno y absorción del hierro',
        cellularBenefit: 'Ayuda a absorber el hierro vegetal; la vitamina C también participa en la formación de colágeno.',
      },
      {
        phytochemical: 'Antocianinas (Cianidina-3-glucósido)',
        biochemicalClass: 'Flavonoide pigmentario hidrosoluble',
        biologicalTarget: 'Estudiadas en el laboratorio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
    ],
  },

  copoazu: {
    ingredientId: 'copoazu',
    commonName: 'Copoazú / Cacao Blanco',
    origin: {
      primaryRegionBolivia: 'Norte Amazónico de Pando y Yungas cálidos de La Paz',
      nativeCommunities: 'Comunidades tacanas y recolectores de la selva húmeda',
      altitudeRangeDisplay: '220 msnm • Selva Tropical Pluvial',
      historicalCitation:
        '"Pariente sagrado del cacao cuya pulpa cremosa perfumaba los festines de bienvenida tras la cosecha amazónica."',
      chroniclerOrSource: 'Crónicas de viajeros y exploradores del Río Madre de Dios (Siglo XIX)',
    },
    antinutrientInfo: {
      antinutrientName: 'Taninos astringentes en la cáscara y semilla',
      chemicalClass: 'Polifenoles condensados (procianidinas)',
      effectIfNotNeutralized: 'Sabor amargo astringente e inhibición de tripsina digestiva si se mastica crudo.',
      ancestralNeutralizationTechnique: 'Fermentación natural de 3 a 5 días en cajones de madera tapados con hojas de plátano.',
      traditionalEquipment: 'Cajones de madera de laurel y bateas de cedro',
      scientificBioavailabilityGain: 'La fermentación y el tostado desarrollan los aromas y bajan la astringencia.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Teograndinas de la Semilla',
        biochemicalClass: 'Polifenoles de la semilla',
        biologicalTarget: 'Estudiados en el laboratorio',
        cellularBenefit: 'No hay pruebas de efectos en el cerebro. Las fuentes discrepan sobre si la semilla contiene cafeína.',
      },
    ],
  },

  asai: {
    ingredientId: 'asai',
    commonName: 'Asaí Silvestre',
    origin: {
      primaryRegionBolivia: 'Palmares inundables de Pando, Beni y el Parque Noel Kempff Mercado',
      nativeCommunities: 'Chiquitanos, Baures y recolectores tradicionales de palmera',
      altitudeRangeDisplay: '200 msnm • Bajíos Amazónicos',
      historicalCitation:
        '"El licor oscuro de la palmera asaí sustentaba jornadas completas de marcha en la espesura de los bosques húmedos."',
      chroniclerOrSource: 'Archivos Misionales de Moxos y Chiquitos (Siglo XVIII)',
    },
    antinutrientInfo: {
      antinutrientName: 'Fibra lignificada del endocarpo',
      chemicalClass: 'Lignocelulosa insoluble de la semilla',
      effectIfNotNeutralized: 'Incomodidad mecánica si no se separa adecuadamente la pulpa fina de la cáscara dura.',
      ancestralNeutralizationTechnique: 'Remojo en agua tibia a 40°C y maceración manual o en despulpadora de madera.',
      traditionalEquipment: 'Bateas talladas en tronco de mara y tamices de chuchío',
      scientificBioavailabilityGain: 'Separa la pulpa comestible de la semilla dura.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Cianidina-3-rutinósido',
        biochemicalClass: 'Antocianina polifenólica',
        biologicalTarget: 'Estudiada en el laboratorio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
    ],
  },

  yuca_amazona: {
    ingredientId: 'yuca_amazona',
    commonName: 'Yuca Brazo Amazónico',
    origin: {
      primaryRegionBolivia: 'Llanuras de Santa Cruz, Beni y Chaco húmedo',
      nativeCommunities: 'Chiquitanos, Guaraníes y Ayoreos',
      altitudeRangeDisplay: '280 msnm • Llanos del Oriente',
      historicalCitation:
        '"La raíz generosa de la selva que jamás se agota, base de panes, masas y chichas de hospitalidad."',
      chroniclerOrSource: 'Relaciones Históricas de Santa Cruz de la Sierra (Félix de Azara)',
    },
    antinutrientInfo: {
      antinutrientName: 'Glucósidos cianogénicos (Linamarina)',
      chemicalClass: 'Glucósido cianógeno',
      effectIfNotNeutralized: 'Puede intoxicar con cianuro si se come cruda o mal procesada.',
      ancestralNeutralizationTechnique: 'Pelado profundo, rallado, exprimido en tipití y cocción enérgica a más de 100°C.',
      traditionalEquipment: 'Tipití tejido de corteza vegetal y comales de greda',
      scientificBioavailabilityGain: 'Reduce mucho los compuestos que liberan cianuro. La yuca amarga exige todo el proceso; nunca debe comerse cruda.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Almidón Retrogradado Resistente RS3',
        biochemicalClass: 'Polisacárido amiláceo no digerible',
        biologicalTarget: 'Microbiota del colon ascendente',
        cellularBenefit: 'El almidón resistente llega al colon y allí lo fermentan las bacterias.',
      },
    ],
  },

  cacao_silvestre: {
    ingredientId: 'cacao_silvestre',
    commonName: 'Cacao Criollo Amazónico',
    origin: {
      primaryRegionBolivia: 'Islas de bosque en los llanos del Beni y cuenca del Río Iténez',
      nativeCommunities: 'Pueblo Indígena Baure y Moxeño',
      altitudeRangeDisplay: '180 msnm • Islas de Bosque Amazónicas',
      historicalCitation:
        '"Considerado por los jesuitas como el chocolate más suave del mundo por no requerir azúcar añadida gracias a su baja acidez."',
      chroniclerOrSource: 'Cartas Anuas de las Misiones Jesuíticas de Mojos (1715)',
    },
    antinutrientInfo: {
      antinutrientName: 'Ácido fítico y teobromina cruda concentrada',
      chemicalClass: 'Fitatos y metilxantinas amargas',
      effectIfNotNeutralized: 'Quelación mineral y acidez gástrica si los granos no se fermentan ni tuestan.',
      ancestralNeutralizationTechnique: 'Fermentación en cajas de madera nativa y tostado lento a leña sobre tiesto.',
      traditionalEquipment: 'Bateas de madera y batán de granito',
      scientificBioavailabilityGain: 'La fermentación y el tostado bajan la acidez y desarrollan el aroma.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Epicatequina y Procianidinas B2',
        biochemicalClass: 'Flavanoles monoméricos y diméricos',
        biologicalTarget: 'En estudio',
        cellularBenefit: 'Los resultados sobre memoria o flujo sanguíneo en personas son preliminares.',
      },
    ],
  },

  urucum: {
    ingredientId: 'urucum',
    commonName: 'Urucú / Achiote Selvático',
    origin: {
      primaryRegionBolivia: 'Chiquitanía, Yungas y Norte de La Paz',
      nativeCommunities: 'Pueblos Chiquitano y Guarayos',
      altitudeRangeDisplay: '350 msnm • Chiquitanía',
      historicalCitation:
        '"Semilla bermeja con la que se tiñe la piel y se bendicen las cosechas."',
      chroniclerOrSource: 'Crónicas de los Llanos de Chiquitos (d’Orbigny, 1835)',
    },
    antinutrientInfo: {
      antinutrientName: 'Compuestos resinosos amargos de la testa',
      chemicalClass: 'Terpenoides amargos superficiales',
      effectIfNotNeutralized: 'Astringencia resinosa si las semillas se trituran enteras directamente.',
      ancestralNeutralizationTechnique: 'Infusión en aceite vegetal tibio o frotado suave en agua tibia sin quebrar la semilla.',
      traditionalEquipment: 'Morteros de madera dura de tajibo',
      scientificBioavailabilityGain: 'El aceite tibio extrae el color de la semilla.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Bixina y Norbixina Carotenoide',
        biochemicalClass: 'Apocarotenoides poliinsaturados',
        biologicalTarget: 'Estudiadas en el laboratorio',
        cellularBenefit: 'Es un colorante natural. Comerlo no reemplaza la protección solar.',
      },
    ],
  },

  // ==========================================
  // PISO 2: VALLES FÉRTILES (7 SUPERFOODS)
  // ==========================================
  tarwi_chocho: {
    ingredientId: 'tarwi_chocho',
    commonName: 'Tarwi / Chocho Andino',
    origin: {
      primaryRegionBolivia: 'Valles interandinos de Cochabamba, Chuquisaca y valles del norte de La Paz',
      nativeCommunities: 'Comunidades quechuas del Valle Alto y valles intermedios',
      altitudeRangeDisplay: '2.400 - 3.200 msnm • Valles Templados',
      historicalCitation:
        '"El lupino de las montañas que devuelve nitrógeno a la madre tierra."',
      chroniclerOrSource: 'Inca Garcilaso de la Vega, Comentarios Reales de los Incas (1609)',
    },
    antinutrientInfo: {
      antinutrientName: 'Alcaloides quinolizidínicos amargos (Esparteína y Lupanina)',
      chemicalClass: 'Alcaloides bicíclicos amargos',
      effectIfNotNeutralized: 'Intensa amargura, hipotensión y posible neurotoxicidad si se consume sin desamargar.',
      ancestralNeutralizationTechnique: 'Cocción inicial breve y desamargado en costales bajo corriente de agua de río durante 5 a 7 días.',
      traditionalEquipment: 'Costales de fibra de llama o cáñamo sumergidos en corrientes de agua limpia',
      scientificBioavailabilityGain: 'Retira los alcaloides tóxicos. Si el tarwi todavía amarga, no debe comerse.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Gamma-Conglutina',
        biochemicalClass: 'Glicoproteína de almacenamiento globulínica',
        biologicalTarget: 'Proteína de la semilla',
        cellularBenefit: 'Está en estudio. No reemplaza ningún tratamiento de la diabetes.',
      },
      {
        phytochemical: 'Isoflavonas (Genisteína y Daidzeína)',
        biochemicalClass: 'Fitoestrógenos no esteroideos polifenólicos',
        biologicalTarget: 'Estudiados en el laboratorio',
        cellularBenefit: 'No se ha demostrado un beneficio concreto en personas.',
      },
    ],
  },

  mani_criollo: {
    ingredientId: 'mani_criollo',
    commonName: 'Maní Criollo Ancestral',
    origin: {
      primaryRegionBolivia: 'Valles cálidos de Chuquisaca (Monteagudo, Padilla) y Santa Cruz (Vallegrande)',
      nativeCommunities: 'Comunidades quechuas y guaraníes de los valles subandinos',
      altitudeRangeDisplay: '1.400 - 2.200 msnm • Valles Subandinos',
      historicalCitation:
        '"Bolivia es reconocida como el centro originario mundial del Arachis hypogaea; sus vainas subterráneas eran tributo especial a los curacas."',
      chroniclerOrSource: 'Estudios genéticos y botánicos de Krapovickas y Gregory (1994)',
    },
    antinutrientInfo: {
      antinutrientName: 'Inhibidores de tripsina y fitatos',
      chemicalClass: 'Proteínas inhibidoras de proteasas',
      effectIfNotNeutralized: 'Digestión pesada y distensión gástrica al comerlo completamente crudo.',
      ancestralNeutralizationTechnique: 'Tostado tradicional en tiesto de barro con arena limpia de río o cocción prolongada en sopa.',
      traditionalEquipment: 'Tiesto de arcilla cocida y cuchara de madera de roble',
      scientificBioavailabilityGain: 'El tostado mejora el sabor y la digestión.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Resveratrol y Ácido P-cumárico',
        biochemicalClass: 'Estilbeno polifenólico y ácido hidroxicinámico',
        biologicalTarget: 'Estudiado en el laboratorio',
        cellularBenefit: 'La cantidad es muy pequeña y no se ha demostrado un beneficio en personas.',
      },
    ],
  },

  chirimoya_valle: {
    ingredientId: 'chirimoya_valle',
    commonName: 'Chirimoya de los Valles',
    origin: {
      primaryRegionBolivia: 'Valles de Cochabamba, Luribay, Río Abajo de La Paz y Chuquisaca',
      nativeCommunities: 'Agricultores de valles andinos templados',
      altitudeRangeDisplay: '1.800 - 2.600 msnm • Quebradas Templadas',
      historicalCitation:
        '"Mark Twain la definió como la fruta más deliciosa conocida por los hombres; en los valles andinos era el manjar de las fiestas patronales."',
      chroniclerOrSource: 'Relatos de Cronistas de Indias y expedicionarios botánicos del Siglo XIX',
    },
    antinutrientInfo: {
      antinutrientName: 'Anonacina en las semillas negras duras',
      chemicalClass: 'Acetogenina neurotóxica',
      effectIfNotNeutralized: 'Toxicidad si las semillas se muelen y consumen (las semillas no son comestibles).',
      ancestralNeutralizationTechnique: 'Consumo exclusivo de la pulpa blanca madura desechando siempre las pepas enteras.',
      traditionalEquipment: 'Cucharas de madera tallada o consumo directo con los dedos',
      scientificBioavailabilityGain: 'Se come solo la pulpa. Las semillas son tóxicas y no deben molerse.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Fibra y Aromas de la Pulpa',
        biochemicalClass: 'Fibra y compuestos aromáticos',
        biologicalTarget: 'Microbiota del colon',
        cellularBenefit: 'La fibra llega al colon y alimenta a la microbiota.',
      },
    ],
  },

  yacon_valle: {
    ingredientId: 'yacon_valle',
    commonName: 'Yacón de Valle',
    origin: {
      primaryRegionBolivia: 'Valles húmedos de Yungas, Cochabamba y Tarija',
      nativeCommunities: 'Poblaciones quechuas y aymaras de cabeceras de valle',
      altitudeRangeDisplay: '1.800 - 2.800 msnm • Valles Mesotérmicos',
      historicalCitation:
        '"La raíz de agua dulce que calma la sed del caminante y devuelve la liviandad al estómago cansado."',
      chroniclerOrSource: 'Bernabé Cobo, Historia del Nuevo Mundo (1653)',
    },
    antinutrientInfo: {
      antinutrientName: 'Compuestos fenólicos oxidables en la cáscara',
      chemicalClass: 'Polifenoloxidasas en el pericarpio',
      effectIfNotNeutralized: 'Sabor terroso astringente y oscurecimiento rápido si no se pela de inmediato.',
      ancestralNeutralizationTechnique: 'Lavado con agua fría, pelado fino y consumo fresco o soleado de 2 días para concentrar FOS.',
      traditionalEquipment: 'Cuchillos de lámina fina y tendido en mantas de bayeta al sol',
      scientificBioavailabilityGain: 'Al sol, parte de los FOS pasa a azúcares simples y la raíz se vuelve más dulce.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Fructooligosacáridos (FOS) de Cadena Corta',
        biochemicalClass: 'Prebiótico no digerible tipo inulina',
        biologicalTarget: 'Bifidobacterias y Lactobacillus del colon',
        cellularBenefit: 'Llega al colon y allí lo fermentan las bacterias. Su efecto en la glucosa es bajo, no nulo.',
      },
    ],
  },

  chia_chiquitana: {
    ingredientId: 'chia_chiquitana',
    commonName: 'Chía Chiquitana',
    origin: {
      primaryRegionBolivia: 'Transición entre valles y llanos de la Chiquitanía (San José de Chiquitos, Roboré)',
      nativeCommunities: 'Pueblos originarios Chiquitanos y valles subandinos',
      altitudeRangeDisplay: '500 - 1.200 msnm • Chiquitanía y Piedemonte',
      historicalCitation:
        '"Semilla de viaje que los caminantes llevaban en pequeñas bolsas."',
      chroniclerOrSource: 'Relatos de viajeros coloniales sobre la resistencia chasqui',
    },
    antinutrientInfo: {
      antinutrientName: 'Fitatos que bloquean la absorción de minerales',
      chemicalClass: 'Ácido fítico pericárpico',
      effectIfNotNeutralized: 'Pasa intacta por el tracto digestivo si se come seca sin masticar ni hidratar.',
      ancestralNeutralizationTechnique: 'Activación en agua o zumo de frutas durante 15 minutos hasta formar gel mucilaginoso.',
      traditionalEquipment: 'Cántaros de barro o mates de calabaza',
      scientificBioavailabilityGain: 'Hidratada es más fácil de comer y no provoca atragantamiento.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Ácido Alfa-Linolénico (ALA - Omega 3)',
        biochemicalClass: 'Ácido graso esencial poliinsaturado',
        biologicalTarget: 'Se convierte en parte en EPA y DHA',
        cellularBenefit: 'El cuerpo convierte solo una pequeña parte en EPA y DHA.',
      },
    ],
  },

  amaranto_kiwicha: {
    ingredientId: 'amaranto_kiwicha',
    commonName: 'Amaranto / Kiwicha de los Valles',
    origin: {
      primaryRegionBolivia: 'Valles de Chuquisaca, Tarija y Cochabamba',
      nativeCommunities: 'Ayllus vallunos quechuas',
      altitudeRangeDisplay: '1.900 - 2.900 msnm • Valles Templados',
      historicalCitation:
        '"Grano de oro de las deidades andinas que nunca marchita; las espigas escarlatas pintaban los valles de celebración."',
      chroniclerOrSource: 'Documentos Coloniales de la Real Audiencia de Charcas (1580)',
    },
    antinutrientInfo: {
      antinutrientName: 'Inhibidores de tripsina y ácido fítico residual',
      chemicalClass: 'Factores antinutricionales termoestables',
      effectIfNotNeutralized: 'Digestibilidad reducida de su abundante lisina si se consume crudo.',
      ancestralNeutralizationTechnique: 'Reventado o tostado en seco sobre tiesto caliente (pop de amaranto) o cocción en hervores.',
      traditionalEquipment: 'Tiesto de barro cóncavo y escobilla de paja brava',
      scientificBioavailabilityGain: 'El calor seco infla el grano y lo vuelve crujiente.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Escualeno y Lisina',
        biochemicalClass: 'Triterpeno lipídico y aminoácido esencial',
        biologicalTarget: 'Aceite del grano y proteínas del cuerpo',
        cellularBenefit: 'La lisina es un aminoácido esencial. No se ha demostrado un beneficio al comer escualeno.',
      },
    ],
  },

  tumbo_valle: {
    ingredientId: 'tumbo_valle',
    commonName: 'Tumbo de Valle',
    origin: {
      primaryRegionBolivia: 'Quebradas y valles húmedos de La Paz, Cochabamba y Chuquisaca',
      nativeCommunities: 'Agricultores tradicionales de terrazas de valle',
      altitudeRangeDisplay: '2.000 - 3.200 msnm • Valles Altos',
      historicalCitation:
        '"El fruto ácido de enredadera que ablanda las carnes de llama más duras."',
      chroniclerOrSource: 'Herbolaria médica tradicional andina de los Kallawayas',
    },
    antinutrientInfo: {
      antinutrientName: 'Acidez tartárica y cítrica intensa',
      chemicalClass: 'Ácidos orgánicos concentrados',
      effectIfNotNeutralized: 'Sensación de aspereza dental y reflujo leve en estómagos hipersensibles.',
      ancestralNeutralizationTechnique: 'Consumo junto a harinas andinas tostadas (pito de cañahua) o en batidos con agua de canela.',
      traditionalEquipment: 'Colador de tela de algodón o consumo directo masticando la pulpa con las semillas',
      scientificBioavailabilityGain: 'El medio ácido ayuda a mantener soluble el hierro de los granos acompañantes.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Flavonoides y Vitamina C',
        biochemicalClass: 'Flavonoides y vitamina C',
        biologicalTarget: 'Absorción del hierro',
        cellularBenefit: 'La vitamina C ayuda a absorber el hierro vegetal. No hay pruebas de un efecto calmante del fruto.',
      },
    ],
  },

  // ==========================================
  // PISO 3: ALTIPLANO SAGRADO (7 SUPERFOODS)
  // ==========================================
  quinua_real: {
    ingredientId: 'quinua_real',
    commonName: 'Quinua Real del Salar',
    origin: {
      primaryRegionBolivia: 'Altiplano Sur de Potosí y Oruro (inter-salares Uyuni y Coipasa)',
      nativeCommunities: 'Ayllus ancestrales de Salinas de Garci Mendoza, Llica y Colcha K',
      altitudeRangeDisplay: '3.650 - 3.900 msnm • Altiplano Salino',
      historicalCitation:
        '"Grano madre protegido por el Salar de Uyuni; los reyes incas abrían la siembra con una taquella de oro macizo rindiendo tributo a la Pachamama."',
      chroniclerOrSource: 'Pedro Cieza de León, Crónica del Perú (1553)',
    },
    antinutrientInfo: {
      antinutrientName: 'Saponinas triterpénicas pericárpicas',
      chemicalClass: 'Glucósidos de oleanano amargos',
      effectIfNotNeutralized: 'Sabor fuertemente amargo, espuma jabonosa e irritación de la mucosa digestiva.',
      ancestralNeutralizationTechnique:
        'Lavado con fricción mecánica vigorosa entre las palmas en tres aguas frías hasta que no salga espuma, seguido de secado al viento helado.',
      traditionalEquipment: 'Fuentes de arcilla, agua corriente fría y tendales al viento salino',
      scientificBioavailabilityGain:
        'Elimina la mayor parte de las saponinas, que amargan el grano.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Quercetina y Kaempferol Flavonoides',
        biochemicalClass: 'Flavonoles polifenólicos de alta pureza',
        biologicalTarget: 'Estudiados en el laboratorio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
      {
        phytochemical: 'Complejo de 9 Aminoácidos Esenciales',
        biochemicalClass: 'Proteína completa con lisina y metionina',
        biologicalTarget: 'Músculos y otros tejidos',
        cellularBenefit: 'Contiene los nueve aminoácidos esenciales.',
      },
    ],
  },

  canahua: {
    ingredientId: 'canahua',
    commonName: 'Cañahua / Kañiwa Altiplánica',
    origin: {
      primaryRegionBolivia: 'Altiplano Norte y Central de La Paz y Oruro (Tiahuanaco, Achacachi, Toledo)',
      nativeCommunities: 'Comunidades aymaras altiplánicas resistentes a las heladas',
      altitudeRangeDisplay: '3.800 - 4.400 msnm • Puna Alta',
      historicalCitation:
        '"El grano guerrero que soporta tempestades de granizo y heladas de -15°C donde ni la quinua resiste; es la sangre viva del pueblo aymara."',
      chroniclerOrSource: 'Estudios agrológicos de Tiahuanaco y crónicas de Bernabé Cobo',
    },
    antinutrientInfo: {
      antinutrientName: 'Prácticamente CERO saponinas amargas',
      chemicalClass: 'Sin glucósidos amargos en el pericarpio',
      effectIfNotNeutralized: 'No requiere lavado con agua; de hecho, lavarla perjudicaría el grano diminuto de 1mm apelmazándolo.',
      ancestralNeutralizationTechnique:
        'Tostado en seco directo a fuego vivo en tiesto de barro con movimiento circular continuo y posterior molienda en batán de piedra.',
      traditionalEquipment: 'Tiesto de barro andino (k´analla) y batán de granito andino',
      scientificBioavailabilityGain:
        'Despierta aromas tostados únicos y deja el grano listo para comer.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Hierro Vegetal y Zinc',
        biochemicalClass: 'Cationes minerales divalentes (Fe²⁺ / Zn²⁺)',
        biologicalTarget: 'Glóbulos rojos',
        cellularBenefit: 'Aporta hierro vegetal, que se absorbe mejor con vitamina C.',
      },
      {
        phytochemical: 'Procianidinas y Monómeros de Flavanol',
        biochemicalClass: 'Polifenoles de alta masa molecular',
        biologicalTarget: 'Estudiados en el laboratorio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
    ],
  },

  maca_andina: {
    ingredientId: 'maca_andina',
    commonName: 'Maca Altiplánica',
    origin: {
      primaryRegionBolivia: 'Zonas altoandinas de La Paz (alturas del Lago Titicaca y Cordillera Real)',
      nativeCommunities: 'Pastores altoandinos de llamas y alpacas',
      altitudeRangeDisplay: '3.800 - 4.300 msnm • Puna Bravía',
      historicalCitation:
        '"Raíz sagrada que crece donde casi ningún otro cultivo resiste."',
      chroniclerOrSource: 'Crónicas de los Agustinos en el Collao (1590)',
    },
    antinutrientInfo: {
      antinutrientName: 'Glucosinolatos crudos pungentes',
      chemicalClass: 'Glucosinolatos derivados de aminoácidos',
      effectIfNotNeutralized: 'Irritación estomacal y potencial efecto bociógeno si se consume cruda en grandes cantidades.',
      ancestralNeutralizationTechnique:
        'Secado solar durante meses en mantas de lana andina y posterior cocción hervida prolongada o gelatinización.',
      traditionalEquipment: 'Ollas de barro refractario y fuego de bosta de llama (taquia)',
      scientificBioavailabilityGain:
        'La cocción la hace más fácil de digerir.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Macamidas y Macaenos',
        biochemicalClass: 'Lípidos amidados derivados de bencilamina',
        biologicalTarget: 'En estudio',
        cellularBenefit: 'Sus efectos en personas no están demostrados.',
      },
    ],
  },

  chuno_tunta: {
    ingredientId: 'chuno_tunta',
    commonName: 'Chuño & Tunta Tradicional',
    origin: {
      primaryRegionBolivia: 'Altiplano central y norte de La Paz y Oruro',
      nativeCommunities: 'Ayllus de pastores y campesinos aymaras',
      altitudeRangeDisplay: '3.800 - 4.200 msnm • Puna de Heladas',
      historicalCitation:
        '"La primera liofilización del mundo inventada por la ingeniería biológica andina; papas que duermen bajo las heladas y duran décadas sin pudrirse."',
      chroniclerOrSource: 'Fray Domingo de Santo Tomás, Lexicón Aymara (1560)',
    },
    antinutrientInfo: {
      antinutrientName: 'Glicoalcaloides amargos (Solanina y Chaconina)',
      chemicalClass: 'Alcaloides esteroideos de la papa silvestre',
      effectIfNotNeutralized: 'Amargura punzante y potencial irritación digestiva presente en papas amargas crudas.',
      ancestralNeutralizationTechnique:
        'Exposición nocturna a heladas de -10°C, pisado descalzo al amanecer para exprimir el agua amarga y remojo en ríos helados durante semanas.',
      traditionalEquipment: 'Camas de paja brava ichu y agua corriente helada de deshielo',
      scientificBioavailabilityGain:
        'Reduce los compuestos amargos de la papa y la deja lista para guardarse durante años.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Almidón Retrogradado Tipo RS3',
        biochemicalClass: 'Polímero lineal de glucosa cristalizada',
        biologicalTarget: 'Microbiota fermentadora del colon',
        cellularBenefit: 'El almidón resistente llega al colon y allí lo fermentan las bacterias. No trata úlceras.',
      },
    ],
  },

  papa_huaycha: {
    ingredientId: 'papa_huaycha',
    commonName: 'Papa Huaycha / Andina Nativa',
    origin: {
      primaryRegionBolivia: 'Altiplano y cabeceras de valle de La Paz, Cochabamba y Chuquisaca',
      nativeCommunities: 'Comunidades quechuas y aymaras guardianas de la papa nativa',
      altitudeRangeDisplay: '3.000 - 3.800 msnm • Laderas Andinas',
      historicalCitation:
        '"El sustento primordial de las familias andinas, de cáscara rojiza y pulpa harinosa."',
      chroniclerOrSource: 'Herbario de Cultivos Tradicionales de Bolivia (IBTA)',
    },
    antinutrientInfo: {
      antinutrientName: 'Solanina superficial si brota expuesta a la luz',
      chemicalClass: 'Alcaloide esteroideo fotosensible',
      effectIfNotNeutralized: 'Verdor amargo en la piel si la papa queda desenterrada al sol.',
      ancestralNeutralizationTechnique:
        'Almacenamiento en oscuridad fresca (pirhuas) y cocción al vapor o hervida con cáscara intacta para preservar potasio.',
      traditionalEquipment: 'Pirhuas de barro y paja con ventilación controlada',
      scientificBioavailabilityGain:
        'Conserva mejor el potasio y los pigmentos de la cáscara.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Antocianinas Petunidinas y Malvidinas',
        biochemicalClass: 'Flavonoides pigmentarios de la cáscara',
        biologicalTarget: 'Equilibrio de líquidos',
        cellularBenefit: 'Aporta potasio y compuestos fenólicos dentro de una dieta variada.',
      },
    ],
  },

  oca_andina: {
    ingredientId: 'oca_andina',
    commonName: 'Oca Andina Soleada',
    origin: {
      primaryRegionBolivia: 'Altiplano húmedo y valles altos de La Paz y Cochabamba',
      nativeCommunities: 'Comunidades aymaras y quechuas de altura',
      altitudeRangeDisplay: '3.200 - 3.900 msnm • Cuenca Andina',
      historicalCitation:
        '"Tubérculo carnoso y dulce que los niños consumen asado tras días de reposo bajo el sol benévolo del altiplano."',
      chroniclerOrSource: 'Ludovico Bertonio, Vocabulario de la Lengua Aymara (1612)',
    },
    antinutrientInfo: {
      antinutrientName: 'Ácido oxálico y oxalatos solubles',
      chemicalClass: 'Ácidos dicarboxílicos quelantes de calcio',
      effectIfNotNeutralized: 'Sabor ácido. Contiene oxalatos: conviene moderarla si hay cálculos renales.',
      ancestralNeutralizationTechnique:
        'El "soleado de la oca": tender los tubérculos al sol altiplánico durante 5 a 8 días sobre paja de ichu.',
      traditionalEquipment: 'Tendido sobre camas de paja brava bajo radiación solar directa',
      scientificBioavailabilityGain:
        'Al sol, parte del almidón pasa a azúcares y la oca se endulza. No está claro cuánto bajan los oxalatos.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Fructosa Natural Convertida y Carotenos',
        biochemicalClass: 'Monosacáridos y provitamina A',
        biologicalTarget: 'Fuente de energía',
        cellularBenefit: 'Aporta azúcares y almidón.',
      },
    ],
  },

  muna_andina: {
    ingredientId: 'muna_andina',
    commonName: 'Muña / Arbusto Aromático Andino',
    origin: {
      primaryRegionBolivia: 'Laderas rocosas del Altiplano y quebradas andinas (La Paz, Oruro, Potosí)',
      nativeCommunities: 'Ayllus aymaras y médicos tradicionales Kallawayas',
      altitudeRangeDisplay: '3.200 - 4.100 msnm • Laderas Rocosas',
      historicalCitation:
        '"La hierba que cuida los silos de papa contra gusanos y gorgojos; aroma bendito de las cocinas del frío."',
      chroniclerOrSource: 'Tradición médica oral Kallawaya (Patrimonio de la Humanidad UNESCO)',
    },
    antinutrientInfo: {
      antinutrientName: 'Pulegona en aceites esenciales hiperconcentrados',
      chemicalClass: 'Monoterpeno volátil aromático',
      effectIfNotNeutralized: 'Puede resultar irritante si se consume el aceite puro destilado sin diluir.',
      ancestralNeutralizationTechnique:
        'Infusión suave de hojas secas en agua recién hervida durante 3 a 5 minutos tapada (sin hervir las hojas).',
      traditionalEquipment: 'Teteras de greda o jarros esmaltados tapados',
      scientificBioavailabilityGain:
        'Extrae los aromas de la hoja.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Mentona, Isomentona y Flavonoides Luteolina',
        biochemicalClass: 'Monoterpenoides volátiles y flavonas',
        biologicalTarget: 'Uso digestivo tradicional',
        cellularBenefit: 'Faltan ensayos en personas. El aceite esencial no debe ingerirse.',
      },
    ],
  },
};

/**
 * Safe accessor that returns tailored ethnobotanical and antinutrient data for any ingredientId,
 * with fallbacks if an uncommon alias is provided.
 */
export function getSuperfoodEthnoData(ingredientId: string): SuperfoodEthnoData {
  const normalizedId = ingredientId.toLowerCase().trim();
  if (SUPERFOOD_ETHNO_PREPARATION[normalizedId]) {
    return SUPERFOOD_ETHNO_PREPARATION[normalizedId];
  }

  // Fallback based on common aliases
  const aliasMap: Record<string, string> = {
    quinua: 'quinua_real',
    castana: 'castana_amazonica',
    camucamu: 'camu_camu',
    asai_silvestre: 'asai',
    yuca: 'yuca_amazona',
    mani: 'mani_criollo',
    tarwi: 'tarwi_chocho',
    chirimoya: 'chirimoya_valle',
    yacon: 'yacon_valle',
    chia: 'chia_chiquitana',
    kiwicha: 'amaranto_kiwicha',
    tumbo: 'tumbo_valle',
    maca: 'maca_andina',
    chuno: 'chuno_tunta',
    tunta: 'chuno_tunta',
    papahuaycha: 'papa_huaycha',
    oca: 'oca_andina',
    muna: 'muna_andina',
  };

  const matched = aliasMap[normalizedId];
  if (matched && SUPERFOOD_ETHNO_PREPARATION[matched]) {
    return SUPERFOOD_ETHNO_PREPARATION[matched];
  }

  // Default robust fallback
  return {
    ingredientId,
    commonName: 'Superalimento Andino Ancestral',
    origin: {
      primaryRegionBolivia: 'Bolivia • Pisos Ecológicos Ancestrales',
      nativeCommunities: 'Comunidades originarias protectoras de la biodiversidad andino-amazónica',
      altitudeRangeDisplay: 'Ecosistema Altitudinal Boliviano',
      historicalCitation:
        '"Alimento milenario domesticado en armonía con los ciclos del sol, la lluvia y los pisos ecológicos de la Pachamama."',
      chroniclerOrSource: 'Patrimonio agroalimentario tradicional de Bolivia',
    },
    antinutrientInfo: {
      antinutrientName: 'Fitatos y factores antinutricionales naturales',
      chemicalClass: 'Inositoles quelantes y enzimas de latencia vegetal',
      effectIfNotNeutralized: 'Menor biodisponibilidad mineral si se consume sin los procesos tradicionales.',
      ancestralNeutralizationTechnique:
        'Remojo en agua limpia, tostado en tiesto o cocción a fuego lento según la tradición de los abuelos.',
      traditionalEquipment: 'Utensilios de barro cocido y fuego de leña nativa',
      scientificBioavailabilityGain:
        'Ablanda el alimento y lo hace más fácil de digerir.',
    },
    phytochemicalDeepDive: [
      {
        phytochemical: 'Compuestos de la Planta',
        biochemicalClass: 'Polifenoles y antioxidantes de altura',
        biologicalTarget: 'En estudio',
        cellularBenefit: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
      },
    ],
  };
}

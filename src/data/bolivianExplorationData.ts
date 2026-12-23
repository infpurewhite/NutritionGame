import { getSectorTrivia } from './superfoodQuizzes';

export interface SectorProductProperties {
  macros: {
    protein: string;
    carbs: string;
    fats: string;
    fiber: string;
    calories: number;
  };
  keyMicronutrients: {
    name: string;
    amount: string;
    dailyValue: string;
    biologicalRole: string;
  }[];
  biologicalMechanism: string;
  altitudeAdaptation: string;
  traditionalPreparation: string;
  ancestralHealingLore: string;
}

export interface SectorProduct {
  ingredientId: string;
  name: string;
  nativeName: string;
  scientificName: string;
  imageEmoji: string;
  rarity: 'Común' | 'Ancestral' | 'Sagrado' | 'Legendario';
  properties: SectorProductProperties;
  pantryRewardGrams: number;
  xpReward: number;
}

export interface SectorTriviaChallenge {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  biologicalInsight: string;
}

export interface ExplorationSector {
  id: string;
  sectorNumber: number;
  levelNumber: number;
  worldKey: 'altiplano' | 'valles' | 'yungas' | 'amazonia';
  name: string;
  nativeName: string;
  department: string;
  altitude: string;
  climateAndBiome: string;
  heroLandscape: string;
  accentColor: 'amber' | 'rose' | 'emerald' | 'cyan' | 'purple';
  culturalHistory: string;
  geographicalFeatures: string[];
  products: SectorProduct[];
  triviaChallenge: SectorTriviaChallenge;
  xpCompletionReward: number;
}

export interface ExplorationLevel {
  levelNumber: number;
  worldKey: 'altiplano' | 'valles' | 'yungas' | 'amazonia';
  worldName: string;
  title: string;
  nativeTitle: string;
  region: string;
  altitudeRange: string;
  biomeOverview: string;
  requiredXp: number;
  accentGradient: string;
  borderAccent: string;
  badgeIdReward: string;
  badgeNameReward: string;
  sectors: ExplorationSector[];
}

export const BOLIVIAN_EXPLORATION_LEVELS: ExplorationLevel[] = [
  // ==========================================
  // MUNDO 1: ALTIPLANO & SALARES SAGRADOS
  // ==========================================
  {
    levelNumber: 1,
    worldKey: 'altiplano',
    worldName: 'Altiplano',
    title: 'Mundo 1: Altiplano & Salares Sagrados',
    nativeTitle: "Jach'a Puna • Salar Qhapaq",
    region: 'Potosí, Oruro & La Paz Altiplano',
    altitudeRange: '3.600 - 4.500 msnm',
    biomeOverview:
      'Meseta volcánica de vientos cortantes, salares infinitos y heladas que caen a -15°C. En esta tierra extrema brotan los cultivos que alimentaron a la civilización de Tiwanaku con almidón resistente y granos de oro.',
    requiredXp: 0,
    accentGradient: 'from-amber-600 via-orange-600 to-yellow-600',
    borderAccent: 'border-amber-500/60',
    badgeIdReward: 'puna_explorer',
    badgeNameReward: 'Guardián del Salar y la Puna',
    sectors: [
      {
        id: 'sector_uyuni_salina',
        sectorNumber: 1,
        levelNumber: 1,
        worldKey: 'altiplano',
        name: 'Sector 1: Desierto Blanco de Uyuni & Puna Austral',
        nativeName: 'Tunupa Salar • Uyuni Pampa',
        department: 'Potosí (3.656 msnm)',
        altitude: '3.656 - 4.100 msnm',
        climateAndBiome: 'Desierto salino de alta radiación solar UV y temperaturas bajo cero nocturnas.',
        heroLandscape: 'Costras poligonales de sal blanca frente al volcán sagrado Tunupa y cielo azul cobalto.',
        accentColor: 'amber',
        culturalHistory:
          'Los comunarios del intersalar de Salinas de Garci Mendoza han domesticado la Quinua Real por más de 5.000 años, nutriendo las plantas con cenizas volcánicas y guano de camélidos.',
        geographicalFeatures: [
          'Mayor reserva de sal y litio del planeta',
          'Suelos volcánicos alcalinos hipermineralizados',
          'Oscilación térmica de 30°C entre día y noche',
        ],
        xpCompletionReward: 120,
        products: [
          {
            ingredientId: 'quinua_real',
            name: 'Quinua Real del Salar',
            nativeName: 'Jupa Real / Kinwa',
            scientificName: 'Chenopodium quinoa willd',
            imageEmoji: '🌾',
            rarity: 'Sagrado',
            pantryRewardGrams: 250,
            xpReward: 60,
            properties: {
              macros: {
                protein: '14.1 g',
                carbs: '64.2 g',
                fats: '6.1 g',
                fiber: '7.0 g',
                calories: 368,
              },
              keyMicronutrients: [
                {
                  name: 'Magnesio',
                  amount: '197 mg',
                  dailyValue: '49%',
                  biologicalRole: 'El magnesio participa en la función muscular y nerviosa.',
                },
                {
                  name: 'Hierro Vegetal',
                  amount: '4.6 mg',
                  dailyValue: '26%',
                  biologicalRole: 'Aporta hierro vegetal, que se absorbe mejor con vitamina C en la misma comida.',
                },
                {
                  name: 'Zinc',
                  amount: '3.1 mg',
                  dailyValue: '28%',
                  biologicalRole: 'El zinc participa en la función inmunitaria.',
                },
              ],
              biologicalMechanism:
                'Contiene los nueve aminoácidos esenciales, además de fibra, hierro y magnesio.',
              altitudeAdaptation:
                'Aporta proteína completa para mantener la masa muscular dentro de una dieta variada.',
              traditionalPreparation:
                'Lavado en tres aguas para extraer saponinas protectoras, secado al viento altiplánico y graneado en olla de barro antes de cocción con fuego lento.',
              ancestralHealingLore:
                'Considerada el grano de los dioses por el pueblo Aymara; utilizada en rituales de Ch\'alla para agradecer a la Pachamama antes del inicio de la siembra.',
            },
          },
          {
            ingredientId: 'chuno_tunta',
            name: 'Chuño Liofilizado Ancestral',
            nativeName: "Ch'uñu • Tunta",
            scientificName: 'Solanum tuberosum liofilizado',
            imageEmoji: '🥔',
            rarity: 'Ancestral',
            pantryRewardGrams: 300,
            xpReward: 50,
            properties: {
              macros: {
                protein: '4.0 g',
                carbs: '79.4 g',
                fats: '0.2 g',
                fiber: '5.4 g',
                calories: 333,
              },
              keyMicronutrients: [
                {
                  name: 'Almidón Resistente Tipo 3',
                  amount: '12.4 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'El almidón resistente llega al colon y allí lo fermentan las bacterias.',
                },
                {
                  name: 'Calcio',
                  amount: '44 mg',
                  dailyValue: '9%',
                  biologicalRole: 'El calcio forma parte de los huesos y los dientes.',
                },
                {
                  name: 'Potasio',
                  amount: '410 mg',
                  dailyValue: '12%',
                  biologicalRole: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
                },
              ],
              biologicalMechanism:
                'Al congelar y secar la papa, una parte del almidón se vuelve más resistente a la digestión.',
              altitudeAdaptation:
                'Se prepara tradicionalmente en caldos calientes y reconfortantes.',
              traditionalPreparation:
                'Remojado nocturno, pisado rítmico descalzo sobre paja brava para eliminar agua y cocción prolongada con hierbas aromáticas.',
              ancestralHealingLore:
                'El primer alimento liofilizado de la humanidad (más de 2.000 años antes de la era moderna); reserva alimentaria que resistía décadas en tambos incaicos.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('chuno_tunta', 0, 2),
      },
      {
        id: 'sector_titikaka_tiwanaku',
        sectorNumber: 2,
        levelNumber: 1,
        worldKey: 'altiplano',
        name: 'Sector 2: Riberas Sagradas del Titikaka & Tiwanaku',
        nativeName: 'Titikaka Quta • Taypi Tiwanaku',
        department: 'La Paz Altiplano (3.812 msnm)',
        altitude: '3.812 - 4.100 msnm',
        climateAndBiome: 'Microclima lacustre templado por el lago Titicaca, rodeado de terrazas agrícolas prehispánicas (sukakollos).',
        heroLandscape: 'Aguas azul cobalto reflejando los nevados de la Cordillera Real con islas flotantes de totora e islas del Sol.',
        accentColor: 'rose',
        culturalHistory:
          'En Tiwanaku y Copacabana, los sabios agrónomos prehispánicos crearon camellones que amortiguaban las heladas y domesticaron la Cañahua y el Tarwi hiperproteico.',
        geographicalFeatures: [
          'Efecto termorregulador del lago Titicaca (más de 8.000 km²)',
          'Sistemas de sukakollos (camellones agrícolas prehispánicos)',
          'Suelos ricos en fósforo y nitrógeno biológico fijado por leguminosas',
        ],
        xpCompletionReward: 150,
        products: [
          {
            ingredientId: 'canahua',
            name: 'Cañahua Imperial de Altura',
            nativeName: 'Qañawa • Kaniwa',
            scientificName: 'Chenopodium pallidicaule',
            imageEmoji: '🪨',
            rarity: 'Legendario',
            pantryRewardGrams: 200,
            xpReward: 70,
            properties: {
              macros: {
                protein: '15.7 g',
                carbs: '62.5 g',
                fats: '7.5 g',
                fiber: '9.8 g',
                calories: 381,
              },
              keyMicronutrients: [
                {
                  name: 'Hierro No Hemo',
                  amount: '10.8 mg',
                  dailyValue: '85%',
                  biologicalRole: 'Aporta hierro vegetal, que se absorbe mejor con vitamina C en la misma comida. No reemplaza el tratamiento de una anemia.',
                },
                {
                  name: 'Flavonoides (Rutina y Quercetina)',
                  amount: '142 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
                },
                {
                  name: 'Calcio',
                  amount: '87 mg',
                  dailyValue: '11%',
                  biologicalRole: 'El calcio forma parte de los huesos y los dientes.',
                },
              ],
              biologicalMechanism:
                'Tiene más hierro que la quinua: 10,8 mg por 100 g en seco. Se absorbe mejor con vitamina C.',
              altitudeAdaptation:
                'Aporta hierro vegetal para la dieta de altura. La dieta no reemplaza la aclimatación.',
              traditionalPreparation:
                'Tostado suave en tiesto de arcilla hasta reventar el grano, molido en batán fino para obtener el aromático "pito de cañahua".',
              ancestralHealingLore:
                'Alimento de viaje de los caminantes andinos, disuelto en agua.',
            },
          },
          {
            ingredientId: 'tarwi_chocho',
            name: 'Tarwi / Chocho del Titikaka',
            nativeName: 'Tawri • Chuchu',
            scientificName: 'Lupinus mutabilis sweet',
            imageEmoji: '🫘',
            rarity: 'Sagrado',
            pantryRewardGrams: 200,
            xpReward: 65,
            properties: {
              macros: {
                protein: '11.6 g',
                carbs: '9.5 g',
                fats: '8.6 g',
                fiber: '2.8 g',
                calories: 140,
              },
              keyMicronutrients: [
                {
                  name: 'Proteína Vegetal Completa',
                  amount: '11.6 g',
                  dailyValue: '88%',
                  biologicalRole: 'La legumbre más proteica de los Andes.',
                },
                {
                  name: 'Lupenina y Fitoesteroles',
                  amount: '2.4 g',
                  dailyValue: 'Fibra',
                  biologicalRole: 'Un ensayo pequeño vio menos glucosa en personas con diabetes tipo 2. No reemplaza ningún tratamiento.',
                },
                {
                  name: 'Ácidos Grasos Omega-3 y 9',
                  amount: '4.8 g',
                  dailyValue: 'Insaturadas',
                  biologicalRole: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
                },
              ],
              biologicalMechanism:
                'Leguminosa con tanta proteína como la soya cuando está seca. Cocida y desamargada aporta 11,6 g por 100 g.',
              altitudeAdaptation:
                'Aporta proteína vegetal en el altiplano. No se ha demostrado que mejore la adaptación a la altura.',
              traditionalPreparation:
                'Se cuece y se desamarga en agua corriente durante días para retirar los alcaloides tóxicos; luego se muele.',
              ancestralHealingLore:
                'Legumbre andina muy antigua. El agua amarga del primer lavado se usa por tradición contra plagas del cultivo.',
            },
          },
          {
            ingredientId: 'muna_khoa',
            name: 'Muña Andina & Khoa Silvestre',
            nativeName: 'Muña • Khoa Andina',
            scientificName: 'Minthostachys mollis',
            imageEmoji: '🍃',
            rarity: 'Ancestral',
            pantryRewardGrams: 80,
            xpReward: 45,
            properties: {
              macros: {
                protein: '1.8 g',
                carbs: '8.4 g',
                fats: '0.4 g',
                fiber: '3.2 g',
                calories: 45,
              },
              keyMicronutrients: [
                {
                  name: 'Pulegona y Mentol',
                  amount: '3.8 ml/kg',
                  dailyValue: 'Aceite Esencial',
                  biologicalRole: 'Su uso digestivo es tradicional; faltan ensayos en personas.',
                },
                {
                  name: 'Calcio',
                  amount: '220 mg',
                  dailyValue: '22%',
                  biologicalRole: 'Una infusión usa muy poca hoja, así que aporta poco calcio.',
                },
                {
                  name: 'Flavonoides Protectores',
                  amount: '45 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Tiene actividad antioxidante en el laboratorio.',
                },
              ],
              biologicalMechanism:
                'Su aroma viene del aceite esencial. El uso digestivo es tradicional; faltan ensayos en personas.',
              altitudeAdaptation:
                'No se ha demostrado que alivie el mal de altura.',
              traditionalPreparation:
                'Infusión de hojas frescas recolectadas al amanecer, o aromatizante final en sopas tradicionales.',
              ancestralHealingLore:
                'Hierba usada por los Kallawayas y para conservar tubérculos almacenados.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('canahua', 0, 1),
      },
    ],
  },

  // ==========================================
  // MUNDO 2: VALLES INTERANDINOS FÉRTILES
  // ==========================================
  {
    levelNumber: 2,
    worldKey: 'valles',
    worldName: 'Valles',
    title: 'Mundo 2: Valles Interandinos Fértiles',
    nativeTitle: "Qhichwa Pacha • Sumaq Wayk'u",
    region: 'Cochabamba, Chuquisaca & Tarija',
    altitudeRange: '1.800 - 3.200 msnm',
    biomeOverview:
      'Quebradas abrigadas, riberas regadas por ríos de deshielo y tierra arcillosa rica en nutrientes. El corazón agrícola de Bolivia donde germinan leguminosas oleaginosas, ajíes ancestrales, chirimoyas y amaranto dorado.',
    requiredXp: 300,
    accentGradient: 'from-amber-600 via-yellow-600 to-orange-700',
    borderAccent: 'border-amber-500/60',
    badgeIdReward: 'valles_steward',
    badgeNameReward: 'Guardián del Vergel Valluno',
    sectors: [
      {
        id: 'sector_mizque_cliza',
        sectorNumber: 3,
        levelNumber: 2,
        worldKey: 'valles',
        name: 'Sector 3: Valle Alto de Mizque, Cliza & Valle Central',
        nativeName: "Mizque Mayu • Qucha Pampa",
        department: 'Cochabamba (2.558 msnm)',
        altitude: '2.400 - 2.800 msnm',
        climateAndBiome: 'Clima templado primaveral con vientos suaves y abundantes horas de sol.',
        heroLandscape: 'Campos rojizos de maní criollo y maizales dorados flanqueados por sauces llorones y acequias cristalinas.',
        accentColor: 'amber',
        culturalHistory:
          'Conocido como el "Granero de Bolivia" desde tiempos incaicos; zona de trueque (chhalaku) donde los pastores del altiplano bajaban a intercambiar chuño por maní y frutas.',
        geographicalFeatures: [
          'Suelos aluviales profundos y ricos en materia orgánica',
          'Riego tradicional mediante acequias de agua de vertiente cordillerana',
          'Clima óptimo para la concentración de ácidos grasos en semillas',
        ],
        xpCompletionReward: 180,
        products: [
          {
            ingredientId: 'mani_criollo',
            name: 'Maní Criollo Ancestral de Mizque',
            nativeName: "Ch\'uxña Ch\'uñu • Inka Maní",
            scientificName: 'Arachis hypogaea nativo',
            imageEmoji: '🥜',
            rarity: 'Ancestral',
            pantryRewardGrams: 220,
            xpReward: 60,
            properties: {
              macros: {
                protein: '25.8 g',
                carbs: '16.1 g',
                fats: '49.2 g',
                fiber: '8.5 g',
                calories: 567,
              },
              keyMicronutrients: [
                {
                  name: 'Resveratrol',
                  amount: '4.2 mg',
                  dailyValue: 'Trazas',
                  biologicalRole: 'La cantidad es muy pequeña y no se ha demostrado un beneficio en personas.',
                },
                {
                  name: 'Ácido Fólico (B9)',
                  amount: '240 mcg',
                  dailyValue: '60%',
                  biologicalRole: 'El folato participa en la formación de glóbulos rojos.',
                },
                {
                  name: 'Niacina (B3)',
                  amount: '12.1 mg',
                  dailyValue: '75%',
                  biologicalRole: 'La niacina participa en la obtención de energía de los alimentos.',
                },
              ],
              biologicalMechanism:
                'Semilla rica en proteína y en grasas insaturadas. Es un alérgeno importante.',
              altitudeAdaptation:
                'Aporta mucha energía en poco volumen.',
              traditionalPreparation:
                'Tostado en arena caliente de río para distribuir el calor parejo, pelado a mano y licuado en sopa de maní tradicional boliviana.',
              ancestralHealingLore:
                'Se han encontrado ofrendas de maní en tumbas prehispánicas.',
            },
          },
          {
            ingredientId: 'oca_andina',
            name: 'Oca Andina Asoleada',
            nativeName: 'Oqa • Apilla',
            scientificName: 'Oxalis tuberosa',
            imageEmoji: '🍠',
            rarity: 'Común',
            pantryRewardGrams: 350,
            xpReward: 40,
            properties: {
              macros: {
                protein: '0.7 g',
                carbs: '15.6 g',
                fats: '0.0 g',
                fiber: '2.4 g',
                calories: 53,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C Natural',
                  amount: '23.9 mg',
                  dailyValue: '48%',
                  biologicalRole: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
                },
                {
                  name: 'Fósforo',
                  amount: '36 mg',
                  dailyValue: '5%',
                  biologicalRole: 'El fósforo forma parte de los huesos.',
                },
                {
                  name: 'Hierro',
                  amount: '0.47 mg',
                  dailyValue: '10%',
                  biologicalRole: 'Aporta hierro vegetal, que se absorbe mejor con vitamina C en la misma comida.',
                },
              ],
              biologicalMechanism:
                'Al sol, parte del almidón pasa a azúcares y la oca se endulza. Conviene moderarla si hay cálculos renales.',
              altitudeAdaptation:
                'Aporta carbohidratos para reponer energía.',
              traditionalPreparation:
                'Horneada en rescoldo de leña o asada al sol en qhatawina con queso criollo.',
              ancestralHealingLore:
                'Tubérculo dulce festivo que deleita durante la cosecha de otoño en los valles interandinos.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('oca_andina', 0, 3),
      },
      {
        id: 'sector_padilla_cinti',
        sectorNumber: 4,
        levelNumber: 2,
        worldKey: 'valles',
        name: 'Sector 4: Quebradas Templadas de Padilla & Cañones de Cinti',
        nativeName: 'Waka Padilla • Cinti Quebrada',
        department: 'Chuquisaca & Tarija (2.100 msnm)',
        altitude: '1.800 - 2.400 msnm',
        climateAndBiome: 'Quebradas abrigadas con sol intenso, baja humedad y suelos pedregosos ricos en minerales.',
        heroLandscape: 'Serranías rojizas salpicadas de molles centenarios y terrazas repletas de ajíes secándose al sol.',
        accentColor: 'rose',
        culturalHistory:
          'Padilla y los valles cinteños son el epicentro de la biodiversidad de los ajíes nativos de Bolivia (género Capsicum), reconocidos con Denominación de Origen.',
        geographicalFeatures: [
          'Cañones fluviales con microclimas térmicos libres de heladas',
          'Suelos arcillosos calcáreos que intensifican el aroma capsular',
          'Secado tradicional al aire puro de la precordillera',
        ],
        xpCompletionReward: 200,
        products: [
          {
            ingredientId: 'aji_nativo_padilla',
            name: 'Ají Nativo de Padilla',
            nativeName: "Wayk'a • Uchu de Padilla",
            scientificName: 'Capsicum baccatum var. pendulum',
            imageEmoji: '🌶️',
            rarity: 'Ancestral',
            pantryRewardGrams: 120,
            xpReward: 55,
            properties: {
              macros: {
                protein: '1.9 g',
                carbs: '8.8 g',
                fats: '0.4 g',
                fiber: '3.0 g',
                calories: 40,
              },
              keyMicronutrients: [
                {
                  name: 'Capsaicina Pura',
                  amount: '2.8 mg',
                  dailyValue: 'Picante',
                  biologicalRole: 'Activa el receptor TRPV1, el mismo que detecta el calor.',
                },
                {
                  name: 'Vitamina C (Ácido Ascórbico)',
                  amount: '143 mg',
                  dailyValue: '180%',
                  biologicalRole: 'Vitamina que ayuda a absorber el hierro vegetal de la misma comida.',
                },
                {
                  name: 'Carotenoides (Capsantina)',
                  amount: '38 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Son los pigmentos que le dan el color rojo.',
                },
              ],
              biologicalMechanism:
                'Activa el receptor TRPV1, el mismo que detecta el calor. Por eso se siente como una quemadura.',
              altitudeAdaptation:
                'No está demostrado que mejore la circulación ni que evite el congelamiento.',
              traditionalPreparation:
                'Despepitado a mano, tostado leve en brasa para realzar notas ahumadas y molido en batán de piedra con gotas de agua caliente.',
              ancestralHealingLore:
                'Se usa en mesas rituales y para sazonar.',
            },
          },
          {
            ingredientId: 'chirimoya_valle',
            name: 'Chirimoya Real de los Valles',
            nativeName: 'Chirimoya • Manjar Blanco',
            scientificName: 'Annona cherimola',
            imageEmoji: '🍈',
            rarity: 'Ancestral',
            pantryRewardGrams: 250,
            xpReward: 55,
            properties: {
              macros: {
                protein: '1.6 g',
                carbs: '17.7 g',
                fats: '0.7 g',
                fiber: '3.0 g',
                calories: 75,
              },
              keyMicronutrients: [
                {
                  name: 'Potasio',
                  amount: '287 mg',
                  dailyValue: '8%',
                  biologicalRole: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
                },
                {
                  name: 'Vitamina C',
                  amount: '12.6 mg',
                  dailyValue: '16%',
                  biologicalRole: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
                },
                {
                  name: 'Vitamina B6 (Piridoxina)',
                  amount: '0.26 mg',
                  dailyValue: '20%',
                  biologicalRole: 'La vitamina B6 participa en el metabolismo de las proteínas y en la formación de hemoglobina.',
                },
              ],
              biologicalMechanism:
                'Aporta fibra, potasio y vitamina C.',
              altitudeAdaptation:
                'Aporta agua, potasio y carbohidratos después del esfuerzo.',
              traditionalPreparation:
                'Se come la pulpa bien madura con cuchara. Las semillas son tóxicas y se descartan.',
              ancestralHealingLore:
                'Es una de las frutas más apreciadas de los valles.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('aji_nativo_padilla', 0, 0),
      },
    ],
  },

  // ==========================================
  // MUNDO 3: YUNGAS & CEJA DE SELVA
  // ==========================================
  {
    levelNumber: 3,
    worldKey: 'yungas',
    worldName: 'Yungas',
    title: 'Mundo 3: Yungas & Ceja de Selva Subtropical',
    nativeTitle: 'Yunka Pacha • Bosque Nublado',
    region: 'La Paz Yungas & Cochabamba Chapare',
    altitudeRange: '800 - 2.500 msnm',
    biomeOverview:
      'Laderas nubladas vertiginosas donde las montañas andinas se zambullen en la cuenca amazónica. Niebla permanente, lluvias torrenciales y una exuberancia vegetal con frutas silvestres ricas en vitamina C y raíces prebióticas.',
    requiredXp: 650,
    accentGradient: 'from-cyan-600 via-teal-600 to-sky-700',
    borderAccent: 'border-cyan-500/60',
    badgeIdReward: 'yungas_conqueror',
    badgeNameReward: 'Caminante de la Niebla y los Yungas',
    sectors: [
      {
        id: 'sector_coroico_caranavi',
        sectorNumber: 5,
        levelNumber: 3,
        worldKey: 'yungas',
        name: 'Sector 5: Bosques Nublados de Coroico & Caranavi',
        nativeName: 'Quri Wayqu • Caranavi Chiri',
        department: 'La Paz Yungas (1.200 msnm)',
        altitude: '1.000 - 1.800 msnm',
        climateAndBiome: 'Bosque montano nublado perennemente húmedo con cascadas cristalinas y vegetación epífita.',
        heroLandscape: 'Laderas tapizadas de cafetales, platanales y parras de tumbo silvestre envueltas en bruma mística.',
        accentColor: 'cyan',
        culturalHistory:
          'Desde el Imperio Incaico a través del célebre camino prehispánico del Choro, los Chasquis transportaban frutas y plantas medicinales yungueñas hasta el Cusco y Tiwanaku.',
        geographicalFeatures: [
          'Pendientes abruptas con precipitación pluvial de más de 2.500 mm anuales',
          'Riqueza botánica de orquídeas, pasifloras y helechos gigantes arbóreos',
          'Intercambio bioecológico directo entre fauna andina y amazónica',
        ],
        xpCompletionReward: 220,
        products: [
          {
            ingredientId: 'tumbo_andino',
            name: 'Tumbo Andino Silvestre',
            nativeName: 'Tumpu • Tin-Tin',
            scientificName: 'Passiflora tripartita mollisima',
            imageEmoji: '🍋',
            rarity: 'Sagrado',
            pantryRewardGrams: 200,
            xpReward: 65,
            properties: {
              macros: {
                protein: '2.1 g',
                carbs: '12.1 g',
                fats: '0.4 g',
                fiber: '4.8 g',
                calories: 37,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C (Ácido Ascórbico)',
                  amount: '160 mg',
                  dailyValue: '75%',
                  biologicalRole: 'Ayuda a absorber el hierro vegetal de la misma comida.',
                },
                {
                  name: 'Passiflorina y Flavonoides',
                  amount: '2.5 mg',
                  dailyValue: 'En estudio',
                  biologicalRole: 'No hay pruebas de un efecto calmante del fruto.',
                },
                {
                  name: 'Vitamina A',
                  amount: '1.200 UI',
                  dailyValue: '24%',
                  biologicalRole: 'El cuerpo los convierte en vitamina A, necesaria para la vista y las mucosas.',
                },
              ],
              biologicalMechanism:
                'La vitamina C de la misma comida ayuda a absorber el hierro vegetal.',
              altitudeAdaptation:
                'Junto a la quinua o la cañahua, ayuda a absorber su hierro. No se ha demostrado que mejore la adaptación a la altura.',
              traditionalPreparation:
                'Exprimido fresco con lienzo para extraer el zumo ácido aromático, mezclado con infusión de muña o sobre caldos.',
              ancestralHealingLore:
                'Fruta de uso tradicional en los valles andinos.',
            },
          },
          {
            ingredientId: 'wakataya_huacatay',
            name: 'Wakataya Silvestre de Yungas',
            nativeName: 'Wakatay • Menta Negra',
            scientificName: 'Tagetes minuta',
            imageEmoji: '🌿',
            rarity: 'Ancestral',
            pantryRewardGrams: 100,
            xpReward: 45,
            properties: {
              macros: {
                protein: '2.2 g',
                carbs: '6.4 g',
                fats: '0.5 g',
                fiber: '3.0 g',
                calories: 42,
              },
              keyMicronutrients: [
                {
                  name: 'Tagetona y Ocimeno',
                  amount: '4.5 ml/kg',
                  dailyValue: 'Digestivo',
                  biologicalRole: 'Aporta acidez y aroma a la comida.',
                },
                {
                  name: 'Polifenoles',
                  amount: '65 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Tiene actividad antioxidante en el laboratorio.',
                },
                {
                  name: 'Calcio y Hierro',
                  amount: '85 mg',
                  dailyValue: '8%',
                  biologicalRole: 'En las cantidades que se usan, su aporte es pequeño.',
                },
              ],
              biologicalMechanism:
                'Sus aceites esenciales le dan su aroma intenso. No trata parásitos ni infecciones.',
              altitudeAdaptation:
                'Da sabor a sopas y guisos con pocas calorías.',
              traditionalPreparation:
                'Hojas frescas molidas en batán con ají y maní para salsas llajwas aromáticas.',
              ancestralHealingLore:
                'Hierba de uso ritual y culinario.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('tumbo_andino', 0, 2),
      },
      {
        id: 'sector_chapare_tropico',
        sectorNumber: 6,
        levelNumber: 3,
        worldKey: 'yungas',
        name: 'Sector 6: Ceja de Selva & Chapare Subtropical',
        nativeName: 'Chapare Chiri • Yunka Qucha',
        department: 'Cochabamba Subtropical (800 msnm)',
        altitude: '600 - 1.200 msnm',
        climateAndBiome: 'Clima subtropical húmedo con precipitaciones récord mundial de más de 5.000 mm anuales.',
        heroLandscape: 'Ríos caudalosos de piedemonte rodeados de selva virgen con plantaciones de yacón y tubérculos medicinales.',
        accentColor: 'emerald',
        culturalHistory:
          'El yacón fue cultivado en las laderas orientales andinas por culturas preincaicas como fuente portátil de agua dulce purificada para largas travesías.',
        geographicalFeatures: [
          'Suelos profundos con drenaje perfecto y humus de selva virgen',
          'Abundancia hídrica constante con microclima subtropical',
          'Puente de biodiversidad entre los Andes y la gran llanura amazónica',
        ],
        xpCompletionReward: 240,
        products: [
          {
            ingredientId: 'yacon_boliviano',
            name: 'Yacón Crujiente Andino',
            nativeName: 'Arikuma • Yacón',
            scientificName: 'Smallanthus sonchifolius',
            imageEmoji: '🍯',
            rarity: 'Sagrado',
            pantryRewardGrams: 200,
            xpReward: 70,
            properties: {
              macros: {
                protein: '0.3 g',
                carbs: '12.5 g',
                fats: '0.3 g',
                fiber: '3.5 g',
                calories: 51,
              },
              keyMicronutrients: [
                {
                  name: 'Fructooligosacáridos (FOS)',
                  amount: '7.8 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'Los FOS llegan al colon y allí los fermentan las bacterias.',
                },
                {
                  name: 'Polifenoles Ácido Clorogénico',
                  amount: '48 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
                },
                {
                  name: 'Potasio',
                  amount: '228 mg',
                  dailyValue: '6%',
                  biologicalRole: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
                },
              ],
              biologicalMechanism:
                'Parte de su dulzor son fructooligosacáridos (FOS), que no digerimos. También contiene azúcares simples: su efecto en la glucosa es bajo, no nulo.',
              altitudeAdaptation:
                'Es una raíz muy jugosa que refresca.',
              traditionalPreparation:
                'Pelado y cortado en cubos crocantes como manzanas de agua, o prensado en jarabe denso natural.',
              ancestralHealingLore:
                'Se come fresca para calmar la sed del camino.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('yacon_boliviano', 0, 3),
      },
    ],
  },

  // ==========================================
  // MUNDO 4: AMAZONÍA & TIERRAS BAJAS
  // ==========================================
  {
    levelNumber: 4,
    worldKey: 'amazonia',
    worldName: 'Amazonía',
    title: 'Mundo 4: Amazonía & Tierras Bajas',
    nativeTitle: 'Amuyu Pacha • Monte Rupa Rupa',
    region: 'Pando, Beni & Santa Cruz (Tierras Bajas)',
    altitudeRange: '130 - 800 msnm',
    biomeOverview:
      'Vasta cuenca amazónica y llanuras del oriente boliviano con ríos navegables imponentes, castañales milenarios y frutas silvestres con récords mundiales de antioxidantes, selenio orgánico y vitamina C.',
    requiredXp: 950,
    accentGradient: 'from-emerald-600 via-teal-600 to-green-700',
    borderAccent: 'border-emerald-500/60',
    badgeIdReward: 'amazonia_guardian',
    badgeNameReward: 'Guardián de la Selva Amazónica',
    sectors: [
      {
        id: 'sector_manuripi_riberalta',
        sectorNumber: 7,
        levelNumber: 4,
        worldKey: 'amazonia',
        name: 'Sector 7: Selva del Manuripi & Riberalta',
        nativeName: 'Manuripi Mayu • Riberalta Amuyu',
        department: 'Pando & Beni (140 msnm)',
        altitude: '130 - 250 msnm',
        climateAndBiome: 'Selva húmeda tropical perennifolia con ríos Madre de Dios y Beni, rica en biodiversidad.',
        heroLandscape: 'Árboles colosales de castaña amazónica de 50 metros de altura elevándose sobre el dosel selvático.',
        accentColor: 'emerald',
        culturalHistory:
          'Bolivia es el exportador número uno del mundo de Castaña Amazónica silvestre (nuez de Brasil), recolectada artesanalmente por comunidades indígenas sin talar un solo árbol.',
        geographicalFeatures: [
          'Mayor bosque continuo de castañales silvestres del planeta',
          'Suelos lateríticos amazónicos con alta presencia de oligoelementos',
          'Ríos caudalosos que nutren con sedimentos aluviales la flora nativa',
        ],
        xpCompletionReward: 260,
        products: [
          {
            ingredientId: 'castana_amazonica',
            name: 'Castaña Amazónica de Riberalta',
            nativeName: 'Almendra Chiquitana • Inka Castanya',
            scientificName: 'Bertholletia excelsa',
            imageEmoji: '🌰',
            rarity: 'Legendario',
            pantryRewardGrams: 200,
            xpReward: 75,
            properties: {
              macros: {
                protein: '13.0 g',
                carbs: '10.7 g',
                fats: '69.0 g',
                fiber: '4.7 g',
                calories: 647,
              },
              keyMicronutrients: [
                {
                  name: 'Selenio (Selenometionina)',
                  amount: '1.917 mcg',
                  dailyValue: '3.485%',
                  biologicalRole: 'El selenio forma parte de enzimas antioxidantes y de la función tiroidea. Bastan 1 o 2 castañas al día: el exceso continuado es tóxico.',
                },
                {
                  name: 'Magnesio',
                  amount: '376 mg',
                  dailyValue: '94%',
                  biologicalRole: 'El magnesio participa en la función muscular y nerviosa.',
                },
                {
                  name: 'Ácidos Grasos Omega-6 y 9',
                  amount: '42.0 g',
                  dailyValue: 'Insaturadas',
                  biologicalRole: 'Aporta grasas insaturadas, recomendables en lugar de las saturadas.',
                },
              ],
              biologicalMechanism:
                'Una sola castaña puede cubrir el selenio del día, según el suelo donde creció. Bastan 1 o 2 al día: el exceso continuado es tóxico.',
              altitudeAdaptation:
                'Aporta grasas insaturadas y mucha energía.',
              traditionalPreparation:
                'Pelada con machete tradicional o rota con piedra pulida; consumida cruda fresca o tostada ligeramente.',
              ancestralHealingLore:
                'El "árbol de la vida" de las etnias Esse Ejja y Tacana; fuente inagotable de fuerza para navegantes de ríos caudalosos.',
            },
          },
          {
            ingredientId: 'achachairu',
            name: 'Achachairú Silvestre',
            nativeName: 'Achachairú • Beso de Miel',
            scientificName: 'Garcinia humilis',
            imageEmoji: '🍊',
            rarity: 'Ancestral',
            pantryRewardGrams: 180,
            xpReward: 50,
            properties: {
              macros: {
                protein: '0.7 g',
                carbs: '14.2 g',
                fats: '0.3 g',
                fiber: '2.8 g',
                calories: 60,
              },
              keyMicronutrients: [
                {
                  name: 'Xantonas (Cáscara y Semilla)',
                  amount: '18.5 mg',
                  dailyValue: 'En estudio',
                  biologicalRole: 'Están en la cáscara y la semilla. Se han estudiado solo en el laboratorio.',
                },
                {
                  name: 'Ácido Hidroxicítrico (HCA)',
                  amount: '120 mg',
                  dailyValue: 'En estudio',
                  biologicalRole: 'No se ha demostrado que ayude a bajar de peso.',
                },
                {
                  name: 'Vitamina C',
                  amount: '22 mg',
                  dailyValue: '28%',
                  biologicalRole: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
                },
              ],
              biologicalMechanism:
                'Los compuestos de la cáscara y la semilla se han estudiado solo en el laboratorio. Se come la pulpa.',
              altitudeAdaptation:
                'Refresca y aporta azúcares naturales.',
              traditionalPreparation:
                'Se abre con los dedos para comer la pulpa blanca, jugosa y agridulce. La cáscara y la semilla se descartan.',
              ancestralHealingLore:
                'Fruta apreciada por guaraníes y chiquitanos.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('castana_amazonica', 0, 1),
      },
      {
        id: 'sector_chiquitos_amazonia',
        sectorNumber: 8,
        levelNumber: 4,
        worldKey: 'amazonia',
        name: 'Sector 8: Llanos de Chiquitos & Bosque Seco',
        nativeName: 'Chiquitos Pampa • San Ignacio',
        department: 'Santa Cruz & Chiquitanía (400 msnm)',
        altitude: '250 - 650 msnm',
        climateAndBiome: 'Bosque seco chiquitano y sabanas con sol tropical radiante y suelos fértiles de transición.',
        heroLandscape: 'Paisaje ondulado de palmares de motacú, flores silvestres de chía y árboles de copoazú silvestre.',
        accentColor: 'rose',
        culturalHistory:
          'En las misiones jesuíticas de Chiquitos y la cuenca del Guaporé, los pueblos originarios preservaron el Camu Camu, la Chía nativa y el Copoazú como el chocolate blanco sagrado del bosque.',
        geographicalFeatures: [
          'Ecosistema único de bosque seco tropical de transición',
          'Suelos arcillo-arenosos con drenaje ideal para semillas oleaginosas',
          'Lagunas estacionales que albergan frutos silvestres súper-antioxidantes',
        ],
        xpCompletionReward: 300,
        products: [
          {
            ingredientId: 'camu_camu_boliviano',
            name: 'Camu Camu Amazónico',
            nativeName: 'Camu Camu • Guayabilla de Río',
            scientificName: 'Myrciaria dubia',
            imageEmoji: '🍒',
            rarity: 'Legendario',
            pantryRewardGrams: 150,
            xpReward: 80,
            properties: {
              macros: {
                protein: '0.5 g',
                carbs: '5.9 g',
                fats: '0.1 g',
                fiber: '1.6 g',
                calories: 24,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C Pura (Récord Mundial)',
                  amount: '2.780 mg',
                  dailyValue: '3.500%',
                  biologicalRole: 'Muchísima más vitamina C que la naranja. El exceso se elimina por la orina.',
                },
                {
                  name: 'Antocianinas y Elagitaninos',
                  amount: '180 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Tiene actividad antioxidante en el laboratorio; no se ha demostrado un beneficio concreto en personas.',
                },
                {
                  name: 'Potasio',
                  amount: '84 mg',
                  dailyValue: '2%',
                  biologicalRole: 'El potasio participa en el equilibrio de líquidos y en la contracción muscular.',
                },
              ],
              biologicalMechanism:
                'Tiene muchísima vitamina C. Lo que el cuerpo no usa se elimina por la orina.',
              altitudeAdaptation:
                'No se ha demostrado que mejore la adaptación a la altura.',
              traditionalPreparation:
                'Pulpa prensada en frío disuelta en agua pura de vertiente o mezclada con quinua cocida para desayunos de alta energía.',
              ancestralHealingLore:
                'Baya de las riberas amazónicas.',
            },
          },
          {
            ingredientId: 'copoazu_amazonico',
            name: 'Copoazú / Cacao Blanco Silvestre',
            nativeName: 'Kupu Wasu • Cacao de Selva',
            scientificName: 'Theobroma grandiflorum',
            imageEmoji: '🥥',
            rarity: 'Sagrado',
            pantryRewardGrams: 200,
            xpReward: 70,
            properties: {
              macros: {
                protein: '2.8 g',
                carbs: '13.1 g',
                fats: '9.8 g',
                fiber: '4.2 g',
                calories: 142,
              },
              keyMicronutrients: [
                {
                  name: 'Polifenoles de la Semilla',
                  amount: '85 mg',
                  dailyValue: 'En estudio',
                  biologicalRole: 'No hay pruebas de efectos en el cerebro.',
                },
                {
                  name: 'Fitoesteroles',
                  amount: '1.8 g',
                  dailyValue: 'En la semilla',
                  biologicalRole: 'Están en la manteca de la semilla.',
                },
                {
                  name: 'Vitamina A y C',
                  amount: '35 mg',
                  dailyValue: '30%',
                  biologicalRole: 'La vitamina C participa en la formación de colágeno y ayuda a absorber el hierro vegetal.',
                },
              ],
              biologicalMechanism:
                'Pariente del cacao. No hay pruebas de un efecto en el cerebro, y las fuentes discrepan sobre si sus semillas contienen cafeína.',
              altitudeAdaptation:
                'Su pulpa refresca en climas cálidos.',
              traditionalPreparation:
                'Con la pulpa se preparan postres y bebidas; con las semillas fermentadas y secas se hace "cupulate", parecido al chocolate.',
              ancestralHealingLore:
                'Fruta apreciada por comunidades amazónicas.',
            },
          },
          {
            ingredientId: 'chia_chiquitana',
            name: 'Chía Chiquitana de Exportación',
            nativeName: 'Chía • Semilla Sagrada',
            scientificName: 'Salvia hispanica nativa',
            imageEmoji: '🌱',
            rarity: 'Ancestral',
            pantryRewardGrams: 250,
            xpReward: 60,
            properties: {
              macros: {
                protein: '16.5 g',
                carbs: '42.1 g',
                fats: '30.7 g',
                fiber: '34.4 g',
                calories: 486,
              },
              keyMicronutrients: [
                {
                  name: 'Ácidos Grasos Omega-3 (ALA)',
                  amount: '17.8 g',
                  dailyValue: '1.100%',
                  biologicalRole: 'Es el omega-3 vegetal. El cuerpo convierte solo una pequeña parte en EPA y DHA.',
                },
                {
                  name: 'Calcio Vegetal',
                  amount: '631 mg',
                  dailyValue: '63%',
                  biologicalRole: 'Por 100 g tiene casi cinco veces más calcio que la leche, pero una cucharada aporta mucho menos.',
                },
                {
                  name: 'Mucílago Soluble Hidratante',
                  amount: '18.0 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'Forma un gel con el agua. Hay que hidratarla antes: seca puede provocar atragantamiento.',
                },
              ],
              biologicalMechanism:
                'En agua forma un gel de fibra que hace más lenta la digestión.',
              altitudeAdaptation:
                'Hay que hidratarla antes de comerla: seca puede provocar atragantamiento.',
              traditionalPreparation:
                'Remojada 10 minutos en agua fresca con gotas de tumbo o camu camu hasta formar un gel bebible (iskiate de selva).',
              ancestralHealingLore:
                'Semilla de viaje de pueblos caminantes.',
            },
          },
        ],
        triviaChallenge: getSectorTrivia('camu_camu_boliviano', 0, 0),
      },
    ],
  },
];

/**
 * Returns a flat list of all 8 exploration sectors in order.
 */
export function getAllExplorationSectors(): ExplorationSector[] {
  return BOLIVIAN_EXPLORATION_LEVELS.flatMap((lvl) => lvl.sectors);
}

/**
 * Finds any exploration sector by its unique id.
 */
export function getSectorById(sectorId: string): ExplorationSector | undefined {
  for (const level of BOLIVIAN_EXPLORATION_LEVELS) {
    const found = level.sectors.find((s) => s.id === sectorId);
    if (found) return found;
  }
  return undefined;
}

/**
 * Finds the level corresponding to a sector.
 */
export function getLevelBySectorId(sectorId: string): ExplorationLevel | undefined {
  return BOLIVIAN_EXPLORATION_LEVELS.find((lvl) =>
    lvl.sectors.some((s) => s.id === sectorId)
  );
}

/**
 * Returns the level for a specific world key.
 */
export function getLevelByWorldKey(
  worldKey: 'altiplano' | 'valles' | 'yungas' | 'amazonia'
): ExplorationLevel | undefined {
  return BOLIVIAN_EXPLORATION_LEVELS.find((lvl) => lvl.worldKey === worldKey);
}

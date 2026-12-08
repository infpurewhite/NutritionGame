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
                  biologicalRole: 'Relaja la musculatura lisa vascular y favorece la síntesis de ATP en hipoxia.',
                },
                {
                  name: 'Hierro Biodisponible',
                  amount: '4.6 mg',
                  dailyValue: '26%',
                  biologicalRole: 'Sustrato esencial para la síntesis de hemoglobina y transporte de O2.',
                },
                {
                  name: 'Zinc',
                  amount: '3.1 mg',
                  dailyValue: '28%',
                  biologicalRole: 'Refuerza la inmunidad celular frente a las bajas temperaturas de montaña.',
                },
              ],
              biologicalMechanism:
                'Posee los 9 aminoácidos esenciales en un balance idéntico al patrón de referencia de la FAO. Sus fitoecdisteroides estimulan la síntesis proteica miofibrilar sin alterar los receptores androgénicos.',
              altitudeAdaptation:
                'Previene la pérdida de masa muscular (sarcopenia de altura) provocada por el mayor gasto metabólico basal en climas gélidos.',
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
                carbs: '77.8 g',
                fats: '0.2 g',
                fiber: '5.4 g',
                calories: 330,
              },
              keyMicronutrients: [
                {
                  name: 'Almidón Resistente Tipo 3',
                  amount: '12.4 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'Genera ácidos grasos de cadena corta (butirato) en el colon reduciendo inflamación.',
                },
                {
                  name: 'Calcio',
                  amount: '92 mg',
                  dailyValue: '9%',
                  biologicalRole: 'Mantenimiento del tono osteomuscular en altura.',
                },
                {
                  name: 'Potasio',
                  amount: '410 mg',
                  dailyValue: '12%',
                  biologicalRole: 'Equilibrio hidroelectrolítico celular.',
                },
              ],
              biologicalMechanism:
                'El choque térmico extremo (congelamiento nocturno y secado al sol) reestructura las cadenas de amilopectina, convirtiéndolo en un prebiótico que nutre a bifidobacterias protectoras.',
              altitudeAdaptation:
                'Estabiliza el pH gástrico y previene úlceras por estrés térmico y sorojchi.',
              traditionalPreparation:
                'Remojado nocturno, pisado rítmico descalzo sobre paja brava para eliminar agua y cocción prolongada con hierbas aromáticas.',
              ancestralHealingLore:
                'El primer alimento liofilizado de la humanidad (más de 2.000 años antes de la era moderna); reserva alimentaria que resistía décadas en tambos incaicos.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Por qué el Chuño posee una digestión glucémica tan lenta y beneficiosa para el cuerpo?',
          options: [
            'Porque al congelarse y deshidratarse al sol se forma almidón resistente que funciona como fibra prebiótica',
            'Porque contiene altos niveles de cafeína natural que aceleran el gasto energético',
            'Porque se cocina únicamente con sal de roca del salar de Uyuni',
            'Porque elimina todos sus carbohidratos durante el pisado en agua',
          ],
          correctIndex: 0,
          explanation:
            'La liofilización natural andina (congelamiento nocturno a -15°C y secado al sol) retrograda el almidón convirtiéndolo en Almidón Resistente Tipo 3 (RS3), un potente protector de la flora intestinal y modulador glucémico.',
          biologicalInsight:
            'El butirato producido por la fermentación de este almidón reduce la inflamación sistémica inducida por la hipoxia de altura.',
        },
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
                carbs: '63.0 g',
                fats: '6.8 g',
                fiber: '9.8 g',
                calories: 375,
              },
              keyMicronutrients: [
                {
                  name: 'Hierro No Hemo',
                  amount: '13.0 mg',
                  dailyValue: '85%',
                  biologicalRole: 'Aporte masivo de hierro vegetal para prevenir el agotamiento y la hipoxemia.',
                },
                {
                  name: 'Flavonoides (Rutina y Quercetina)',
                  amount: '142 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Protección endotelial y estabilización de la microcirculación capilar.',
                },
                {
                  name: 'Calcio',
                  amount: '110 mg',
                  dailyValue: '11%',
                  biologicalRole: 'Contracción muscular y señalización celular en bajas temperaturas.',
                },
              ],
              biologicalMechanism:
                'Es el cereal andino con mayor densidad de hierro vegetal bioasimilable y antioxidantes fenólicos. Reduce el daño oxidativo provocado por la radiación UV.',
              altitudeAdaptation:
                'Su altísima concentración de hierro potencia la síntesis de hemoglobina en alturas superiores a 3.800m.',
              traditionalPreparation:
                'Tostado suave en tiesto de arcilla hasta reventar el grano, molido en batán fino para obtener el aromático "pito de cañahua".',
              ancestralHealingLore:
                'El alimento de marcha de los chasquis y guerreros andinos; disuelto en agua pura para resistir jornadas de 40 kilómetros a pie.',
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
                protein: '44.3 g',
                carbs: '28.2 g',
                fats: '16.5 g',
                fiber: '7.8 g',
                calories: 411,
              },
              keyMicronutrients: [
                {
                  name: 'Proteína Vegetal Completa',
                  amount: '44.3 g',
                  dailyValue: '88%',
                  biologicalRole: 'Máxima concentración proteica del reino vegetal andino para masa muscular magra.',
                },
                {
                  name: 'Lupenina y Fitoesteroles',
                  amount: '2.4 g',
                  dailyValue: 'Regulador',
                  biologicalRole: 'Sensibiliza los receptores de insulina reduciendo la glicemia posprandial.',
                },
                {
                  name: 'Ácidos Grasos Omega-3 y 9',
                  amount: '4.8 g',
                  dailyValue: 'Cardioprotector',
                  biologicalRole: 'Regulación del colesterol y protección del endotelio vascular.',
                },
              ],
              biologicalMechanism:
                'Con más de un 44% de proteína y lípidos cardiosaludables, el Tarwi supera a la soya. Su contenido de lupenina ejerce un efecto hipoglucemiante natural comprobado.',
              altitudeAdaptation:
                'Sustenta la regeneración celular y la fuerza muscular en el altiplano sin requerir carne animal.',
              traditionalPreparation:
                'Desamargado en corriente continua de agua fría durante 5 días para purgar alcaloides amargos; luego molido en leche espesa.',
              ancestralHealingLore:
                'Legumbre sagrada empleada para curar la fatiga crónica y como pesticida ecológico natural mediante el agua del primer lavado.',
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
                  biologicalRole: 'Broncodilatación y alivio de espasmos gástricos por altura.',
                },
                {
                  name: 'Calcio',
                  amount: '220 mg',
                  dailyValue: '22%',
                  biologicalRole: 'Densidad mineral ósea y tonicidad muscular.',
                },
                {
                  name: 'Flavonoides Protectores',
                  amount: '45 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Acción carminativa y antiinflamatoria en la mucosa gástrica.',
                },
              ],
              biologicalMechanism:
                'Los terpenos volátiles de la muña relajan el músculo liso bronquial y gástrico, contrarrestando la indigestión provocada por la baja presión de aire.',
              altitudeAdaptation:
                'Atenúa los síntomas del "sorojchi" (mal agudo de montaña) mejorando el confort ventilatorio.',
              traditionalPreparation:
                'Infusión de hojas frescas recolectadas al amanecer, o aromatizante final en sopas tradicionales.',
              ancestralHealingLore:
                'Hierba sagrada de los curanderos Kallawayas utilizada como conservante natural de tubérculos en silos de piedra.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Cuál es la principal ventaja biológica de la Cañahua frente a otros cereales del mundo?',
          options: [
            'Su contenido récord de 13mg de hierro por 100g y su altísima concentración de flavonoides antioxidantes',
            'Que puede ser cultivada bajo el agua en el lago Poopó',
            'Que contiene más grasa saturada que la carne de camélido',
            'Que sólo crece en macetas dentro de invernaderos artificiales',
          ],
          correctIndex: 0,
          explanation:
            'La Cañahua posee hasta 13mg de hierro por 100g (más del cuádruple que el arroz o el trigo común), lo que la convierte en el superalimento vegetal andino más potente contra la anemia y la hipoxia.',
          biologicalInsight:
            'Al combinarse con vitamina C natural (como el tumbo andino), la biodisponibilidad de su hierro no hemo se quintuplica en el duodeno.',
        },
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
                  name: 'Resveratrol Bioactivo',
                  amount: '4.2 mg',
                  dailyValue: 'Longevidad',
                  biologicalRole: 'Activa sirtuinas celulares y mitocondriales reduciendo el estrés oxidativo.',
                },
                {
                  name: 'Ácido Fólico (B9)',
                  amount: '240 mcg',
                  dailyValue: '60%',
                  biologicalRole: 'Eritropoyesis y síntesis de ADN en ambientes con baja concentración de oxígeno.',
                },
                {
                  name: 'Niacina (B3)',
                  amount: '12.1 mg',
                  dailyValue: '75%',
                  biologicalRole: 'Reparación del ADN y respiración celular.',
                },
              ],
              biologicalMechanism:
                'Es una variedad de semilla roja ancestral de alta densidad oleica con fitoesteroles que equilibran el perfil lipídico sin generar inflamación endotelial.',
              altitudeAdaptation:
                'Aporte denso de calorías limpias y grasas monoinsaturadas que sostienen la temperatura corporal en frío.',
              traditionalPreparation:
                'Tostado en arena caliente de río para distribuir el calor parejo, pelado a mano y licuado en sopa de maní tradicional boliviana.',
              ancestralHealingLore:
                'Ofrenda funeraria en tumbas prehispánicas de Mizque; alimento de regeneración física para mujeres parturientas.',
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
                protein: '1.2 g',
                carbs: '15.6 g',
                fats: '0.6 g',
                fiber: '2.1 g',
                calories: 72,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C Natural',
                  amount: '38 mg',
                  dailyValue: '48%',
                  biologicalRole: 'Antioxidante y cofactor en la síntesis de carnitina.',
                },
                {
                  name: 'Fósforo',
                  amount: '36 mg',
                  dailyValue: '5%',
                  biologicalRole: 'Metabolismo energético óseo y tisular.',
                },
                {
                  name: 'Hierro',
                  amount: '1.6 mg',
                  dailyValue: '10%',
                  biologicalRole: 'Transporte de oxígeno.',
                },
              ],
              biologicalMechanism:
                'Al "asolearse" durante 5 a 8 días sobre techos de paja, la radiación solar hidroliza el ácido oxálico amargo convirtiéndolo en glucosa y fructosa natural dulce.',
              altitudeAdaptation:
                'Carbohidratos de absorción suave y rápida recarga de glucógeno.',
              traditionalPreparation:
                'Horneada en rescoldo de leña o asada al sol en qhatawina con queso criollo.',
              ancestralHealingLore:
                'Tubérculo dulce festivo que deleita durante la cosecha de otoño en los valles interandinos.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Por qué las familias campesinas de los valles andinos "asolean" la oca antes de cocinarla?',
          options: [
            'Porque el sol reduce los cristales de oxalato y convierte almidones en azúcares naturales e inulina dulce',
            'Para que la cáscara se vuelva verde oscura como una manzana',
            'Para secarla completamente y convertirla en polvo de construcción',
            'Porque está prohibido por ley cocinarla recién cosechada',
          ],
          correctIndex: 0,
          explanation:
            'El proceso ancestral del asoleo utiliza la radiación ultravioleta del sol para degradar los oxalatos que le dan sabor amargo, activando enzimas que transforman el almidón en azúcares prebióticos dulces y digestivos.',
          biologicalInsight:
            'Esta transformación bioquímica milenaria hace que la oca sea altamente tolerable para estómagos sensibles.',
        },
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
                  dailyValue: 'Termogénico',
                  biologicalRole: 'Estimula receptores TRPV1 induciendo termogénesis y vasodilatación periférica.',
                },
                {
                  name: 'Vitamina C (Ácido Ascórbico)',
                  amount: '143 mg',
                  dailyValue: '180%',
                  biologicalRole: 'Potente antioxidante que triplica la absorción del hierro vegetal.',
                },
                {
                  name: 'Carotenoides (Capsantina)',
                  amount: '38 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Protección celular frente al fotoenvejecimiento y daño solar.',
                },
              ],
              biologicalMechanism:
                'La capsaicina estimula la secreción de jugos gástricos, mejora la digestibilidad de legumbres pesadas y genera calor metabólico interno contra el frío andino.',
              altitudeAdaptation:
                'Mejora la circulación distal en manos y pies previniendo el congelamiento en alturas extremas.',
              traditionalPreparation:
                'Despepitado a mano, tostado leve en brasa para realzar notas ahumadas y molido en batán de piedra con gotas de agua caliente.',
              ancestralHealingLore:
                'Elemento de purificación espiritual en mesas rituales; bactericida natural que protegía los alimentos antes de la refrigeración.',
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
                  biologicalRole: 'Regulación de la presión arterial sistémica.',
                },
                {
                  name: 'Vitamina C',
                  amount: '12.6 mg',
                  dailyValue: '16%',
                  biologicalRole: 'Cofactor en defensas inmunitarias.',
                },
                {
                  name: 'Vitamina B6 (Piridoxina)',
                  amount: '0.26 mg',
                  dailyValue: '20%',
                  biologicalRole: 'Síntesis de neurotransmisores del bienestar.',
                },
              ],
              biologicalMechanism:
                'Sus azúcares naturales van acompañados de fibra soluble de pectina que amortigua su absorción, brindando saciedad dulce y calma digestiva.',
              altitudeAdaptation:
                'Previene calambres musculares por deshidratación y esfuerzo físico en caminatas montañosas.',
              traditionalPreparation:
                'Consumida al natural bien madura con cuchara de madera, o macerada con jugo de limón criollo.',
              ancestralHealingLore:
                'Denominada por los cronistas como "la joya de las frutas andinas", calmante de fiebres e irritaciones estomacales.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Qué efecto biológico produce la capsaicina del Ají de Padilla en el organismo?',
          options: [
            'Estimula el receptor TRPV1 generando termogénesis metabólica y vasodilatación circulatoria',
            'Enfría el cuerpo hasta congelar las venas',
            'Disminuye la frecuencia cardíaca hasta detener la respiración',
            'Destruye el sentido del olfato para no percibir el humo',
          ],
          correctIndex: 0,
          explanation:
            'La capsaicina estimula el receptor celular TRPV1, provocando termogénesis mitocondrial (calor metabólico) y vasodilatación periférica que previene que los dedos de manos y pies se entumezcan por el frío andino.',
          biologicalInsight:
            'Además, estimula la secreción de saliva y jugos gástricos, mejorando la digestión de granos enteros y tubérculos pesados.',
        },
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
                protein: '0.8 g',
                carbs: '8.4 g',
                fats: '0.2 g',
                fiber: '3.6 g',
                calories: 36,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C (Ácido Ascórbico)',
                  amount: '60.0 mg',
                  dailyValue: '75%',
                  biologicalRole: 'Multiplica x5 la absorción del hierro vegetal y estimula síntesis de colágeno.',
                },
                {
                  name: 'Passiflorina y Flavonoides',
                  amount: '2.5 mg',
                  dailyValue: 'Sedante',
                  biologicalRole: 'Relajante del sistema nervioso central y regulador del ritmo circadiano.',
                },
                {
                  name: 'Vitamina A',
                  amount: '1.200 UI',
                  dailyValue: '24%',
                  biologicalRole: 'Integridad de mucosas respiratorias y digestivas.',
                },
              ],
              biologicalMechanism:
                'La alta concentración de ácido ascórbico del tumbo reduce químicamente el hierro férrico a ferroso en el estómago, quintuplicando su absorción intestinal.',
              altitudeAdaptation:
                'Al consumirse junto a la quinua o la cañahua, maximiza el transporte de oxígeno en sangre contrarrestando la hipoxemia.',
              traditionalPreparation:
                'Exprimido fresco con lienzo para extraer el zumo ácido aromático, mezclado con infusión de muña o sobre caldos.',
              ancestralHealingLore:
                'Remedio predilecto de las comadronas andinas para aliviar cólicos, fiebres y serenar el espíritu de los caminantes fatigados.',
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
                  biologicalRole: 'Estimula la motilidad gástrica y previene la fermentación anómala.',
                },
                {
                  name: 'Polifenoles Protectores',
                  amount: '65 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Protección de la barrera mucosa gástrica.',
                },
                {
                  name: 'Calcio y Hierro',
                  amount: '85 mg',
                  dailyValue: '8%',
                  biologicalRole: 'Mineralización complementaria.',
                },
              ],
              biologicalMechanism:
                'Sus aceites esenciales ejercen un efecto antimicrobiano selectivo contra bacterias patógenas entéricas mientras preservan la microbiota comensal.',
              altitudeAdaptation:
                'Alivia la pesadez estomacal provocada por comidas hipercalóricas en ambientes de baja presión.',
              traditionalPreparation:
                'Hojas frescas molidas en batán con ají y maní para salsas llajwas aromáticas.',
              ancestralHealingLore:
                'Hierba ritual que ahuyenta pesadillas y limpia las vías respiratorias en vaporizaciones.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Cuál es la sinergia bioquímica clave entre el Tumbo Andino y la Cañahua?',
          options: [
            'La vitamina C ácida del tumbo quintuplica la absorción biológica del hierro de la cañahua en el intestino',
            'Que juntos fermentan y se convierten en alcohol medicinal',
            'Que al juntarse neutralizan todas las vitaminas del plato',
            'Que uno debe comerse crudo y el otro enterrado bajo nieve',
          ],
          correctIndex: 0,
          explanation:
            'El hierro vegetal (no hemo) de la cañahua requiere un medio ácido para ser absorbido eficientemente en el duodeno. La vitamina C natural del tumbo transforma el hierro a su estado bioasimilable, quintuplicando su absorción celular.',
          biologicalInsight:
            'Esta sinergia ancestral fue descubierta empíricamente por los pueblos andinos miles de años antes de la bioquímica moderna.',
        },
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
                protein: '0.4 g',
                carbs: '10.5 g',
                fats: '0.1 g',
                fiber: '3.5 g',
                calories: 35,
              },
              keyMicronutrients: [
                {
                  name: 'Fructooligosacáridos (FOS)',
                  amount: '7.8 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'Fibra soluble que nutre a bifidobacterias con carga glucémica 0.',
                },
                {
                  name: 'Polifenoles Ácido Clorogénico',
                  amount: '48 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Inhibe la absorción hepática excesiva de glucosa.',
                },
                {
                  name: 'Potasio',
                  amount: '228 mg',
                  dailyValue: '6%',
                  biologicalRole: 'Regulación del balance electrolítico celular.',
                },
              ],
              biologicalMechanism:
                'Sus azúcares son principalmente fructooligosacáridos (FOS) que no se absorben en el intestino delgado; llegan al colon como prebiótico puro reduciendo la resistencia a la insulina.',
              altitudeAdaptation:
                'Favorece la hidratación tisular en climas con fluctuación brusca de temperatura y humedad.',
              traditionalPreparation:
                'Pelado y cortado en cubos crocantes como manzanas de agua, o prensado en jarabe denso natural.',
              ancestralHealingLore:
                'Llamada "el agua dulce subterránea de los Incas", medicina tradicional para limpiar los riñones y aplacar la sed.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Por qué el Yacón es dulce al paladar pero no eleva los niveles de azúcar en la sangre?',
          options: [
            'Porque su dulzura proviene de los FOS (fructooligosacáridos), que no se absorben en el intestino y sirven de alimento a la flora intestinal',
            'Porque contiene azúcar química artificial agregada por las hojas',
            'Porque neutraliza el páncreas impidiendo que funcione',
            'Porque sólo se puede comer cocido a más de 300 grados',
          ],
          correctIndex: 0,
          explanation:
            'El yacón contiene hasta un 80% de sus carbohidratos en forma de FOS (inulina de cadena corta), que tienen sabor dulce natural pero no pueden ser descompuestos por las enzimas digestivas humanas, llegando al colon como prebiótico puro de índice glucémico cero.',
          biologicalInsight:
            'Es el endulzante natural más saludable del mundo vegetal andino para personas con diabetes o resistencia a la insulina.',
        },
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
                protein: '14.3 g',
                carbs: '12.2 g',
                fats: '66.4 g',
                fiber: '7.5 g',
                calories: 656,
              },
              keyMicronutrients: [
                {
                  name: 'Selenio Orgánico (Selenometionina)',
                  amount: '1.917 mcg',
                  dailyValue: '3.485%',
                  biologicalRole: 'Cofactor de la glutatión peroxidasa, enzima antioxidante maestra contra el envejecimiento celular.',
                },
                {
                  name: 'Magnesio',
                  amount: '376 mg',
                  dailyValue: '94%',
                  biologicalRole: 'Relajación neuromuscular y síntesis proteica.',
                },
                {
                  name: 'Ácidos Grasos Omega-6 y 9',
                  amount: '42.0 g',
                  dailyValue: 'Cardioprotector',
                  biologicalRole: 'Integridad de membranas celulares cerebrales.',
                },
              ],
              biologicalMechanism:
                'Una sola nuez de castaña amazónica cubre con creces el 100% del requerimiento diario de selenio, estimulando la conversión de la hormona tiroidea T4 a su forma activa T3.',
              altitudeAdaptation:
                'Protege contra la peroxidación lipídica de membranas inducida por la alta radiación solar UV de Bolivia.',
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
                  name: 'Xantonas Bioactivas (Gutiferona A)',
                  amount: '18.5 mg',
                  dailyValue: 'Antiinflamatorio',
                  biologicalRole: 'Inhibición de citoquinas proinflamatorias TNF-alfa.',
                },
                {
                  name: 'Ácido Hidroxicítrico (HCA)',
                  amount: '120 mg',
                  dailyValue: 'Metabólico',
                  biologicalRole: 'Modula la lipogénesis y promueve saciedad.',
                },
                {
                  name: 'Vitamina C',
                  amount: '22 mg',
                  dailyValue: '28%',
                  biologicalRole: 'Defensas antimicrobianas.',
                },
              ],
              biologicalMechanism:
                'Sus xantonas naturales ejercen una potente acción antioxidante que neutraliza los radicales libres generados por el calor extremo y el esfuerzo físico.',
              altitudeAdaptation:
                'Refrescante natural que restaura el equilibrio hídrico e inhibe procesos inflamatorios.',
              traditionalPreparation:
                'Abierta con los dedos para chupar la pulpa blanca jugosa agri-dulce; la cáscara se hierve en refrescos medicinales.',
              ancestralHealingLore:
                'Tradición guaraní y chiquitana para desinflamar la garganta y revitalizar el cuerpo tras la fatiga.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Por qué la Castaña Amazónica de Riberalta tiene récord nutricional mundial?',
          options: [
            'Porque una sola castaña aporta más del 100% del selenio diario recomendado, activando las defensas antioxidantes del cuerpo',
            'Porque tiene alas y puede volar entre los árboles de la selva',
            'Porque se cosecha exclusivamente en el fondo del lago Titicaca',
            'Porque no contiene ninguna caloría ni grasa',
          ],
          correctIndex: 0,
          explanation:
            'La Castaña Amazónica boliviana es el alimento con mayor concentración de selenio orgánico biodisponible del planeta. Con solo 1 a 2 unidades al día se optimiza la función tiroidea y el sistema inmune contra el daño oxidativo.',
          biologicalInsight:
            'El selenio es el cofactor fundamental de la enzima glutatión peroxidasa, la defensa antioxidante maestra celular.',
        },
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
                protein: '0.4 g',
                carbs: '5.9 g',
                fats: '0.2 g',
                fiber: '1.6 g',
                calories: 24,
              },
              keyMicronutrients: [
                {
                  name: 'Vitamina C Pura (Récord Mundial)',
                  amount: '2.800 mg',
                  dailyValue: '3.500%',
                  biologicalRole: 'Posee 40 a 60 veces más vitamina C que la naranja; potencia la inmunidad y colágeno.',
                },
                {
                  name: 'Antocianinas y Elagitaninos',
                  amount: '180 mg',
                  dailyValue: 'Antioxidante',
                  biologicalRole: 'Protección cardiovascular y anti-envejecimiento mitocondrial.',
                },
                {
                  name: 'Potasio',
                  amount: '84 mg',
                  dailyValue: '2%',
                  biologicalRole: 'Equilibrio celular electrolítico.',
                },
              ],
              biologicalMechanism:
                'Su vitamina C se encuentra combinada de forma natural con bioflavonoides y ácido elágico, lo que multiplica su retención biológica en plasma frente al ácido ascórbico sintético.',
              altitudeAdaptation:
                'Acelera la recuperación muscular tras el ejercicio físico en altitud y estimula la oxigenación celular.',
              traditionalPreparation:
                'Pulpa prensada en frío disuelta en agua pura de vertiente o mezclada con quinua cocida para desayunos de alta energía.',
              ancestralHealingLore:
                'Baya sagrada de las riberas amazónicas; los ancianos la tomaban para mantener la agudeza visual y la fortaleza articular.',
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
                  name: 'Polifenoles Teobromina Natural',
                  amount: '85 mg',
                  dailyValue: 'Energético',
                  biologicalRole: 'Energizante cerebral sin taquicardia ni picos de ansiedad.',
                },
                {
                  name: 'Fitoesteroles Cardiosaludables',
                  amount: '1.8 g',
                  dailyValue: 'Cardioprotector',
                  biologicalRole: 'Reducción de LDL oxidado.',
                },
                {
                  name: 'Vitamina A y C',
                  amount: '35 mg',
                  dailyValue: '30%',
                  biologicalRole: 'Regeneración celular de piel y mucosas.',
                },
              ],
              biologicalMechanism:
                'Pariente cercano del cacao pero libre de cafeína agresiva; su manteca vegetal contiene ácidos grasos que nutren la barrera epidérmica y mejoran la función sináptica.',
              altitudeAdaptation:
                'Brinda calma mental y energía sostenida durante expediciones de resistencia.',
              traditionalPreparation:
                'Pulpa cremosa blanca usada para postres y bebidas energizantes; las semillas fermentadas y secadas dan origen al "copulate" (chocolate de copoazú).',
              ancestralHealingLore:
                'Medicina tradicional para calmar dolores de cabeza, tonificar el corazón y nutrir a los niños en crecimiento.',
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
                  biologicalRole: 'Máxima concentración vegetal de omega-3 antiinflamatorio para la salud arterial y cerebral.',
                },
                {
                  name: 'Calcio Vegetal',
                  amount: '631 mg',
                  dailyValue: '63%',
                  biologicalRole: 'Casi cinco veces más calcio que la leche de vaca para solidez ósea.',
                },
                {
                  name: 'Mucílago Soluble Hidratante',
                  amount: '18.0 g',
                  dailyValue: 'Prebiótico',
                  biologicalRole: 'Retiene hasta 12 veces su peso en agua para hidratación celular prolongada.',
                },
              ],
              biologicalMechanism:
                'Al hidratarse forma un gel de mucílago que retarda la conversión de carbohidratos en azúcares simples, manteniendo niveles estables de glucosa en sangre.',
              altitudeAdaptation:
                'Permite una hidratación corporal sostenida en caminatas bajo sol ardiente o frío desecante.',
              traditionalPreparation:
                'Remojada 10 minutos en agua fresca con gotas de tumbo o camu camu hasta formar un gel bebible (iskiate de selva).',
              ancestralHealingLore:
                'La semilla de resistencia de los pueblos caminantes; una sola cucharada bastaba para un día entero de cacería en el bosque.',
            },
          },
        ],
        triviaChallenge: {
          question: '¿Por qué el Camu Camu amazónico es considerado una joya biológica insuperable?',
          options: [
            'Porque tiene hasta 60 veces más vitamina C que la naranja, con bioflavonoides que multiplican su absorción en sangre',
            'Porque crece en el hielo a temperaturas bajo cero',
            'Porque reemplaza a la carne en todas las dietas',
            'Porque es una planta que sólo da frutos cada 100 años',
          ],
          correctIndex: 0,
          explanation:
            'El Camu Camu amazónico contiene hasta 2.800mg de vitamina C por 100g de pulpa (hasta 60 veces más que los cítricos comunes), con antioxidantes sinérgicos que blindan el sistema inmunológico.',
          biologicalInsight:
            'Su vitamina C natural potencia la síntesis de colágeno, reduce el cortisol y estimula la regeneración celular en todo el cuerpo.',
        },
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

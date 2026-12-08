import { TriviaQuestion } from '../types/epistemicTrivia';

/**
 * Ethnobotanical Trivia Corpus - NutriAndina Bolivia
 * Rigorous bachillerato-level challenges focusing on Altiplano and Valles flora,
 * practical food synergies (nutrient bioavailability kinetics) and empirical ancestral techniques.
 *
 * Distractor Rigor:
 * - 3 distractors per question grounded in prevalent nutritional myths or logical-sounding but physiologically false deductions.
 *
 * Integrated Hint (explanation):
 * - Strictly capped at 15 words or fewer, delivering an immediate pedagogical bridge.
 */
export const ETHNOBOTANICAL_TRIVIA_CORPUS: TriviaQuestion[] = [
  {
    id: 'ethnobotany_q1_quinua_saponinas',
    question:
      '¿Por qué la técnica ancestral andina de frotar y enjuagar la quinua antes de cocinarla, sumada a su consumo con cítricos o hierbas silvestres, optimiza su aprovechamiento biológico?',
    correctAnswer:
      'El lavado elimina saponinas y fitatos quelantes, mientras la vitamina C reduce el hierro vegetal a ión ferroso absorbible.',
    distractors: [
      'El remojo desactiva azúcares simples para evitar que el grano fermente y se transforme en alcohol estomacal.',
      'El frotado vigoroso desnaturaliza el gluten andino volviendo al grano apto para personas con celiaquía.',
      'El lavado remueve el salitre altiplánico que de otro modo destruiría las enzimas hepáticas humanas.',
    ],
    // 13 palabras (máximo 15 palabras)
    explanation:
      'Lavar y añadir limón desactiva antinutrientes y triplica la absorción del hierro vegetal.',
  },
  {
    id: 'ethnobotany_q2_tarwi_maiz_proteina',
    question:
      'En los valles interandinos se sirve tradicionalmente el tarwi desamargado junto a choclo o mote de maíz. ¿Cuál es el fundamento fisiológico de esta sinergia culinaria?',
    correctAnswer:
      'Complementación proteica: la abundante lisina del tarwi suple la carencia en el maíz, cuya metionina equilibra al tarwi.',
    distractors: [
      'Los carbohidratos del maíz neutralizan directamente los alcaloides tóxicos del tarwi en el intestino.',
      'El almidón de maíz alcaliniza el estómago para que las enzimas no destruyan las vitaminas del chocho.',
      'La combinación estimula a la microbiota para sintetizar vitamina B12 en niveles idénticos a la carne.',
    ],
    // 13 palabras (máximo 15 palabras)
    explanation:
      'Combinar tarwi con maíz completa todos los aminoácidos esenciales sin requerir carne animal.',
  },
  {
    id: 'ethnobotany_q3_chuno_almidon_resistente',
    question:
      'El proceso milenario de exponer papas nativas a heladas nocturnas y deshidratarlas al sol genera chuño. ¿Qué beneficio digestivo clave produce esta transformación física?',
    correctAnswer:
      'Genera almidón resistente tipo 3 mediante retrogradación, actuando como prebiótico colónico y moderando la glucosa posprandial.',
    distractors: [
      'Desintegra todos los carbohidratos transformando a la papa en un tubérculo con cero calorías y pura fibra.',
      'Concentra fructosa libre generando un efecto estimulante neuroactivo superior a la cafeína sintética.',
      'Elimina las membranas celulares permitiendo que los nutrientes pasen intactos a sangre sin digestión gástrica.',
    ],
    // 14 palabras (máximo 15 palabras)
    explanation:
      'La congelación solar genera almidón resistente que nutre la microbiota y modera la glucosa.',
  },
  {
    id: 'ethnobotany_q4_huacatay_digestion_legumbres',
    question:
      '¿Por qué la medicina culinaria de los valles interandinos sazona siempre los guisados de porotos, habas y tarwi con hojas frescas de huacatay?',
    correctAnswer:
      'Sus monoterpenos estimulan la motilidad digestiva y reducen la fermentación bacteriana de oligosacáridos causantes de meteorismo.',
    distractors: [
      'La hoja de huacatay disuelve las proteínas de las legumbres para que el cuerpo no gaste energía digiriéndolas.',
      'Su clorofila neutraliza los ácidos estomacales elevando el pH a 8 para evitar reflujo y gastritis.',
      'Reemplaza químicamente al cloruro de sodio permitiendo que hipertensos agreguen sal marina sin riesgo.',
    ],
    // 13 palabras (máximo 15 palabras)
    explanation:
      'Sus aceites esenciales aceleran la digestión gástrica y neutralizan oligosacáridos causantes de gases.',
  },
  {
    id: 'ethnobotany_q5_maca_coccion_gelatinizacion',
    question:
      'En las comunidades altoandinas, la raíz de maca jamás se come cruda, sino sancochada en mazamorras o asada. ¿Qué principio de inocuidad justifica esta regla ancestral?',
    correctAnswer:
      'El calor gelatiniza almidones refractarios e inactiva glucosinolatos que competirían con la captación de yodo tiroideo.',
    distractors: [
      'La maca cruda posee microcristales de oxalato que perforan físicamente las mucosas del esófago humano.',
      'El hervor prolongado sintetiza testosterona molecular que se desvanece si la raíz se consume fresca.',
      'La cocción se realiza únicamente para evaporar agua y concentrar un 100% de proteínas biodisponibles.',
    ],
    // 13 palabras (máximo 15 palabras)
    explanation:
      'Hervir la maca gelatiniza sus almidones haciéndola digerible y biodisponible sin irritar intestinos.',
  },
];

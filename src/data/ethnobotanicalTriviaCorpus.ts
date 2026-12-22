import { TriviaQuestion } from '../types/epistemicTrivia';

/**
 * Ethnobotanical Trivia Corpus - NutriAndina Bolivia
 * Bachillerato-level questions on Altiplano and Valles foods and traditional techniques.
 *
 * Distractor Rigor:
 * - 3 believable misconceptions per question, similar in length to the correct answer.
 *
 * Integrated Hint (explanation):
 * - Strictly capped at 15 words or fewer, delivering an immediate pedagogical bridge.
 */
export const ETHNOBOTANICAL_TRIVIA_CORPUS: TriviaQuestion[] = [
  {
    id: 'ethnobotany_q1_quinua_saponinas',
    question: '¿Qué se logra al frotar y enjuagar la quinua antes de cocinarla?',
    correctAnswer: 'Retirar las saponinas amargas de la capa externa del grano',
    distractors: [
      'Retirar el gluten para que la puedan comer los celíacos',
      'Retirar los azúcares que fermentarían en el estómago',
      'Retirar el salitre del salar que dañaría tu hígado',
    ],
    explanation: 'La espuma son saponinas. La quinua nunca tuvo gluten que retirar.',
  },
  {
    id: 'ethnobotany_q2_tarwi_maiz_proteina',
    question: 'En los valles se sirve tarwi desamargado con choclo o mote. ¿Por qué se complementan sus proteínas?',
    correctAnswer: 'Cada uno aporta aminoácidos que escasean en el otro',
    distractors: [
      'El maíz neutraliza los alcaloides que quedan en el tarwi',
      'Juntos fabrican vitamina B12 durante la digestión',
      'El almidón del maíz evita que la proteína se digiera',
    ],
    explanation: 'Legumbre aporta lisina; cereal aporta aminoácidos azufrados. Los alcaloides solo salen con lavados.',
  },
  {
    id: 'ethnobotany_q3_chuno_almidon_resistente',
    question: '¿Por qué el chuño se conserva durante años sin refrigerador?',
    correctAnswer: 'Porque casi no tiene agua y los microbios no crecen',
    distractors: [
      'Porque el frío lo convierte en pura fibra sin calorías',
      'Porque el sol lo cubre con una capa de sal protectora',
      'Porque el pisado le añade ácidos que lo conservan',
    ],
    explanation: 'Sin agua disponible, bacterias y mohos no crecen. Sigue siendo rico en almidón.',
  },
  {
    id: 'ethnobotany_q4_huacatay_digestion_legumbres',
    question: 'El huacatay se usa por tradición en guisos de legumbres. ¿Qué está bien establecido?',
    correctAnswer: 'Que sus aceites esenciales le dan ese aroma intenso',
    distractors: [
      'Que disuelve las proteínas para que no debas digerirlas',
      'Que neutraliza el ácido del estómago y cura la gastritis',
      'Que reemplaza al remojo para eliminar todos los gases',
    ],
    explanation: 'Su aroma está bien estudiado; su efecto digestivo en personas, todavía no.',
  },
  {
    id: 'ethnobotany_q5_maca_coccion_gelatinizacion',
    question: 'La maca se come tradicionalmente cocida. ¿Qué cambia la cocción?',
    correctAnswer: 'Gelatiniza su almidón, que se digiere mejor',
    distractors: [
      'Produce testosterona, que se pierde en crudo',
      'Elimina todas sus calorías al evaporar agua',
      'Multiplica por diez la proteína que contiene',
    ],
    explanation: 'El calor hidrata y ablanda el almidón, igual que en la papa.',
  },
];

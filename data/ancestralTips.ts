export interface AncestralTip {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  biologicalInsight: string;
  ancestralTradition: string;
  superfoodFocus: string;
  region: string;
  category: 'oxigenacion' | 'microbioma' | 'glucemia' | 'vitalidad' | 'longevidad';
  badgeColor: string;
  actionTab?: 'pantry' | 'kitchen' | 'challenges' | 'guides';
  actionLabel?: string;
}

export const ANCESTRAL_TIPS: AncestralTip[] = [
  {
    id: 'tip_sinergia_canahua_tumbo',
    title: 'Sinergia de Cañahua y Tumbo para el Oxígeno',
    subtitle: 'Biodisponibilidad del hierro a más de 3.600 metros',
    summary: 'Acompaña siempre la Cañahua tostada con frutas cítricas andinas como el Tumbo o jugo de limón criollo.',
    biologicalInsight: 'La vitamina C (ácido ascórbico) del Tumbo reduce el hierro férrico vegetal (Fe³⁺) a hierro ferroso absorbible (Fe²⁺), quintuplicando su absorción y estimulando la síntesis de hemoglobina sin elevar la viscosidad sanguínea.',
    ancestralTradition: 'En las comunidades aymaras del lago Titicaca, el "pito de cañahua" se batía ancestralmente con aguas de frutos silvestres antes de cruzar los pasos cordilleranos.',
    superfoodFocus: 'Cañahua & Tumbo',
    region: 'Altiplano & Valles Interandinos',
    category: 'oxigenacion',
    badgeColor: 'amber',
    actionTab: 'kitchen',
    actionLabel: 'Ver recetas con Cañahua',
  },
  {
    id: 'tip_almidon_chuno_microbioma',
    title: 'El Poder del Almidón Resistente Tipo 3 en el Chuño',
    subtitle: 'Fermentación colónica que protege tu epitelio intestinal',
    summary: 'Consumir chuño o tunta cocido y enfriado alimenta directamente a las bacterias productoras de butirato en tu colon.',
    biologicalInsight: 'La liofilización nocturna natural (heladas de julio) y el secado solar reestructuran la amilosa de la papa en almidón resistente retrógrado. Este actúa como prebiótico puro, reduciendo marcadores inflamatorios y reforzando la barrera intestinal.',
    ancestralTradition: 'El imperio tiwanakota perfeccionó el deshidratado por congelación hace más de 1.500 años, creando una reserva alimentaria perenne y un protector gástrico natural.',
    superfoodFocus: 'Chuño & Tunta',
    region: 'Altiplano Norte y Central',
    category: 'microbioma',
    badgeColor: 'emerald',
    actionTab: 'pantry',
    actionLabel: 'Explorar el Chuño',
  },
  {
    id: 'tip_tarwi_insulina',
    title: 'Tarwi al Amanecer: Estabilidad Glucémica Absoluta',
    subtitle: 'El lupino andino con 50% de proteína y casi cero azúcares libres',
    summary: 'Incorporar una porción de tarwi remojado en el desayuno atenúa los picos de glucosa e insulina durante todo el día.',
    biologicalInsight: 'Sus alcaloides quinolizidínicos purificados y su bajo contenido de carbohidratos simples mejoran la sensibilidad de los receptores GLUT4 musculares, previniendo el letargo posprandial típico de la altura.',
    ancestralTradition: 'Los chasquis consumían puñados de tarwi desamargado en agua de río junto con maíz tostado para recorrer cientos de kilómetros sin fatiga glucémica.',
    superfoodFocus: 'Tarwi (Chocho)',
    region: 'Valles Altos de Cochabamba y La Paz',
    category: 'glucemia',
    badgeColor: 'sky',
    actionTab: 'pantry',
    actionLabel: 'Ver ficha del Tarwi',
  },
  {
    id: 'tip_muna_digestion_altitud',
    title: 'Infusión de Muña: Aliada de la Digestión en Altura',
    subtitle: 'Aceites esenciales de pulegona que alivian la hipoxia gástrica',
    summary: 'Una taza de infusión tibia de muña después de comidas pesadas previene la dispepsia y la pesadez estomacal.',
    biologicalInsight: 'En la altura, el flujo sanguíneo se prioriza hacia el cerebro y corazón, disminuyendo la motilidad gástrica. Los flavonoides y terpenos de la muña relajan los espasmos del músculo liso y combaten bacterias oportunistas.',
    ancestralTradition: 'Hierba sagrada quechua recolectada entre pedregales andinos, utilizada para conservar tubérculos en silos tradicionales y reconfortar a viajeros fatigados.',
    superfoodFocus: 'Muña Andina',
    region: 'Valles y Laderas Rocosas',
    category: 'vitalidad',
    badgeColor: 'emerald',
    actionTab: 'guides',
    actionLabel: 'Leer Guía de Fisiología',
  },
  {
    id: 'tip_quinua_completa',
    title: 'Quinua Real: La Matriz Proteica Perfecta',
    subtitle: 'Los 9 aminoácidos esenciales sin necesidad de carnes',
    summary: 'Lava la quinua real hasta eliminar saponinas y cocínala a fuego lento en proporción 1:2 para preservar su lisina y metionina.',
    biologicalInsight: 'La lisina andina es esencial para la síntesis de colágeno, carnitina y soporte inmunitario celular. Su perfil lipídico rico en ácido oleico y linoleico protege las membranas celulares del estrés oxidativo inducido por la radiación UV.',
    ancestralTradition: 'Llamada "Chisiya Mama" (grano madre) en quechua, cada siembra anual era inaugurada por las máximas autoridades agrícolas con herramientas de oro y plegarias a la Pachamama.',
    superfoodFocus: 'Quinua Real de Salar',
    region: 'Inter-Salar de Uyuni y Potosí',
    category: 'vitalidad',
    badgeColor: 'amber',
    actionTab: 'pantry',
    actionLabel: 'Explorar Quinua Real',
  },
  {
    id: 'tip_maiz_morado_antocianinas',
    title: 'El Escudo Antioxidante del Maíz Morado (Kulli)',
    subtitle: 'Cianidina-3-glucósido contra el fotoenvejecimiento y la presión arterial',
    summary: 'Prepara api o chicha morada tradicional hirviendo el marlo con canela y cáscara de piña para extraer polifenoles solubles.',
    biologicalInsight: 'Las antocianinas del maíz kulli son potentes vasodilatadores que modulan el óxido nítrico endotelial, ayudando a normalizar la presión arterial y neutralizar radicales libres de la radiación ultravioleta de alta montaña.',
    ancestralTradition: 'Bebida ceremonial reservada para el solsticio del Willkakuti y celebraciones agrícolas comunitarias como símbolo de fertilidad de los valles fértiles.',
    superfoodFocus: 'Maíz Morado Kulli',
    region: 'Valles de Chuquisaca y Cochabamba',
    category: 'longevidad',
    badgeColor: 'purple',
    actionTab: 'kitchen',
    actionLabel: 'Ver Bebidas Andinas',
  },
  {
    id: 'tip_maca_adaptogeno',
    title: 'Maca Andina: Resiliencia Adrenal y Equilibrio Físico',
    subtitle: 'Glucosinolatos y macamidas frente al frío extremo y el esfuerzo físico',
    summary: 'Toma maca tostada en tus mañanas como adaptógeno para equilibrar el eje hipotálamo-hipófisis-adrenal (HPA).',
    biologicalInsight: 'A diferencia de estimulantes como la cafeína que agotan las glándulas suprarrenales, la maca modula la respuesta al cortisol sin elevar taquicardia, optimizando la oxigenación muscular en hipoxia.',
    ancestralTradition: 'Cultivada en las punas más frías y hostiles sobre los 4.000m, era entregada a los guerreros andinos antes de las batallas para aumentar su vigor y concentración mental.',
    superfoodFocus: 'Maca Andina',
    region: 'Punas y Altiplano Central',
    category: 'vitalidad',
    badgeColor: 'amber',
    actionTab: 'pantry',
    actionLabel: 'Ver ficha de Maca',
  },
  {
    id: 'tip_amaranto_escualeno',
    title: 'Amaranto (Kiwicha): Escualeno para la Piel y el Hígado',
    subtitle: 'El grano diminuto venerado con 16% de proteína y escualeno vegetal',
    summary: 'Tuesta suavemente el grano de amaranto para obtener "pop" andino crujiente, ideal para enriquecer sopas y desayunos.',
    biologicalInsight: 'Contiene altas concentraciones de escualeno, un hidrocarburo triterpénico bioactivo que oxigena tejidos, estimula las defensas hepáticas y preserva la elasticidad celular frente al aire seco andino.',
    ancestralTradition: 'Considerado manjar sagrado y energético; sus semillas se mezclaban con miel silvestre en figurillas rituales durante las cosechas precolombinas.',
    superfoodFocus: 'Amaranto (Kiwicha)',
    region: 'Valles Cálidos y Yungas',
    category: 'longevidad',
    badgeColor: 'rose',
    actionTab: 'pantry',
    actionLabel: 'Ver Amaranto',
  },
];

/**
 * Returns today's ancestral tip based on the calendar date.
 * Strictly assigns ONE deterministic tip per calendar date that updates at midnight.
 * No regeneration or offset allowed.
 */
export function getDailyAncestralTip(): {
  tip: AncestralTip;
  daysSinceEpoch: number;
  dateKey: string;
  formattedDate: string;
  hoursRemainingToday: number;
} {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateKey = `${year}-${month}-${day}`;

  // Milliseconds per day for calendar day index
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysSinceEpoch = Math.floor(now.getTime() / msPerDay);
  
  // Deterministic 1-per-day selection
  const index = Math.abs(daysSinceEpoch) % ANCESTRAL_TIPS.length;
  const tip = ANCESTRAL_TIPS[index];

  // Hours remaining until next calendar day refresh
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  const msRemaining = Math.max(0, endOfDay.getTime() - now.getTime());
  const hoursRemainingToday = Math.ceil(msRemaining / (1000 * 60 * 60));

  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  };
  const formattedDate = now.toLocaleDateString('es-BO', options);

  return {
    tip,
    daysSinceEpoch,
    dateKey,
    formattedDate,
    hoursRemainingToday,
  };
}

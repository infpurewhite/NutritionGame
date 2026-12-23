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
    title: 'Cañahua con Tumbo: Hierro y Vitamina C',
    subtitle: 'Una combinación que ayuda a absorber el hierro vegetal',
    summary: 'Acompaña siempre la Cañahua tostada con frutas cítricas andinas como el Tumbo o jugo de limón criollo.',
    biologicalInsight: 'La vitamina C del tumbo mantiene el hierro vegetal en la forma que el intestino capta mejor. El efecto es claro en una comida y más modesto en la dieta de todo el día.',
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
    title: 'Chuño: Almidón que Dura Años',
    subtitle: 'Una parte de su almidón resiste la digestión',
    summary: 'Remoja el chuño la noche anterior y cocínalo en sopas o guisos.',
    biologicalInsight: 'El almidón resistente llega al colon y allí lo fermentan las bacterias. Falta medir cuánto queda en el plato ya cocido y qué efecto tiene.',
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
    title: 'Tarwi en el Desayuno: Proteína y Fibra',
    subtitle: 'El lupino andino, muy rico en proteína y fibra',
    summary: 'Suma una porción de tarwi desamargado al desayuno. Llena bastante.',
    biologicalInsight: 'Aporta proteína y fibra, que llenan bastante. Debe comerse siempre desamargado: sus alcaloides son tóxicos.',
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
    title: 'Infusión de Muña Después de Comer',
    subtitle: 'Una costumbre digestiva andina',
    summary: 'Una taza de infusión tibia de muña después de comidas pesadas es una costumbre digestiva andina.',
    biologicalInsight: 'Su uso digestivo es tradicional y faltan ensayos en personas. No se ha demostrado que alivie el mal de altura. El aceite esencial no debe ingerirse.',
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
    title: 'Quinua Real: Proteína Completa',
    subtitle: 'Contiene los nueve aminoácidos esenciales',
    summary: 'Frota y enjuaga la quinua hasta que no haga espuma y cocínala a fuego lento en proporción 1:2.',
    biologicalInsight: 'La espuma son saponinas, que amargan el grano. La quinua aporta más lisina que el trigo o el arroz.',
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
    title: 'Maíz Morado (Kulli): Color de Antocianinas',
    subtitle: 'Los pigmentos que tiñen el api y la chicha morada',
    summary: 'Prepara api o chicha morada hirviendo el marlo con canela y cáscara de piña.',
    biologicalInsight: 'Las antocianinas tienen actividad antioxidante en el laboratorio. Beber api no reemplaza la protección solar ni un tratamiento para la presión.',
    ancestralTradition: 'Bebida ceremonial reservada para el solsticio del Willkakuti y celebraciones agrícolas comunitarias como símbolo de fertilidad de los valles fértiles.',
    superfoodFocus: 'Maíz Morado Kulli',
    region: 'Valles de Chuquisaca y Cochabamba',
    category: 'longevidad',
    badgeColor: 'purple',
    actionTab: 'kitchen',
    actionLabel: 'Ver Bebidas Andinas',
  },
  {
    id: 'tip_maca_andina',
    title: 'Maca Andina: Raíz de Altura',
    subtitle: 'Almidón, fibra y minerales de la puna',
    summary: 'Toma la maca cocida, en mazamorras, batidos o caldos.',
    biologicalInsight: 'La evidencia sobre energía, fertilidad o deseo sexual es limitada. No está probado que ayude contra el mal de altura.',
    ancestralTradition: 'Se cultiva en las punas más frías, sobre los 4.000 m, y tradicionalmente se seca y se cuece.',
    superfoodFocus: 'Maca Andina',
    region: 'Punas y Altiplano Central',
    category: 'vitalidad',
    badgeColor: 'amber',
    actionTab: 'pantry',
    actionLabel: 'Ver ficha de Maca',
  },
  {
    id: 'tip_amaranto_escualeno',
    title: 'Amaranto (Kiwicha): Grano con Lisina',
    subtitle: 'Un grano diminuto con hierro y calcio en seco',
    summary: 'Tuesta suavemente el grano de amaranto para obtener "pop" andino crujiente, ideal para enriquecer sopas y desayunos.',
    biologicalInsight: 'Aporta lisina, que escasea en la mayoría de los cereales, y no contiene gluten.',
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

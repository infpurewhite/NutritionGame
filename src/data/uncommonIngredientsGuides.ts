import quinoaImg from '../assets/images/quinoa_white_bg_1788974055499.jpg';
import canahuaImg from '../assets/images/canahua_white_bg_1788974071320.jpg';
import tarwiImg from '../assets/images/tarwi_white_bg_1788974084008.jpg';
import chunoImg from '../assets/images/chuno_white_bg_1788974094959.jpg';
import macaImg from '../assets/images/maca_white_bg_1788974105879.jpg';
import yaconImg from '../assets/images/yacon_white_bg_1788974125626.jpg';
import kiwichaImg from '../assets/images/kiwicha_white_bg_1788974149080.jpg';
import { AndeanRecipe } from '../types/nutrition';

export interface HandlingStep {
  stepNumber: number;
  title: string;
  actionText: string;
  detailedTechnique: string;
  animationType: 'soaking' | 'friction_washing' | 'batan_crushing' | 'clay_roasting' | 'popping_grain' | 'peeling';
  visualDescription: string;
  durationLabel: string;
  keyNutrientProtection: string;
  proTip: string;
}

export interface UncommonIngredientGuide {
  id: string;
  name: string;
  nativeName: string;
  emoji: string;
  imageUrl: string;
  category: string;
  difficulty: 'Fácil - Preciso' | 'Intermedio' | 'Ancestral Experto';
  prepTimeTotal: string;
  ancestralTools: string[];
  whyCrucialTitle: string;
  whyCrucialExplanation: string;
  commonMistakes: string[];
  awichaWisdom: string;
  nutritionalSynergy: string;
  steps: HandlingStep[];
  associatedRecipeIds: string[];
}

export const UNCOMMON_INGREDIENTS_GUIDES: UncommonIngredientGuide[] = [
  {
    id: 'chuno_tunta',
    name: 'Chuño y Tunta (Papa Liofilizada Ancestral)',
    nativeName: "Ch'uñu / Janq'u Ch'uñu (Aymara)",
    emoji: '🥔',
    imageUrl: chunoImg,
    category: 'Tubérculos Andinos Deshidratados',
    difficulty: 'Intermedio',
    prepTimeTotal: '12-24 hrs hidratación + 10 min batán',
    ancestralTools: [
      'Batán y uña de granito andino',
      'Batea de aliso o totora',
      'Agua fría de vertiente / deshielo',
    ],
    whyCrucialTitle: '¿Por qué no se puede cortar con cuchillo ni cocinar en seco?',
    whyCrucialExplanation:
      'El chuño es el resultado de la liofilización natural andina (noches bajo -10°C y pisado solar). Cocinarlo en seco es imposible porque queda pétreo y amargo. Cortarlo con cuchillo metálico desgarra las paredes celulares de almidón resistente (RS3) y oxida la pulpa. El tratamiento ancestral de remojo prolongado, despellejado manual y golpe certero con la piedra del batán abre cavidades esponjosas que absorben caldos aromáticos conservando la salud del microbioma.',
    commonMistakes: [
      'Usar agua caliente para apurar el remojo: sella la cutícula exterior y deja el núcleo duro como hueso.',
      'Picar con cuchillo metálico: rompe la esponjosidad y libera fécula pegajosa en lugar de absorber el caldo.',
      'No enjuagar 3 veces: los glicoalcaloides residuales concentrados aportan un sabor excesivamente amargo y astringente.',
    ],
    awichaWisdom:
      '«El chuño no se pica; con la piedra del batán solo se le abre el pecho en cuatro cuartos para que reciba el alma del caldo sin deshacerse».',
    nutritionalSynergy:
      'El almidón retrogradado RS3 del chuño actúa como sustrato prebiótico fermentable en el colon, produciendo altos niveles de butirato que fortalecen la barrera gástrica en la hipoxia de altura.',
    associatedRecipeIds: ['chairo_paceno_chuno', 'colab_chairo_charazani'],
    steps: [
      {
        stepNumber: 1,
        title: 'Rehidratación Lenta en Frío',
        actionText: 'Sumergir los chuños completamente en agua fría durante 12 a 24 horas en un lugar fresco.',
        detailedTechnique:
          'El agua fría penetra lentamente en la red microesponjosa de la papa liofilizada, duplicando su volumen original sin gelatinizar prematuramente los almidones.',
        animationType: 'soaking',
        visualDescription: 'Chuños secos absorbiendo agua fría con ondas concéntricas y aumentando su tamaño.',
        durationLabel: '12 - 24 horas',
        keyNutrientProtection: 'Preserva la estabilidad del almidón prebiótico RS3.',
        proTip: 'Si a las 6 horas el agua se torna oscura o con olor a tierra de altura, cámbiala por agua limpia.',
      },
      {
        stepNumber: 2,
        title: 'Despellejado & Fricción Manual',
        actionText: 'Frotar cada chuño hidratado entre las palmas para retirar la cutícula oscura residual.',
        detailedTechnique:
          'Con la yema de los dedos o fricción entre dos chuños bajo un chorro de agua fría, se remueve la película delgada de cáscara donde se concentran los restos de ceniza y amargor.',
        animationType: 'peeling',
        visualDescription: 'Manos frotando suavemente los chuños desprendiendo impurezas superficiales.',
        durationLabel: '5 minutos',
        keyNutrientProtection: 'Elimina residuos de glicoalcaloides sin perder pulpa.',
        proTip: 'Los chuños deben quedar lisos y el agua final debe salir cristalina.',
      },
      {
        stepNumber: 3,
        title: 'Golpe de Batán ("Chuño Picao")',
        actionText: 'Colocar cada chuño sobre la base del batán y asestar un golpe seco con la uña de granito.',
        detailedTechnique:
          'El golpe debe ser firme pero medido: no se busca moler a pasta ni triturar a polvo, sino fracturar el chuño en 4 a 6 pedazos rústicos que muestran su interior esponjoso.',
        animationType: 'batan_crushing',
        visualDescription: 'Piedra uña de granito descendiendo con precisión y abriendo el chuño en pedazos rústicos.',
        durationLabel: '3 minutos',
        keyNutrientProtection: 'Mantiene intactas las cavidades microesponjosas que capturan el caldo.',
        proTip: 'Si no tienes batán, usa una tabla de madera gruesa y la base de un mortero de piedra o rodillo.',
      },
      {
        stepNumber: 4,
        title: 'Cocción e Integración al Caldo',
        actionText: 'Incorporar los trozos de chuño al caldo hirviendo a fuego lento durante 30-40 minutos.',
        detailedTechnique:
          'El chuño actuará como una esponja biológica que absorbe los lípidos y jugos del charque, hierbas andinas y verduras, adquiriendo una textura untuosa y tierna.',
        animationType: 'soaking',
        visualDescription: 'Burbujas aromáticas penetrando los trozos de chuño en cazuela de barro.',
        durationLabel: '30 - 40 minutos',
        keyNutrientProtection: 'Máxima digestibilidad y biodisponibilidad mineral.',
        proTip: 'Añade una ramita de muña al caldo para potenciar la digestión del almidón de altura.',
      },
    ],
  },
  {
    id: 'quinua_real',
    name: 'Quinua Real de Uyuni (Grano Sagrado)',
    nativeName: 'Jupa / Jiwra (Aymara & Quechua)',
    emoji: '🌾',
    imageUrl: quinoaImg,
    category: 'Granos Andinos Sagrados',
    difficulty: 'Fácil - Preciso',
    prepTimeTotal: '8 min desaponificado + 15 min cocción',
    ancestralTools: [
      'Cesto o colador de malla fina',
      'Batea de lavado profundo',
      'Tiesto de barro cocido',
    ],
    whyCrucialTitle: '¿Por qué es indispensable lavar la saponina y respetar la relación 1:2?',
    whyCrucialExplanation:
      'La Quinua Real produce saponina como defensa natural contra las heladas del Salar. Si no se retira con fricción mecánica vigorosa entre las palmas, la saponina genera una barrera amarga que irrita la mucosa gástrica e inhibe la absorción de hierro y zinc. El tostado en seco previo despierta aromas a avellana silvestre, y la cocción a fuego lento 1:2 permite que se desprenda la corona embrionaria translúcida al dente.',
    commonMistakes: [
      'Solo pasar agua estática por colador: la saponina es resinosa y se adhiere a la cutícula; requiere frotado vigoroso.',
      'Cocer con demasiada agua (más de 2 partes): revienta en exceso y se convierte en una masa aguada.',
      'Remover continuamente con cuchara: rompe los granos y emulsiona almidones, perdiendo la soltura de perlas.',
    ],
    awichaWisdom:
      '«Frota los granos entre tus palmas como si lavaras cuentas de oro. Cuando el agua no levante más espuma blanca, la quinua estará limpia para el fuego sagrado».',
    nutritionalSynergy:
      'Al retirar la saponina, los 14.1g de proteína completa con 9 aminoácidos esenciales y los 6.8mg de hierro quedan 100% biodisponibles para la síntesis de hemoglobina.',
    associatedRecipeIds: ['pesque_quinua_real', 'colab_pesque_tiwanaku', 'colab_trucha_quinua_titicaca'],
    steps: [
      {
        stepNumber: 1,
        title: 'Venteo y Selección en Cesto',
        actionText: 'Esparcir la quinua en un cesto o bandeja plana y soplar suavemente para separar impurezas.',
        detailedTechnique:
          'El aire remueve restos de cáliz, piedritas del salar y cutículas secas que flotan por su menor peso específico.',
        animationType: 'peeling',
        visualDescription: 'Granos dorados de quinua siendo soplados suavemente en bandeja de totora.',
        durationLabel: '2 minutos',
        keyNutrientProtection: 'Purifica el grano sin dañarlo mecánicamente.',
        proTip: 'Extiende la quinua sobre un paño de aguayo para ver si hay pequeñas impurezas volcánicas.',
      },
      {
        stepNumber: 2,
        title: 'Desaponificado & Fricción Manual Vigorosa',
        actionText: 'Frotar los granos entre las dos palmas sumergidas en un bol con agua fría, cambiando el agua 4-5 veces.',
        detailedTechnique:
          'La fricción física rompe la película de saponina. Notarás una espuma densa y blanca semejante a jabón. Repite hasta que el agua salga completamente limpia y sin espuma.',
        animationType: 'friction_washing',
        visualDescription: 'Manos frotando granos de quinua bajo agua con burbujas de saponina desapareciendo.',
        durationLabel: '5 minutos',
        keyNutrientProtection: 'Elimina factores antinutricionales y libera el hierro y magnesio celular.',
        proTip: 'No uses agua tibia ni caliente en este paso, ya que fijaría la saponina dentro del grano.',
      },
      {
        stepNumber: 3,
        title: 'Tostado Aromático en Tiesto Seco',
        actionText: 'Escurrir bien y pasar la quinua húmeda a una sartén o tiesto de barro caliente sin aceite durante 2 minutos.',
        detailedTechnique:
          'El calor seco evapora la humedad superficial y activa los aceites esenciales del germen, desprendiendo un perfume tostado a nueces andinas característico del auténtico Pesque.',
        animationType: 'clay_roasting',
        visualDescription: 'Tiesto de barro con granos de quinua desprendiendo vapor aromático y tostándose parejos.',
        durationLabel: '2 - 3 minutos',
        keyNutrientProtection: 'Desarrolla notas de sabor ancestrales sin desnaturalizar proteínas.',
        proTip: 'Mueve constantemente con cuchara de palo para que no se queme el germen.',
      },
      {
        stepNumber: 4,
        title: 'Cocción Al Dente & Reventado Embrionario',
        actionText: 'Verter el doble de volumen de agua o caldo (relación 1:2) y cocinar tapado a fuego mínimo por 12-15 minutos.',
        detailedTechnique:
          'Cuando el líquido se absorbe por completo, la quinua muestra un aro circular transparente desprendido (el embrión). Apagar el fuego y dejar reposar 5 minutos tapada.',
        animationType: 'popping_grain',
        visualDescription: 'Granos de quinua expandiéndose y liberando su corona embrionaria brillante.',
        durationLabel: '12 - 15 minutos',
        keyNutrientProtection: 'Preserva la lisina y metionina intactas para la absorción celular.',
        proTip: 'Nunca remuevas con cuchara mientras hierve; esponja al final suavemente con un tenedor.',
      },
    ],
  },
  {
    id: 'tarwi_chocho',
    name: 'Tarwi / Chochos (Lupino Gigante Andino)',
    nativeName: 'Tawri / Chochoc (Aymara & Quechua)',
    emoji: '🫘',
    imageUrl: tarwiImg,
    category: 'Leguminosas Andinas de Alta Proteína',
    difficulty: 'Ancestral Experto',
    prepTimeTotal: 'Desamargado previo + 15 min batán',
    ancestralTools: [
      'Batán de granito andino',
      'Olla de barro esmaltado',
      'Batea de agua corriente',
    ],
    whyCrucialTitle: '¿Por qué el tarwi requiere desamargado y molido en frío?',
    whyCrucialExplanation:
      'El tarwi en su estado silvestre contiene lupenina y alcaloides amargos tóxicos para el hígado. El saber ancestral boliviano somete al tarwi a un hervor y posterior lavado en agua corriente durante varios días para eliminar los alcaloides amargos. Luego, molerlo en batán de piedra en frío produce una leche cremosa de altísimo contenido proteico (48%) y baja carga glucémica.',
    commonMistakes: [
      'Consumir tarwi crudo o sin desamargar: provoca intoxicación por alcaloides y sabor intolerable.',
      'Licuar a alta velocidad en procesador metálico: genera fricción térmica que oxida los ácidos grasos omega-3 y corta la emulsión.',
      'No retirar la cáscara gruesa cuando se busca textura sedosa.',
    ],
    awichaWisdom:
      '«El tarwi es como el alma del altiplano: fuerte y amargo al inicio, pero cuando el agua viva se lleva su dureza, se vuelve la leche más dulce y poderosa que alimenta a los caminantes».',
    nutritionalSynergy:
      'La lupenina residual modulada y los 48g de proteína pura sensibilizan los receptores de insulina GLUT4, evitando picos de glucosa en el cuerpo.',
    associatedRecipeIds: ['pesque_quinua_real', 'colab_pesque_tiwanaku'],
    steps: [
      {
        stepNumber: 1,
        title: 'Cocción Inicial Ablandadora',
        actionText: 'Hervir los granos secos en agua abundante durante 45 minutos hasta que se hinchen y suavicen.',
        detailedTechnique:
          'El calor desnaturaliza las enzimas amargas y permeabiliza la cutícula para permitir la salida posterior de los alcaloides solubles en agua.',
        animationType: 'soaking',
        visualDescription: 'Granos de tarwi ablandándose en cazuela de barro humeante.',
        durationLabel: '45 minutos',
        keyNutrientProtection: 'Fija los aminoácidos ramificados (BCAA).',
        proTip: 'Asegúrate de que haya suficiente agua porque duplican su volumen.',
      },
      {
        stepNumber: 2,
        title: 'Desamargado en Agua Corriente',
        actionText: 'Remojar en abundante agua fresca cambiándola dos veces al día durante 4 a 5 días (o usar tarwi ya desamargado de feria campesina).',
        detailedTechnique:
          'Los alcaloides amargos se disuelven en el agua. Probar un grano al quinto día: debe tener sabor suave a nuez, completamente desprovisto de amargor.',
        animationType: 'friction_washing',
        visualDescription: 'Agua cristalina limpiando los alcaloides y dejando el grano dulce.',
        durationLabel: '4 - 5 días (o listo de feria)',
        keyNutrientProtection: 'Preserva 48% de proteína pura sin toxinas.',
        proTip: 'En mercados tradicionales de La Paz y Cochabamba se vende ya desamargado por caseras expertas.',
      },
      {
        stepNumber: 3,
        title: 'Pelado Manual de Cutícula',
        actionText: 'Presionar cada grano entre el pulgar y el índice para deslizar la cutícula fibrosa exterior.',
        detailedTechnique:
          'El cotiledón interno, de color amarillo mantecoso, salta fácilmente de la piel, dejando solo la carne proteica pura.',
        animationType: 'peeling',
        visualDescription: 'Dedos deslizando la cáscara del tarwi revelando el corazón amarillo.',
        durationLabel: '10 minutos',
        keyNutrientProtection: 'Mejora drásticamente la digestibilidad intestinal.',
        proTip: 'Guarda las cáscaras para compostaje fértil de huerta.',
      },
      {
        stepNumber: 4,
        title: 'Molienda en Batán en Frío',
        actionText: 'Colocar los granos pelados en el batán con unas gotas de caldo o agua y balancear la piedra rítmicamente.',
        detailedTechnique:
          'La piedra muele en frío sin calentar las grasas nobles, transformando el tarwi en una emulsión sedosa ideal para espesar pesques, sopas y salsas picantes.',
        animationType: 'batan_crushing',
        visualDescription: 'Piedra de batán oscilando sobre granos amarillos creando una crema suave.',
        durationLabel: '5 minutos',
        keyNutrientProtection: 'Mantiene intactos los lípidos insaturados y la biodisponibilidad mineral.',
        proTip: 'Agrega un diente de ajo andino y una pizca de comino durante la molienda.',
      },
    ],
  },
  {
    id: 'canahua',
    name: 'Cañahua (Grano de Puna Tostado y Pito en Batán)',
    nativeName: 'Qañawa / Kañawa (Aymara)',
    emoji: '🌾',
    imageUrl: canahuaImg,
    category: 'Pseudocereales Extremos de Altura',
    difficulty: 'Fácil - Preciso',
    prepTimeTotal: '10 min tostado y molienda',
    ancestralTools: [
      'Tiesto o sartén de arcilla',
      'Batán de granito',
      'Escobilla de paja brava',
    ],
    whyCrucialTitle: '¿Por qué la cañahua no necesita lavado pero sí tostado en tiesto?',
    whyCrucialExplanation:
      'A diferencia de la quinua, la cañahua no tiene saponina, por lo que no necesita lavarse con agua (lavarla la apelmazaría por su grano diminuto de 1mm). El secreto ancestral reside en tostarla en seco a fuego vivo en tiesto de barro con movimiento rítmico hasta que crepita y luego molerla en batán para producir el milagroso "Pito de Cañahua", rico en 13mg de hierro.',
    commonMistakes: [
      'Lavar la cañahua en colador común: sus granos son diminutos y se escapan o se vuelven una pasta pegajosa imposible de tostar.',
      'Dejarla quieta en el tiesto: se quema en segundos perdiendo los antioxidantes fenólicos.',
      'Hervirla en exceso: degrada el hierro y los polifenoles bioactivos.',
    ],
    awichaWisdom:
      '«La cañahua no teme al frío de la helada, pero en el tiesto necesita que tu mano no descanse; baila en el barro hasta que huela a pan tostado del cielo».',
    nutritionalSynergy:
      'Aporta 13.0mg de hierro no hemo concentrado y flavonoides que potencian el transporte de oxígeno en la sangre a más de 4.000 msnm.',
    associatedRecipeIds: ['sopa_mani_batan', 'colab_sopa_mani_batan', 'bowl_despertar_altiplano', 'colab_chasqui_bowl'],
    steps: [
      {
        stepNumber: 1,
        title: 'Venteo en Cesto Seco',
        actionText: 'Agitar la cañahua en seco en una batea o cesto para soplar el polvillo sin usar agua.',
        detailedTechnique:
          'Las impurezas ligeras vuelan con facilidad dejando los granos microscópicos limpios y listos para el calor.',
        animationType: 'peeling',
        visualDescription: 'Bandeja agitando diminutos granos oscuros de cañahua con brisa suave.',
        durationLabel: '2 minutos',
        keyNutrientProtection: 'Mantiene el grano seco para un tostado uniforme.',
        proTip: 'Haz este paso en un lugar sin corrientes fuertes para no perder grano.',
      },
      {
        stepNumber: 2,
        title: 'Tostado en Tiesto con Escobilla',
        actionText: 'Colocar en tiesto caliente a fuego medio, moviendo continuamente con escobilla o cuchara de palo.',
        detailedTechnique:
          'El tiesto distribuye el calor parejo. En 3 a 5 minutos los granos empiezan a crepitar ("reventar") y despiden un aroma profundo a malta andina.',
        animationType: 'clay_roasting',
        visualDescription: 'Tiesto humeante con granos saltando alegremente y despidiendo aroma tostado.',
        durationLabel: '3 - 5 minutos',
        keyNutrientProtection: 'Neutraliza fitatos y despierta los compuestos aromáticos.',
        proTip: 'Retira del fuego apenas sientas el primer crepitar para evitar que se amargue.',
      },
      {
        stepNumber: 3,
        title: 'Molienda Fina en Batán ("Pito")',
        actionText: 'Pasar los granos tostados al batán y triturar en vaivén hasta lograr un polvo ultrafino.',
        detailedTechnique:
          'La piedra pulveriza la semilla entera (germen, endospermo y fibra), produciendo el tradicional Pito de Cañahua sin desechar ninguna fracción nutricional.',
        animationType: 'batan_crushing',
        visualDescription: 'Uña de granito pasando sobre los granos y convirtiéndolos en harina fina chocolate.',
        durationLabel: '5 minutos',
        keyNutrientProtection: 'Garantiza el 100% del aporte de hierro y fibra soluble.',
        proTip: 'Tamiza con un colador fino si deseas una textura completamente aterciopelada.',
      },
      {
        stepNumber: 4,
        title: 'Disolución en Templado / Caldo',
        actionText: 'Añadir el pito directamente sobre sopas calientes o leche de almendra/tarwi tibia.',
        detailedTechnique:
          'Al estar ya tostada, no necesita cocción prolongada: se disuelve instantáneamente aportando cuerpo, color tostado y nutrición concentrada.',
        animationType: 'soaking',
        visualDescription: 'Pito de cañahua integrándose en un cuenco tibio sin grumos.',
        durationLabel: '1 minuto',
        keyNutrientProtection: 'Protege las vitaminas del complejo B del exceso de hervor.',
        proTip: 'Espolvorea una cucharada sobre frutas frescas o el bowl del desayuno.',
      },
    ],
  },
  {
    id: 'maca_andina',
    name: 'Maca Andina & Maca Negra de Puna',
    nativeName: 'Maca / Ayak Willku (Quechua)',
    emoji: '🥔',
    imageUrl: macaImg,
    category: 'Raíces Adaptógenas de Gran Altitud',
    difficulty: 'Intermedio',
    prepTimeTotal: '15 min hidratación y cocción lenta',
    ancestralTools: [
      'Mortero o batán de piedra',
      'Ollita de barro con tapa',
      'Cuchara de madera nativa',
    ],
    whyCrucialTitle: '¿Por qué la maca seca debe gelatinizarse térmicamente?',
    whyCrucialExplanation:
      'La maca cruda o secada al sol tiene cadenas densas de almidón que pueden causar gases o indigestión si no se cuecen suavemente. El proceso ancestral de gelatinización térmica (hervor suave con canela o cáscara de naranja) rompe esas cadenas volviendo los macamidas y glucosinolatos adaptógenos inmediatamente biodisponibles.',
    commonMistakes: [
      'Tomar maca cruda en grandes cantidades con agua fría: genera pesadez estomacal e irritación intestinal.',
      'Hervir a fuego alto durante horas: degrada los compuestos bioactivos macamidas.',
      'Combinar con exceso de azúcar blanca: anula su regulación adaptógena sobre las glándulas suprarrenales.',
    ],
    awichaWisdom:
      '«La maca creció besando las nubes; no la apresures. Hiérvela con canelita despacito para que entregue su calor al pecho».',
    nutritionalSynergy:
      'Contiene macamidas y macamidas B que modulan el eje hipotálamo-hipófisis-adrenal, combatiendo la fatiga crónica y mejorando la oxigenación en hipoxia.',
    associatedRecipeIds: ['elixir_maca_kiwicha', 'colab_elixir_maca_potosi'],
    steps: [
      {
        stepNumber: 1,
        title: 'Quebrado Manual o Selección',
        actionText: 'Partir la raíz seca en trozos pequeños con mortero o usar polvo puro secado al sol.',
        detailedTechnique:
          'Dividir la raíz en fragmentos pequeños aumenta la superficie de contacto para que el agua caliente extraiga sus alcaloides benéficos.',
        animationType: 'batan_crushing',
        visualDescription: 'Mortero de piedra partiendo la raíz de maca seca en astillas doradas.',
        durationLabel: '2 minutos',
        keyNutrientProtection: 'Conserva los compuestos volátiles antes del calor.',
        proTip: 'Si usas harina de maca, tamízala para evitar grumos.',
      },
      {
        stepNumber: 2,
        title: 'Hidratación Aromatizada',
        actionText: 'Colocar en agua tibia con una raja de canela silvestre y un clavo de olor durante 10 minutos.',
        detailedTechnique:
          'Las fibras secas se ablandan absorbiendo la infusión aromática, preparándose para la gelatinización sin formar grumos duros.',
        animationType: 'soaking',
        visualDescription: 'Trozos de maca hidratándose en agua templada con especias andinas.',
        durationLabel: '10 minutos',
        keyNutrientProtection: 'Sinergia aromática digestiva.',
        proTip: 'Puedes usar agua de manzana andina para una dulzura natural.',
      },
      {
        stepNumber: 3,
        title: 'Cocción Lenta de Gelatinización',
        actionText: 'Llevar a ebullición suave a fuego bajo durante 15 minutos, removiendo de vez en cuando.',
        detailedTechnique:
          'El almidón se gelatiniza, volviendo la bebida densa, untuosa y 100% asimilable para el estómago sin provocar fermentaciones indeseadas.',
        animationType: 'clay_roasting',
        visualDescription: 'Cazuela despidiendo vapor dulce y espesando la infusión dorada.',
        durationLabel: '15 minutos',
        keyNutrientProtection: 'Libera los glucosinolatos y minerales para absorción inmediata.',
        proTip: 'Añade una pizca de cacao amazónico al final para un elixir revitalizante.',
      },
    ],
  },
  {
    id: 'yacon_boliviano',
    name: 'Yacón Andino (Preservación de FOS y Antioxidantes)',
    nativeName: 'Arikoma / Yacumpi (Aymara & Quechua)',
    emoji: '🍠',
    imageUrl: yaconImg,
    category: 'Raíces Jugosas y Prebióticos',
    difficulty: 'Fácil - Preciso',
    prepTimeTotal: '5 minutos',
    ancestralTools: [
      'Cuchillo de cerámica o madera',
      'Cuenco de vidrio o loza',
      'Zumo fresco de tumbo o limón',
    ],
    whyCrucialTitle: '¿Por qué el yacón no debe cocinarse a altas temperaturas?',
    whyCrucialExplanation:
      'El yacón es célebre por sus fructooligosacáridos (FOS), azúcares prebióticos que no elevan la glucosa y alimentan la microbiota beneficiosa. Si se cocina a más de 100°C por tiempo prolongado, los FOS se hidrolizan en fructosa y glucosa común perdiendo su poder prebiótico. Se debe consumir crudo, pelado justo antes de servir y protegido de la oxidación con ácido natural.',
    commonMistakes: [
      'Cocerlo en horno o hervirlo prolongadamente: destruye los FOS prebióticos.',
      'Dejarlo expuesto al aire tras pelar: la polifenol oxidasa lo vuelve negro en minutos.',
      'Descartar el jugo que desprende al cortar: en ese líquido está concentrada la inulina soluble.',
    ],
    awichaWisdom:
      '«El yacón es la manzana de la tierra; córtalo como si fuera rocío fresco y dale un beso de tumbo para que su luz no se apague».',
    nutritionalSynergy:
      'Los FOS pasan intactos por el estómago y son fermentados por Bifidobacterias en el colon, promoviendo la síntesis de ácidos grasos de cadena corta.',
    associatedRecipeIds: ['bowl_despertar_altiplano', 'colab_chasqui_bowl'],
    steps: [
      {
        stepNumber: 1,
        title: 'Pelado Fino de Cutícula',
        actionText: 'Retirar la piel externa marrón con pelador suave sin retirar la capa translúcida subyacente.',
        detailedTechnique:
          'La piel externa tiene resina astringente; al retirarla suavemente se expone la pulpa crujiente y jugosa semejante a una pera de montaña.',
        animationType: 'peeling',
        visualDescription: 'Pelado fino revelando la pulpa cristalina y jugosa del yacón.',
        durationLabel: '2 minutos',
        keyNutrientProtection: 'Evita el amargor de la piel exterior.',
        proTip: 'Pela solo la porción que vas a consumir en el momento.',
      },
      {
        stepNumber: 2,
        title: 'Baño Antioxidante de Tumbo',
        actionText: 'Rociar inmediatamente con gotas de zumo de tumbo silvestre o limón andino.',
        detailedTechnique:
          'El ácido ascórbico natural inhibe la enzima polifenol oxidasa, conservando el color dorado claro y los antioxidantes intactos.',
        animationType: 'soaking',
        visualDescription: 'Gotas doradas de tumbo protegiendo los cubos cristalinos de yacón.',
        durationLabel: '1 minuto',
        keyNutrientProtection: 'Previene la oxidación de flavonoides y mantiene los FOS estables.',
        proTip: 'Si no tienes tumbo, usa unas gotas de jugo de naranja agria o limón sutil.',
      },
      {
        stepNumber: 3,
        title: 'Corte en Frío e Integración',
        actionText: 'Cortar en láminas delgadas o cubos para bowls, ensaladas o consumir fresco como snack.',
        detailedTechnique:
          'El corte en frío preserva la estructura de fibra soluble y el 85% de agua biológica purificada de los Andes.',
        animationType: 'peeling',
        visualDescription: 'Cubos crujientes y frescos listos para combinarse con cañahua y amaranto.',
        durationLabel: '2 minutos',
        keyNutrientProtection: '100% de prebióticos FOS bioactivos.',
        proTip: 'Excelente acompañamiento para equilibrar platos ricos en granos tostados.',
      },
    ],
  },
];

export function getGuideByIngredientId(id: string): UncommonIngredientGuide | undefined {
  return UNCOMMON_INGREDIENTS_GUIDES.find((g) => g.id === id);
}

export function getUncommonIngredientsForRecipe(recipe: AndeanRecipe): UncommonIngredientGuide[] {
  if (!recipe || !recipe.requiredIngredients) return [];
  const recipeIngIds = recipe.requiredIngredients.map((r) => r.ingredientId);
  return UNCOMMON_INGREDIENTS_GUIDES.filter((guide) => recipeIngIds.includes(guide.id));
}

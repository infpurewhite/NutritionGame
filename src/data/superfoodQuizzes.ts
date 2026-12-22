import { TriviaQuestion } from '../types/epistemicTrivia';
import { QuizQuestion } from '../types/nutrition';

export interface SuperfoodQuiz {
  ingredientId: string;
  ingredientName: string;
  introLore: string;
  questions: QuizQuestion[];
}

/**
 * Reglas de redacción (las comprueba src/data/__tests__/quizContent.test.ts):
 * - Las cuatro opciones tienen largo parecido: la correcta no debe adivinarse por su tamaño.
 * - Cada distractor es un error creíble, no un disparate.
 * - Las cifras salen de las tablas citadas en superfoodAcademicSources.ts.
 * - Ningún alimento "cura" ni "previene" una enfermedad.
 * La respuesta correcta se escribe primero; `getQuizForIngredient` baraja las opciones.
 */
export const SUPERFOOD_QUIZZES: Record<string, SuperfoodQuiz> = {
  quinua_real: {
    ingredientId: 'quinua_real',
    ingredientName: 'Quinua Real del Salar',
    introLore: 'Grano andino domesticado hace miles de años y cultivado hoy alrededor del Salar de Uyuni.',
    questions: [
      {
        id: 'qr_q1',
        question: '¿Por qué se dice que la proteína de la quinua es "completa"?',
        options: [
          'Porque aporta los nueve aminoácidos esenciales',
          'Porque tiene más proteína por gramo que la carne',
          'Porque se absorbe entera, sin necesidad de digestión',
          'Porque contiene la vitamina B12 que falta en los granos',
        ],
        correctIndex: 0,
        explanation: 'Completa significa que están los nueve aminoácidos que el cuerpo no fabrica. No significa más cantidad: la quinua seca tiene unos 14 g de proteína por 100 g, menos que la carne.',
        dailyLifeScenario: '🍳 En tu cocina cotidiana (en lugar de arroz o fideo):',
        dailyLifeTip: 'Cocina 1 taza de quinua por 2 de agua a fuego lento unos 15 minutos. Aporta proteína y fibra, y rinde bien en sopas, ensaladas y guisos.',
      },
      {
        id: 'qr_q2',
        question: 'Al lavar la quinua sale espuma. ¿Qué sustancia estás retirando?',
        options: [
          'Saponinas, compuestos amargos de la capa externa',
          'Gluten, la proteína que hace elástica la masa',
          'Almidón suelto que se desprende al romperse el grano',
          'Sal del salar que quedó pegada durante la cosecha',
        ],
        correctIndex: 0,
        explanation: 'Las saponinas se concentran en las capas externas del grano y forman espuma, como un jabón. Por eso se pule o se lava antes de cocinar. La quinua no tiene gluten.',
        dailyLifeScenario: '💧 Secreto casero para retirar la saponina amarga:',
        dailyLifeTip: 'Pon la quinua en un colador fino bajo agua fría y frótala con las manos cerca de 1 minuto. Cuando deje de salir espuma, está lista.',
      },
      {
        id: 'qr_q3',
        question: 'La quinua tiene hierro vegetal (no hemo). ¿Qué ayuda a absorberlo mejor en la misma comida?',
        options: [
          'Acompañarla con una fruta rica en vitamina C',
          'Tomar un té negro o un café justo después de comerla',
          'Servirla con un vaso grande de leche',
          'Tostarla mucho para concentrar el mineral',
        ],
        correctIndex: 0,
        explanation: 'La vitamina C de la misma comida ayuda a absorber el hierro vegetal. El té, el café y el calcio de la leche hacen lo contrario. En la dieta de todo el día el efecto es más modesto que en una sola comida.',
        dailyLifeScenario: '🏔️ Para aprovechar mejor su hierro:',
        dailyLifeTip: 'Sírvela con limón, tomate fresco o una fruta cítrica, y deja el té o el café para otro momento del día.',
      },
    ],
  },

  canahua: {
    ingredientId: 'canahua',
    ingredientName: 'Cañahua Altiplánica',
    introLore: 'Pariente resistente de la quinua, cultivada en las zonas más frías del Altiplano.',
    questions: [
      {
        id: 'cn_q1',
        question: 'Por 100 g de grano seco, ¿cómo se compara el hierro de la cañahua con el de la quinua?',
        options: [
          'Tiene alrededor del doble que la quinua',
          'Tiene alrededor de la mitad que la quinua',
          'Tiene diez veces más que la quinua',
          'Tiene la misma cantidad que la quinua',
        ],
        correctIndex: 0,
        explanation: 'La tabla peruana (INS 2023) da 10,8 mg de hierro para la cañahua, y el USDA da 4,6 mg para la quinua. Es hierro vegetal: se absorbe menos que el de la carne.',
        dailyLifeScenario: '🎒 Desayuno rápido para el trabajo o la escuela:',
        dailyLifeTip: 'El pito de cañahua no requiere cocción: mezcla 2 cucharadas en leche, avena o jugo.',
      },
      {
        id: 'cn_q2',
        question: '¿Por qué la cañahua casi no necesita los lavados que pide la quinua amarga?',
        options: [
          'Porque su grano tiene muy pocas saponinas',
          'Porque su cáscara amarga se quema en la cosecha',
          'Porque el frío destruye su sabor amargo',
          'Porque se vende siempre ya precocida',
        ],
        correctIndex: 0,
        explanation: 'La cañahua tiene muy poca saponina, el compuesto que amarga a muchas quinuas. Es una característica de la planta, no un efecto del frío ni del tostado.',
        dailyLifeScenario: '⚡ En la cocina, sin demoras de lavado:',
        dailyLifeTip: 'Tuesta los granos en una sartén seca unos 3 minutos, moviéndolos, hasta que crujan. Un enjuague rápido antes basta para quitar el polvo.',
      },
      {
        id: 'cn_q3',
        question: '¿Qué es el pito de cañahua?',
        options: [
          'Harina del grano tostado y luego molido',
          'Bebida del grano fermentado durante semanas',
          'Aceite que se extrae del grano prensado',
          'Brotes tiernos que se comen en ensalada',
        ],
        correctIndex: 0,
        explanation: 'El grano se tuesta y se muele. El resultado ya se puede comer, por eso el pito se mezcla directamente con leche, agua o jugo.',
        dailyLifeScenario: '🍊 Para aprovechar su hierro:',
        dailyLifeTip: 'Acompaña el pito con jugo de tumbo o naranja. Si tienes anemia o mucho cansancio, consulta en tu centro de salud: un alimento no reemplaza el diagnóstico.',
      },
    ],
  },

  tarwi_chocho: {
    ingredientId: 'tarwi_chocho',
    ingredientName: 'Tarwi / Chocho Andino',
    introLore: 'Leguminosa andina muy rica en proteína, que solo se come después de quitarle el amargor.',
    questions: [
      {
        id: 'tw_q1',
        question: '¿Por qué el tarwi crudo debe desamargarse antes de comerlo?',
        options: [
          'Porque tiene alcaloides que pueden intoxicar',
          'Porque tiene gluten que irrita el intestino',
          'Porque sin lavado no se absorbe su proteína',
          'Porque el amargor hace que se pudra antes',
        ],
        correctIndex: 0,
        explanation: 'El grano crudo contiene alcaloides quinolizidínicos, amargos y tóxicos. Hay intoxicaciones documentadas por lupinos mal desamargados en casa. No es solo una cuestión de sabor.',
        dailyLifeScenario: '🥗 Merienda para media mañana:',
        dailyLifeTip: 'Lleva tarwi ya desamargado con choclo y gotas de limón. Aporta proteína y fibra, y llena bastante.',
      },
      {
        id: 'tw_q2',
        question: 'El tarwi seco ronda 40 g de proteína por 100 g; el cocido, unos 12 g. ¿Qué explica la diferencia?',
        options: [
          'El grano cocido lleva mucha agua en su peso',
          'El calor de la olla destruye casi toda la proteína',
          'El lavado convierte la proteína en azúcar',
          'El grano seco se mide junto con su cáscara',
        ],
        correctIndex: 0,
        explanation: 'Al remojar y cocer, el grano absorbe agua, así que cada 100 g traen menos de todo. Compara siempre alimentos en el mismo estado: seco con seco, cocido con cocido.',
        dailyLifeScenario: '🍲 En los guisos, cremas y sopas del hogar:',
        dailyLifeTip: 'Licua media taza de tarwi cocido y desamargado con tu sopa de verduras: espesa sin crema de leche.',
      },
      {
        id: 'tw_q3',
        question: '¿Por qué combina bien el tarwi con el maíz (choclo o mote)?',
        options: [
          'Uno aporta la lisina que al otro le falta',
          'El maíz neutraliza los alcaloides que quedan',
          'El tarwi evita que se absorba el almidón',
          'Juntos producen vitamina B12 al digerirse',
        ],
        correctIndex: 0,
        explanation: 'Las leguminosas son ricas en lisina y los cereales en aminoácidos azufrados, así que se completan. El maíz no elimina alcaloides: eso solo lo logran la cocción y los lavados.',
        dailyLifeScenario: '⚠️ Seguridad ante todo:',
        dailyLifeTip: 'Compra tarwi ya desamargado o sigue el proceso completo de cocción y varios días de lavado. Si todavía sabe amargo, no lo comas.',
      },
    ],
  },

  chuno_tunta: {
    ingredientId: 'chuno_tunta',
    ingredientName: 'Chuño & Tunta Ancestral',
    introLore: 'Papa deshidratada con las heladas nocturnas y el sol del Altiplano, conservable por años.',
    questions: [
      {
        id: 'ct_q1',
        question: '¿Qué combinación del clima altiplánico permite hacer chuño?',
        options: [
          'Noches con helada y días secos con mucho sol',
          'Noches tibias y días con lluvia constante',
          'Neblina todo el día y viento muy húmedo',
          'Nieve permanente que cubre las papas',
        ],
        correctIndex: 0,
        explanation: 'La helada rompe las células de la papa y libera el agua; el pisado y el sol la retiran. Hacen falta las dos cosas: frío de noche y sol seco de día.',
        dailyLifeScenario: '🌙 El truco nocturno para cocinar en minutos:',
        dailyLifeTip: 'Remoja el chuño en abundante agua desde la noche anterior. Por la mañana estará tierno y se cocerá en unos 15 minutos.',
      },
      {
        id: 'ct_q2',
        question: '¿Qué ocurre con los minerales de la papa cuando se convierte en chuño o tunta?',
        options: [
          'Se pierde una parte, sobre todo en la tunta',
          'Se duplican todos gracias al fuerte sol de la altura',
          'Quedan iguales, porque solo sale el agua',
          'Desaparecen por completo en el pisado',
        ],
        correctIndex: 0,
        explanation: 'Un estudio con papas nativas midió menos zinc, potasio, fósforo y magnesio en el chuño, con mayores pérdidas en el blanco (tunta), que se remoja. Su gran ventaja es la conservación.',
        dailyLifeScenario: '🥣 Un plato más completo:',
        dailyLifeTip: 'El chuño aporta sobre todo energía. Acompáñalo con huevo, queso, carne o tarwi y con verduras frescas.',
      },
      {
        id: 'ct_q3',
        question: '¿Cuál es la gran ventaja del chuño frente a la papa fresca?',
        options: [
          'Se guarda durante años sin refrigerador',
          'Tiene mucha más vitamina C en cada porción',
          'Se puede comer directamente sin cocinar',
          'Aporta más proteína que una leguminosa',
        ],
        correctIndex: 0,
        explanation: 'Con tan poca agua, los microbios no crecen y el chuño dura años. La vitamina C, en cambio, casi desaparece: 1,7 mg por 100 g frente a unos 20 mg en la papa fresca.',
        dailyLifeScenario: '❄️ Conservación duradera en la alacena:',
        dailyLifeTip: 'Bien seco, en frasco o bolsa de tela y en un lugar fresco sin humedad, se conserva por años.',
      },
    ],
  },

  tumbo_andino: {
    ingredientId: 'tumbo_andino',
    ingredientName: 'Tumbo de los Valles',
    introLore: 'Fruta alargada y ácida de los valles, pariente del maracuyá.',
    questions: [
      {
        id: 'tb_q1',
        question: '¿Por qué conviene tomar tumbo junto con granos o legumbres?',
        options: [
          'Su vitamina C ayuda a absorber el hierro vegetal',
          'Su acidez elimina buena parte de las calorías del grano',
          'Su azúcar convierte el almidón en proteína',
          'Su fibra aporta el hierro que falta en ellos',
        ],
        correctIndex: 0,
        explanation: 'La vitamina C mantiene el hierro vegetal en una forma que el intestino capta mejor. El tumbo casi no tiene hierro propio (0,28 mg por 100 g): su papel es ayudar al de los granos.',
        dailyLifeScenario: '🥤 Jugo fresco para acompañar el almuerzo:',
        dailyLifeTip: 'Licua la pulpa unos segundos a velocidad baja para no triturar las semillas y pásala por un colador. Tómalo con la comida, no horas después.',
      },
      {
        id: 'tb_q2',
        question: '¿Cómo se conserva mejor la vitamina C del tumbo?',
        options: [
          'Tomándolo crudo y recién preparado',
          'Hirviéndolo un buen rato con azúcar',
          'Dejando el jugo al sol toda la mañana',
          'Colándolo un día antes de servirlo',
        ],
        correctIndex: 0,
        explanation: 'La vitamina C se degrada con el calor, la luz, el oxígeno y el tiempo. Un refresco crudo y recién hecho conserva más que uno hervido o guardado.',
        dailyLifeScenario: '⚠️ La regla de oro: mejor sin hervir:',
        dailyLifeTip: 'El calor degrada la vitamina C. Usa el tumbo crudo en refrescos, ensaladas de frutas o aderezos.',
      },
      {
        id: 'tb_q3',
        question: 'Según las mismas tablas de alimentos, ¿cuánta vitamina C tiene el tumbo frente a la naranja?',
        options: [
          'Bastante más: casi el doble',
          'Muchísima más: cerca de veinte veces',
          'Bastante menos: cerca de la mitad',
          'Casi nada: solo pequeñas trazas',
        ],
        correctIndex: 0,
        explanation: 'La tabla peruana (INS 2023) da unos 160 mg por 100 g al tumbo y 92 mg a la naranja. Es una fuente muy buena, aunque queda lejos del camu camu.',
        dailyLifeScenario: '🥗 Más allá del refresco:',
        dailyLifeTip: 'Su acidez reemplaza al vinagre o al limón en aderezos y equilibra los platos grasosos.',
      },
    ],
  },

  maca_andina: {
    ingredientId: 'maca_andina',
    ingredientName: 'Maca de la Puna',
    introLore: 'Raíz cultivada por encima de los 4.000 metros, donde casi ningún otro cultivo prospera.',
    questions: [
      {
        id: 'mc_q1',
        question: '¿Qué dice hoy la evidencia en personas sobre la maca y la energía o la fertilidad?',
        options: [
          'Es limitada: faltan ensayos grandes y sólidos',
          'Es firme: ya se receta en hospitales como medicamento',
          'Es nula: la maca jamás ha sido investigada',
          'Es clara: funciona igual que las hormonas',
        ],
        correctIndex: 0,
        explanation: 'Las revisiones científicas consideran que la evidencia clínica todavía es limitada. La maca es un alimento tradicional interesante, no un tratamiento comprobado.',
        dailyLifeScenario: '☀️ En el desayuno:',
        dailyLifeTip: 'Agrega una cucharadita de harina de maca a la avena, la mazamorra o la leche. Prefiere la harina tostada o gelatinizada (precocida).',
      },
      {
        id: 'mc_q2',
        question: '¿Cómo se consume tradicionalmente la maca en las comunidades de altura?',
        options: [
          'Secada y luego cocida, por ejemplo en mazamorra',
          'Cruda y recién cosechada, pelada como cualquier fruta',
          'Fermentada en sal durante todo un invierno',
          'Exprimida en frío para beber solo su jugo',
        ],
        correctIndex: 0,
        explanation: 'La raíz se seca al sol y se cuece en agua o leche. La cocción ablanda el almidón y la hace más fácil de digerir que la raíz cruda.',
        dailyLifeScenario: '🧗 Si vas a subir a la altura:',
        dailyLifeTip: 'Lo que está probado es subir despacio, descansar e hidratarte. La maca no previene ni cura el mal de altura.',
      },
      {
        id: 'mc_q3',
        question: '¿A qué altitud se cultiva principalmente la maca?',
        options: [
          'Por encima de los 4.000 metros',
          'Entre los 2.000 y 3.000 metros',
          'Entre los 500 y 1.500 metros',
          'Por debajo de los 300 metros',
        ],
        correctIndex: 0,
        explanation: 'La maca se cultiva sobre todo entre 4.000 y 4.500 metros, con heladas, viento y radiación intensa.',
        dailyLifeScenario: '👩‍⚕️ Consulta antes si…:',
        dailyLifeTip: 'Estás embarazada, das de lactar, tienes un problema de tiroides o tomas medicamentos: habla primero con personal de salud.',
      },
    ],
  },

  yacon_boliviano: {
    ingredientId: 'yacon_boliviano',
    ingredientName: 'Yacón de los Yungas',
    introLore: 'Raíz jugosa y dulce que se come cruda como si fuera una fruta.',
    questions: [
      {
        id: 'yc_q1',
        question: '¿Por qué el yacón sabe dulce pero sus fructanos (FOS) casi no elevan la glucosa?',
        options: [
          'Porque nuestras enzimas no pueden digerirlos',
          'Porque el hígado los elimina de la sangre en segundos',
          'Porque son un edulcorante sin carbohidratos',
          'Porque se evaporan cuando pelas la raíz',
        ],
        correctIndex: 0,
        explanation: 'Los FOS llegan casi intactos al colon porque no tenemos enzimas para cortarlos. El yacón también tiene azúcares simples, así que su efecto en la glucosa no es cero.',
        dailyLifeScenario: '🍎 Como fruta fresca de media tarde:',
        dailyLifeTip: 'Pela el yacón y córtalo en rodajas como una manzana. Es jugoso, dulce y crujiente.',
      },
      {
        id: 'yc_q2',
        question: '¿Qué ocurre con los FOS del yacón al llegar al intestino grueso?',
        options: [
          'Las bacterias los fermentan y se alimentan',
          'Se convierten en grasa que allí se acumula',
          'Se absorben enteros y pasan a la sangre',
          'Eliminan todas las bacterias que encuentran',
        ],
        correctIndex: 0,
        explanation: 'Por eso se llaman prebióticos: alimentan a parte de la microbiota. En cantidades grandes esa misma fermentación puede causar gases o diarrea.',
        dailyLifeScenario: '🩺 Si tienes diabetes:',
        dailyLifeTip: 'El yacón es una fruta más dentro de tu plan de alimentación. No reemplaza la medicación ni el control de glucosa.',
      },
      {
        id: 'yc_q3',
        question: 'Un ensayo de 2009 con jarabe de yacón halló mejoras en peso e insulina. ¿En quiénes se probó?',
        options: [
          'En mujeres premenopáusicas con obesidad',
          'En niños sanos de comunidades rurales de altura',
          'En deportistas de élite durante un año',
          'En adultos mayores con diabetes grave',
        ],
        correctIndex: 0,
        explanation: 'Fueron 120 días, con un grupo pequeño y con jarabe, no con la raíz fresca. No se puede extender el resultado a todas las personas ni decir que trata la diabetes.',
        dailyLifeScenario: '🦠 Empieza con poco:',
        dailyLifeTip: 'Prueba una porción pequeña: los FOS fermentan y en exceso pueden dar gases.',
      },
    ],
  },

  achachairu: {
    ingredientId: 'achachairu',
    ingredientName: 'Achachairú Silvestre',
    introLore: 'Fruta cruceña de cáscara anaranjada y pulpa blanca agridulce.',
    questions: [
      {
        id: 'ac_q1',
        question: '¿De qué región es originario el achachairú?',
        options: [
          'De las tierras bajas del oriente boliviano',
          'De las orillas frías y altas del lago Titicaca',
          'De los valles secos del sur de Potosí',
          'De la costa desértica del norte de Chile',
        ],
        correctIndex: 0,
        explanation: 'Es un árbol de tierras bajas y cálidas. En Bolivia se cosecha sobre todo en Santa Cruz, y Porongo le dedica una feria cada año.',
        dailyLifeScenario: '🧊 Fresco en verano:',
        dailyLifeTip: 'Abre la cáscara con los dedos y come la pulpa bien fría.',
      },
      {
        id: 'ac_q2',
        question: '¿Qué parte del achachairú se come normalmente?',
        options: [
          'La pulpa blanca que rodea la semilla',
          'La cáscara anaranjada, asada al carbón',
          'La semilla molida, igual que el cacao',
          'Las hojas tiernas, hervidas en la sopa',
        ],
        correctIndex: 0,
        explanation: 'Se come la pulpa. La cáscara y la semilla se estudian por sus compuestos, pero hoy se aprovechan poco y no son la parte comestible habitual.',
        dailyLifeScenario: '📅 Aprovecha la temporada:',
        dailyLifeTip: 'La fruta se encuentra sobre todo en verano, alrededor de diciembre y enero.',
      },
      {
        id: 'ac_q3',
        question: 'Un compuesto del achachairú muestra un efecto en células de laboratorio. ¿Qué puedes concluir?',
        options: [
          'Que hace falta estudiarlo en personas',
          'Que comer la fruta a diario cura la enfermedad',
          'Que la semilla sirve de medicamento',
          'Que la fruta no es segura para nadie',
        ],
        correctIndex: 0,
        explanation: 'Un efecto en células es solo el primer paso. La dosis, la digestión y el organismo completo cambian el resultado; por eso no basta para hablar de un tratamiento.',
        dailyLifeScenario: '🥣 En ensaladas ligeras:',
        dailyLifeTip: 'La pulpa sin semilla combina con hojas verdes y aporta un toque ácido.',
      },
    ],
  },

  amaranto_kiwicha: {
    ingredientId: 'amaranto_kiwicha',
    ingredientName: 'Amaranto / Kiwicha de los Valles',
    introLore: 'Grano diminuto de los valles que se revienta como un pop-corn en miniatura.',
    questions: [
      {
        id: 'kw_q1',
        question: '¿Qué aminoácido, escaso en el trigo y el maíz, destaca en la kiwicha?',
        options: [
          'La lisina, necesaria para formar proteínas',
          'La cafeína, que estimula el estado de alerta',
          'La lactosa, que ayuda a absorber el calcio',
          'La celulosa, que da estructura a las plantas',
        ],
        correctIndex: 0,
        explanation: 'La lisina es un aminoácido esencial que limita la calidad de la proteína del trigo y del maíz. Las otras tres opciones ni siquiera son aminoácidos.',
        dailyLifeScenario: '🍿 Mini pop-corn andino:',
        dailyLifeTip: 'Echa una cucharada en una sartén caliente sin aceite, tapa y mueve. En segundos estará listo para el yogur o la leche.',
      },
      {
        id: 'kw_q2',
        question: '¿Qué es el escualeno que se encuentra en el aceite de kiwicha?',
        options: [
          'Un lípido que también produce nuestro cuerpo',
          'Una vitamina que solo existe en los granos',
          'Un azúcar que da el sabor dulce al grano',
          'Un mineral que el grano toma del suelo',
        ],
        correctIndex: 0,
        explanation: 'El escualeno es un lípido, precursor del colesterol en nuestras células. Un estudio midió cerca de 4 % en el aceite crudo de amaranto, no en el grano entero.',
        dailyLifeScenario: '🥛 Sobre su calcio:',
        dailyLifeTip: 'El grano seco tiene unos 159 mg de calcio por 100 g, pero ya cocido, con el agua que absorbe, aporta menos por porción. Compleméntalo con lácteos u otras fuentes.',
      },
      {
        id: 'kw_q3',
        question: '¿Cómo se prepara la kiwicha "pop"?',
        options: [
          'En una sartén caliente y seca, con tapa',
          'En agua fría, remojada durante toda la noche',
          'En aceite abundante, frita muy lento',
          'En el horno tibio, durante varias horas',
        ],
        correctIndex: 0,
        explanation: 'El calor intenso convierte en vapor el agua del grano y lo revienta en segundos. Con agua o con calor suave no revienta.',
        dailyLifeScenario: '🍲 Espesante para sopas caseras:',
        dailyLifeTip: 'Dos cucharadas de harina de amaranto espesan la sopa y le suman proteína.',
      },
    ],
  },

  muna_khoa: {
    ingredientId: 'muna_khoa',
    ingredientName: 'Muña / Khôa Andina',
    introLore: 'Arbusto aromático andino, primo de la menta, usado en infusiones y en la conservación de papas.',
    questions: [
      {
        id: 'mn_q1',
        question: '¿Para qué guardan muchas familias andinas ramas de muña junto a las papas?',
        options: [
          'Para alejar insectos y proteger la cosecha',
          'Para que las papas maduren mucho más rápido',
          'Para darles un color más oscuro y vistoso',
          'Para que absorban hierro mientras reposan',
        ],
        correctIndex: 0,
        explanation: 'Es un uso tradicional: los aceites aromáticos de la muña ayudan a repeler plagas de la papa almacenada.',
        dailyLifeScenario: '☕ Infusión para después de comer:',
        dailyLifeTip: 'Pon unas 4 hojitas en una taza de agua recién hervida y tapa 3 minutos. Es un uso digestivo tradicional.',
      },
      {
        id: 'mn_q2',
        question: '¿Es lo mismo tomar una infusión de muña que ingerir su aceite esencial?',
        options: [
          'No: el aceite es concentrado y puede ser tóxico',
          'Sí: los dos contienen lo mismo y en igual cantidad',
          'No: el aceite se digiere peor, pero es inocuo',
          'Sí: basta con diluir el aceite en jugo ácido',
        ],
        correctIndex: 0,
        explanation: 'En ratas, dosis altas y repetidas del aceite dañaron el hígado. La infusión lleva cantidades muchísimo menores. "Natural" no significa seguro en cualquier dosis.',
        dailyLifeScenario: '🏔️ Si subes a la altura:',
        dailyLifeTip: 'Sube de a poco, descansa el primer día e hidrátate. La muña acompaña, pero no sustituye estas medidas.',
      },
      {
        id: 'mn_q3',
        question: 'Sientes dolor de cabeza y náuseas al llegar a la altura. ¿Qué es lo más importante?',
        options: [
          'Descansar, no seguir subiendo y bajar si empeora',
          'Tomar mucha muña y continuar de inmediato el ascenso',
          'Hacer ejercicio fuerte para adaptarte antes',
          'Dejar de beber agua hasta sentirte mejor',
        ],
        correctIndex: 0,
        explanation: 'Un mate caliente puede reconfortar, pero no trata el mal de altura. Si hay confusión, mucha falta de aire o pérdida de equilibrio, hay que bajar y buscar atención médica de inmediato.',
        dailyLifeScenario: '🌿 Conservación casera:',
        dailyLifeTip: 'Seca las ramas a la sombra y guárdalas en un frasco cerrado, lejos de la luz, para conservar el aroma.',
      },
    ],
  },

  chia_chiquitana: {
    ingredientId: 'chia_chiquitana',
    ingredientName: 'Chía Real de la Chiquitania',
    introLore: 'Semilla pequeña que forma gel al mojarse, cultivada en las tierras cálidas del oriente.',
    questions: [
      {
        id: 'cx_q1',
        question: '¿Qué tipo de omega-3 contiene la chía?',
        options: [
          'ALA, que el cuerpo convierte en poco EPA y DHA',
          'DHA, idéntico al que contiene el pescado graso',
          'EPA, listo para usarse en el corazón y el cerebro',
          'CLA, el mismo que se halla en la leche de vaca',
        ],
        correctIndex: 0,
        explanation: 'La chía es rica en ALA (ácido alfa-linolénico). Nuestro cuerpo transforma solo una fracción pequeña en EPA y DHA, así que no equivale al omega-3 del pescado.',
        dailyLifeScenario: '💧 Gel listo en 15 minutos:',
        dailyLifeTip: 'Deja una cucharada de chía en medio vaso de agua durante 15 minutos y mézclala con jugo, yogur o fruta.',
      },
      {
        id: 'cx_q2',
        question: '¿Por qué se forma un gel cuando mojas la chía?',
        options: [
          'La fibra soluble de su cubierta retiene agua',
          'La proteína de la semilla se cuaja con el frío',
          'El aceite de la semilla se separa y endurece',
          'El almidón de la semilla fermenta en minutos',
        ],
        correctIndex: 0,
        explanation: 'El mucílago es fibra soluble que atrapa agua alrededor de cada semilla. Ocurre en minutos, sin cocción ni fermentación.',
        dailyLifeScenario: '🥑 Para sumar omega-3 vegetal:',
        dailyLifeTip: 'Añade una cucharadita a batidos o ensaladas. Si comes pescado, sigue haciéndolo: aporta EPA y DHA directamente.',
      },
      {
        id: 'cx_q3',
        question: '¿Cuál es la forma más segura de comer chía?',
        options: [
          'Remojada antes, o mezclada en algo húmedo',
          'Seca a cucharadas, y beber agua después',
          'Tostada entera, tragándola sin masticar',
          'En ayunas y seca, para que se hinche dentro',
        ],
        correctIndex: 0,
        explanation: 'La semilla seca se hincha al tocar líquido. Tragarla seca puede obstruir el esófago, sobre todo en personas con dificultad para tragar.',
        dailyLifeScenario: '🍞 En masas y panes hechos en casa:',
        dailyLifeTip: 'Incorpora la semilla a la masa de pan, galletas o queques para aumentar la fibra.',
      },
    ],
  },

  mani_criollo: {
    ingredientId: 'mani_criollo',
    ingredientName: 'Maní Criollo Ancestral',
    introLore: 'Leguminosa sudamericana cuyos parientes silvestres crecen en el sur de Bolivia y regiones vecinas.',
    questions: [
      {
        id: 'mb_q1',
        question: 'Botánicamente, ¿qué es el maní?',
        options: [
          'Una leguminosa, como el tarwi y el poroto',
          'Un fruto seco de árbol, como la almendra o la nuez',
          'Un tubérculo, porque crece bajo la tierra',
          'Un cereal, igual que el maíz y el trigo',
        ],
        correctIndex: 0,
        explanation: 'Es una leguminosa cuyas vainas maduran bajo tierra. Por eso su proteína complementa bien a la de los cereales.',
        dailyLifeScenario: '🍲 El secreto de una sopa de maní:',
        dailyLifeTip: 'Remoja maní pelado en agua tibia, licúalo con un poco de caldo y cocínalo a fuego lento.',
      },
      {
        id: 'mb_q2',
        question: '¿Qué revela el genoma del maní cultivado sobre su origen?',
        options: [
          'Que nació del cruce de dos especies silvestres',
          'Que llegó desde África con los conquistadores',
          'Que desciende del tarwi de los valles andinos',
          'Que se creó en un laboratorio del siglo XX',
        ],
        correctIndex: 0,
        explanation: 'Los estudios genéticos señalan a dos parientes silvestres sudamericanos, Arachis duranensis y Arachis ipaensis, como sus ancestros.',
        dailyLifeScenario: '🥜 Alergia, un riesgo real:',
        dailyLifeTip: 'El maní es un alérgeno importante. Pregunta antes de ofrecerlo a otras personas.',
      },
      {
        id: 'mb_q3',
        question: 'Un maní guardado con humedad tiene moho. ¿Qué conviene hacer?',
        options: [
          'Desecharlo: puede tener toxinas del hongo',
          'Tostarlo bien: el calor de la sartén elimina la toxina',
          'Lavarlo con sal: así se vuelve comestible',
          'Quitar los feos: los demás están limpios',
        ],
        correctIndex: 0,
        explanation: 'Algunos mohos producen aflatoxinas, que dañan el hígado. Resisten el tostado casero y pueden estar en granos que se ven sanos.',
        dailyLifeScenario: '💡 Porción sensata:',
        dailyLifeTip: 'Un puñado (25 a 30 g) aporta grasas insaturadas y proteína sin sumar demasiada energía.',
      },
    ],
  },

  papa_huaycha: {
    ingredientId: 'papa_huaycha',
    ingredientName: 'Papa Huaycha / Imilla',
    introLore: 'Papa nativa harinosa, parte de la enorme diversidad de papas de los Andes.',
    questions: [
      {
        id: 'ph_q1',
        question: '¿Por qué conviene cocer las papas enteras y con cáscara?',
        options: [
          'Porque así pasan menos nutrientes al agua',
          'Porque la cáscara es la única parte nutritiva',
          'Porque sin cáscara la papa pierde el almidón',
          'Porque pelada tarda el doble en cocerse',
        ],
        correctIndex: 0,
        explanation: 'La cáscara frena la salida de vitamina C y potasio al agua de cocción. Aun así, la mayor parte de los nutrientes está en la pulpa, simplemente porque pesa más.',
        dailyLifeScenario: '🥔 Cocina con cáscara:',
        dailyLifeTip: 'Lava las papas con cepillo suave y cuécelas al vapor o con poca agua, enteras.',
      },
      {
        id: 'ph_q2',
        question: 'Encuentras papas verdes y con brotes. ¿Qué indica el color verde?',
        options: [
          'Que recibieron luz y pueden tener más solanina',
          'Que aún no maduraron y les falta tiempo en la tierra',
          'Que son de una variedad con más vitaminas',
          'Que absorbieron clorofila de otras verduras',
        ],
        correctIndex: 0,
        explanation: 'La luz activa la clorofila, que es inofensiva, pero también aumentan los glicoalcaloides como la solanina, que son tóxicos y no se destruyen al hervir.',
        dailyLifeScenario: '⚡ Un plato equilibrado:',
        dailyLifeTip: 'Acompaña la papa con una fuente de proteína (queso, huevo, tarwi) y verduras.',
      },
      {
        id: 'ph_q3',
        question: '¿Qué ocurre con el almidón si enfrías una papa ya cocida?',
        options: [
          'Una parte se vuelve resistente a la digestión',
          'Se convierte por completo en azúcar de absorción rápida',
          'Se transforma en proteína de buena calidad',
          'Desaparece, y la papa queda sin calorías',
        ],
        correctIndex: 0,
        explanation: 'Al enfriarse, parte del almidón se reordena y se digiere más lento. Un estudio halló más almidón resistente en papas frías que en calientes; el cambio es moderado, de pocos gramos.',
        dailyLifeScenario: '⚠️ Guárdalas en la oscuridad:',
        dailyLifeTip: 'La luz las pone verdes y aumenta la solanina, que es tóxica. Retira con generosidad brotes y partes verdes; si hay mucho verde o sabor amargo, deséchalas.',
      },
    ],
  },

  copoazu_amazonico: {
    ingredientId: 'copoazu_amazonico',
    ingredientName: 'Copoazú Amazónico',
    introLore: 'Pariente cercano del cacao, de pulpa cremosa y muy aromática.',
    questions: [
      {
        id: 'cp_q1',
        question: '¿Con qué planta conocida está más emparentado el copoazú?',
        options: [
          'Con el cacao: los dos son del género Theobroma',
          'Con el café: los dos son del género Coffea',
          'Con el mango: los dos son del género Mangifera',
          'Con la palma: los dos son del género Euterpe',
        ],
        correctIndex: 0,
        explanation: 'El copoazú es Theobroma grandiflorum y el cacao es Theobroma cacao. Con sus semillas se elabora un producto parecido al chocolate.',
        dailyLifeScenario: '🍫 Un primo del chocolate:',
        dailyLifeTip: 'La pulpa sirve para mousses y cremas. Su acidez pide endulzar: cuida la cantidad de azúcar.',
      },
      {
        id: 'cp_q2',
        question: '¿Dónde se encontraron las teograndinas, antioxidantes propios del copoazú?',
        options: [
          'En las semillas, estudiadas en laboratorio',
          'En la pulpa, medidas en personas que la comieron',
          'En la corteza, usada para curtir cueros',
          'En las flores, recogidas por las abejas',
        ],
        correctIndex: 0,
        explanation: 'Se aislaron de las semillas y se probaron en tubos de ensayo y células. Eso no demuestra que comer la pulpa proteja el cerebro ni que trate alguna enfermedad.',
        dailyLifeScenario: '🥤 Refresco amazónico:',
        dailyLifeTip: 'Licua la pulpa con agua fresca y endulza apenas.',
      },
      {
        id: 'cp_q3',
        question: '¿Qué se hace con la pulpa del copoazú en la Amazonia?',
        options: [
          'Jugos, helados y dulces de sabor intenso',
          'Harina seca para reemplazar al trigo en el pan',
          'Aceite para freír los pescados de río',
          'Tintes naturales para teñir tejidos',
        ],
        correctIndex: 0,
        explanation: 'La pulpa es ácida y aromática, por eso se usa en bebidas y postres. La grasa se obtiene de la semilla, no de la pulpa.',
        dailyLifeScenario: '🧊 Porciones congeladas:',
        dailyLifeTip: 'Reparte la pulpa en cubiteras y congélala; usa uno o dos cubos por batido.',
      },
    ],
  },

  wakataya_huacatay: {
    ingredientId: 'wakataya_huacatay',
    ingredientName: 'Wakataya / Huacatay Andino',
    introLore: 'Hierba de aroma intenso, protagonista de la llajwa y otras salsas.',
    questions: [
      {
        id: 'wh_q1',
        question: '¿Qué le da al huacatay su aroma tan intenso?',
        options: [
          'Sus aceites esenciales, como la tagetona',
          'Su contenido de azúcares que se caramelizan',
          'Sus minerales absorbidos del subsuelo',
          'Sus proteínas al mezclarse con el agua',
        ],
        correctIndex: 0,
        explanation: 'Son moléculas volátiles, como el ocimeno y la dihidrotagetona, que se liberan al romper la hoja y llegan a tu nariz.',
        dailyLifeScenario: '🪨 En el batán:',
        dailyLifeTip: 'Muele hojas de huacatay con ají fresco, quesillo y una pizca de sal para papas, choclos o carnes.',
      },
      {
        id: 'wh_q2',
        question: '¿Por qué suele añadirse el huacatay al final o molerse en crudo?',
        options: [
          'Porque el calor prolongado evapora su aroma',
          'Porque la hoja cruda pesa más en el plato',
          'Porque cocido se vuelve tóxico enseguida',
          'Porque el calor le quita toda la fibra',
        ],
        correctIndex: 0,
        explanation: 'Sus aromas son volátiles y escapan con la cocción larga. En el batán las hojas se rompen sin calentarse y el aroma queda en la salsa.',
        dailyLifeScenario: '🍲 En guisos y legumbres:',
        dailyLifeTip: 'Agrega una ramita al final de la cocción: da aroma y permite usar menos sal.',
      },
      {
        id: 'wh_q3',
        question: 'El huacatay se usa por tradición para la digestión. ¿Qué describe mejor esa evidencia?',
        options: [
          'Hay uso tradicional, pero pocos estudios en personas',
          'Hay ensayos grandes que ya probaron ese beneficio',
          'Hay pruebas de que daña el estómago de las personas',
          'Hay consenso médico para recetarlo en vez de fármacos',
        ],
        correctIndex: 0,
        explanation: 'La mayoría de los estudios se hizo con aceites y extractos en laboratorio. El uso tradicional es valioso y orienta la investigación, pero no equivale a un ensayo clínico.',
        dailyLifeScenario: '🌱 Huerto casero en maceta:',
        dailyLifeTip: 'Crece bien en una maceta soleada. Corta las puntas para que ramifique.',
      },
    ],
  },

  castana_amazonica: {
    ingredientId: 'castana_amazonica',
    ingredientName: 'Castaña de Pando',
    introLore: 'Semilla de un árbol gigante de la Amazonia, famosa por su selenio.',
    questions: [
      {
        id: 'cs_q1',
        question: 'Dos castañas del mismo tamaño pueden tener muy distinto selenio. ¿De qué depende sobre todo?',
        options: [
          'Del suelo donde creció el árbol',
          'Del color que tiene la cáscara al secarse',
          'De la hora en que se cosecha',
          'De la edad que tiene el árbol',
        ],
        correctIndex: 0,
        explanation: 'El árbol toma el selenio del suelo. Un estudio en Brasil estimó que una sola castaña aportaba entre 11 % y 288 % del requerimiento diario, según la región.',
        dailyLifeScenario: '🌰 Una o dos al día bastan:',
        dailyLifeTip: 'Con esa cantidad sueles cubrir el selenio. Evita comer un puñado diario: el exceso es dañino.',
      },
      {
        id: 'cs_q2',
        question: '¿Por qué se recomiendan solo una o dos castañas al día, y no un puñado grande?',
        options: [
          'Porque el exceso de selenio es tóxico',
          'Porque sus grasas son casi todas trans',
          'Porque de más pierden todo su efecto',
          'Porque su proteína no llega a digerirse',
        ],
        correctIndex: 0,
        explanation: 'El selenio es esencial en cantidades muy pequeñas. En exceso y de forma habitual causa selenosis, con caída del cabello y uñas quebradizas.',
        dailyLifeScenario: '🥗 Toque crujiente:',
        dailyLifeTip: 'Ralla una castaña sobre la avena o la ensalada en lugar de aderezos cremosos.',
      },
      {
        id: 'cs_q3',
        question: '¿Por qué la recolección de castaña ayuda a conservar el bosque?',
        options: [
          'Porque el árbol produce bien en bosque en pie',
          'Porque obliga a sembrar grandes monocultivos',
          'Porque los árboles se talan después de cosechar',
          'Porque la castaña crece mejor en suelo quemado',
        ],
        correctIndex: 0,
        explanation: 'Los castaños dependen de insectos y animales del bosque para polinizarse y dispersarse. Mantener el bosque en pie es lo que sostiene la cosecha.',
        dailyLifeScenario: '🛡️ Frasco hermético en lugar fresco:',
        dailyLifeTip: 'Tiene mucho aceite y se enrancia con el calor y la luz. Si huele a rancio o tiene moho, deséchala.',
      },
    ],
  },

  chirimoya_valle: {
    ingredientId: 'chirimoya_valle',
    ingredientName: 'Chirimoya de los Valles',
    introLore: 'Fruta cremosa muy cultivada en los valles bolivianos desde hace siglos.',
    questions: [
      {
        id: 'ch_v1',
        question: 'Se creía que la chirimoya nació en los Andes. ¿Qué origen propone un estudio genético de 2017?',
        options: [
          'Mesoamérica, desde donde habría viajado al sur',
          'El sudeste asiático, traída por los barcos españoles',
          'África occidental, junto con otras frutas',
          'El Caribe, a partir de la fruta guanábana',
        ],
        correctIndex: 0,
        explanation: 'Con más de 1.700 muestras de seis países, la mayor diversidad genética apareció en Mesoamérica. La ciencia corrige sus ideas cuando llegan mejores datos.',
        dailyLifeScenario: '🥄 Postre al instante:',
        dailyLifeTip: 'Cuando ceda al tacto, córtala por la mitad y cómela con cuchara.',
      },
      {
        id: 'ch_v2',
        question: '¿Qué debes hacer con las semillas negras de la chirimoya?',
        options: [
          'Desecharlas: contienen compuestos tóxicos',
          'Molerlas: son la parte de la fruta con más proteína',
          'Tostarlas: así reemplazan bien al café',
          'Tragarlas enteras: ayudan a la digestión',
        ],
        correctIndex: 0,
        explanation: 'Las semillas contienen compuestos tóxicos y su polvo irrita mucho los ojos. Se come solo la pulpa.',
        dailyLifeScenario: '🍨 Helado de un solo ingrediente:',
        dailyLifeTip: 'Congela la pulpa sin semillas y licúala: queda cremosa sin añadir azúcar.',
      },
      {
        id: 'ch_v3',
        question: 'La chirimoya aporta potasio. ¿Qué es correcto decir sobre la presión arterial?',
        options: [
          'Una dieta con frutas ayuda, pero no es un remedio',
          'Una chirimoya diaria reemplaza bien a los medicamentos',
          'El potasio de la fruta sube siempre la presión',
          'Solo importa la sal; el potasio nunca influye',
        ],
        correctIndex: 0,
        explanation: 'Comer frutas y verduras y reducir la sal ayuda a cuidar la presión. Ninguna fruta sola la controla, y con enfermedad renal el potasio debe vigilarse.',
        dailyLifeScenario: '⚠️ Retira las semillas negras:',
        dailyLifeTip: 'No son comestibles. Quítalas todas antes de licuar la pulpa o de dársela a niños.',
      },
    ],
  },

  camu_camu_boliviano: {
    ingredientId: 'camu_camu_boliviano',
    ingredientName: 'Camu Camu Silvestre',
    introLore: 'Baya ácida de las riberas amazónicas, entre las frutas con más vitamina C conocidas.',
    questions: [
      {
        id: 'cm_q1',
        question: 'Según la misma tabla de alimentos, ¿cuánta vitamina C tiene el camu camu frente a la naranja?',
        options: [
          'Unas treinta veces más por cada 100 g',
          'Unas tres veces más por cada 100 g',
          'La misma cantidad por cada 100 g',
          'Unas mil veces más por cada 100 g',
        ],
        correctIndex: 0,
        explanation: 'La tabla peruana (INS 2023) da 2.780 mg por 100 g de camu camu y 92 mg a la naranja. El valor cambia con la madurez, la planta y el procesamiento.',
        dailyLifeScenario: '🍋 Muy ácido: basta con poco:',
        dailyLifeTip: 'Una cucharadita de pulpa en un vaso de agua o en un batido ya aporta mucha vitamina C.',
      },
      {
        id: 'cm_q2',
        question: 'Tomas mucha más vitamina C de la que necesitas. ¿Qué hace el cuerpo?',
        options: [
          'Absorbe menos y elimina el resto por la orina',
          'La guarda toda en los huesos para usarla en invierno',
          'La convierte en proteína para los músculos',
          'La usa toda y multiplica así las defensas',
        ],
        correctIndex: 0,
        explanation: 'La vitamina C es hidrosoluble y casi no se almacena. Más no es mejor: las dosis muy altas pueden causar diarrea y favorecer cálculos renales en personas propensas.',
        dailyLifeScenario: '❄️ Mejor en frío:',
        dailyLifeTip: 'El calor degrada la vitamina C. Agrega la pulpa a líquidos fríos o al yogur, justo antes de servir.',
      },
      {
        id: 'cm_q3',
        question: 'Un ensayo de 2008 comparó jugo de camu camu con tabletas de vitamina C. ¿Cómo debe leerse?',
        options: [
          'Como indicio: fue pequeño y en fumadores',
          'Como prueba final de que cura infecciones',
          'Como prueba de que las tabletas no sirven',
          'Como un fraude, por no usar animales',
        ],
        correctIndex: 0,
        explanation: 'Participaron 20 hombres fumadores durante 7 días y bajaron algunos marcadores de oxidación e inflamación. Es interesante, pero hace falta repetirlo con más personas.',
        dailyLifeScenario: '🥗 Con granos y legumbres:',
        dailyLifeTip: 'Úsalo en el refresco del almuerzo: su vitamina C ayuda a absorber el hierro vegetal de esa comida.',
      },
    ],
  },

  oca_andina: {
    ingredientId: 'oca_andina',
    ingredientName: 'Oca Dulce Andina',
    introLore: 'Tubérculo de colores vivos que se endulza al dejarlo unos días al sol.',
    questions: [
      {
        id: 'oc_q1',
        question: '¿Para qué se dejan las ocas unos días al sol antes de cocinarlas?',
        options: [
          'Para que aumenten sus azúcares y sean más dulces',
          'Para que se conserven durante varios años sin cocinarse',
          'Para que pierdan toda el agua y se hagan harina',
          'Para que broten y tengan mayor tamaño',
        ],
        correctIndex: 0,
        explanation: 'Con el soleado sube la concentración de azúcares y mejora el sabor. No es lo mismo que hacer chuño: la oca soleada sigue fresca.',
        dailyLifeScenario: '☀️ La técnica del soleado:',
        dailyLifeTip: 'Deja las ocas al sol entre 3 y 10 días, según lo frescas que estén, y guárdalas de noche. Prueba una cada tanto: estarán listas cuando te gusten.',
      },
      {
        id: 'oc_q2',
        question: '¿Qué da a la oca fresca su sabor ácido?',
        options: [
          'Los oxalatos, que también tiene la espinaca',
          'El vinagre que se forma al guardarla en casa',
          'La vitamina D que produce al tomar el sol',
          'La saponina, la misma que cubre a la quinua',
        ],
        correctIndex: 0,
        explanation: 'El ácido oxálico es común en las plantas del género Oxalis. Quien tiene tendencia a cálculos renales de oxalato debería consultar cuánto consumir.',
        dailyLifeScenario: '🔥 Al horno con canela:',
        dailyLifeTip: 'Lávalas y hornéalas enteras con su piel: se caramelizan por dentro.',
      },
      {
        id: 'oc_q3',
        question: '¿Qué pigmentos dan los tonos rojos y morados a algunas ocas?',
        options: [
          'Las antocianinas, también presentes en la mora',
          'La clorofila, la misma de las hojas verdes',
          'La hemoglobina, igual que en la sangre',
          'El hierro oxidado que llega desde el suelo',
        ],
        correctIndex: 0,
        explanation: 'Las antocianinas colorean también las moras y el maíz morado. En el laboratorio actúan como antioxidantes; su efecto en la salud aún se estudia.',
        dailyLifeScenario: '🥘 En la watia o hervida:',
        dailyLifeTip: 'Combínala con papa y una fuente de proteína para un plato completo.',
      },
    ],
  },

  aji_nativo_padilla: {
    ingredientId: 'aji_nativo_padilla',
    ingredientName: 'Ají de Padilla',
    introLore: 'Ají chuquisaqueño de vaina larga, con denominación de origen.',
    questions: [
      {
        id: 'aj_q1',
        question: '¿Por qué el ají se siente "caliente" aunque esté frío?',
        options: [
          'Activa en la boca el mismo sensor que el calor',
          'Sube varios grados la temperatura de la boca',
          'Contiene ácido, que quema la superficie de la lengua',
          'Es picante porque tiene un exceso de azúcar',
        ],
        correctIndex: 0,
        explanation: 'La capsaicina activa el receptor TRPV1, que normalmente detecta calor. El cerebro interpreta esa señal como quemadura, aunque la temperatura no cambie.',
        dailyLifeScenario: '🌶️ Más aroma y menos picor:',
        dailyLifeTip: 'Retira las venas blancas antes de usarlo. Tostarlo unos segundos intensifica su fragancia.',
      },
      {
        id: 'aj_q2',
        question: 'Mordiste un ají muy picante. ¿Qué alivia mejor el ardor?',
        options: [
          'Leche, porque ayuda a retirar la capsaicina',
          'Agua bien fría, porque disuelve la capsaicina',
          'Té caliente, porque neutraliza el picante',
          'Más ají, porque anestesia de inmediato',
        ],
        correctIndex: 0,
        explanation: 'La capsaicina casi no se disuelve en agua, por eso el agua apenas la mueve. La grasa y la caseína de la leche ayudan a desprenderla.',
        dailyLifeScenario: '🧤 Cuida tus ojos:',
        dailyLifeTip: 'Lávate bien las manos con jabón después de picarlo y no te toques la cara.',
      },
      {
        id: 'aj_q3',
        question: '¿Dónde se concentra más el picante del ají?',
        options: [
          'En las venas blancas que sostienen las semillas',
          'En la punta de la vaina, donde el color es más intenso',
          'En el tallo verde que la une a la planta',
          'En la piel brillante que cubre la vaina',
        ],
        correctIndex: 0,
        explanation: 'La capsaicina se produce en la placenta, el tejido blanco interior. Las semillas pican sobre todo porque están en contacto con ella.',
        dailyLifeScenario: '🪨 En la llajwa:',
        dailyLifeTip: 'Muele ají con tomate fresco en batán. Si te irrita el estómago, reduce la cantidad.',
      },
    ],
  },

  koa_silvestre: {
    ingredientId: 'koa_silvestre',
    ingredientName: 'Koa Ceremonial Silvestre',
    introLore: 'Planta aromática de altura, quemada en ofrendas a la Pachamama.',
    questions: [
      {
        id: 'ko_q1',
        question: '¿Cuál es el uso más característico de la koa en el Altiplano?',
        options: [
          'Quemarla como sahumerio en las ofrendas',
          'Molerla como harina para hacer pan de altura',
          'Tejerla como fibra para sogas y mantas',
          'Fermentarla como bebida para las fiestas',
        ],
        correctIndex: 0,
        explanation: 'Su humo aromático acompaña las ofrendas a la Pachamama. Es un uso ritual y cultural, no nutricional.',
        dailyLifeScenario: '🌿 Respeta su contexto:',
        dailyLifeTip: 'La koa es ante todo una planta ritual. Pregunta a la comunidad cómo y cuándo se usa.',
      },
      {
        id: 'ko_q2',
        question: '"Koa" nombra distintas plantas según la región. ¿Por qué importa si vas a beberla?',
        options: [
          'Porque cada especie puede tener efectos distintos',
          'Porque solo una de ellas crece en la altura',
          'Porque el nombre cambia el sabor de la infusión',
          'Porque las demás no tienen ningún aroma',
        ],
        correctIndex: 0,
        explanation: 'En algunas zonas koa o khoa es la muña; en otras, un arbusto distinto. Sin identificar la especie, no se puede saber si es segura para beber.',
        dailyLifeScenario: '⚠️ Antes de beber una planta silvestre:',
        dailyLifeTip: 'Asegúrate de que alguien con experiencia identificó la especie. Evítala en el embarazo y en niños pequeños.',
      },
      {
        id: 'ko_q3',
        question: 'Alguien asegura que la koa cura el mal de altura. ¿Cuál es la mejor respuesta?',
        options: [
          'Pedir ensayos en personas que lo demuestren',
          'Creerlo, porque las tradiciones nunca fallan',
          'Negar que la tradición tenga valor alguno',
          'Probar una dosis alta para salir de dudas',
        ],
        correctIndex: 0,
        explanation: 'Respetar una tradición y pedir pruebas son cosas compatibles. En esta revisión no encontramos estudios que lo confirmen; ante síntomas graves hay que descender.',
        dailyLifeScenario: '🏔️ Ante el mal de altura:',
        dailyLifeTip: 'Descansa, no sigas subiendo y busca atención médica si hay confusión o mucha falta de aire.',
      },
    ],
  },
};

/** Preguntas generales para ingredientes que aún no tienen un quiz propio. */
const GENERAL_QUESTIONS: QuizQuestion[] = [
  {
    id: 'fallback_1',
    question: '¿Qué describe mejor a un alimento llamado "superalimento"?',
    options: [
      'Un alimento nutritivo dentro de una dieta variada',
      'Un alimento que por sí solo reemplaza a varias medicinas',
      'Un alimento con una definición legal estricta',
      'Un alimento que basta para cubrir toda la dieta',
    ],
    correctIndex: 0,
    explanation: '"Superalimento" es un término comercial, no científico. Un alimento puede ser muy nutritivo, pero la salud depende del conjunto de la dieta.',
  },
  {
    id: 'fallback_2',
    question: '¿Cómo se comparan bien los nutrientes de dos alimentos?',
    options: [
      'Con el mismo peso y en el mismo estado',
      'Con el tamaño de cada uno a simple vista',
      'Con el precio que tienen en el mercado',
      'Con el número de nutrientes en la etiqueta',
    ],
    correctIndex: 0,
    explanation: 'Hay que comparar 100 g con 100 g, y seco con seco o cocido con cocido. Un grano seco siempre parece más nutritivo que uno cocido porque no lleva agua.',
  },
  {
    id: 'fallback_3',
    question: '¿Qué aporta más confianza sobre un beneficio para la salud?',
    options: [
      'Varios ensayos en personas con igual resultado',
      'Un solo estudio en células con un efecto muy grande',
      'El testimonio de alguien que mejoró al comerlo',
      'Un anuncio que cita a expertos sin nombrarlos',
    ],
    correctIndex: 0,
    explanation: 'Los estudios en células y los testimonios sirven para generar ideas. Para saber si algo funciona hacen falta ensayos en personas, y que otros los repitan.',
  },
];

/**
 * Shuffles options using Fisher-Yates and updates the correctIndex
 * so the correct answer is randomized across options A, B, C, and D.
 */
export function shuffleQuizQuestion(q: QuizQuestion): QuizQuestion {
  if (!q.options || q.options.length <= 1) return { ...q };

  const optionsWithMeta = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));

  // Fisher-Yates shuffle
  const shuffled = [...optionsWithMeta];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const newOptions = shuffled.map((item) => item.text);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);

  return {
    ...q,
    options: newOptions,
    correctIndex: newCorrectIndex,
  };
}

export function getQuizForIngredient(ingredientId: string, ingredientName?: string): SuperfoodQuiz {
  const baseQuiz: SuperfoodQuiz = SUPERFOOD_QUIZZES[ingredientId] || {
    ingredientId,
    ingredientName: ingredientName || 'Alimento Andino',
    introLore: 'Un alimento de la biodiversidad boliviana.',
    questions: GENERAL_QUESTIONS.map((q) => ({ ...q, id: `${ingredientId}_${q.id}` })),
  };

  return { ...baseQuiz, questions: baseQuiz.questions.map(shuffleQuizQuestion) };
}

/**
 * Repaso del mismo contenido fuera del nodo (ficha técnica del producto).
 * Reutiliza el quiz del alimento para que exista una sola fuente de preguntas.
 */
export function getProductTrivia(ingredientId: string): TriviaQuestion {
  const questions = SUPERFOOD_QUIZZES[ingredientId]?.questions || GENERAL_QUESTIONS;
  const { question, options, correctIndex, explanation } = questions[questions.length - 1];
  return {
    id: `trivia_${ingredientId}`,
    question,
    correctAnswer: options[correctIndex],
    distractors: options.filter((_, idx) => idx !== correctIndex),
    explanation,
  };
}

/**
 * Pregunta de un sector del mapa. Ese modal no baraja las opciones, así que aquí
 * se fija la posición de la respuesta correcta.
 */
export function getSectorTrivia(ingredientId: string, questionIndex: number, correctIndex: number) {
  const q = SUPERFOOD_QUIZZES[ingredientId].questions[questionIndex];
  const options = q.options.filter((_, idx) => idx !== q.correctIndex);
  options.splice(correctIndex, 0, q.options[q.correctIndex]);
  return {
    question: q.question,
    options,
    correctIndex,
    explanation: q.explanation,
    biologicalInsight: q.dailyLifeTip || '',
  };
}

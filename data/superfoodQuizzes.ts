import { QuizQuestion } from '../types/nutrition';

export interface SuperfoodQuiz {
  ingredientId: string;
  ingredientName: string;
  introLore: string;
  questions: QuizQuestion[];
}

export const SUPERFOOD_QUIZZES: Record<string, SuperfoodQuiz> = {
  quinua_real: {
    ingredientId: 'quinua_real',
    ingredientName: 'Quinua Real del Salar',
    introLore: 'Grano de oro sagrado domesticado hace más de 5.000 años en los alrededores del Salar de Uyuni.',
    questions: [
      {
        id: 'qr_q1',
        question: '¿Por qué la Quinua Real del Salar de Uyuni es considerada nutricionalmente un alimento completo?',
        options: [
          'Porque contiene los 9 aminoácidos esenciales humanos en proporciones balanceadas.',
          'Porque contiene azúcar refinada de asimilación rápida.',
          'Porque carece completamente de minerales.',
          'Porque se digiere en menos de 5 minutos.',
        ],
        correctIndex: 0,
        explanation: 'La Quinua Real es uno de los pocos vegetales con perfil de aminoácidos equiparable a la leche materna o el huevo, vital para la síntesis de hemoglobina en hipoxia.',
        geneticLink: 'Soporte a la reparación proteica celular y masa muscular sin sobrecargar el hígado.',
      },
      {
        id: 'qr_q2',
        question: '¿Cuál es la sustancia amarga natural que cubre el grano y que se retira lavándolo antes de cocinar?',
        options: [
          'La saponina, un glucósido natural que protege a la planta de aves e insectos.',
          'El gluten, una proteína pegajosa común en el trigo.',
          'El almidón sintético añadido en la cosecha.',
          'El ácido acético producido por la sal del salar.',
        ],
        correctIndex: 0,
        explanation: 'Las saponinas son defensas naturales de la planta. Al frotar y enjuagar la quinua bajo agua corriente se eliminan por completo, dejando el grano suave y neutro.',
        geneticLink: 'Técnica ancestral de desaponificación que evita la irritación gástrica en alturas.',
      },
      {
        id: 'qr_q3',
        question: '¿Qué mineral indispensable para la oxigenación en el Altiplano aporta 4.6 mg por cada 100g en la quinua?',
        options: [
          'Hierro vegetal, clave para la producción de glóbulos rojos.',
          'Plomo purificado.',
          'Mercurio coloidal.',
          'Sodio puro de mesa.',
        ],
        correctIndex: 0,
        explanation: 'El hierro de la quinua ayuda a sostener los niveles adecuados de hematocrito sin generar viscosidad patológica en climas de gran altitud.',
        geneticLink: 'Sinergia con el factor HIF-1α para adaptación a la hipoxia ambiental.',
      },
    ],
  },

  canahua: {
    ingredientId: 'canahua',
    ingredientName: 'Cañahua Altiplánica',
    introLore: 'El grano resiliente del Altiplano profundo que resiste heladas a más de 3.800 msnm.',
    questions: [
      {
        id: 'cn_q1',
        question: '¿Cuál es el extraordinario contenido de hierro por cada 100g de cañahua?',
        options: [
          'Aproximadamente 13 mg, triplicando el aporte de la carne de res.',
          'Menos de 0.5 mg.',
          'Únicamente trazas no medibles.',
          '2 mg de hierro no absorbible.',
        ],
        correctIndex: 0,
        explanation: 'La cañahua es la campeona andina del hierro (13 mg/100g), fundamental para transportar oxígeno a las células en el Altiplano.',
        geneticLink: 'Optimiza el transporte de oxígeno en la sangre bajo los alelos EPAS1 y EGLN1.',
      },
      {
        id: 'cn_q2',
        question: '¿Qué ventaja práctica tiene la cañahua respecto al lavado antes de cocinar en comparación con la quinua?',
        options: [
          'Carece prácticamente de saponinas, por lo que no requiere lavado vigoroso y puede tostarse directamente.',
          'Debe hervirse durante tres días consecutivos.',
          'Solo puede consumirse congelada.',
          'Se disuelve completamente en agua fría.',
        ],
        correctIndex: 0,
        explanation: 'Al no tener saponinas amargas, la cañahua se puede tostar de inmediato para producir el tradicional "pito de cañahua" energizante.',
        geneticLink: 'Consumo inmediato y eficiente en expediciones andinas de larga distancia.',
      },
      {
        id: 'cn_q3',
        question: '¿Qué antioxidantes polifenólicos protegen a la cañahua de la intensa radiación solar ultravioleta del Altiplano?',
        options: [
          'Flavonoides como la rutina y quercetina, que protegen las células del estrés oxidativo.',
          'Colorantes químicos artificiales.',
          'Dióxido de titanio.',
          'Grasas saturadas procesadas.',
        ],
        correctIndex: 0,
        explanation: 'Creciendo a casi 4.000 metros bajo radiación UV extrema, la cañahua sintetiza altas concentraciones de flavonoides antioxidantes.',
        geneticLink: 'Escudo celular frente a los radicales libres generados por la alta radiación solar.',
      },
    ],
  },

  tarwi_chocho: {
    ingredientId: 'tarwi_chocho',
    ingredientName: 'Tarwi Criollo',
    introLore: 'La leguminosa ancestral de los valles y alturas con la mayor concentración proteica de América.',
    questions: [
      {
        id: 'tw_q1',
        question: '¿Qué porcentaje récord de proteína vegetal pura contiene el grano seco de Tarwi?',
        options: [
          'Entre 40% y 44% de proteína de alto valor biológico.',
          'Apenas 8% de proteína.',
          '15%, similar al arroz blanco.',
          'No contiene proteína, es 100% fibra.',
        ],
        correctIndex: 0,
        explanation: 'El Tarwi supera a la soya tradicional alcanzando hasta 44.3g de proteína por 100g, siendo la mayor fuente vegetal proteica andina.',
        geneticLink: 'Reparación de fibras musculares y síntesis enzimática sin impacto glucémico.',
      },
      {
        id: 'tw_q2',
        question: '¿Qué fitoquímico del tarwi ayuda a mejorar la sensibilidad celular a la insulina y controlar la glucosa?',
        options: [
          'La lupenina y derivados de inositol que favorecen la captación de glucosa por GLUT4.',
          'La sacarosa cristalina concentrada.',
          'El almidón gelatinizado.',
          'El glutamato monosódico sintético.',
        ],
        correctIndex: 0,
        explanation: 'Estudios científicos corroboran que la lupenina del tarwi modula la secreción de insulina y ayuda a mantener un índice glucémico ultra bajo (IG 15).',
        geneticLink: 'Protección metabólica preventiva frente a la diabetes mellitus tipo 2.',
      },
      {
        id: 'tw_q3',
        question: '¿Qué técnica ancestral de conservación y preparación andina se requiere antes de consumir el tarwi fresco?',
        options: [
          'Desamargado por remojo y lavado continuo en agua corriente para eliminar alcaloides amargos.',
          'Freírlo en aceite a más de 300°C.',
          'Secarlo al horno con azúcar blanca.',
          'Enterrarlo en sal durante cinco años.',
        ],
        correctIndex: 0,
        explanation: 'El desamargado tradicional en ríos o recipientes con agua cambiada durante varios días purifica el grano preservando sus nutrientes intactos.',
        geneticLink: 'Proceso milenario que convierte una leguminosa silvestre en un superalimento seguro.',
      },
    ],
  },

  chuno_tunta: {
    ingredientId: 'chuno_tunta',
    ingredientName: 'Chuño Tunquini',
    introLore: 'La primera liofilización natural de la humanidad, nacida de las heladas nocturnas de los Andes.',
    questions: [
      {
        id: 'ch_q1',
        question: '¿Qué tipo de almidón prebiótico se genera al someter la papa a congelamiento nocturno a -10°C y soleado diurno?',
        options: [
          'Almidón Resistente Tipo 3 (RS3), que llega intacto al colon.',
          'Glucosa líquida absorbible de golpe.',
          'Lactosa de origen animal.',
          'Colesterol vegetal.',
        ],
        correctIndex: 0,
        explanation: 'La retrogradación del almidón durante el congelamiento y deshidratación genera amilosa cristalina RS3 no digerible en el estómago.',
        geneticLink: 'Alimento prebiótico esencial que nutre el microbioma colónico ancestral.',
      },
      {
        id: 'ch_q2',
        question: '¿Qué sustancia beneficiosa producen las bacterias del colon al fermentar el almidón del chuño?',
        options: [
          'Ácido butírico (butirato), que regenera las células del intestino y reduce la inflamación.',
          'Ácido láctico tóxico que debilita el colon.',
          'Gases corrosivos para el estómago.',
          'Alcohol etílico de alta graduación.',
        ],
        correctIndex: 0,
        explanation: 'El butirato es el combustible principal de los colonocitos, fortaleciendo la barrera intestinal contra patógenos.',
        geneticLink: 'Conservación de bacterias productoras de butirato como Prevotella copri en poblaciones andinas.',
      },
      {
        id: 'ch_q3',
        question: '¿Durante cuánto tiempo puede conservarse el chuño seco en qollqas andinas sin perder sus cualidades nutricionales?',
        options: [
          'Décadas (hasta 10 a 20 años) sin requerir conservantes químicos ni refrigeración artificial.',
          'Máximo dos días.',
          'Una sola semana antes de fermentar.',
          'Solo 24 horas tras la cosecha.',
        ],
        correctIndex: 0,
        explanation: 'El chuño deshidratado representa la cúspide de la biotecnología andina para la seguridad alimentaria frente a sequías o heladas.',
        geneticLink: 'Seguridad nutricional garantizada para generaciones enteras en el Altiplano.',
      },
    ],
  },

  tumbo_andino: {
    ingredientId: 'tumbo_andino',
    ingredientName: 'Tumbo Serrano',
    introLore: 'La pasiflora dorada de los valles andinos, fuente colosal de vitamina C catalizadora.',
    questions: [
      {
        id: 'tb_q1',
        question: '¿Qué vitamina esencial aporta el tumbo en concentraciones de hasta 135 mg por cada 100g?',
        options: [
          'Vitamina C (ácido ascórbico natural), duplicando a la naranja.',
          'Vitamina D3 sintetizada.',
          'Vitamina B12 bacteriana.',
          'Vitamina K sintética.',
        ],
        correctIndex: 0,
        explanation: 'El tumbo es una de las frutas andinas con mayor densidad de vitamina C, crucial para el sistema inmune y la absorción de hierro.',
        geneticLink: 'Catalizador que convierte el hierro vegetal Fe3+ en Fe2+ soluble y bioabsorbible.',
      },
      {
        id: 'tb_q2',
        question: '¿Por qué los caminantes y chasquis combinaban el tumbo con cañahua o quinua?',
        options: [
          'Porque la acidez ascórbica quintuplica la asimilación del hierro de los granos para oxigenar los músculos.',
          'Para neutralizar el sabor salado del lago Titicaca.',
          'Porque el tumbo fermentaba los granos en vino al instante.',
          'Por superstición sin base nutricional.',
        ],
        correctIndex: 0,
        explanation: 'La sinergia entre hierro vegetal y vitamina C del tumbo evita la anemia hipóxica a más de 3.600 metros sobre el nivel del mar.',
        geneticLink: 'Sinergia biológica ancestral para maximizar el transporte de oxígeno celular.',
      },
      {
        id: 'tb_q3',
        question: '¿A qué género botánico pertenece el tumbo andino boliviano?',
        options: [
          'Passiflora (Passiflora tripartita / mollissima).',
          'Solanum (familia de las papas).',
          'Citrus (familia del limón).',
          'Poaceae (familia de los pastos).',
        ],
        correctIndex: 0,
        explanation: 'Pertenece a la familia de las pasifloras silvestres que crecen en los valles interandinos y yungas.',
        geneticLink: 'Adaptación genética de plantas a climas templados de ladera montañosa.',
      },
    ],
  },

  maca_andina: {
    ingredientId: 'maca_andina',
    ingredientName: 'Maca de Puna',
    introLore: 'La raíz adaptógena de las altas cumbres bolivianas que desafía los vientos gélidos de la puna.',
    questions: [
      {
        id: 'mc_q1',
        question: '¿Qué compuestos lipídicos bioactivos exclusivos de la maca favorecen el vigor y la adaptación al estrés?',
        options: [
          'Macamidas y macaenos, ácidos grasos bioactivos neuromoduladores.',
          'Ácido sulfúrico purificado.',
          'Colesterol LDL procesado.',
          'Triglicéridos saturados artificiales.',
        ],
        correctIndex: 0,
        explanation: 'Las macamidas actúan sobre el sistema endocannabinoide y el eje hipotálamo-hipófisis, promoviendo homeostasis energética.',
        geneticLink: 'Resistencia al agotamiento adrenal provocado por el frío y la hipoxia sostenida.',
      },
      {
        id: 'mc_q2',
        question: '¿Qué aminoácido precursor del óxido nítrico endotelial está notablemente presente en la maca?',
        options: [
          'L-arginina, que promueve vasodilatación y perfusión tisular.',
          'Aspartamo sintético.',
          'Sacarina cristalina.',
          'Gluten hidrolizado.',
        ],
        correctIndex: 0,
        explanation: 'La L-arginina favorece la síntesis de óxido nítrico, relajando los vasos sanguíneos para mejorar el flujo de oxígeno.',
        geneticLink: 'Alivio de la vasoconstricción pulmonar típica en grandes altitudes.',
      },
      {
        id: 'mc_q3',
        question: '¿A qué altitud extrema prolifera naturalmente la maca boliviana?',
        options: [
          'Entre 3.800 y 4.400 msnm, en mesetas de puna fría y ventosa.',
          'A nivel del mar en playas tropicales.',
          'A 500 metros en llanuras cálidas.',
          'Exclusivamente en invernaderos artificiales.',
        ],
        correctIndex: 0,
        explanation: 'La maca es una de las plantas cultivadas a mayor altitud del planeta, concentrando fitoquímicos protectores contra el clima extremo.',
        geneticLink: 'Mimetismo adaptativo: las defensas de la planta benefician la fisiología humana.',
      },
    ],
  },

  yacon_boliviano: {
    ingredientId: 'yacon_boliviano',
    ingredientName: 'Yacón de Yungas',
    introLore: 'La raíz acuosa y dulce de los valles húmedos con índice glucémico prácticamente neutro.',
    questions: [
      {
        id: 'yc_q1',
        question: '¿Qué tipo de carbohidrato otorga el sabor dulce al yacón sin disparar la glucosa en sangre?',
        options: [
          'Fructooligosacáridos (FOS), fibras prebióticas que no se absorben en el intestino delgado.',
          'Jarabe de maíz de alta fructosa.',
          'Glucosa pura cristalizada.',
          'Maltodextrina hipercalórica.',
        ],
        correctIndex: 0,
        explanation: 'Los FOS pasan al colon casi intactos donde alimentan a las bacterias benéficas sin requerir insulina para su metabolización.',
        geneticLink: 'Apto para personas con resistencia a la insulina o diabetes tipo 2.',
      },
      {
        id: 'yc_q2',
        question: '¿Cuál es el valor del Índice Glucémico (IG) del yacón fresco?',
        options: [
          'Aproximadamente 1, siendo uno de los alimentos más seguros para el control glucémico.',
          '100, equivalente al pan blanco.',
          '85, muy alto.',
          '65, moderado.',
        ],
        correctIndex: 0,
        explanation: 'Su índice glucémico de 1 lo convierte en un endulzante y refrigerio prebiótico ideal para la salud metabólica.',
        geneticLink: 'Control de la curva de glucosa e insulina postprandial.',
      },
      {
        id: 'yc_q3',
        question: '¿Qué bacteria protectora de la mucosa intestinal prolifera con el consumo de yacón?',
        options: [
          'Bifidobacterias y Akkermansia muciniphila, que refuerzan el epitelio intestinal.',
          'Bacterias patógenas que producen acidez.',
          'Hongos tóxicos para la digestión.',
          'No influye en el microbioma.',
        ],
        correctIndex: 0,
        explanation: 'El yacón es uno de los prebióticos naturales más potentes para estimular cepas productoras de mucina y ácidos grasos saludables.',
        geneticLink: 'Mantenimiento de la integridad del microbioma nativo sudamericano.',
      },
    ],
  },

  achachairu: {
    ingredientId: 'achachairu',
    ingredientName: 'Achachairú Silvestre',
    introLore: 'La joya frutal dorada endémica de las llanuras y bosques semicálidos de Santa Cruz.',
    questions: [
      {
        id: 'ac_q1',
        question: '¿En qué departamento de Bolivia se encuentra el centro de origen y recolección silvestre del achachairú?',
        options: [
          'Santa Cruz (especialmente en Porongo y la Chiquitanía).',
          'Potosí en las faldas del Cerro Rico.',
          'Oruro en el Salar de Coipasa.',
          'El Alto de La Paz.',
        ],
        correctIndex: 0,
        explanation: 'El achachairú (Garcinia humilis) es originario de los bosques orientales de Santa Cruz, donde se cosecha con métodos sostenibles.',
        geneticLink: 'Patrimonio genético frutal autóctono de Bolivia con denominación de origen.',
      },
      {
        id: 'ac_q2',
        question: '¿Qué compuesto bioactivo antioxidante presente en su cáscara y pulpa apoya el metabolismo lipídico?',
        options: [
          'Ácido hidroxicítrico (HCA) y benzofenonas antioxidantes.',
          'Grasas trans hidrogenadas.',
          'Glifosato orgánico.',
          'Cloruro de sodio.',
        ],
        correctIndex: 0,
        explanation: 'El HCA y las benzofenonas del achachairú exhiben propiedades antiinflamatorias y favorecen la regulación del apetito.',
        geneticLink: 'Protección cardiovascular y reducción del estrés oxidativo en dietas hipercalóricas.',
      },
      {
        id: 'ac_q3',
        question: '¿Qué significa el nombre nativo de origen tupi-guaraní "Achachairú"?',
        options: [
          '"Beso de miel" o fruta que agrada al paladar por su balance dulce y ácido.',
          '"Piedra amarga de la selva".',
          '"Raíz venenosa".',
          '"Corteza de árbol seco".',
        ],
        correctIndex: 0,
        explanation: 'En las lenguas nativas de la Amazonia y Chiquitanía, su nombre celebra la dulzura refrescante y su pulpa jugosa.',
        geneticLink: 'Vínculo etnobotánico entre las comunidades guaraníes y sus recursos forestales.',
      },
    ],
  },

  amaranto_kiwicha: {
    ingredientId: 'amaranto_kiwicha',
    ingredientName: 'Amaranto Kiwicha',
    introLore: 'El grano sagrado de porte erguido y flores púrpuras, venerado por su aporte de calcio y lisina.',
    questions: [
      {
        id: 'kw_q1',
        question: '¿Qué lípido antioxidante celular, escaso en vegetales pero abundante en la kiwicha, oxigena las membranas?',
        options: [
          'El escualeno vegetal, un potente antioxidante dermatológico y celular.',
          'Aceite de motor sintético.',
          'Grasa animal de foca.',
          'Ácido láctico oxidado.',
        ],
        correctIndex: 0,
        explanation: 'La kiwicha contiene hasta 8% de escualeno en su fracción lipídica, ayudando a reparar membranas expuestas a radiación UV.',
        geneticLink: 'Resguardo de la integridad lipídica celular ante la alta altitud.',
      },
      {
        id: 'kw_q2',
        question: '¿Qué aminoácido esencial para el crecimiento y absorción de calcio es especialmente alto en la kiwicha?',
        options: [
          'Lisina, aminoácido del que carecen la mayoría de los cereales comunes como el trigo o maíz.',
          'Glucosa monómera.',
          'Fenol secundario.',
          'Creatinina sintética.',
        ],
        correctIndex: 0,
        explanation: 'La abundancia de lisina convierte a la kiwicha en el complemento perfecto de otros granos para una síntesis de proteínas óptima.',
        geneticLink: 'Desarrollo osteomuscular en niños y jóvenes de comunidades de altura.',
      },
      {
        id: 'kw_q3',
        question: '¿Qué mineral óseo aporta la kiwicha en cantidades superiores a las de la leche de vaca (aprox. 180-200 mg/100g)?',
        options: [
          'Calcio biodisponible junto con magnesio y fósforo.',
          'Sodio refinado.',
          'Flúor concentrado.',
          'Cadmio inorgánico.',
        ],
        correctIndex: 0,
        explanation: 'Su alta concentración de calcio y magnesio apoya la densidad mineral ósea sin lactosa ni colesterol.',
        geneticLink: 'Fortalecimiento del esqueleto en regiones donde la ganadería lechera es escasa.',
      },
    ],
  },

  muna_khoa: {
    ingredientId: 'muna_khoa',
    ingredientName: 'Muña Silvestre',
    introLore: 'La hierba aromática medicinal de las laderas andinas, aliada de la digestión y el aire puro.',
    questions: [
      {
        id: 'mn_q1',
        question: '¿Cuáles son los principales aceites esenciales de la muña que alivian el soroche y los espasmos digestivos?',
        options: [
          'Pulegona, mentol y mentona con acción carminativa y broncodilatadora.',
          'Monóxido de carbono disuelto.',
          'Gas butano volátil.',
          'Ácido clorhídrico concentrado.',
        ],
        correctIndex: 0,
        explanation: 'Los terpenos volátiles de la muña relajan el músculo liso digestivo y despejan las vías respiratorias en alturas.',
        geneticLink: 'Alivio rápido de la hipoxia tisular gástrica y náuseas por altitud.',
      },
      {
        id: 'mn_q2',
        question: '¿Cómo usaban los incas y aymaras las ramas de muña en sus almacenes de alimentos (qollqas)?',
        options: [
          'Como repelente e insecticida natural cubriendo papas para evitar plagas y hongos.',
          'Para prender fuego accidentalmente.',
          'Como tinte negro para tejidos ceremoniales.',
          'Como veneno para roedores que destruía los alimentos.',
        ],
        correctIndex: 0,
        explanation: 'Los vapores de los aceites esenciales de la muña inhiben la germinación de esporas de hongos e insectos en los tubérculos guardados.',
        geneticLink: 'Biotecnología prehispánica de conservación ecológica de tubérculos.',
      },
      {
        id: 'mn_q3',
        question: '¿Qué mineral indispensable para dientes y huesos contiene la muña seca en altísimas proporciones?',
        options: [
          'Calcio (hasta 2.000 mg por cada 100g de hoja seca).',
          'Aluminio oxidado.',
          'Bario pesado.',
          'Silicio industrial.',
        ],
        correctIndex: 0,
        explanation: 'Las hojas secas de muña son un concentrado de calcio vegetal milenario que enriquece las infusiones diarias andinas.',
        geneticLink: 'Aporte micromineral que previene la osteoporosis en la vejez.',
      },
    ],
  },

  chia_chiquitana: {
    ingredientId: 'chia_chiquitana',
    ingredientName: 'Chía Chiquitana',
    introLore: 'La semilla hidrofílica del oriente boliviano que atesora el mayor porcentaje de Omega-3 vegetal.',
    questions: [
      {
        id: 'ca_q1',
        question: '¿Qué tipo de ácido graso cardiosaludable compone más del 60% de los lípidos de la chía chiquitana?',
        options: [
          'Ácido Alfa-Linolénico (ALA), perteneciente a la familia Omega-3.',
          'Grasas saturadas aterogénicas.',
          'Aceite de palma destilado.',
          'Colesterol animal esterificado.',
        ],
        correctIndex: 0,
        explanation: 'El Omega-3 ALA flexibiliza las membranas de los glóbulos rojos, permitiéndoles pasar por capilares estrechos con menor resistencia.',
        geneticLink: 'Reducción de la viscosidad sanguínea y protección contra la hipertensión en altura.',
      },
      {
        id: 'ca_q2',
        question: '¿Qué estructura gelatinosa forma la semilla de chía al mezclarse con líquidos en el estómago?',
        options: [
          'Un gel de mucílago de fibra soluble que retarda la absorción de azúcares y prolonga la hidratación.',
          'Una costra dura que impide digerir nada.',
          'Cristales de sal marina insoluble.',
          'Espuma de gas carbónico inflamable.',
        ],
        correctIndex: 0,
        explanation: 'El mucílago hidrofílico retiene hasta 12 veces su peso en agua, manteniendo al cuerpo hidratado durante caminatas prolongadas.',
        geneticLink: 'Regulación de la volemia e hidratación en ambientes de clima seco andino.',
      },
      {
        id: 'ca_q3',
        question: '¿Cómo influye el consumo de chía en el control del apetito y la saciedad?',
        options: [
          'Aumenta la saciedad al ralentizar el vaciado gástrico gracias a su alta concentración de fibra soluble.',
          'Genera hambre compulsiva a los 10 minutos.',
          'Provoca náuseas continuas.',
          'Inhibe la absorción de agua causando deshidratación.',
        ],
        correctIndex: 0,
        explanation: 'Su fibra soluble expande su volumen en el tracto gástrico, estimulando señales de saciedad neuroendocrinas.',
        geneticLink: 'Soporte al control del peso corporal y perfil lipídico equilibrado.',
      },
    ],
  },

  mani_boliviano: {
    ingredientId: 'mani_boliviano',
    ingredientName: 'Maní Criollo',
    introLore: 'La semilla oleaginosa subterránea cuyo centro geográfico de domesticación se encuentra en Bolivia.',
    questions: [
      {
        id: 'mn_q1_m',
        question: '¿Cuál es el centro de origen genético y domesticación primaria del maní cultivado (Arachis hypogaea)?',
        options: [
          'Los valles interandinos del sureste de Bolivia y cuenca del Río de la Plata.',
          'Europa Central en los Alpes suizos.',
          'Norteamérica en los bosques canadienses.',
          'Asia Oriental en las estepas siberianas.',
        ],
        correctIndex: 0,
        explanation: 'La evidencia arqueológica y genética confirma que las especies silvestres progenitoras del maní se hibridaron en territorio boliviano.',
        geneticLink: 'Bolivia como cuna mundial de la biodiversidad del género Arachis.',
      },
      {
        id: 'mn_q2_m',
        question: '¿Qué antioxidante polifenólico presente en la piel y semilla del maní protege la salud cardiovascular?',
        options: [
          'Resveratrol, el mismo compuesto protector célebre de la uva tinta.',
          'Sulfato de cobre.',
          'Formol.',
          'Aspartamo industrial.',
        ],
        correctIndex: 0,
        explanation: 'El resveratrol del maní estimula la enzima óxido nítrico sintasa endotelial, favoreciendo la elasticidad arterial.',
        geneticLink: 'Longevidad vascular y microcirculación optimizada.',
      },
      {
        id: 'mn_q3_m',
        question: '¿Qué plato tradicional y emblemático de Bolivia utiliza el maní molido en batán como corazón nutritivo?',
        options: [
          'La tradicional Sopa de Maní boliviana, acompañada de papa y trozos de carne o verduras.',
          'Sushi con arroz y algas marinas.',
          'Hamburguesa de comida rápida.',
          'Pizza con queso sintético.',
        ],
        correctIndex: 0,
        explanation: 'La sopa de maní es una obra maestra de la cocina andino-amazónica que nutre con grasas monoinsaturadas y proteínas vegetales.',
        geneticLink: 'Fusión de saberes culinarios que sustentan la resistencia física en fiestas y faenas agrícolas.',
      },
    ],
  },

  papa_huaycha: {
    ingredientId: 'papa_huaycha',
    ingredientName: 'Papa Nativa Huaycha',
    introLore: 'El tubérculo rojo harinoso del altiplano paceño y cochabambino, sustento del trabajo andino.',
    questions: [
      {
        id: 'ph_q1',
        question: '¿Por qué la Papa Huaycha cocida con su cáscara nativa es superior nutricionalmente a una papa pelada?',
        options: [
          'Porque la cáscara retiene el potasio, polifenoles antioxidantes y evita la pérdida de vitamina C.',
          'Porque la cáscara es pura grasa vegetal.',
          'Porque la cáscara contiene azúcar blanca refinada.',
          'Porque sin cáscara se desvanece en el aire.',
        ],
        correctIndex: 0,
        explanation: 'La cáscara pigmentada concentra antocianinas y minerales que reducen la velocidad de absorción de los carbohidratos.',
        geneticLink: 'Aprovechamiento integral del tubérculo adaptado a suelos volcánicos.',
      },
      {
        id: 'ph_q2',
        question: '¿Cuál es el mejor método culinario para aumentar el almidón resistente en la papa huaycha y reducir su impacto glucémico?',
        options: [
          'Cocinarla al vapor o hervida y dejarla enfriar antes de consumirla (retrogradación del almidón).',
          'Freírla dos veces en aceite rancio a fuego alto.',
          'Quemar la papa en cenizas hasta carbonizarla.',
          'Comerla cruda directamente de la tierra.',
        ],
        correctIndex: 0,
        explanation: 'El enfriamiento posterior a la cocción reorganiza las moléculas de amilosa en almidón resistente RS3 prebiótico.',
        geneticLink: 'Estrategia culinaria que nutre la microbiota sin elevar bruscamente la insulina.',
      },
      {
        id: 'ph_q3',
        question: '¿Qué mineral clave para regular la presión arterial y evitar calambres abunda en la papa huaycha (aprox. 450 mg)?',
        options: [
          'Potasio, que equilibra el sodio y apoya la contracción muscular.',
          'Mercurio.',
          'Plomo.',
          'Cloro gaseoso.',
        ],
        correctIndex: 0,
        explanation: 'El abundante potasio de la papa contrarresta la deshidratación y la fatiga en jornadas de esfuerzo en montaña.',
        geneticLink: 'Prevención de la fatiga neuromuscular en la altura.',
      },
    ],
  },

  copoazu_amazonico: {
    ingredientId: 'copoazu_amazonico',
    ingredientName: 'Copoazú Amazónico',
    introLore: 'El pariente frutal aromático del cacao, rey de la pulpa cremosa y las teograndinas de Pando.',
    questions: [
      {
        id: 'cp_q1',
        question: '¿A qué género botánico amazónico pertenece el Copoazú de Pando y Beni?',
        options: [
          'Theobroma (Theobroma grandiflorum), primo hermano del cacao.',
          'Citrus (familia de las naranjas).',
          'Musa (familia del plátano).',
          'Eucalyptus (árbol maderero).',
        ],
        correctIndex: 0,
        explanation: 'Theobroma significa "alimento de los dioses"; el copoazú es célebre por su aroma floral inconfundible y mantequilla nutritiva.',
        geneticLink: 'Biodiversidad silvestre de la selva amazónica del norte boliviano.',
      },
      {
        id: 'cp_q2',
        question: '¿Qué sustancia estimulante presente en el café y cacao NO está en el copoazú, haciéndolo ideal para la relajación?',
        options: [
          'No contiene cafeína, por lo que no altera el sueño ni acelera el ritmo cardíaco.',
          'No contiene agua.',
          'No contiene carbohidratos.',
          'No contiene aroma natural.',
        ],
        correctIndex: 0,
        explanation: 'Al carecer de cafeína perceptible, el copoazú brinda energía estable y antioxidantes sin provocar taquicardia ni insomnio.',
        geneticLink: 'Energía sostenida sin el estrés simpático del sistema nervioso.',
      },
      {
        id: 'cp_q3',
        question: '¿Qué antioxidantes exclusivos descubiertos en la pulpa del copoazú protegen las células de la inflamación?',
        options: [
          'Las teograndinas, polifenoles con potente actividad neuroprotectora y celular.',
          'Sulfonamidas sintéticas.',
          'Fluorocarburos artificiales.',
          'Conservantes nitrosos.',
        ],
        correctIndex: 0,
        explanation: 'Las teograndinas son flavonoides únicos capaces de neutralizar radicales libres de forma más potente que muchas vitaminas convencionales.',
        geneticLink: 'Soporte a la plasticidad neuronal y prevención del envejecimiento celular.',
      },
    ],
  },

  wakataya_huacatay: {
    ingredientId: 'wakataya_huacatay',
    ingredientName: 'Huacatay Andino',
    introLore: 'La menta negra andina de aroma penetrante que acompaña la llajwa y protege el estómago.',
    questions: [
      {
        id: 'wh_q1',
        question: '¿Qué componente aromático natural otorga su fragancia inconfundible y acción antimicrobiana al huacatay?',
        options: [
          'Ocimenos y tagetonas presentes en sus aceites esenciales glandulares.',
          'Aroma artificial de fresa.',
          'Etanol concentrado.',
          'Polvo de azufre inorgánico.',
        ],
        correctIndex: 0,
        explanation: 'Las tagetonas y ocimenos del huacatay inhiben el crecimiento bacteriano y facilitan la digestión de comidas densas.',
        geneticLink: 'Defensa antimicrobiana natural en preparaciones frescas sin refrigeración.',
      },
      {
        id: 'wh_q2',
        question: '¿En qué molienda tradicional boliviana se tritura el huacatay junto con locoto y tomate?',
        options: [
          'En el batán de piedra andino para crear la auténtica llajwa aromática.',
          'En un mortero de plástico sintético con conservantes.',
          'En una prensa industrial de hierro.',
          'No se muele nunca, se hierve durante semanas.',
        ],
        correctIndex: 0,
        explanation: 'El batán de piedra extrae los aceites esenciales sin calentarlos, preservando sus fitonutrientes intactos.',
        geneticLink: 'Herencia culinaria que une la estimulación enzimática con la tradición viva.',
      },
      {
        id: 'wh_q3',
        question: '¿Cuál es el beneficio digestivo al consumir huacatay en guisos y carnes de montaña?',
        options: [
          'Estimula la secreción de bilis y enzimas pancreáticas, previniendo pesadez e inflamación abdominal.',
          'Detiene por completo la digestión estomacal.',
          'Acelera la deshidratación del cuerpo.',
          'Convierte las proteínas en azúcar simple.',
        ],
        correctIndex: 0,
        explanation: 'Actúa como carminativo y colagogo, facilitando la asimilación de grasas y proteínas en climas de baja presión atmosférica.',
        geneticLink: 'Armonía digestiva en comidas festivas andinas como la sajta o el fricasé.',
      },
    ],
  },

  castana_amazonica: {
    ingredientId: 'castana_amazonica',
    ingredientName: 'Castaña de Pando',
    introLore: 'El gigante silvestre de la Amazonia boliviana, poseedor del récord mundial en selenio orgánico.',
    questions: [
      {
        id: 'cs_q1',
        question: '¿Por qué la castaña de Pando tiene el récord mundial en la concentración de un micronutriente esencial?',
        options: [
          'Es la mayor fuente natural de Selenio orgánico del planeta (hasta 1.900 mcg por 100g).',
          'Contiene más azúcar que una barra de chocolate.',
          'Tiene el mayor porcentaje de agua líquida.',
          'Carece de grasas saludables.',
        ],
        correctIndex: 0,
        explanation: 'El árbol de la castaña absorbe selenio de los suelos profundos de la selva virgen, acumulándolo en selenometionina altamente biodisponible.',
        geneticLink: 'Activador directo de la glutatión peroxidasa (GPx), la enzima antioxidante reina.',
      },
      {
        id: 'cs_q2',
        question: '¿Cuántas castañas de Pando al día son suficientes para cubrir el 100% de la dosis recomendada de selenio?',
        options: [
          'Apenas 2 a 3 castañas al día cubren por completo los requerimientos diarios.',
          'Se necesitan al menos 500 castañas al día.',
          'Un saco de 20 kilogramos por comida.',
          'No aportan cantidad medible de selenio.',
        ],
        correctIndex: 0,
        explanation: 'Debido a su colosal potencia mineral, 2 unidades aportan la protección antioxidante requerida para la función tiroidea y celular.',
        geneticLink: 'Nutrición de precisión con pequeñas dosis naturales concentradas.',
      },
      {
        id: 'cs_q3',
        question: '¿Cómo contribuye la recolección de la castaña silvestre a la conservación de la Amazonia boliviana?',
        options: [
          'Es un fruto 100% silvestre que solo produce en bosque en pie, evitando la deforestación y tala indiscriminada.',
          'Obliga a talar todos los árboles para recoger las semillas.',
          'Genera desechos plásticos en los ríos.',
          'Requiere pesticidas y abonos químicos masivos.',
        ],
        correctIndex: 0,
        explanation: 'La economía de la castaña sustenta a miles de familias recolectoras protegiendo millones de hectáreas de bosque amazónico primario.',
        geneticLink: 'Sostenibilidad biocultural en el norte amazónico de Bolivia.',
      },
    ],
  },

  chirimoya_valle: {
    ingredientId: 'chirimoya_valle',
    ingredientName: 'Chirimoya Real de los Valles',
    introLore: 'La fruta cremosa de los valles interandinos que deleita el paladar y nutre el sistema nervioso.',
    questions: [
      {
        id: 'ch_v1',
        question: '¿Qué vitamina hidrosoluble del complejo B abundante en la chirimoya favorece la síntesis de neurotransmisores y calma la fatiga?',
        options: [
          'Vitamina B6 (piridoxina), que apoya la producción de serotonina y dopamina.',
          'Cianuro inorgánico.',
          'Ácido sulfúrico purificado.',
          'Monóxido de carbono.',
        ],
        correctIndex: 0,
        explanation: 'La piridoxina (B6) ayuda a modular la respuesta al estrés y regular el estado de ánimo en climas demandantes.',
        geneticLink: 'Equilibrio neuroquímico y relajación frente a jornadas extenuantes.',
      },
      {
        id: 'ch_v2',
        question: '¿Por qué el célebre escritor y viajero Mark Twain calificó a la chirimoya como "la fruta más deliciosa conocida por el hombre"?',
        options: [
          'Por su pulpa blanca aterciopelada de textura similar a una crema helada natural y sabor frutal complejo.',
          'Porque sabía a vinagre agrio.',
          'Porque era tan dura como una piedra de río.',
          'Porque no tenía ningún sabor distinguible.',
        ],
        correctIndex: 0,
        explanation: 'Su balance entre acidez sutil y dulzura aromática con notas de piña, plátano y fresa cautivó a exploradores botánicos de todo el mundo.',
        geneticLink: 'Patrimonio gastronómico de los valles templados de Bolivia.',
      },
      {
        id: 'ch_v3',
        question: '¿Qué mineral que previene la hipertensión arterial y regula el balance de líquidos aporta la chirimoya (aprox. 270 mg/100g)?',
        options: [
          'Potasio, fundamental para la salud cardiovascular.',
          'Plomo disuelto.',
          'Mercurio elemental.',
          'Arsénico natural.',
        ],
        correctIndex: 0,
        explanation: 'Su riqueza en potasio y bajo contenido de sodio favorece una tensión arterial equilibrada.',
        geneticLink: 'Protección endotelial y prevención de edemas en personas sensibles a la sal.',
      },
    ],
  },

  camu_camu_boliviano: {
    ingredientId: 'camu_camu_boliviano',
    ingredientName: 'Camu Camu Silvestre',
    introLore: 'La baya rojiza de las riberas inundables amazónicas con la mayor densidad de vitamina C del planeta.',
    questions: [
      {
        id: 'cm_q1',
        question: '¿Cuánta vitamina C contiene el Camu Camu amazónico en comparación con una naranja común?',
        options: [
          'Hasta 40 a 50 veces más vitamina C por cada 100 gramos (más de 2.000 mg/100g).',
          'Exactamente la misma cantidad que un vaso de agua.',
          'La mitad de lo que contiene una manzana.',
          'No contiene vitamina C, solo glucosa.',
        ],
        correctIndex: 0,
        explanation: 'El camu camu ostenta la corona mundial de la vitamina C natural, concentrando hasta 2.780 mg por 100 gramos de pulpa fresca.',
        geneticLink: 'Potenciación extrema del sistema inmunológico y síntesis de colágeno tisular.',
      },
      {
        id: 'cm_q2',
        question: '¿Por qué la vitamina C del camu camu es biológicamente más eficaz que las pastillas sintéticas de ácido ascórbico?',
        options: [
          'Viene acompañada naturalmente de bioflavonoides, elagitaninos y antocianinas que potencian su absorción celular.',
          'Porque se inyecta directamente al torrente sanguíneo.',
          'Porque contiene azúcar refinada en polvo.',
          'Porque se disuelve sin necesidad de ingerirla.',
        ],
        correctIndex: 0,
        explanation: 'La matriz viva de la fruta proporciona sinergia fitoquímica que multiplica la biodisponibilidad y retención del ácido ascórbico en los tejidos.',
        geneticLink: 'Eficacia antioxidante superior contra la oxidación de los lípidos celulares.',
      },
      {
        id: 'cm_q3',
        question: '¿Cómo beneficia el camu camu a las poblaciones que viven a gran altitud y consumen quinua o cañahua?',
        options: [
          'Una sola cucharadita maximiza la absorción del hierro vegetal de los granos andinos, previniendo la anemia en altura.',
          'Hace que los granos se vuelvan invisibles al cocinar.',
          'Reduce el oxígeno en la sangre.',
          'Aumenta el colesterol en la sangre.',
        ],
        correctIndex: 0,
        explanation: 'La vitamina C transforma el hierro férrico no hemo en ferroso soluble, multiplicando su transporte por los enterocitos.',
        geneticLink: 'Integración sinérgica entre la Amazonia rica en vitamina C y el Altiplano rico en hierro.',
      },
    ],
  },

  oca_andina: {
    ingredientId: 'oca_andina',
    ingredientName: 'Oca Dulce Andina',
    introLore: 'El tubérculo multicolor de las terrazas andinas que se endulza mágicamente bajo el sol.',
    questions: [
      {
        id: 'oc_q1',
        question: '¿Qué proceso tradicional andino denominado "soleado" se realiza con la oca recién cosechada?',
        options: [
          'Se expone al sol durante varios días para que los almidones se transformen enzimáticamente en azúcares simples y se reduzca el ácido oxálico.',
          'Se sumerge en vinagre hirviendo durante semanas.',
          'Se muele en harina cruda sin lavar.',
          'Se quema con leña hasta quedar cenizas.',
        ],
        correctIndex: 0,
        explanation: 'La radiación solar activa amilasas naturales que degradan el almidón en glucosa y fructosa, volviéndola dulce y tierna.',
        geneticLink: 'Técnica prehispánica de biotransformación natural de carbohidratos.',
      },
      {
        id: 'oc_q2',
        question: '¿Qué sustancia astringente presente en la oca fresca disminuye sustancialmente gracias al soleado tradicional?',
        options: [
          'El ácido oxálico, mejorando la biodisponibilidad de minerales como el calcio.',
          'El agua potable de la pulpa.',
          'Las proteínas de la cáscara.',
          'El color rojizo de la piel.',
        ],
        correctIndex: 0,
        explanation: 'Al volatilizarse y descomponerse los oxalatos con el calor solar, el tubérculo se vuelve dulce y seguro para personas con tendencia a cálculos renales.',
        geneticLink: 'Prevención de la formación de oxalatos cálcicos en el tracto urinario.',
      },
      {
        id: 'oc_q3',
        question: '¿Qué pigmentos antioxidantes otorgan sus llamativos tonos rojizos, púrpuras y amarillos a las variedades de oca?',
        options: [
          'Antocianinas y carotenoides que protegen a las células del estrés oxidativo solar.',
          'Colorantes sintéticos comestibles.',
          'Pintura mineral vegetal.',
          'Óxido de hierro pulverizado.',
        ],
        correctIndex: 0,
        explanation: 'Las ocas de colores oscuros son ricas en antocianinas que actúan como barredores de radicales libres en el organismo.',
        geneticLink: 'Defensa tisular contra el fotoenvejecimiento y la inflamación celular.',
      },
    ],
  },

  aji_nativo_padilla: {
    ingredientId: 'aji_nativo_padilla',
    ingredientName: 'Ají Dulce / Picante de Padilla',
    introLore: 'El fruto sagrado de Chuquisaca que despierta la microcirculación, el calor corporal y el apetito.',
    questions: [
      {
        id: 'aj_q1',
        question: '¿Cuál es el fitoquímico termogénico del ají de Padilla que estimula la circulación y quema de energía?',
        options: [
          'La capsaicina, que activa los receptores vaniloides TRPV1.',
          'El ácido cítrico puro.',
          'La cafeína sintética concentrada.',
          'El glutamato de sodio.',
        ],
        correctIndex: 0,
        explanation: 'La capsaicina induce vasodilatación periférica, estimula el gasto calórico y promueve la liberación de endorfinas analgésicas.',
        geneticLink: 'Respuesta termorreguladora adaptativa en climas fríos y ventosos.',
      },
      {
        id: 'aj_q2',
        question: '¿Qué reconocimiento geográfico y gastronómico ostenta la región de Padilla en Chuquisaca?',
        options: [
          'Es la capital del ají boliviano con Denominación de Origen reconocida por su aroma ahumado y color intenso.',
          'Es un puerto marítimo de pesca.',
          'Es un desierto polar sin agricultura.',
          'Solo produce trigo importado.',
        ],
        correctIndex: 0,
        explanation: 'Padilla produce los mejores ajíes nativos de Bolivia (vaina roja, amarilla y cotoeño), secados al sol con aroma inigualable.',
        geneticLink: 'Biodiversidad de la especie Capsicum baccatum domesticada en los valles interandinos.',
      },
      {
        id: 'aj_q3',
        question: '¿Qué efecto produce la capsaicina sobre el flujo sanguíneo de las extremidades en el frío andino?',
        options: [
          'Estimula la microcirculación periférica, provocando sensación de calor en manos y pies.',
          'Detiene por completo la circulación de la sangre.',
          'Enfría la piel hasta congelarla.',
          'Causa entumecimiento permanente.',
        ],
        correctIndex: 0,
        explanation: 'Al dilatar los vasos capilares periféricos, el ají combate el frío extremo de las noches andinas.',
        geneticLink: 'Mantenimiento del calor corporal y soporte al rendimiento físico en el Altiplano.',
      },
    ],
  },
};

export const SUPERFOOD_DAILY_WISDOM: Record<string, { scenario: string; tip: string }[]> = {
  quinua_real: [
    {
      scenario: '🍳 En tu cocina cotidiana (Sustituto saludable de granos):',
      tip: 'Cocina la quinua en proporción 1 taza de grano por 2 de agua a fuego lento durante 15 minutos. Es una proteína completa que sacia el apetito familiar sin causar la somnolencia típica de las harinas refinadas.',
    },
    {
      scenario: '💧 Secreto casero para retirar la saponina amarga:',
      tip: 'Coloca la quinua en un colador fino bajo el chorro de agua fría y frótala con las palmas de las manos durante 1 minuto. Cuando deje de salir espuma blanca, estará limpia y con un suave sabor a nuez.',
    },
    {
      scenario: '🏔️ Para rendir en jornadas activas y días de frío:',
      tip: 'El hierro vegetal de la quinua se absorbe mucho mejor si la acompañas de ensaladas con limón, tomate fresco o un refresco cítrico. Te dará vitalidad muscular para todo el día.',
    },
  ],
  canahua: [
    {
      scenario: '🎒 Desayuno rápido y nutritivo para el trabajo o la escuela:',
      tip: 'El pito de cañahua tostado no requiere cocción: mezcla 2 cucharadas soperas en tu leche, avena o jugo. Proporciona energía limpia y sostenida sin provocar picos de cansancio a media mañana.',
    },
    {
      scenario: '⚡ Convivencia en la cocina: sin demoras de lavado:',
      tip: 'A diferencia de la quinua, la cañahua no tiene saponina amarga. Puedes tostar sus granos directamente en una sartén seca durante 3 minutos hasta que crujan y consumirlos de inmediato.',
    },
    {
      scenario: '🩺 Prevención de la fatiga y anemia en el Altiplano:',
      tip: 'Con 13 mg de hierro por cada 100g, es el superalimento más potente contra la fatiga en altura. Una porción diaria estimula la oxigenación celular en climas fríos y elevados.',
    },
  ],
  tarwi_chocho: [
    {
      scenario: '🥗 Snack proteico para media mañana en la oficina:',
      tip: 'Lleva una porción de tarwi desamargado con granos de choclo y gotas de limón. Con más del 40% de proteína vegetal pura, frena los antojos de ultraprocesados por varias horas.',
    },
    {
      scenario: '🍲 En los guisos, cremas y sopas del hogar:',
      tip: 'Licua media taza de tarwi cocido con tus sopas de verduras. Lograrás una consistencia espesa, cremosa y deliciosa sin necesidad de agregar crema de leche ni harinas procesadas.',
    },
    {
      scenario: '🩸 Regulación del azúcar en la mesa familiar:',
      tip: 'Si en casa hay familiares que cuidan su glucosa o tienen resistencia a la insulina, sustituye parte de los carbohidratos del plato por tarwi; su bajísimo índice glucémico (IG 15) mantiene estable la energía.',
    },
  ],
  chuno_tunta: [
    {
      scenario: '🌙 El truco nocturno para cocinar en minutos:',
      tip: 'Deja el chuño en remojo con abundante agua tibia la noche anterior. En la mañana estará tierno y podrás pellizcarlo o trocearlo fácilmente para que se cocine en apenas 15 minutos de hervor.',
    },
    {
      scenario: '🛡️ Alivio para el estómago frío o digestión pesada:',
      tip: 'El almidón resistente del chuño actúa como un escudo prebiótico que calma la mucosa estomacal. Es el mejor reconstituyente casero tras comidas condimentadas o días de frío intenso.',
    },
    {
      scenario: '❄️ Conservación duradera en la alacena:',
      tip: 'El chuño bien seco se conserva por años en un frasco o bolsa de tela en un lugar fresco y sin humedad, sin requerir conservantes químicos artificiales.',
    },
  ],
  tumbo_andino: [
    {
      scenario: '🥤 Jugo fresco del día para fijar nutrientes:',
      tip: 'Licúa la pulpa de tumbo apenas unos segundos a velocidad baja para no triturar las semillas, o pásala por un colador manual. Bébelo junto al almuerzo para quintuplicar la absorción de hierro.',
    },
    {
      scenario: '⚠️ La regla de oro: ¡nunca lo hiervas!:',
      tip: 'El calor descompone rápidamente la vitamina C (135 mg). Consume siempre el tumbo crudo en refrescos frescos, ensaladas de frutas o macerado con un toque de miel de abejas.',
    },
    {
      scenario: '🧘 Alivio del estrés gástrico y digestión liviana:',
      tip: 'Sus ácidos orgánicos naturales limpian las papilas gustativas, cortan la grasa de platos abundantes y aportan un efecto calmante al sistema nervioso.',
    },
  ],
  maca_andina: [
    {
      scenario: '☀️ Momento ideal del día para consumirla:',
      tip: 'Tómala siempre en el desayuno (media a una cucharadita en tu infusión, jugo o avena). Como activa la vitalidad y el tono muscular, si la tomas de noche podría dificultar tu descanso.',
    },
    {
      scenario: '🧗 Para subir cuestas o caminar en altura sin agitarte:',
      tip: 'La maca estimula la vasodilatación mediante el óxido nítrico, permitiendo que tus pulmones y corazón bombeen oxígeno con mucha mayor fluidez.',
    },
    {
      scenario: '💪 Rutina de descanso para no sobreestimular el cuerpo:',
      tip: 'Consume maca 5 días a la semana y descansa los fines de semana. Esta pauta permite a tus glándulas suprarrenales autoregularse y mantener su efectividad.',
    },
  ],
  yacon_boliviano: [
    {
      scenario: '🍎 Como fruta fresca y crujiente de media tarde:',
      tip: 'Pela el yacón y córtalo en rodajas como si fuera una manzana fresca. Es jugoso, dulce y sumamente refrescante, ideal para calmar la sed sin añadir calorías vacías.',
    },
    {
      scenario: '🍯 El dulzor natural que cuida la glucosa:',
      tip: 'Sus fructooligosacáridos (FOS) endulzan sin elevar la insulina ni el azúcar en sangre. Es el snack perfecto para personas con diabetes o quienes buscan un peso equilibrado.',
    },
    {
      scenario: '🦠 Cuida la flora intestinal de toda la familia:',
      tip: 'Una porción diaria de yacón alimenta a las bacterias buenas del colon (bifidobacterias), desinflamando el abdomen y mejorando la digestión cotidiana.',
    },
  ],
  achachairu: [
    {
      scenario: '🧊 Refresco veraniego y digestivo:',
      tip: 'Abre el fruto y consume su pulpa blanca agridulce bien fría. También puedes macerar su cáscara limpia en una jarra de agua para una bebida refrescante rica en antioxidantes.',
    },
    {
      scenario: '🌟 Escudo celular frente al sol y calor:',
      tip: 'Sus polifenoles protegen a las células del estrés oxidativo causado por la intensa radiación solar de las tierras bajas y valles bolivianos.',
    },
    {
      scenario: '🥣 En ensaladas exóticas y ligeras:',
      tip: 'La pulpa deshuesada combina de maravilla con hojas verdes de huerto, aportando un toque cítrico que reemplaza aderezos con grasas saturadas.',
    },
  ],
  amaranto_kiwicha: [
    {
      scenario: '🍿 El mini "pop-corn" andino casero para tus hijos:',
      tip: 'Echa una cucharada de amaranto en una sartén caliente sin aceite y tapa inmediatamente moviendo la sartén. En segundos estallará en palomitas diminutas ideales con yogur o leche.',
    },
    {
      scenario: '🦴 Huesos y dientes fuertes de forma natural:',
      tip: 'Contiene el doble de calcio biodisponible que la leche de vaca y aminoácidos clave como la lisina, favoreciendo el desarrollo óseo en niños y adultos mayores.',
    },
    {
      scenario: '🍲 Espesante nutritivo para sopas caseras:',
      tip: 'Añade dos cucharadas de harina de amaranto a cualquier sopa o caldo familiar para enriquecerla en proteína y darle textura aterciopelada.',
    },
  ],
  muna_khoa: [
    {
      scenario: '☕ Infusión digestiva tras comidas copiosas:',
      tip: 'Coloca 4 hojitas de muña en una taza de agua recién hervida y tapa durante 3 minutos. Alivia cólicos, gases y pesadez estomacal casi al instante.',
    },
    {
      scenario: '🌬️ Para el sorojchi y vías respiratorias despejadas:',
      tip: 'Inhala los vapores aromáticos de la infusión de muña; sus aceites esenciales de pulegona y mentol despejan los bronquios y alivian el dolor de cabeza en altura.',
    },
    {
      scenario: '🌿 Conservación casera en la cocina:',
      tip: 'Guarda las ramas secas en un frasco de vidrio en un rincón oscuro de la cocina; mantendrán su aroma y propiedades activas por más de 12 meses.',
    },
  ],
  chia_chiquitana: [
    {
      scenario: '💧 El gel hidratante antes de entrenar o salir:',
      tip: 'Deja reposar una cucharada de chía en medio vaso de agua durante 15 minutos. El mucílago que se forma hidrata tu sistema digestivo y prolonga la sensación de saciedad.',
    },
    {
      scenario: '🥑 Omega-3 vegetal para el corazón y la mente:',
      tip: 'Añade una cucharadita a batidos, yogures o ensaladas. Sus ácidos grasos esenciales cuidan la memoria, la concentración y la salud arterial.',
    },
    {
      scenario: '🍞 En masas y panes hechos en casa:',
      tip: 'Puedes incorporar semillas de chía a la masa de pan casero, galletas o queques para elevar su contenido de fibra sin cambiar el sabor.',
    },
  ],
  mani_boliviano: [
    {
      scenario: '🍲 El secreto de una sopa de maní reconfortante:',
      tip: 'Remoja maní pelado en agua tibia y licúalo con un poco de caldo antes de verterlo a la olla a fuego lento. Proporciona energía reconfortante para días de esfuerzo físico.',
    },
    {
      scenario: '🧠 Concentración y claridad mental para estudiar o trabajar:',
      tip: 'El maní tostado natural es rico en niacina y resveratrol, sustancias que favorecen la irrigación cerebral y disminuyen el cansancio intelectual.',
    },
    {
      scenario: '💡 Porción sensata en el día a día:',
      tip: 'Un puñado pequeño (25 a 30 gramos) es la medida óptima para obtener grasas buenas monoinsaturadas sin exceder las calorías de la jornada.',
    },
  ],
  papa_huaycha: [
    {
      scenario: '🥔 Cocina con cáscara para no perder minerales:',
      tip: 'Lava las papas con cepillo suave y cuécelas al vapor o con poca agua con cáscara. La mayor concentración de potasio y antioxidantes reside justo bajo la piel.',
    },
    {
      scenario: '⚡ Carbohidrato limpio para la jornada familiar:',
      tip: 'Acompaña la papa cocida con un toque de queso andino o llajwa de huacatay. Es una fuente de energía duradera que respeta tu digestión.',
    },
    {
      scenario: '❄️ Cuidado en el guardado de la alacena:',
      tip: 'Almacena las papas en un cajón ventilado y oscuro. Si les da el sol directo producen solanina verde que altera su sabor; mantenlas siempre a la sombra.',
    },
  ],
  copoazu_amazonico: [
    {
      scenario: '🍫 Alternativa sana al chocolate tradicional:',
      tip: 'La manteca y pulpa de copoazú aportan el aroma del cacao pero sin cafeína estimulante. Puedes preparar mousses o cremas ideales para niños antes de dormir.',
    },
    {
      scenario: '🌿 Batido energizante natural de la selva:',
      tip: 'Licua la pulpa con agua fresca y unas gotas de miel para un refresco rehidratante repleto de ácidos grasos saludables y vitamina C.',
    },
    {
      scenario: '🧊 Porciones congeladas para usar cada mañana:',
      tip: 'Reparte la pulpa fresca en cubiteras de hielo y congélala; así puedes agregar uno o dos cubos a tus batidos diarios en cuestión de segundos.',
    },
  ],
  wakataya_huacatay: [
    {
      scenario: '🪨 En el batán tradicional para la mesa cotidiana:',
      tip: 'Muele unas cuantas hojas de huacatay con ají fresco, quesillo y una pizca de sal marina. Tendrás la salsa perfecta para realzar papas, choclos o carnes.',
    },
    {
      scenario: '🫄 Digestión ligera en guisos y legumbres:',
      tip: 'Agrega una ramita de huacatay al hervir habas, porotos o guisos con carne; neutraliza la fermentación intestinal y previene la hinchazón.',
    },
    {
      scenario: '🌱 Huerto casero en maceta:',
      tip: 'Es una hierba muy noble que crece en cualquier maceta soleada; su aroma característico además ahuyenta moscas e insectos de tu huerto.',
    },
  ],
  castana_amazonica: [
    {
      scenario: '🌰 La regla de las 2 castañas al día:',
      tip: 'Basta con comer 2 castañas amazónicas (nuez de Brasil) al día para cubrir el 100% del requerimiento de selenio de tu tiroides y defensas. ¡No necesitas más!',
    },
    {
      scenario: '🥗 Toque crujiente en tus desayunos o ensaladas:',
      tip: 'Ralla o pica una castaña sobre tu avena matutina o ensalada de verduras; suma textura crocante y grasas cardiosaludables que reducen el colesterol malo.',
    },
    {
      scenario: '🛡️ Frasco hermético en lugar fresco:',
      tip: 'Por su riqueza en aceites naturales, consérvalas en un frasco cerrado en un lugar fresco para preservar intacto su sabor y evitar que se enrancien.',
    },
  ],
  chirimoya_valle: [
    {
      scenario: '🥄 Postre fresco y digestivo al instante:',
      tip: 'Corta la chirimoya por la mitad cuando esté suave al tacto y cómela con cuchara a temperatura ambiente. Calma el deseo de dulces de manera 100% natural.',
    },
    {
      scenario: '❤️ Balance de la presión arterial en el hogar:',
      tip: 'Rica en potasio y vitaminas del complejo B, contribuye a regular la presión arterial y relajar la musculatura tras jornadas agotadoras.',
    },
    {
      scenario: '⚠️ Retirar las semillas negras:',
      tip: 'Desecha siempre las semillas negras; no son comestibles. Disfruta únicamente de la deliciosa pulpa blanca aromática.',
    },
  ],
  camu_camu_boliviano: [
    {
      scenario: '🍋 Dosis potente de vitamina C natural (60x más que el limón):',
      tip: 'Apenas media cucharadita de pulpa en un vaso de agua por la mañana fortalece tus defensas inmunitarias contra cambios bruscos de temperatura.',
    },
    {
      scenario: '❌ ¡Regla de oro: nunca lo calientes!:',
      tip: 'El calor inactiva la vitamina C. Añade siempre la pulpa a líquidos fríos, tibios o a tu yogur natural justo antes de consumirlo.',
    },
    {
      scenario: '🧴 Colágeno natural para piel y articulaciones:',
      tip: 'La vitamina C es el nutriente imprescindible para que tu organismo fabrique colágeno. Tómalo junto con tus comidas para cuidar tus articulaciones.',
    },
  ],
  oca_andina: [
    {
      scenario: '☀️ La técnica milenaria del "soleado":',
      tip: 'Coloca las ocas sobre una manta al sol durante 3 a 5 días antes de prepararlas. Los rayos solares convierten sus almidones en azúcares dulces naturales sin añadir azúcar refinada.',
    },
    {
      scenario: '🔥 Al horno con canela para la merienda familiar:',
      tip: 'Lávalas y hornéalas enteras con su piel; se caramelizan por dentro y son una golosina andina saludable y reconfortante para los niños.',
    },
    {
      scenario: '✨ Digestión suave para estómagos sensibles:',
      tip: 'Aportan carbohidratos de absorción fácil y agua biológica que alivian el ardor estomacal y llenan de energía limpia tus mañanas.',
    },
  ],
  aji_nativo_padilla: [
    {
      scenario: '🌶️ Cómo disfrutar su aroma sin exceso de picor:',
      tip: 'Retira las venas y semillas antes de usarlo si deseas resaltar su perfume frutal sin un picor desmedido. Tostarlo unos segundos en la sartén intensifica su fragancia.',
    },
    {
      scenario: '🔥 Calor corporal en mañanas andinas gélidas:',
      tip: 'La capsaicina estimula la circulación y genera una agradable sensación térmica interna, perfecta para activarse en días fríos.',
    },
    {
      scenario: '🪨 En la llajwa fresca de cada comida:',
      tip: 'Moler ají en batán con tomate fresco despierta las enzimas gástricas facilitando la asimilación de proteínas y nutrientes en el almuerzo.',
    },
  ],
};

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
    ingredientName: ingredientName || 'Superalimento Andino',
    introLore: `Superalimento ancestral de la biodiversidad boliviana cultivado con sabiduría milenaria.`,
    questions: [
      {
        id: `${ingredientId}_fallback_1`,
        question: `¿Cuál es el valor nutricional fundamental que aporta ${ingredientName || 'este superalimento'} en la dieta andina?`,
        options: [
          'Densidad elevada de micronutrientes, antioxidantes y energía celular equilibrada.',
          'Azúcares ultra procesados sin valor biológico.',
          'Grasas hidrogenadas perjudiciales.',
          'Conservantes químicos artificiales.',
        ],
        correctIndex: 0,
        explanation: `${ingredientName || 'Este superalimento'} aporta fitonutrientes autóctonos que sustentan la salud y longevidad en Bolivia.`,
        geneticLink: 'Adaptación metabólica y nutrición celular sinérgica.',
      },
      {
        id: `${ingredientId}_fallback_2`,
        question: `¿Por qué los superalimentos nativos de Bolivia son clave frente al estrés climático y de altura?`,
        options: [
          'Porque concentran metabolitos secundarios protectores (antioxidantes, flavonoides y minerales) para sobrevivir a climas extremos.',
          'Porque no necesitan agua para crecer.',
          'Porque se producen en laboratorios químicos industriales.',
          'Porque carecen de fibra y minerales.',
        ],
        correctIndex: 0,
        explanation: 'La altitud, la radiación UV y las heladas estimulan a las plantas andinas a sintetizar potentes defensas bioquímicas.',
        geneticLink: 'Mecanismo biológico de protección antioxidante transferido a la nutrición humana.',
      },
      {
        id: `${ingredientId}_fallback_3`,
        question: `¿Cómo debe integrarse en la cocina diaria para maximizar sus beneficios?`,
        options: [
          'Combinándolo con recetas tradicionales que respeten tiempos y técnicas ancestrales como el batán o la cocción lenta.',
          'Quemándolo en aceite rancio a temperaturas extremas.',
          'Consumiéndolo únicamente como píldora sintética aislada.',
          'Desechando todos sus componentes naturales.',
        ],
        correctIndex: 0,
        explanation: 'La cocina ancestral boliviana optimiza la biodisponibilidad de los nutrientes a través de preparaciones equilibradas.',
        geneticLink: 'Sinergia culinaria y salud digestiva prolongada.',
      },
    ],
  };

  const wisdomList = SUPERFOOD_DAILY_WISDOM[ingredientId];

  // Enrich each question with practical daily life tips and randomize options!
  const enrichedQuestions = baseQuiz.questions.map((q, qIdx) => {
    const wisdom = wisdomList?.[qIdx];
    const enriched: QuizQuestion = {
      ...q,
      dailyLifeScenario: wisdom?.scenario || '🍳 En tu cocina y rutina diaria:',
      dailyLifeTip: wisdom?.tip || 'Aprovecha este superalimento en preparaciones familiares sencillas para potenciar tu energía y salud diaria.',
    };
    return shuffleQuizQuestion(enriched);
  });

  return {
    ...baseQuiz,
    questions: enrichedQuestions,
  };
}

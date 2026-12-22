export interface NutritionGuideChapter {
  id: string;
  title: string;
  subtitle: string;
  estimatedReadMinutes: number;
  category: 'genetica_andina' | 'superalimentos_bolivia' | 'fisiologia_altura' | 'microbioma_ancestral';
  contentMarkdown: string;
  keyTakeaways: string[];
  scientificReferences: string[];
}

export const NUTRITIONAL_GUIDES: NutritionGuideChapter[] = [
  {
    id: 'genetica_adaptacion_hipoxia',
    title: 'Genética Andina y Adaptación a la Hipoxia Barométrica',
    subtitle: 'Mecanismos moleculares de los pueblos quechua y aymara a más de 3.600 metros de altitud',
    estimatedReadMinutes: 6,
    category: 'genetica_andina',
    contentMarkdown: `
### La Fisiología de la Altitud Andina

Vivir en ciudades como La Paz (3.640m), El Alto (4.150m) o Potosí (4.060m) impone un desafío metabólico severo: la presión atmosférica se reduce a casi el 60% de la del nivel del mar. Aunque la fracción de oxígeno en el aire sigue siendo 21%, la **presión parcial de oxígeno inspirado ($PO_2$)** disminuye drásticamente, un estado conocido como **hipoxia hipobárica**.

A lo largo de más de 11.000 años de asentamiento continuo en los Andes bolivianos, las poblaciones originarias desarrollaron una respuesta evolutiva convergente pero distinta a la de los tibetanos o etíopes:
- **Más hemoglobina**: en promedio, las poblaciones andinas tienen más hemoglobina que las tibetanas a la misma altitud. Son dos caminos distintos para transportar suficiente oxígeno.
- **Señales de selección natural**: el gen **EGLN1**, que participa en la detección del oxígeno, muestra señales de selección tanto en poblaciones andinas como tibetanas.

### Qué puede hacer la nutrición

Los granos y leguminosas andinas (**Quinua Real**, **Cañahua**, **Tarwi**) aportan proteína, fibra, magnesio y hierro vegetal. Son buenos alimentos para vivir en la altura, como en cualquier otro lugar.

Lo que **no** está demostrado es que cambien la adaptación genética ni que eviten el mal de altura. El exceso de glóbulos rojos (mal de montaña crónico) requiere atención médica, y en ese caso no conviene tomar hierro sin indicación.
    `,
    keyTakeaways: [
      'Subir de a poco y descansar al llegar es la medida mejor respaldada contra el mal de altura.',
      'Una dieta variada con suficiente hierro ayuda a mantener la hemoglobina normal, pero comer más hierro del necesario no mejora la aclimatación.',
      'Ningún alimento andino ha demostrado prevenir el mal de altura.',
    ],
    scientificReferences: [
      'Bigham, A. et al. (2010). "Identifying signatures of natural selection in Tibetan and Andean populations using dense genome scan data". PLoS Genetics, 6(9), e1001116. https://doi.org/10.1371/journal.pgen.1001116',
      'Beall, C. M. (2007). "Two routes to functional adaptation: Tibetan and Andean high-altitude natives". PNAS, 104(Suppl 1), 8655–8660. https://doi.org/10.1073/pnas.0701985104',
    ],
  },
  {
    id: 'sinergia_hierro_vitamina_c',
    title: 'Sinergia Andina: Hierro de Cañahua + Vitamina C de Tumbo',
    subtitle: 'Cómo aprovechar mejor el hierro vegetal de tu plato',
    estimatedReadMinutes: 4,
    category: 'superalimentos_bolivia',
    contentMarkdown: `
### El Desafío del Hierro en la Altura

A 3.600 metros, la síntesis constante de hemoglobina y mioglobina requiere un suministro diario elevado de hierro. Sin embargo, el hierro no hemo presente en vegetales y granos se encuentra predominantemente en estado férrico ($Fe^{3+}$), el cual es insoluble a pH duodenal y poco asimilable.

### El Catalizador: El Tumbo y las Frutas de Valle

El **Tumbo andino** (*Passiflora tripartita*) contiene unos 160 mg de vitamina C (ácido ascórbico) por 100 g, frente a 92 mg de la naranja en la misma tabla.

Cuando se consume **Cañahua** (10,8 mg de hierro por 100 g de grano seco) en presencia de zumo fresco de tumbo:
1. El ácido ascórbico reduce químicamente el $Fe^{3+}$ a hierro ferroso ($Fe^{2+}$) soluble.
2. Forma un quelato estable que previene la precipitación del hierro por fitatos o taninos.
3. El transportador de metales divalentes 1 (**DMT1**) en el borde en cepillo intestinal capta mejor el hierro en esa forma.

El efecto es claro cuando se mide una sola comida. En una dieta completa, un ensayo encontró que era mucho menor: ayuda, pero no multiplica por tres ni por cinco el hierro que absorbes cada día.
    `,
    keyTakeaways: [
      'Deja el té y el café para otro momento: sus polifenoles reducen la absorción del hierro vegetal.',
      'Acompaña siempre tus granos andinos con frutas locales ácidas: tumbo, naranja o limón criollo.',
      'Si tienes anemia, busca atención médica: la dieta sola puede no ser suficiente.',
    ],
    scientificReferences: [
      'Hurrell, R. & Egli, I. (2010). "Iron bioavailability and dietary reference values". American Journal of Clinical Nutrition, 91(5), 1461S–1467S. https://doi.org/10.3945/ajcn.2010.28674F',
      'Cook, J. D. & Reddy, M. B. (2001). "Effect of ascorbic acid intake on nonheme-iron absorption from a complete diet". American Journal of Clinical Nutrition, 73(1), 93–98. https://doi.org/10.1093/ajcn/73.1.93',
      'Instituto Nacional de Salud del Perú (2023). Tablas peruanas de composición de alimentos (11.ª ed.). https://hdl.handle.net/20.500.14196/1773',
    ],
  },
  {
    id: 'microbioma_chuno_almidon_resistente',
    title: 'El Secreto del Chuño: Almidón Resistente Tipo 3 y Butirato',
    subtitle: 'Una técnica andina de conservación y lo que sabemos de su almidón',
    estimatedReadMinutes: 5,
    category: 'microbioma_ancestral',
    contentMarkdown: `
### La Liofilización Ancestral en el Altiplano

Durante los meses de invierno (junio y julio), las temperaturas nocturnas en la meseta altiplánica descienden a -10°C, seguidas de una radiación solar intensa a mediodía (+18°C). Los antiguos tiwanacotas aprovecharon este diferencial térmico para crear el **Chuño** y la **Tunta**:
1. Congelamiento celular nocturno que desestructura las membranas de la papa nativa.
2. Pisado manual para extraer agua líquida sin romper almidones.
3. Sublimación y deshidratación al sol.

### La Transformación Molecular del Almidón

Este proceso físico induce la **retrogradación de la amilosa**: las cadenas lineales de polímeros de glucosa se reasocian formando cristales apretados e insolubles denominados **Almidón Resistente Tipo 3 (RS3)**.

- **No es atacable por la alfa-amilasa pancreática**: Esa fracción pasa sin digerirse por el intestino delgado. El resto del almidón del chuño sí se digiere y sí eleva la glucosa.
- **Fermentación colónica selectiva**: Al llegar al ciego y colon, es el sustrato predilecto para bacterias anaerobias como *Faecalibacterium prausnitzii* y *Bifidobacterium*, que lo fermentan produciendo **butirato** (ácido graso de cadena corta).
- **Efecto del butirato**: Es el combustible primario de los colonocitos, estimula la síntesis de mucinas y contribuye a la salud del colon.

No encontramos mediciones confiables de cuánto almidón resistente queda en un plato de chuño ya cocido y servido caliente.
    `,
    keyTakeaways: [
      'El chuño es sobre todo una fuente de energía que se conserva durante años.',
      'Al procesarlo se pierde casi toda la vitamina C y parte de los minerales, más en la tunta.',
      'Acompáñalo con proteína y verduras, como en el chairo.',
    ],
    scientificReferences: [
      'Topping, D. L. & Clifton, P. M. (2001). "Short-chain fatty acids and human colonic function: roles of resistant starch and nonstarch polysaccharides". Physiological Reviews, 81(3), 1031–1064. https://doi.org/10.1152/physrev.2001.81.3.1031',
      'Birt, D. F. et al. (2013). "Resistant starch: promise for improving human health". Advances in Nutrition, 4(6), 587–601. https://doi.org/10.3945/an.113.004325',
      'de Haan, S. et al. (2010). "Traditional processing of black and white chuño in the Peruvian Andes: regional variants and effect on the mineral content of native potato cultivars". Economic Botany, 64(3), 217–234. https://doi.org/10.1007/s12231-010-9128-x',
    ],
  },
  {
    id: 'tarwi_sensibilidad_insulina',
    title: 'Tarwi (Lupinus mutabilis): proteína andina y qué se sabe de la glucosa',
    subtitle: 'Mucha proteína, un desamargado indispensable y una evidencia todavía inicial',
    estimatedReadMinutes: 5,
    category: 'superalimentos_bolivia',
    contentMarkdown: `
### El Grano de Oro Proteico de los Valles

El **Tarwi** o Chocho es una de las leguminosas con más proteína que se conocen:
- **Grano seco**: entre 32 y 53 g de proteína por 100 g, similar a la soya.
- **Grano cocido y desamargado, como se come**: 11,6 g por 100 g, porque ha absorbido agua.
- **Grasas**: sobre todo insaturadas (oleico y linoleico).

### Primero, la seguridad

El grano crudo contiene **alcaloides quinolizidínicos**, amargos y tóxicos. Se retiran con cocción y varios días de lavado. Hay intoxicaciones documentadas por lupinos mal desamargados: si sabe amargo, no se come.

### ¿Y la glucosa?

Un ensayo de fase II en personas con diabetes tipo 2 observó menos glucosa después de consumir tarwi cocido o sus alcaloides purificados. La baja de insulina no fue estadísticamente significativa. Es un resultado interesante, pero hacen falta estudios más grandes y largos antes de hablar de un tratamiento.
    `,
    keyTakeaways: [
      'Come siempre tarwi desamargado; crudo es tóxico.',
      'Combinado con maíz, quinua u otros granos, sus aminoácidos se complementan.',
      'Si tienes diabetes, el tarwi puede ser parte de tu dieta, pero no reemplaza tu medicación.',
    ],
    scientificReferences: [
      'Carvajal-Larenas, F. E. et al. (2016). "Lupinus mutabilis: composition, uses, toxicology, and debittering". Critical Reviews in Food Science and Nutrition, 56(9), 1454–1487. https://doi.org/10.1080/10408398.2013.772089',
      'Baldeón, M. E. et al. (2012). "Hypoglycemic effect of cooked Lupinus mutabilis and its purified alkaloids in subjects with type-2 diabetes". Nutrición Hospitalaria, 27(4), 1261–1266. https://doi.org/10.3305/nh.2012.27.4.5761',
      'Chirinos-Arias, M. C. (2015). "Andean lupin (Lupinus mutabilis Sweet) a plant with nutraceutical and medicinal potential". Revista Bio Ciencias, 3(3), 163–172. https://doi.org/10.15741/revbio.03.03.03',
    ],
  },
];

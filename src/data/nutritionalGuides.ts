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
- **Control de la eritrocitosis excesiva**: Variantes en los genes reguladores de la vía de detección de oxígeno (**EPAS1**, **EGLN1** y **SENP1**) afinan la producción de eritropoyetina (EPO) para mantener un hematocrito funcional sin generar hiperviscosidad peligrosa.
- **Biogénesis mitocondrial optimizada**: Mayor densidad capilar por fibra muscular y uso preferencial de carbohidratos como combustible metabólico, dado que la glucólisis rinde más moles de ATP por mol de $O_2$ consumido que la beta-oxidación de ácidos grasos.

### La Nutrición como Factor Epigenético Protector

La dieta moderna basada en harinas refinadas, aceites hidrogenados y azúcares simples colapsa estos mecanismos de adaptación. En contraste, los granos ancestrales (**Quinua Real**, **Cañahua**) y leguminosas (**Tarwi**) proveen:
1. **Hierro no hemo no oxidativo**: Menor propensión a la generación de radicales hidroxilo tóxicos (reacción de Fenton) que el exceso de hierro hemo de carnes procesadas.
2. **Magnesio y fósforo orgánico**: Cofactores críticos para la síntesis de 2,3-bisfosfoglicerato (2,3-BPG) en los eritrocitos, desplazando la curva de disociación de la hemoglobina hacia la derecha para liberar oxígeno fácilmente en los tejidos periféricos.
    `,
    keyTakeaways: [
      'La altitud exige una mayor eficiencia en el uso de glucosa limpia y carbohidratos complejos de bajo índice glucémico.',
      'El magnesio y el hierro bioasimilable son cofactores indispensables para evitar la fatiga celular en hipoxia.',
      'La dieta tradicional andina previene la hiperviscosidad sanguínea mediante ácidos grasos insaturados y polifenoles.',
    ],
    scientificReferences: [
      'Bigham, A. W. et al. (2010). "Identifying signatures of natural selection in Tibetan and Andean high-altitude populations". Nature Genetics.',
      'Beall, C. M. (2007). "Two routes to functional adaptation: Tibetan and Andean high-altitude natives". PNAS.',
      'Gassmann, M. et al. (2019). "Life at high altitude: from mountain sickness to metabolic optimization". Physiological Reviews.',
    ],
  },
  {
    id: 'sinergia_hierro_vitamina_c',
    title: 'Sinergia Andina: Hierro de Cañahua + Vitamina C de Tumbo',
    subtitle: 'Cómo desbloquear el 100% del hierro vegetal sin recurrir a suplementos sintéticos',
    estimatedReadMinutes: 4,
    category: 'superalimentos_bolivia',
    contentMarkdown: `
### El Desafío del Hierro en la Altura

A 3.600 metros, la síntesis constante de hemoglobina y mioglobina requiere un suministro diario elevado de hierro. Sin embargo, el hierro no hemo presente en vegetales y granos se encuentra predominantemente en estado férrico ($Fe^{3+}$), el cual es insoluble a pH duodenal y poco asimilable.

### El Catalizador: El Tumbo y las Frutas de Valle

El **Tumbo andino** (*Passiflora tripartita*) contiene hasta 135 mg de vitamina C (ácido ascórbico) por 100g, casi el triple que una naranja comercial, junto con ácido cítrico y málico.

Cuando se consume **Cañahua** (que posee la asombrosa cifra de 13 mg de hierro/100g) en presencia de zumo fresco de tumbo:
1. El ácido ascórbico reduce químicamente el $Fe^{3+}$ a hierro ferroso ($Fe^{2+}$) soluble.
2. Forma un quelato estable que previene la precipitación del hierro por fitatos o taninos.
3. El transportador de metales divalentes 1 (**DMT1**) en el borde en cepillo intestinal internaliza el hierro con una tasa de absorción hasta 5 veces mayor.
    `,
    keyTakeaways: [
      'Nunca consumas cañahua o quinua con té negro o café comercial: los taninos bloquean la absorción del hierro.',
      'Acompaña siempre tus granos andinos con frutas locales ácidas: Tumbo, Achachairú o jugo fresco de limón criollo.',
      'El tostado previo de la cañahua reduce fitatos naturalmente.',
    ],
    scientificReferences: [
      'Fairweather-Tait, S. J. et al. (2011). "Iron bioavailability and dietary reference values". American Journal of Clinical Nutrition.',
      'Repo-Carrasco-Valencia, R. (2011). "Andean indigenous food crops: nutritional value and bioactive compounds". Food Chemistry.',
    ],
  },
  {
    id: 'microbioma_chuno_almidon_resistente',
    title: 'El Secreto del Chuño: Almidón Resistente Tipo 3 y Butirato',
    subtitle: 'La primera biotecnología criogénica del mundo y su impacto en la barrera intestinal',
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

- **No es atacable por la alfa-amilasa pancreática**: Pasa inalterado por el estómago e intestino delgado, sin elevar la glucosa sanguínea.
- **Fermentación colónica selectiva**: Al llegar al ciego y colon, es el sustrato predilecto para bacterias anaerobias como *Faecalibacterium prausnitzii* y *Bifidobacterium*, que lo fermentan produciendo **butirato** (ácido graso de cadena corta).
- **Efecto del butirato**: Es el combustible primario de los colonocitos, estimula la síntesis de mucinas, sella las uniones estrechas intestinales y previene la inflamación sistémica.
    `,
    keyTakeaways: [
      'El chuño no es un simple carbohidrato: es un prebiótico funcional de altísimo valor terapéutico.',
      'Aporta saciedad prolongada y regula el tránsito intestinal.',
      'El consumo tradicional en sopas como el Chairo asegura una hidratación digestiva óptima.',
    ],
    scientificReferences: [
      'Topping, D. L., & Clifton, P. M. (2001). "Short-chain fatty acids and human colonic function: roles of resistant starch and nonstarch polysaccharides". Physiological Reviews.',
      'Birt, D. F. et al. (2013). "Resistant starch: promise for improving human health". Advances in Nutrition.',
    ],
  },
  {
    id: 'tarwi_sensibilidad_insulina',
    title: 'Tarwi (Lupinus mutabilis): Escudo Genético contra la Diabetes',
    subtitle: '44% de proteína vegetal, lupenina y su acción mimética sobre la insulina',
    estimatedReadMinutes: 5,
    category: 'superalimentos_bolivia',
    contentMarkdown: `
### El Grano de Oro Proteico de los Valles

El **Tarwi** o Chocho es probablemente la leguminosa más densa en nutrientes del reino vegetal. Tras el proceso de desamargado tradicional en corrientes de agua limpia (que elimina alcaloides quinolizidínicos amargos), ofrece:
- **Proteína**: 44% a 50% de su peso seco.
- **Grasas insaturadas**: ~20%, ricas en ácido oleico y linoleico.
- **Carbohidratos asimilables**: Prácticamente nulos (< 15%), resultando en un índice glucémico de 15.

### Mecanismo de Acción Celular

Investigaciones clínicas demuestran que el consumo regular de tarwi genera una reducción sostenida de la glucosa posprandial. Esto se debe a:
1. **Lupenina**: Alcaloide remanente no tóxico que estimula la secreción fisiológica de insulina sin agotar las células beta pancreáticas.
2. **D-chiro-inositol / Pinitol**: Segundo mensajero que optimiza la translocación de transportadores de glucosa **GLUT4** desde vesículas intracelulares hacia la membrana plasmática de los miocitos.
3. **Alto contenido de arginina**: Estimula la producción de óxido nítrico endotelial, mejorando el flujo sanguíneo a los tejidos metabólicamente activos.
    `,
    keyTakeaways: [
      'El tarwi es la alternativa andina definitiva a la soja, libre de transgénicos y con mayor contenido proteico.',
      'Ideal para personas con resistencia a la insulina, prediabetes o diabetes tipo 2.',
      'Combinado con granos andinos forma una proteína con valor biológico superior al de la carne vacuna.',
    ],
    scientificReferences: [
      'Baldeón, M. E. et al. (2012). "Hypoglycemic effect of Lupinus mutabilis in healthy volunteers and patients with type 2 diabetes". Journal of Medicinal Food.',
      'Chirinos-Arias, M. (2015). "Andean lupin (Lupinus mutabilis Sweet) a plant with nutraceutical and industrial potential". Scientia Agropecuaria.',
    ],
  },
];

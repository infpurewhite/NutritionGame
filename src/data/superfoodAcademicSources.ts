import { AcademicSource, ScientificValidation } from '../types/nutrition';

export interface SuperfoodScientificData {
  scientificValidation: ScientificValidation;
  academicSources: AcademicSource[];
}

/**
 * Referencias verificadas. Solo se agrega una entrada si se comprobó que el DOI existe
 * y que su título, revista y año corresponden (Crossref, PubMed o la página del editor).
 * `keyFinding` no debe afirmar más de lo que dice la fuente.
 */
export const REFERENCES = {
  ins2023: {
    title: 'Tablas peruanas de composición de alimentos (11.ª ed.)',
    authors: 'Instituto Nacional de Salud del Perú',
    journal: 'INS, Lima',
    year: 2023,
    doiOrUrl: 'https://hdl.handle.net/20.500.14196/1773',
    keyFinding: 'Valores medidos de composición por 100 g. Es la fuente de los datos nutricionales de este alimento en la aplicación.',
  },
  usda2018: {
    title: 'USDA National Nutrient Database for Standard Reference, Legacy Release',
    authors: 'U.S. Department of Agriculture',
    journal: 'FoodData Central',
    year: 2018,
    doiOrUrl: 'https://fdc.nal.usda.gov/',
    keyFinding: 'Valores de composición por 100 g. Es la fuente de los datos nutricionales de este alimento en la aplicación.',
  },
  nowak2016: {
    title: 'Assessment of the nutritional composition of quinoa (Chenopodium quinoa Willd.)',
    authors: 'Nowak, V., Du, J. & Charrondière, U. R.',
    journal: 'Food Chemistry, 193, 47–54',
    year: 2016,
    doiOrUrl: 'https://doi.org/10.1016/j.foodchem.2015.02.111',
    keyFinding: 'Revisa la composición de la quinua y sitúa las saponinas en las capas externas del grano, que se retiran al pulirlo o lavarlo.',
  },
  repo2010: {
    title: 'Flavonoids and other phenolic compounds in Andean indigenous grains: quinoa (Chenopodium quinoa), kañiwa (Chenopodium pallidicaule) and kiwicha (Amaranthus caudatus)',
    authors: 'Repo-Carrasco-Valencia, R., Hellström, J. K., Pihlava, J.-M. & Mattila, P. H.',
    journal: 'Food Chemistry, 120(1), 128–133',
    year: 2010,
    doiOrUrl: 'https://doi.org/10.1016/j.foodchem.2009.09.087',
    keyFinding: 'Midió entre 36,2 y 144,3 mg de flavonoides por 100 g en quinua y cañahua; en la kiwicha no halló cantidades cuantificables.',
  },
  repo2003: {
    title: 'Nutritional value and use of the Andean crops quinoa (Chenopodium quinoa) and kañiwa (Chenopodium pallidicaule)',
    authors: 'Repo-Carrasco, R., Espinoza, C. & Jacobsen, S.-E.',
    journal: 'Food Reviews International, 19, 179–189',
    year: 2003,
    doiOrUrl: 'https://doi.org/10.1081/FRI-120018884',
    keyFinding: 'Describe el valor nutricional y los usos de la quinua y la cañahua; el ácido linoleico es el principal de su aceite.',
  },
  carvajal2016: {
    title: 'Lupinus mutabilis: composition, uses, toxicology, and debittering',
    authors: 'Carvajal-Larenas, F. E., Linnemann, A. R., Nout, M. J. R., Koziol, M. & van Boekel, M. A. J. S.',
    journal: 'Critical Reviews in Food Science and Nutrition, 56(9), 1454–1487',
    year: 2016,
    doiOrUrl: 'https://doi.org/10.1080/10408398.2013.772089',
    keyFinding: 'Revisión: entre 32,0 y 52,6 g de proteína por 100 g de grano seco, similar a la soya, y alcaloides tóxicos que obligan a desamargarlo.',
  },
  baldeon2012: {
    title: 'Hypoglycemic effect of cooked Lupinus mutabilis and its purified alkaloids in subjects with type-2 diabetes',
    authors: 'Baldeón, M. E., Castro, J., Villacrés, E., Narváez, L. & Fornasini, M.',
    journal: 'Nutrición Hospitalaria, 27(4), 1261–1266',
    year: 2012,
    doiOrUrl: 'https://doi.org/10.3305/nh.2012.27.4.5761',
    keyFinding: 'Ensayo de fase II en personas con diabetes tipo 2: la glucosa bajó tras consumirlo; la baja de insulina no fue estadísticamente significativa. No autoriza a usar el tarwi como tratamiento.',
  },
  dehaan2010: {
    title: 'Traditional processing of black and white chuño in the Peruvian Andes: regional variants and effect on the mineral content of native potato cultivars',
    authors: 'de Haan, S. et al.',
    journal: 'Economic Botany, 64(3), 217–234',
    year: 2010,
    doiOrUrl: 'https://doi.org/10.1007/s12231-010-9128-x',
    keyFinding: 'El chuño tuvo menos zinc, potasio, fósforo y magnesio que la papa sin procesar; las pérdidas fueron mayores en el chuño blanco.',
  },
  simirgiotis2013: {
    title: 'The Passiflora tripartita (banana passion) fruit: a source of bioactive flavonoid C-glycosides isolated by HSCCC and characterized by HPLC–DAD–ESI/MS/MS',
    authors: 'Simirgiotis, M. J. et al.',
    journal: 'Molecules, 18(2), 1672–1692',
    year: 2013,
    doiOrUrl: 'https://doi.org/10.3390/molecules18021672',
    keyFinding: 'Identificó flavonoides en el tumbo y midió su capacidad antioxidante en el laboratorio; la cáscara tuvo más que la pulpa.',
  },
  cook2001: {
    title: 'Effect of ascorbic acid intake on nonheme-iron absorption from a complete diet',
    authors: 'Cook, J. D. & Reddy, M. B.',
    journal: 'American Journal of Clinical Nutrition, 73(1), 93–98',
    year: 2001,
    doiOrUrl: 'https://doi.org/10.1093/ajcn/73.1.93',
    keyFinding: 'En una dieta completa, el efecto de la vitamina C sobre la absorción del hierro vegetal fue mucho menor que el observado en comidas aisladas.',
  },
  gonzales2012: {
    title: 'Ethnobiology and ethnopharmacology of Lepidium meyenii (maca), a plant from the Peruvian highlands',
    authors: 'Gonzales, G. F.',
    journal: 'Evidence-Based Complementary and Alternative Medicine, 2012, 193496',
    year: 2012,
    doiOrUrl: 'https://doi.org/10.1155/2012/193496',
    keyFinding: 'Revisa los usos tradicionales y la investigación sobre la maca, cultivada entre 4.000 y 4.500 metros de altitud.',
  },
  wang2019: {
    title: 'Chemical composition and health effects of maca (Lepidium meyenii)',
    authors: 'Wang, S. & Zhu, F.',
    journal: 'Food Chemistry, 288, 422–443',
    year: 2019,
    doiOrUrl: 'https://doi.org/10.1016/j.foodchem.2019.02.071',
    keyFinding: 'Revisa la composición de la maca y concluye que la evidencia clínica de sus efectos sigue siendo limitada.',
  },
  genta2009: {
    title: 'Yacon syrup: beneficial effects on obesity and insulin resistance in humans',
    authors: 'Genta, S. et al.',
    journal: 'Clinical Nutrition, 28(2), 182–187',
    year: 2009,
    doiOrUrl: 'https://doi.org/10.1016/j.clnu.2009.01.013',
    keyFinding: 'Ensayo de 120 días en mujeres premenopáusicas con obesidad: el jarabe redujo el peso y la insulina en ayunas; la glucosa no cambió. Probó jarabe, no raíz fresca.',
  },
  ikeda2022: {
    title: 'Bibliometric review of achachairu (Garcinia humilis): a promising agent for health and future food applications',
    authors: 'Ikeda et al.',
    journal: 'Brazilian Journal of Food Technology, 25, e2022060',
    year: 2022,
    doiOrUrl: 'https://doi.org/10.1590/1981-6723.06022',
    keyFinding: 'Se consume la pulpa; la semilla y la cáscara se aprovechan poco.',
  },
  he2002: {
    title: 'Extraction and purification of squalene from Amaranthus grain',
    authors: 'He, H.-P., Cai, Y., Sun, M. & Corke, H.',
    journal: 'Journal of Agricultural and Food Chemistry, 50(2), 368–372',
    year: 2002,
    doiOrUrl: 'https://doi.org/10.1021/jf010918p',
    keyFinding: 'Midió 4,2 % de escualeno en el aceite crudo de amaranto (no en el grano entero).',
  },
  rojas2019: {
    title: 'Potential toxicity of the essential oil from Minthostachys mollis: a medicinal plant commonly used in the traditional Andean medicine in Peru',
    authors: 'Rojas-Armas, J. P. et al.',
    journal: 'Journal of Toxicology, 2019, 1987935',
    year: 2019,
    doiOrUrl: 'https://doi.org/10.1155/2019/1987935',
    keyFinding: 'En ratas, el aceite esencial fue tóxico en dosis altas, sobre todo para el hígado. Estudió el aceite concentrado, no la infusión.',
  },
  vuksan2007: {
    title: 'Supplementation of conventional therapy with the novel grain Salba (Salvia hispanica L.) improves major and emerging cardiovascular risk factors in type 2 diabetes: results of a randomized controlled trial',
    authors: 'Vuksan, V. et al.',
    journal: 'Diabetes Care, 30(11), 2804–2810',
    year: 2007,
    doiOrUrl: 'https://doi.org/10.2337/dc07-1144',
    keyFinding: 'Ensayo de 12 semanas con 20 personas con diabetes tipo 2 en tratamiento: 37 g diarios de chía bajaron la presión sistólica y un marcador de inflamación frente al salvado de trigo.',
  },
  bertioli2016: {
    title: 'The genome sequences of Arachis duranensis and Arachis ipaensis, the diploid ancestors of cultivated peanut',
    authors: 'Bertioli, D. J. et al.',
    journal: 'Nature Genetics, 48(4), 438–446',
    year: 2016,
    doiOrUrl: 'https://doi.org/10.1038/ng.3517',
    keyFinding: 'Secuenció a los dos ancestros silvestres del maní cultivado.',
  },
  campos2006: {
    title: 'Antioxidant capacity and secondary metabolites in four species of Andean tuber crops: native potato (Solanum sp.), mashua (Tropaeolum tuberosum Ruiz & Pavón), oca (Oxalis tuberosa Molina) and ulluco (Ullucus tuberosus Caldas)',
    authors: 'Campos, D., Noratto, G., Chirinos, R., Arbizu, C., Roca, W. & Cisneros-Zevallos, L.',
    journal: 'Journal of the Science of Food and Agriculture, 86(10), 1481–1488',
    year: 2006,
    doiOrUrl: 'https://doi.org/10.1002/jsfa.2529',
    keyFinding: 'Comparó en el laboratorio la capacidad antioxidante y los compuestos de papa nativa, mashua, oca y ulluco.',
  },
  raatz2016: {
    title: 'Resistant starch analysis of commonly consumed potatoes: content varies by cooking method and service temperature but not by variety',
    authors: 'Raatz, S. K. et al.',
    journal: 'Food Chemistry, 208, 297–300',
    year: 2016,
    doiOrUrl: 'https://doi.org/10.1016/j.foodchem.2016.03.120',
    keyFinding: 'Las papas frías tuvieron más almidón resistente que las calientes, y las horneadas más que las hervidas.',
  },
  yang2003: {
    title: 'New bioactive polyphenols from Theobroma grandiflorum ("cupuaçu")',
    authors: 'Yang, H. et al.',
    journal: 'Journal of Natural Products, 66(11), 1501–1504',
    year: 2003,
    doiOrUrl: 'https://doi.org/10.1021/np034002j',
    keyFinding: 'Aisló de las semillas las teograndinas I y II y midió su actividad en el laboratorio. No estudió personas ni la pulpa.',
  },
  salehi2018: {
    title: 'Tagetes spp. essential oils and other extracts: chemical characterization and biological activity',
    authors: 'Salehi, B. et al.',
    journal: 'Molecules, 23(11), 2847',
    year: 2018,
    doiOrUrl: 'https://doi.org/10.3390/molecules23112847',
    keyFinding: 'Revisión: el ocimeno y la dihidrotagetona predominan en muchos aceites de huacatay. La mayoría de los estudios es de laboratorio.',
  },
  zuidema2002: {
    title: 'Demography of the Brazil nut tree (Bertholletia excelsa) in the Bolivian Amazon: impact of seed extraction on recruitment and population dynamics',
    authors: 'Zuidema, P. A. & Boot, R. G. A.',
    journal: 'Journal of Tropical Ecology, 18(1), 1–31',
    year: 2002,
    doiOrUrl: 'https://doi.org/10.1017/S0266467402002018',
    keyFinding: 'Estudia cómo influye la recolección de semillas en las poblaciones de castaña de la Amazonia boliviana.',
  },
  silva2017: {
    title: 'Natural variation of selenium in Brazil nuts and soils from the Amazon region',
    authors: 'Silva Junior, E. C. et al.',
    journal: 'Chemosphere, 188, 650–658',
    year: 2017,
    doiOrUrl: 'https://doi.org/10.1016/j.chemosphere.2017.08.158',
    keyFinding: 'Según la región de Brasil, una sola castaña podría aportar entre 11 % y 288 % del requerimiento diario de selenio de un hombre adulto.',
  },
  thomson2008: {
    title: 'Brazil nuts: an effective way to improve selenium status',
    authors: 'Thomson, C. D., Chisholm, A., McLachlan, S. K. & Campbell, J. M.',
    journal: 'American Journal of Clinical Nutrition, 87(2), 379–384',
    year: 2008,
    doiOrUrl: 'https://doi.org/10.1093/ajcn/87.2.379',
    keyFinding: 'Ensayo con 59 adultos en Nueva Zelanda: comer dos castañas al día elevó el selenio en la sangre.',
  },
  larranaga2017: {
    title: 'A Mesoamerican origin of cherimoya (Annona cherimola Mill.): implications for the conservation of plant genetic resources',
    authors: 'Larranaga, N. et al.',
    journal: 'Molecular Ecology, 26, 4116–4130',
    year: 2017,
    doiOrUrl: 'https://doi.org/10.1111/mec.14157',
    keyFinding: 'Con 1.765 muestras de seis países, sitúa el origen de la chirimoya en Mesoamérica y no en los Andes.',
  },
  akter2011: {
    title: 'Nutritional compositions and health promoting phytochemicals of camu-camu (Myrciaria dubia) fruit: a review',
    authors: 'Akter, M. S., Oh, S., Eun, J.-B. & Ahmed, M.',
    journal: 'Food Research International, 44(7), 1728–1732',
    year: 2011,
    doiOrUrl: 'https://doi.org/10.1016/j.foodres.2011.03.045',
    keyFinding: 'Revisión sobre la composición del camu camu, conocido por su contenido excepcional de vitamina C.',
  },
  inoue2008: {
    title: 'Tropical fruit camu-camu (Myrciaria dubia) has anti-oxidative and anti-inflammatory properties',
    authors: 'Inoue, T., Komoda, H., Uchida, T. & Node, K.',
    journal: 'Journal of Cardiology, 52(2), 127–132',
    year: 2008,
    doiOrUrl: 'https://doi.org/10.1016/j.jjcc.2008.06.004',
    keyFinding: 'Ensayo de 7 días con 20 hombres fumadores: el jugo bajó marcadores de oxidación e inflamación. Es un estudio pequeño y corto.',
  },
  caterina1997: {
    title: 'The capsaicin receptor: a heat-activated ion channel in the pain pathway',
    authors: 'Caterina, M. J., Schumacher, M. A., Tominaga, M., Rosen, T. A., Levine, J. D. & Julius, D.',
    journal: 'Nature, 389, 816–824',
    year: 1997,
    doiOrUrl: 'https://doi.org/10.1038/39807',
    keyFinding: 'Identificó el receptor (hoy TRPV1) que responde tanto a la capsaicina como al calor.',
  },
} satisfies Record<string, AcademicSource>;

/** Datos por `ingredient.id`. Una lista vacía significa que no hay fuente verificada, y la interfaz lo dice. */
export const SUPERFOOD_ACADEMIC_DATA: Record<string, SuperfoodScientificData> = {
  quinua_real: {
    scientificValidation: {
      summary: 'Grano rico en proteína con los nueve aminoácidos esenciales, además de fibra, hierro y magnesio. No contiene gluten.',
      laboratoryEvidence: 'Se han medido su composición, sus flavonoides (quercetina y kaempferol) y las saponinas de las capas externas del grano.',
      openQuestions: 'No está demostrado que mejore la oxigenación en la altura. Su hierro es vegetal y se absorbe menos que el de la carne.',
    },
    academicSources: [REFERENCES.nowak2016, REFERENCES.repo2010, REFERENCES.repo2003, REFERENCES.usda2018],
  },
  canahua: {
    scientificValidation: {
      summary: 'Grano con más hierro que la quinua (10,8 mg por 100 g en seco) y muy poca saponina, por lo que casi no requiere lavado.',
      laboratoryEvidence: 'Se han medido su composición y sus flavonoides, sobre todo quercetina e isorhamnetina.',
      openQuestions: 'No encontramos ensayos en personas que prueben que cura o previene la anemia. Tampoco hay un índice glucémico bien establecido.',
    },
    academicSources: [REFERENCES.repo2010, REFERENCES.repo2003, REFERENCES.ins2023],
  },
  tarwi_chocho: {
    scientificValidation: {
      summary: 'Leguminosa muy rica en proteína. Cocida y desamargada tiene 11,6 g por 100 g; en seco, entre 32 y 53 g.',
      laboratoryEvidence: 'Se han medido su composición y sus alcaloides. Un ensayo pequeño observó menos glucosa tras consumirlo en personas con diabetes tipo 2.',
      openQuestions: 'Faltan ensayos largos y con grupo de control. No sustituye el tratamiento de la diabetes, y mal desamargado puede intoxicar.',
    },
    academicSources: [REFERENCES.carvajal2016, REFERENCES.baldeon2012, REFERENCES.ins2023],
  },
  chuno_tunta: {
    scientificValidation: {
      summary: 'Papa deshidratada con heladas y sol. Es una reserva de energía que se conserva durante años.',
      laboratoryEvidence: 'Se compararon los minerales del chuño con los de la papa sin procesar: se pierde una parte, más en el blanco (tunta).',
      openQuestions: 'No está bien establecido cuánto almidón resistente aporta el plato ya cocido ni qué efecto tiene en la microbiota.',
    },
    academicSources: [REFERENCES.dehaan2010, REFERENCES.ins2023],
  },
  tumbo_andino: {
    scientificValidation: {
      summary: 'Fruta ácida con mucha vitamina C (unos 160 mg por 100 g), que ayuda a absorber el hierro vegetal de la misma comida.',
      laboratoryEvidence: 'Se han identificado varios flavonoides y se midió su actividad antioxidante en el laboratorio.',
      openQuestions: 'En una dieta completa el efecto de la vitamina C sobre el hierro es modesto. No hay pruebas de un efecto calmante del fruto.',
    },
    academicSources: [REFERENCES.simirgiotis2013, REFERENCES.cook2001, REFERENCES.ins2023],
  },
  maca_andina: {
    scientificValidation: {
      summary: 'Raíz de altura con almidón, fibra y minerales, que tradicionalmente se seca y se cuece.',
      laboratoryEvidence: 'Se han identificado compuestos propios, como las macamidas y los glucosinolatos.',
      openQuestions: 'La evidencia clínica sobre energía, fertilidad o deseo sexual es limitada. No está probado que ayude contra el mal de altura.',
    },
    academicSources: [REFERENCES.gonzales2012, REFERENCES.wang2019, REFERENCES.ins2023],
  },
  yacon_boliviano: {
    scientificValidation: {
      summary: 'Raíz jugosa cuyo dulzor viene en parte de fructooligosacáridos (FOS), que no digerimos.',
      laboratoryEvidence: 'Un ensayo con jarabe de yacón en mujeres con obesidad observó menor peso e insulina en ayunas.',
      openQuestions: 'Falta confirmarlo en otros grupos y con la raíz fresca. También contiene azúcares simples, así que su efecto en la glucosa no es nulo.',
    },
    academicSources: [REFERENCES.genta2009, REFERENCES.ins2023],
  },
  achachairu: {
    scientificValidation: {
      summary: 'Fruta agridulce del oriente boliviano, de la que se come la pulpa.',
      laboratoryEvidence: 'Se han estudiado en el laboratorio compuestos de la cáscara y de la semilla.',
      openQuestions: 'No hay tablas de composición confiables para la pulpa: los valores que muestra la aplicación son aproximados. Tampoco hay beneficios probados en personas.',
    },
    academicSources: [REFERENCES.ikeda2022],
  },
  amaranto_kiwicha: {
    scientificValidation: {
      summary: 'Grano con buena cantidad de lisina, hierro y calcio en seco. No contiene gluten.',
      laboratoryEvidence: 'Se midió el escualeno del aceite (4,2 % del aceite crudo) y se buscaron flavonoides, sin cantidades cuantificables.',
      openQuestions: 'No está probado que reduzca el colesterol en personas. Los valores nutricionales provienen de otras especies de amaranto.',
    },
    academicSources: [REFERENCES.he2002, REFERENCES.repo2010, REFERENCES.usda2018],
  },
  muna_khoa: {
    scientificValidation: {
      summary: 'Planta aromática usada en infusiones digestivas y para proteger las papas almacenadas.',
      laboratoryEvidence: 'Se probó la toxicidad del aceite esencial en ratas: en dosis altas dañó el hígado.',
      openQuestions: 'No encontramos ensayos que prueben que alivie el mal de altura. El aceite esencial no debe ingerirse.',
    },
    academicSources: [REFERENCES.rojas2019],
  },
  chia_chiquitana: {
    scientificValidation: {
      summary: 'Semilla con mucha fibra soluble y ALA, un omega-3 vegetal.',
      laboratoryEvidence: 'Un ensayo con 20 personas con diabetes tipo 2 observó una presión sistólica más baja tras 12 semanas con 37 g al día.',
      openQuestions: 'Es un estudio pequeño. La chía complementa la dieta, no reemplaza la medicación, y seca puede provocar atragantamiento.',
    },
    academicSources: [REFERENCES.vuksan2007],
  },
  mani_criollo: {
    scientificValidation: {
      summary: 'Leguminosa rica en proteína y grasas insaturadas, de origen sudamericano.',
      laboratoryEvidence: 'Se secuenciaron los genomas de sus dos ancestros silvestres.',
      openQuestions: 'Es un alérgeno importante y, si se guarda con humedad, puede contener aflatoxinas.',
    },
    academicSources: [REFERENCES.bertioli2016, REFERENCES.usda2018],
  },
  papa_huaycha: {
    scientificValidation: {
      summary: 'Papa nativa que aporta almidón, potasio y vitamina C.',
      laboratoryEvidence: 'Se midieron sus antioxidantes en el laboratorio y cómo cambia el almidón resistente al enfriarla.',
      openQuestions: 'La cantidad de antioxidantes varía mucho entre papas nativas. Los valores nutricionales corresponden a papa común cruda.',
    },
    academicSources: [REFERENCES.campos2006, REFERENCES.raatz2016, REFERENCES.usda2018],
  },
  copoazu_amazonico: {
    scientificValidation: {
      summary: 'Fruta amazónica pariente del cacao, de pulpa ácida y aromática.',
      laboratoryEvidence: 'De las semillas se aislaron las teograndinas, con actividad antioxidante en el laboratorio.',
      openQuestions: 'No hay pruebas de un efecto protector en el cerebro. Las fuentes discrepan sobre si sus semillas contienen cafeína.',
    },
    academicSources: [REFERENCES.yang2003],
  },
  wakataya_huacatay: {
    scientificValidation: {
      summary: 'Hierba aromática que da sabor a la llajwa y a muchos guisos.',
      laboratoryEvidence: 'Se ha caracterizado su aceite esencial: predominan el ocimeno y la dihidrotagetona.',
      openQuestions: 'Su uso digestivo es tradicional; faltan estudios en personas.',
    },
    academicSources: [REFERENCES.salehi2018],
  },
  castana_amazonica: {
    scientificValidation: {
      summary: 'Semilla muy rica en grasas insaturadas y, según el suelo, en selenio.',
      laboratoryEvidence: 'En un ensayo, dos castañas al día elevaron el selenio en la sangre. El contenido por castaña cambia muchísimo entre regiones.',
      openQuestions: 'Comer muchas cada día puede causar exceso de selenio. En esta revisión no encontramos mediciones de selenio en castañas de Pando.',
    },
    academicSources: [REFERENCES.silva2017, REFERENCES.thomson2008, REFERENCES.zuidema2002, REFERENCES.ins2023],
  },
  chirimoya_valle: {
    scientificValidation: {
      summary: 'Fruta cremosa con fibra, potasio y vitamina C.',
      laboratoryEvidence: 'Un estudio genético situó su origen en Mesoamérica.',
      openQuestions: 'No está probado que por sí sola baje la presión arterial. Sus semillas son tóxicas.',
    },
    academicSources: [REFERENCES.larranaga2017, REFERENCES.usda2018],
  },
  camu_camu_boliviano: {
    scientificValidation: {
      summary: 'Fruta con muchísima vitamina C: 2.780 mg por 100 g en la tabla peruana.',
      laboratoryEvidence: 'Un ensayo de 7 días con 20 fumadores observó menos marcadores de oxidación e inflamación.',
      openQuestions: 'Falta repetirlo en estudios más grandes. Más vitamina C de la necesaria no refuerza las defensas.',
    },
    academicSources: [REFERENCES.inoue2008, REFERENCES.akter2011, REFERENCES.ins2023],
  },
  oca_andina: {
    scientificValidation: {
      summary: 'Tubérculo ácido que se endulza al dejarlo al sol. Aporta almidón y vitamina C.',
      laboratoryEvidence: 'Se compararon sus antioxidantes con los de otros tubérculos andinos.',
      openQuestions: 'Los datos sobre cuánto bajan los oxalatos con el sol no son concluyentes. Conviene moderarla si hay cálculos renales.',
    },
    academicSources: [REFERENCES.campos2006, REFERENCES.ins2023],
  },
  aji_nativo_padilla: {
    scientificValidation: {
      summary: 'Ají chuquisaqueño cuyo picante proviene de la capsaicina.',
      laboratoryEvidence: 'La capsaicina activa el receptor TRPV1, el mismo que detecta el calor.',
      openQuestions: 'No está demostrado que comer ají mejore la circulación o ayude a bajar de peso de forma importante.',
    },
    academicSources: [REFERENCES.caterina1997],
  },
  koa_silvestre: {
    scientificValidation: {
      summary: 'Planta aromática de uso ritual. El nombre "koa" se aplica a especies distintas según la región.',
      laboratoryEvidence: 'No encontramos estudios confiables sobre su composición como alimento.',
      openQuestions: 'No se ha demostrado su seguridad ni su efecto al beberla. Los valores nutricionales de la aplicación no tienen fuente verificada.',
    },
    academicSources: [],
  },
};

export function getAcademicDataForSuperfood(ingredientId: string): SuperfoodScientificData | undefined {
  return SUPERFOOD_ACADEMIC_DATA[ingredientId];
}

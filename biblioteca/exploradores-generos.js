/* Exploradores: géneros discursivos. Material original de lectura, primer ciclo.
   Mantiene las seis líneas temáticas y los cuatro niveles de la biblioteca. */
(() => {
"use strict";
const editions = [
 {
  "slug": "notas",
  "title": "Notas para el cole",
  "genre": "Notas y avisos",
  "level": 1,
  "theme": "Así vivimos",
  "color": "#37675d",
  "tile": 0,
  "p": [
   [
    "Para mamá",
    "Mamá:\nTengo mi mapa.\nUn beso,\nLía."
   ],
   [
    "Para Dani",
    "Dani:\nToma mi lápiz.\nMila."
   ],
   [
    "Aviso",
    "El patio está mojado."
   ],
   [
    "Para papá",
    "Papá:\nMi bata está en la mesa.\nAna."
   ],
   [
    "Recado",
    "Pon el pan en la bolsa."
   ],
   [
    "Para Omar",
    "Omar:\nTe espero en el aula.\nSara."
   ],
   [
    "Nota para Lía",
    "Lía:\nTu libro está en la mesa.\nUn beso,\nMamá."
   ]
  ],
  "q": [
   [
    "¿Quién recibe la última nota?",
    "Lía",
    "Omar",
    "Mila"
   ],
   [
    "¿Dónde está el libro?",
    "En la mesa",
    "En el patio",
    "En la bolsa"
   ],
   [
    "¿Para qué sirve un aviso?",
    "Para informar",
    "Para contar un cuento",
    "Para cantar"
   ]
  ],
  "clue": [
   7,
   "¿Dónde está el libro?",
   "en la mesa"
  ],
  "seq": [
   [
    7,
    "Lía:"
   ],
   [
    7,
    "Tu libro está en la mesa."
   ],
   [
    7,
    "Un beso,"
   ],
   [
    7,
    "Mamá."
   ]
  ],
  "labels": [
   "Destinataria",
   "Mensaje",
   "Despedida",
   "Firma"
  ],
  "dict": [
   4,
   "mesa"
  ],
  "voc": [
   [
    "aviso",
    3,
    "Mensaje breve que informa de algo."
   ],
   [
    "recado",
    5,
    "Mensaje o encargo breve."
   ]
  ],
  "phon": [
   [
    "count",
    "mesa",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "mapa",
    "mesa",
    [
     "mesa",
     "pan",
     "Dani"
    ]
   ],
   [
    "order",
    "bata",
    [
     "ba",
     "ta"
    ],
    [
     "ta",
     "ba"
    ]
   ]
  ]
 },
 {
  "slug": "gofio",
  "title": "Bolitas de gofio",
  "genre": "Receta",
  "level": 2,
  "theme": "Nuestras costumbres",
  "color": "#a16637",
  "tile": 1,
  "p": [
   [
    "Ingredientes",
    "Tres cucharadas de gofio.\nAgua, poco a poco.\nUn poco de sal, si quieres."
   ],
   [
    "Utensilios",
    "Un cuenco.\nUna cuchara.\nUn plato."
   ],
   [
    "1. Prepara",
    "Lávate las manos.\nPon el gofio en el cuenco."
   ],
   [
    "2. Mezcla",
    "Añade agua poco a poco.\nMezcla con la cuchara."
   ],
   [
    "3. Amasa",
    "Amasa con las manos hasta que la masa se pueda moldear."
   ],
   [
    "4. Sirve",
    "Haz bolitas y ponlas en el plato."
   ],
   [
    "¡A merendar!",
    "Comparte las bolitas de gofio.\nRecoge y limpia la mesa."
   ]
  ],
  "q": [
   [
    "¿Qué lista contiene los alimentos?",
    "Ingredientes",
    "Utensilios",
    "Despedida"
   ],
   [
    "¿Qué añades poco a poco?",
    "Agua",
    "Piedras",
    "Papel"
   ],
   [
    "¿Qué haces antes de servir?",
    "Amasar",
    "Limpiar el plato",
    "Guardar el cuenco"
   ]
  ],
  "clue": [
   4,
   "¿Qué añades poco a poco?",
   "agua"
  ],
  "seq": [
   [
    3,
    "Pon el gofio en el cuenco."
   ],
   [
    4,
    "Añade agua y mezcla."
   ],
   [
    5,
    "Amasa con las manos."
   ],
   [
    6,
    "Haz bolitas y ponlas en el plato."
   ]
  ],
  "labels": [
   "Paso 1",
   "Paso 2",
   "Paso 3",
   "Paso 4"
  ],
  "dict": [
   3,
   "gofio"
  ],
  "voc": [
   [
    "cuenco",
    2,
    "Recipiente hondo para mezclar."
   ],
   [
    "moldear",
    5,
    "Dar forma a algo."
   ]
  ],
  "phon": [
   [
    "count",
    "gofio",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "masa",
    "mezcla",
    [
     "mezcla",
     "plato",
     "agua"
    ]
   ],
   [
    "order",
    "bolita",
    [
     "bo",
     "li",
     "ta"
    ],
    [
     "ta",
     "bo",
     "li"
    ]
   ]
  ]
 },
 {
  "slug": "teje",
  "title": "Jugamos al teje",
  "genre": "Instrucciones de juego",
  "level": 2,
  "theme": "Nuestras costumbres",
  "color": "#2d627c",
  "tile": 2,
  "p": [
   [
    "Materiales",
    "Una tiza.\nUna piedra plana.\nUn suelo seguro."
   ],
   [
    "1. Dibuja",
    "Dibuja los cuadros del teje en el suelo."
   ],
   [
    "2. Lanza",
    "Lanza la piedra al primer cuadro."
   ],
   [
    "3. Salta",
    "Salta por los cuadros a la pata coja. No pises las rayas ni el cuadro con la piedra."
   ],
   [
    "4. Regresa",
    "Vuelve, recoge la piedra y sal del teje."
   ],
   [
    "Regla del juego",
    "Si pisas una raya, deja jugar a otra persona."
   ],
   [
    "Siguiente turno",
    "Cuando te toque de nuevo, lanza la piedra al cuadro siguiente.\n¡Respeta los turnos!"
   ]
  ],
  "q": [
   [
    "¿Con qué dibujas los cuadros?",
    "Con tiza",
    "Con una cuerda",
    "Con arena"
   ],
   [
    "¿Qué no debes pisar?",
    "Las rayas",
    "El suelo",
    "La piedra del mar"
   ],
   [
    "¿Para qué sirven estas instrucciones?",
    "Para aprender el juego",
    "Para conocer un poema",
    "Para comprar fruta"
   ]
  ],
  "clue": [
   4,
   "¿Cómo saltas?",
   "a la pata coja"
  ],
  "seq": [
   [
    2,
    "Dibuja los cuadros."
   ],
   [
    3,
    "Lanza la piedra."
   ],
   [
    4,
    "Salta por los cuadros."
   ],
   [
    5,
    "Regresa y recoge la piedra."
   ]
  ],
  "labels": [
   "Paso 1",
   "Paso 2",
   "Paso 3",
   "Paso 4"
  ],
  "dict": [
   1,
   "tiza"
  ],
  "voc": [
   [
    "turno",
    7,
    "Momento en que le toca jugar a alguien."
   ],
   [
    "raya",
    6,
    "Línea trazada en una superficie."
   ]
  ],
  "phon": [
   [
    "count",
    "piedra",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "tiza",
    "turno",
    [
     "turno",
     "piedra",
     "suelo"
    ]
   ],
   [
    "order",
    "cuadro",
    [
     "cua",
     "dro"
    ],
    [
     "dro",
     "cua"
    ]
   ]
  ]
 },
 {
  "slug": "teide-versos",
  "title": "Mi Teide",
  "genre": "Poemas",
  "level": 1,
  "theme": "Descubrimos nuestra tierra",
  "color": "#8c634b",
  "tile": 3,
  "p": [
   [
    "El monte",
    "El Teide alto,\nel Teide hermoso.\nMira a la nube,\nparece un oso."
   ],
   [
    "El sol",
    "Sale el sol.\nBrilla el mar.\nEl Teide mira\nsin hablar."
   ],
   [
    "Pinos",
    "Pino, pinito,\nverde y bonito."
   ],
   [
    "Nubes",
    "Nube de lana,\nnube temprana."
   ],
   [
    "La cima",
    "Sube, sube,\nmi mirada.\nLa cima está\niluminada."
   ],
   [
    "La isla",
    "La isla canta,\nel mar la abraza.\nEl viento pasa,\nel pino danza."
   ],
   [
    "Mi tierra",
    "Teide de mi tierra,\npiedra y luz.\nMiro al cielo,\ny allí estás tú."
   ]
  ],
  "q": [
   [
    "¿Qué palabra rima con «hermoso»?",
    "Oso",
    "Mar",
    "Pino"
   ],
   [
    "¿Qué aparece en el poema de los pinos?",
    "Un pino verde",
    "Un coche rojo",
    "Una casa azul"
   ],
   [
    "¿Cómo se llaman las líneas de un poema?",
    "Versos",
    "Ingredientes",
    "Titulares"
   ]
  ],
  "clue": [
   3,
   "¿De qué color es el pino?",
   "verde"
  ],
  "seq": [
   [
    1,
    "hermoso — oso"
   ],
   [
    2,
    "mar — hablar"
   ],
   [
    3,
    "pinito — bonito"
   ],
   [
    4,
    "lana — temprana"
   ]
  ],
  "labels": [
   "El monte",
   "El sol",
   "Pinos",
   "Nubes"
  ],
  "dict": [
   3,
   "pino"
  ],
  "voc": [
   [
    "cima",
    5,
    "Parte más alta de una montaña."
   ],
   [
    "danza",
    6,
    "Baile o movimiento con ritmo."
   ]
  ],
  "phon": [
   [
    "count",
    "pino",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "nube",
    "nada",
    [
     "nada",
     "sol",
     "mar"
    ]
   ],
   [
    "order",
    "tierra",
    [
     "tie",
     "rra"
    ],
    [
     "rra",
     "tie"
    ]
   ]
  ]
 },
 {
  "slug": "postal-graciosa",
  "title": "Postales de La Graciosa",
  "genre": "Postales",
  "level": 2,
  "theme": "De isla en isla",
  "color": "#317f94",
  "tile": 4,
  "p": [
   [
    "Para Ana",
    "Querida Ana:\nEstoy en La Graciosa.\nVeo un mar azul.\nUn abrazo,\nMila."
   ],
   [
    "Para el abuelo",
    "Hola, abuelo:\nLas calles de Caleta de Sebo son de arena.\n¡Me acuerdo de ti!\nLeo."
   ],
   [
    "Para Sara",
    "Hola, Sara:\nHoy he visto barcos en el puerto.\nNos vemos pronto.\nDani."
   ],
   [
    "Para la clase",
    "Querida clase:\nEn La Graciosa hay casas blancas.\nOs mando un saludo.\nLía."
   ],
   [
    "Para mamá",
    "Mamá:\nPaseo junto al mar y guardo un dibujo para ti.\nUn beso,\nOmar."
   ],
   [
    "Para un amigo",
    "Querido amigo:\nEspero que algún día podamos viajar juntos.\nUn abrazo,\nNira."
   ],
   [
    "Dirección",
    "Para Ana.\nCEIP Camino Largo.\nLa Laguna, Tenerife.\nPostal de ejemplo."
   ]
  ],
  "q": [
   [
    "¿Desde qué isla escribe Mila?",
    "La Graciosa",
    "La Palma",
    "El Hierro"
   ],
   [
    "¿Cómo son las calles que describe Leo?",
    "De arena",
    "De hielo",
    "De madera"
   ],
   [
    "¿Qué parte ayuda a saber adónde enviar la postal?",
    "La dirección",
    "El saludo",
    "La ilustración"
   ]
  ],
  "clue": [
   2,
   "¿Cómo son las calles de Caleta de Sebo?",
   "de arena"
  ],
  "seq": [
   [
    1,
    "Querida Ana:"
   ],
   [
    1,
    "Estoy en La Graciosa. Veo un mar azul."
   ],
   [
    1,
    "Un abrazo,"
   ],
   [
    1,
    "Mila."
   ]
  ],
  "labels": [
   "Saludo",
   "Mensaje",
   "Despedida",
   "Firma"
  ],
  "dict": [
   2,
   "arena"
  ],
  "voc": [
   [
    "puerto",
    3,
    "Lugar preparado para que lleguen y salgan barcos."
   ],
   [
    "postal",
    7,
    "Tarjeta para enviar un mensaje breve."
   ]
  ],
  "phon": [
   [
    "count",
    "arena",
    3,
    [
     2,
     3,
     4
    ]
   ],
   [
    "initial",
    "barcos",
    "blancas",
    [
     "blancas",
     "arena",
     "mar"
    ]
   ],
   [
    "order",
    "abrazo",
    [
     "a",
     "bra",
     "zo"
    ],
    [
     "zo",
     "a",
     "bra"
    ]
   ]
  ]
 },
 {
  "slug": "patio-opinion",
  "title": "Un patio sin basura",
  "genre": "Opinión razonada",
  "level": 4,
  "theme": "Así vivimos",
  "color": "#477c4c",
  "tile": 5,
  "p": [
   [
    "Nuestra opinión",
    "Creemos que el patio del colegio debe estar limpio y ser agradable para todas las personas."
   ],
   [
    "Primera razón",
    "Si no tiramos envoltorios al suelo, evitamos que el viento los lleve al jardín o a la calle."
   ],
   [
    "Segunda razón",
    "Las papeleras accesibles ayudan a que todo el alumnado pueda depositar sus residuos."
   ],
   [
    "Otra propuesta",
    "Podemos llevar la merienda en recipientes reutilizables para generar menos residuos."
   ],
   [
    "Otra opinión",
    "Una compañera cree que hacen falta más papeleras. Es una idea que podemos estudiar juntos."
   ],
   [
    "Nuestro acuerdo",
    "Proponemos probar las dos medidas y observar si el patio está más limpio durante una semana."
   ],
   [
    "Conclusión",
    "Cuidar el patio es una responsabilidad compartida. Por eso pedimos que cada persona colabore."
   ]
  ],
  "q": [
   [
    "¿Qué opinión defiende el texto?",
    "Que el patio esté limpio",
    "Que no haya recreo",
    "Que nadie use papeleras"
   ],
   [
    "¿Cuál es una razón a favor?",
    "El viento puede llevarse los residuos",
    "La merienda siempre es fruta",
    "El patio es grande"
   ],
   [
    "¿Qué propuesta permite producir menos residuos?",
    "Llevar recipientes reutilizables",
    "Comprar más envoltorios",
    "Cerrar el jardín"
   ]
  ],
  "clue": [
   4,
   "¿Qué recipientes propone usar el texto?",
   "recipientes reutilizables"
  ],
  "seq": [
   [
    1,
    "El patio debe estar limpio."
   ],
   [
    2,
    "El viento puede arrastrar los residuos."
   ],
   [
    4,
    "Llevar recipientes reutilizables."
   ],
   [
    7,
    "Todas las personas pueden colaborar."
   ]
  ],
  "labels": [
   "Opinión",
   "Razón",
   "Propuesta",
   "Conclusión"
  ],
  "dict": [
   2,
   "envoltorios"
  ],
  "voc": [
   [
    "residuos",
    3,
    "Materiales u objetos que se desechan."
   ],
   [
    "reutilizables",
    4,
    "Que se pueden volver a usar."
   ]
  ],
  "phon": [
   [
    "count",
    "patio",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "jardín",
    "juntos",
    [
     "juntos",
     "patio",
     "suelo"
    ]
   ],
   [
    "order",
    "papelera",
    [
     "pa",
     "pe",
     "le",
     "ra"
    ],
    [
     "le",
     "ra",
     "pa",
     "pe"
    ]
   ]
  ]
 },
 {
  "slug": "entrevista-cielo",
  "title": "Preguntas bajo las estrellas",
  "genre": "Entrevista",
  "level": 4,
  "theme": "Canarias investiga",
  "color": "#534d85",
  "tile": 6,
  "p": [
   [
    "Entrevista de ejemplo",
    "Entrevistamos a Elena, una astrónoma ficticia, para conocer su profesión.\nPreguntas y respuestas."
   ],
   [
    "¿Qué estudias?",
    "—Estudio las estrellas y otros astros. Intento comprender cómo son y cómo cambian."
   ],
   [
    "¿Dónde trabajas?",
    "—Trabajo en un observatorio, un lugar preparado para observar el cielo."
   ],
   [
    "¿Qué instrumento usas?",
    "—Utilizo telescopios. Nos ayudan a captar luz de objetos muy lejanos."
   ],
   [
    "¿Por qué cuidas el cielo?",
    "—Porque demasiada luz artificial dificulta ver las estrellas y estudiar el universo."
   ],
   [
    "¿Qué consejo nos das?",
    "—Mirad el cielo con una persona adulta, desde un lugar seguro y sin encender luces innecesarias."
   ],
   [
    "Gracias por responder",
    "—Gracias, Elena. Hemos aprendido mucho.\n—Gracias por sus preguntas."
   ]
  ],
  "q": [
   [
    "¿Qué profesión tiene Elena en esta entrevista?",
    "Astrónoma",
    "Alfarera",
    "Conductora"
   ],
   [
    "¿Qué instrumento permite observar objetos lejanos?",
    "Telescopio",
    "Regadera",
    "Brújula"
   ],
   [
    "¿Qué distingue a una entrevista?",
    "Preguntas y respuestas",
    "Ingredientes y pasos",
    "Versos con rima"
   ]
  ],
  "clue": [
   4,
   "¿Qué instrumento usa Elena?",
   "telescopios"
  ],
  "seq": [
   [
    2,
    "Estudio las estrellas y otros astros."
   ],
   [
    3,
    "Trabajo en un observatorio."
   ],
   [
    4,
    "Utilizo telescopios."
   ],
   [
    5,
    "Demasiada luz dificulta ver las estrellas."
   ]
  ],
  "labels": [
   "¿Qué estudias?",
   "¿Dónde trabajas?",
   "¿Qué usas?",
   "¿Por qué cuidas el cielo?"
  ],
  "dict": [
   4,
   "telescopios"
  ],
  "voc": [
   [
    "observatorio",
    3,
    "Lugar equipado para observar y estudiar el cielo."
   ],
   [
    "astros",
    2,
    "Cuerpos celestes, como estrellas y planetas."
   ]
  ],
  "phon": [
   [
    "count",
    "cielo",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "luz",
    "lejanos",
    [
     "lejanos",
     "cielo",
     "estrellas"
    ]
   ],
   [
    "order",
    "estrella",
    [
     "es",
     "tre",
     "lla"
    ],
    [
     "lla",
     "es",
     "tre"
    ]
   ]
  ]
 },
 {
  "slug": "lagarto-ficha",
  "title": "El lagarto tizón",
  "genre": "Descripción y ficha",
  "level": 1,
  "theme": "Descubrimos nuestra tierra",
  "color": "#587545",
  "tile": 7,
  "p": [
   [
    "Nombre",
    "Lagarto tizón."
   ],
   [
    "Su cuerpo",
    "Tiene cuatro patas.\nTiene escamas."
   ],
   [
    "Su cola",
    "Su cola es larga."
   ],
   [
    "Color",
    "Algunos tienen manchas azules."
   ],
   [
    "Lugar",
    "Vive en Tenerife y La Palma."
   ],
   [
    "Al sol",
    "Le gusta el sol."
   ],
   [
    "Ficha",
    "Animal: lagarto tizón.\nPatas: cuatro.\nCola: larga.\nPiel: escamas."
   ]
  ],
  "q": [
   [
    "¿Cuántas patas tiene?",
    "Cuatro",
    "Dos",
    "Seis"
   ],
   [
    "¿Cómo es su cola?",
    "Larga",
    "Corta",
    "Redonda"
   ],
   [
    "¿Qué describe una ficha de animal?",
    "Sus características",
    "Cómo hacer una receta",
    "Una carta"
   ]
  ],
  "clue": [
   3,
   "¿Cómo es su cola?",
   "larga"
  ],
  "seq": [
   [
    1,
    "Lagarto tizón."
   ],
   [
    2,
    "Cuatro patas y escamas."
   ],
   [
    3,
    "Cola larga."
   ],
   [
    5,
    "Tenerife y La Palma."
   ]
  ],
  "labels": [
   "Nombre",
   "Cuerpo",
   "Cola",
   "Lugar"
  ],
  "dict": [
   6,
   "sol"
  ],
  "voc": [
   [
    "escamas",
    2,
    "Pequeñas placas que cubren la piel de algunos animales."
   ],
   [
    "cola",
    3,
    "Parte del cuerpo que sale por detrás."
   ]
  ],
  "phon": [
   [
    "count",
    "cola",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "patas",
    "piel",
    [
     "piel",
     "cola",
     "sol"
    ]
   ],
   [
    "order",
    "largo",
    [
     "lar",
     "go"
    ],
    [
     "go",
     "lar"
    ]
   ]
  ]
 },
 {
  "slug": "noticia-musicos",
  "title": "Los músicos llenan la plaza",
  "genre": "Noticia escolar",
  "level": 3,
  "theme": "Nuestra gente",
  "color": "#af6a37",
  "tile": 8,
  "p": [
   [
    "Noticia de ejemplo",
    "Periódico escolar · situación imaginada.\nLos músicos llenan la plaza."
   ],
   [
    "Titular",
    "Un grupo de músicos lleva canciones canarias a la plaza de Tegueste."
   ],
   [
    "Entrada",
    "El domingo, un grupo de músicos ofreció una actuación en la plaza. Las familias escucharon canciones tradicionales."
   ],
   [
    "¿Qué ocurrió?",
    "Los músicos tocaron timples y guitarras. Algunas personas cantaron y otras dieron palmas."
   ],
   [
    "¿Quién participó?",
    "Participaron el grupo de músicos y las familias que acudieron a la plaza."
   ],
   [
    "¿Dónde y cuándo?",
    "La actuación se celebró el domingo en Tegueste, Tenerife."
   ],
   [
    "Pie de foto",
    "Un grupo interpreta música tradicional durante una fiesta popular. Ilustración de una noticia modelo."
   ]
  ],
  "q": [
   [
    "¿Qué ocurrió en esta noticia modelo?",
    "Una actuación musical",
    "Un partido de fútbol",
    "Un experimento"
   ],
   [
    "¿Dónde sucedió?",
    "En Tegueste",
    "En el Teide",
    "En La Graciosa"
   ],
   [
    "¿Cómo se llama el texto que anuncia la noticia?",
    "Titular",
    "Despedida",
    "Ingrediente"
   ]
  ],
  "clue": [
   6,
   "¿Qué día se celebró la actuación?",
   "domingo"
  ],
  "seq": [
   [
    2,
    "Un grupo de músicos lleva canciones canarias a la plaza."
   ],
   [
    3,
    "El domingo, un grupo ofreció una actuación."
   ],
   [
    4,
    "Tocaron timples y guitarras."
   ],
   [
    7,
    "Un grupo interpreta música tradicional."
   ]
  ],
  "labels": [
   "Titular",
   "Entrada",
   "Cuerpo",
   "Pie de foto"
  ],
  "dict": [
   4,
   "timples"
  ],
  "voc": [
   [
    "titular",
    2,
    "Frase que presenta de qué trata una noticia."
   ],
   [
    "actuación",
    3,
    "Presentación de artistas ante el público."
   ]
  ],
  "phon": [
   [
    "count",
    "timple",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "grupo",
    "guitarras",
    [
     "guitarras",
     "plaza",
     "familias"
    ]
   ],
   [
    "order",
    "música",
    [
     "mú",
     "si",
     "ca"
    ],
    [
     "ca",
     "mú",
     "si"
    ]
   ]
  ]
 },
 {
  "slug": "prueba-iman",
  "title": "Un imán en la mesa",
  "genre": "Protocolo de experimento",
  "level": 3,
  "theme": "Canarias investiga",
  "color": "#426eaa",
  "tile": 9,
  "p": [
   [
    "Pregunta",
    "¿Qué objetos atrae un imán?"
   ],
   [
    "Materiales",
    "Un imán.\nUn clip de acero.\nUn lápiz de madera.\nUn trozo de papel."
   ],
   [
    "Predicción",
    "Antes de empezar, señala qué objeto crees que atraerá el imán."
   ],
   [
    "1. Prueba",
    "Acerca el imán al clip. Observa si se mueve o se pega."
   ],
   [
    "2. Compara",
    "Acerca el imán al lápiz y al papel. Observa qué sucede."
   ],
   [
    "Resultados",
    "Clip de acero | Atraído.\nLápiz de madera | No atraído.\nPapel | No atraído."
   ],
   [
    "Conclusión",
    "El imán atrae el clip de acero, pero no atrae la madera ni el papel. No todos los materiales reaccionan igual."
   ]
  ],
  "q": [
   [
    "¿Qué objeto atrae el imán?",
    "El clip de acero",
    "El lápiz de madera",
    "El papel"
   ],
   [
    "¿Qué haces antes de comprobar los resultados?",
    "Una predicción",
    "Una despedida",
    "Un dibujo del mar"
   ],
   [
    "¿Dónde lees lo que ha ocurrido?",
    "En los resultados",
    "En el título",
    "En la lista de materiales"
   ]
  ],
  "clue": [
   6,
   "¿Qué material del clip es atraído?",
   "acero"
  ],
  "seq": [
   [
    2,
    "Imán, clip, lápiz y papel."
   ],
   [
    4,
    "Acerca el imán a los objetos."
   ],
   [
    6,
    "Clip de acero: atraído."
   ],
   [
    7,
    "El imán no atrae todos los materiales."
   ]
  ],
  "labels": [
   "Materiales",
   "Prueba",
   "Resultados",
   "Conclusión"
  ],
  "dict": [
   4,
   "imán"
  ],
  "voc": [
   [
    "predicción",
    3,
    "Idea sobre lo que creemos que ocurrirá."
   ],
   [
    "atraído",
    6,
    "Llevado hacia otro objeto por una fuerza."
   ]
  ],
  "phon": [
   [
    "count",
    "imán",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "papel",
    "predicción",
    [
     "predicción",
     "imán",
     "clip"
    ]
   ],
   [
    "order",
    "madera",
    [
     "ma",
     "de",
     "ra"
    ],
    [
     "ra",
     "ma",
     "de"
    ]
   ]
  ]
 },
 {
  "slug": "teatro",
  "title": "Se abre el telón",
  "genre": "Texto teatral",
  "level": 3,
  "theme": "Nuestra gente",
  "color": "#914866",
  "tile": 10,
  "p": [
   [
    "Personajes",
    "Lía: quiere actuar.\nLeo: ayuda a preparar la obra.\nMaestra: organiza el ensayo."
   ],
   [
    "Escena 1",
    "(Lía mira el escenario.)\nLÍA: Tengo un poco de miedo.\nLEO: Podemos ensayar juntos."
   ],
   [
    "Escena 1",
    "MAESTRA: Cada persona saldrá cuando le toque.\nLÍA: ¿Y si olvido mis palabras?"
   ],
   [
    "Escena 2",
    "(Leo abre un cuaderno.)\nLEO: Yo te recordaré tu frase.\nLÍA: ¡Gracias!"
   ],
   [
    "Escena 2",
    "MAESTRA: Escuchen a sus compañeros.\nLEO: Ya estamos preparados."
   ],
   [
    "Escena 3",
    "(Se abre el telón.)\nLÍA: ¡Bienvenidas y bienvenidos!\nLEO: Comienza nuestra obra."
   ],
   [
    "Escena 3",
    "(El público aplaude.)\nLÍA: ¡Lo conseguimos!\nMAESTRA: ¡Buen trabajo, equipo!"
   ]
  ],
  "q": [
   [
    "¿Qué personaje tiene miedo al principio?",
    "Lía",
    "Leo",
    "El público"
   ],
   [
    "¿Qué indican las frases entre paréntesis?",
    "Acciones de los personajes",
    "Los ingredientes",
    "El nombre del periódico"
   ],
   [
    "¿Qué sucede al final?",
    "El público aplaude",
    "El telón se rompe",
    "Se cancela la obra"
   ]
  ],
  "clue": [
   7,
   "¿Qué hace el público?",
   "aplaude"
  ],
  "seq": [
   [
    1,
    "Lía, Leo y maestra."
   ],
   [
    2,
    "LÍA: Tengo un poco de miedo."
   ],
   [
    4,
    "LEO: Yo te recordaré tu frase."
   ],
   [
    7,
    "(El público aplaude.)"
   ]
  ],
  "labels": [
   "Personajes",
   "Comienzo",
   "Ayuda",
   "Final"
  ],
  "dict": [
   6,
   "telón"
  ],
  "voc": [
   [
    "ensayo",
    1,
    "Práctica que se hace antes de una actuación."
   ],
   [
    "telón",
    6,
    "Cortina que separa el escenario del público."
   ]
  ],
  "phon": [
   [
    "count",
    "telón",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "miedo",
    "maestra",
    [
     "maestra",
     "Leo",
     "telón"
    ]
   ],
   [
    "order",
    "escena",
    [
     "es",
     "ce",
     "na"
    ],
    [
     "na",
     "es",
     "ce"
    ]
   ]
  ]
 },
 {
  "slug": "horario",
  "title": "La guagua de nuestro paseo",
  "genre": "Horario y texto discontinuo",
  "level": 4,
  "theme": "De isla en isla",
  "color": "#375d7f",
  "tile": 11,
  "p": [
   [
    "Aviso importante",
    "Horario inventado para practicar la lectura.\nNo corresponde a un servicio real."
   ],
   [
    "Paradas del paseo",
    "1 | Colegio\n2 | Plaza\n3 | Museo\n4 | Parque"
   ],
   [
    "Horario: ida",
    "PARADA | HORA\nColegio | 09:00\nPlaza | 09:15\nMuseo | 09:30\nParque | 09:45"
   ],
   [
    "Horario: vuelta",
    "PARADA | HORA\nParque | 12:00\nMuseo | 12:15\nPlaza | 12:30\nColegio | 12:45"
   ],
   [
    "Cartel de la parada",
    "Punto de encuentro: colegio.\nLlegada: 08:50.\nTrae agua y gorra."
   ],
   [
    "Plan del paseo",
    "09:30 | Visita al museo.\n10:30 | Merienda.\n11:00 | Juego en el parque.\n12:00 | Regreso."
   ],
   [
    "Recuerda",
    "Lee la fila de la parada y busca la hora en la misma fila. El horario permite organizar el viaje."
   ]
  ],
  "q": [
   [
    "¿A qué hora sale la guagua del colegio de ida?",
    "09:00",
    "09:30",
    "12:00"
   ],
   [
    "¿Qué parada viene después de la plaza en la ida?",
    "Museo",
    "Colegio",
    "Parque"
   ],
   [
    "¿A qué hora comienza el regreso?",
    "12:00",
    "09:45",
    "10:30"
   ]
  ],
  "clue": [
   5,
   "¿Qué debes traer al paseo?",
   "agua y gorra"
  ],
  "seq": [
   [
    3,
    "Colegio · 09:00"
   ],
   [
    3,
    "Plaza · 09:15"
   ],
   [
    3,
    "Museo · 09:30"
   ],
   [
    3,
    "Parque · 09:45"
   ]
  ],
  "labels": [
   "Primera parada",
   "Segunda parada",
   "Tercera parada",
   "Última parada"
  ],
  "dict": [
   5,
   "gorra"
  ],
  "voc": [
   [
    "horario",
    7,
    "Lista que indica a qué hora ocurre cada actividad."
   ],
   [
    "parada",
    2,
    "Lugar en el que se puede subir o bajar de un transporte."
   ]
  ],
  "phon": [
   [
    "count",
    "guagua",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "museo",
    "merienda",
    [
     "merienda",
     "parque",
     "cole"
    ]
   ],
   [
    "order",
    "colegio",
    [
     "co",
     "le",
     "gio"
    ],
    [
     "gio",
     "co",
     "le"
    ]
   ]
  ]
 },
 {
  "slug": "adivina",
  "title": "Adivina qué soy",
  "genre": "Adivinanzas",
  "level": 2,
  "theme": "Descubrimos nuestra tierra",
  "color": "#977741",
  "tile": 11,
  "p": [
   [
    "Adivinanza 1",
    "Soy muy alto.\nNubes veo pasar.\nEn Tenerife estoy.\n¿Qué montaña será?"
   ],
   [
    "Adivinanza 2",
    "Patas tengo cuatro,\nescamas y cola.\nMe gusta el sol.\n¿Quién se asoma?"
   ],
   [
    "Adivinanza 3",
    "Voy por el agua,\nsin saber nadar.\nLlevo pasajeros\nde un lugar a otro lugar."
   ],
   [
    "Adivinanza 4",
    "Soy harina tostada.\nEn Canarias me conocen.\nCon agua me mezclan.\n¿Qué alimento soy?"
   ],
   [
    "Soluciones 1 y 2",
    "1. El Teide.\n2. El lagarto."
   ],
   [
    "Soluciones 3 y 4",
    "3. El barco.\n4. El gofio."
   ],
   [
    "Una pista más",
    "Tengo cuerda tras cuerda,\ny al tocarme suena el aire.\nSoy pequeño y canario.\n¿Qué instrumento soy?"
   ]
  ],
  "q": [
   [
    "¿Qué solución tiene la primera adivinanza?",
    "El Teide",
    "El gofio",
    "El barco"
   ],
   [
    "¿Qué pista ayuda a adivinar el lagarto?",
    "Escamas y cola",
    "Llevo pasajeros",
    "Harina tostada"
   ],
   [
    "¿Qué instrumento se esconde en la última adivinanza?",
    "El timple",
    "El tambor",
    "La flauta"
   ]
  ],
  "clue": [
   4,
   "¿Qué tipo de harina se describe?",
   "harina tostada"
  ],
  "seq": [
   [
    1,
    "Soy muy alto. En Tenerife estoy."
   ],
   [
    2,
    "Tengo escamas y cola."
   ],
   [
    3,
    "Llevo pasajeros por el agua."
   ],
   [
    4,
    "Soy harina tostada."
   ]
  ],
  "labels": [
   "El Teide",
   "El lagarto",
   "El barco",
   "El gofio"
  ],
  "dict": [
   5,
   "lagarto"
  ],
  "voc": [
   [
    "adivinanza",
    1,
    "Juego de palabras con pistas para descubrir una respuesta."
   ],
   [
    "pasajeros",
    3,
    "Personas que viajan en un medio de transporte."
   ]
  ],
  "phon": [
   [
    "count",
    "barco",
    2,
    [
     1,
     2,
     3
    ]
   ],
   [
    "initial",
    "cola",
    "cuerda",
    [
     "cuerda",
     "gofio",
     "aire"
    ]
   ],
   [
    "order",
    "lagarto",
    [
     "la",
     "gar",
     "to"
    ],
    [
     "to",
     "la",
     "gar"
    ]
   ]
  ]
 },
 {
  "slug": "dialogos",
  "title": "¿Vamos a la plaza?",
  "genre": "Diálogos cotidianos",
  "level": 1,
  "theme": "Así vivimos",
  "color": "#3a756f",
  "tile": 11,
  "p": [
   [
    "Saludo",
    "—Hola, Ana.\n—Hola, Dani."
   ],
   [
    "Una pregunta",
    "—¿Vamos a la plaza?\n—Sí, vamos."
   ],
   [
    "En la plaza",
    "—Mira el árbol.\n—¡Es alto!"
   ],
   [
    "Una petición",
    "—Dame la pelota, por favor.\n—Toma."
   ],
   [
    "Un agradecimiento",
    "—Gracias, Ana.\n—De nada."
   ],
   [
    "Una idea",
    "—¿Jugamos a la pelota?\n—¡Sí!"
   ],
   [
    "Despedida",
    "—Adiós, Dani.\n—Hasta mañana."
   ]
  ],
  "q": [
   [
    "¿Quién saluda a Ana?",
    "Dani",
    "Mila",
    "Omar"
   ],
   [
    "¿Qué pide uno al otro?",
    "La pelota",
    "El pan",
    "Un lápiz"
   ],
   [
    "¿Qué decimos al despedirnos?",
    "Hasta mañana",
    "Dame la pelota",
    "Mira el árbol"
   ]
  ],
  "clue": [
   4,
   "¿Qué pide?",
   "la pelota"
  ],
  "seq": [
   [
    1,
    "—Hola, Ana."
   ],
   [
    4,
    "—Dame la pelota, por favor."
   ],
   [
    5,
    "—Gracias, Ana."
   ],
   [
    7,
    "—Hasta mañana."
   ]
  ],
  "labels": [
   "Saludar",
   "Pedir",
   "Agradecer",
   "Despedirse"
  ],
  "dict": [
   4,
   "pelota"
  ],
  "voc": [
   [
    "petición",
    4,
    "Algo que pedimos a otra persona."
   ],
   [
    "despedida",
    7,
    "Palabras que usamos cuando nos vamos."
   ]
  ],
  "phon": [
   [
    "count",
    "pelota",
    3,
    [
     2,
     3,
     4
    ]
   ],
   [
    "initial",
    "Dani",
    "dame",
    [
     "dame",
     "Ana",
     "pelota"
    ]
   ],
   [
    "order",
    "mañana",
    [
     "ma",
     "ña",
     "na"
    ],
    [
     "na",
     "ma",
     "ña"
    ]
   ]
  ]
 }
];
const W=760,H=1075;
const photoPages={notas:[1],gofio:[1,6],teje:[2], "teide-versos":[1], "postal-graciosa":[7], "patio-opinion":[1], "entrevista-cielo":[1,4], "lagarto-ficha":[4,7], "noticia-musicos":[7], "prueba-iman":[2], teatro:[6], horario:[5], adivina:[], dialogos:[3]};
function wrap(ctx,text,width){
 const rows=[];
 for(const raw of String(text).split("\n")){
  const words=raw.split(/\s+/).filter(Boolean);let line="";
  if(!words.length){rows.push("");continue;}
  for(const word of words){const test=line?line+" "+word:word;if(line&&ctx.measureText(test).width>width){rows.push(line);line=word;}else line=test;}
  rows.push(line);
 }
 return rows;
}
function font(ctx,size,weight="400"){ctx.font=weight+" "+size+"px Arial, sans-serif";}
function paragraph(ctx,text,x,y,width,size,weight="400",lineHeight=1.35,align="left"){
 font(ctx,size,weight);ctx.textAlign=align;
 const lines=wrap(ctx,text,width);for(const line of lines){ctx.fillText(line,x,y);y+=size*lineHeight;}
 ctx.textAlign="left";return y;
}
function rounded(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}
function cropPhoto(ctx,atlas,tile,x,y,w,h){
 if(!atlas)return false;
 const tw=atlas.naturalWidth/4,th=atlas.naturalHeight/3,sx=(tile%4)*tw,sy=Math.floor(tile/4)*th;
 const sw=tw-4,sh=th-4,scale=Math.max(w/sw,h/sh),cw=w/scale,ch=h/scale;
 ctx.save();rounded(ctx,x,y,w,h,17);ctx.clip();
 ctx.drawImage(atlas,sx+2+(sw-cw)/2,sy+2+(sh-ch)/2,cw,ch,x,y,w,h);ctx.restore();return true;
}
function render(d,index,atlas){
 const cn=document.createElement("canvas");cn.width=W;cn.height=H;const ctx=cn.getContext("2d",{alpha:false});
 ctx.fillStyle="#fbfaf5";ctx.fillRect(0,0,W,H);ctx.fillStyle=d.color;ctx.fillRect(0,0,W,18);
 ctx.fillStyle="#526057";font(ctx,22,"700");ctx.fillText("EXPLORADORES",48,61);
 ctx.textAlign="right";font(ctx,20);ctx.fillText("Nivel "+d.level,712,61);ctx.textAlign="left";
 ctx.strokeStyle="#d9ded5";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(48,82);ctx.lineTo(712,82);ctx.stroke();
 if(index===0){
   ctx.fillStyle=d.color;let titleY=paragraph(ctx,d.title,48,154,664,52,"700",1.14);
   const imgY=Math.max(280,titleY+10);
   if(!cropPhoto(ctx,atlas,d.tile,48,imgY,664,Math.min(570,925-imgY))){
     ctx.fillStyle="#e9eee5";rounded(ctx,48,imgY,664,Math.min(570,925-imgY),17);ctx.fill();
     ctx.fillStyle=d.color;paragraph(ctx,d.genre,380,imgY+155,600,39,"700",1.2,"center");
   }
   ctx.fillStyle=d.color;paragraph(ctx,d.genre,48,963,664,30,"700");
   ctx.fillStyle="#526057";paragraph(ctx,d.theme,48,1006,664,24);
 }else{
   const [heading,body]=d.p[index-1];
   ctx.fillStyle=d.color;const afterHeading=paragraph(ctx,heading,48,145,664,d.level===1?45:39,"700",1.15);
   const hasPhoto=atlas&&(photoPages[d.slug]||[]).includes(index)&&!body.includes("|");
   let y=Math.max(240,afterHeading+35), bottom=hasPhoto?685:958;
   if(body.includes("|")){
     const rows=body.split("\n").filter(Boolean);
     const rowH=Math.min(100,Math.floor((bottom-y-35)/rows.length));
     const split=408;
     rows.forEach((row,i)=>{
       const [a,b]=row.split("|").map(s=>s.trim());
       ctx.fillStyle=i%2===0?"#edf2e9":"#fff";ctx.fillRect(49,y,662,rowH);
       ctx.strokeStyle="#ccd5cb";ctx.strokeRect(49,y,662,rowH);
       ctx.beginPath();ctx.moveTo(split,y);ctx.lineTo(split,y+rowH);ctx.stroke();
       ctx.fillStyle="#253b32";font(ctx,32,i===0&&d.slug==="horario"&&index>=3&&index<=4?"700":"400");
       const sz=ctx.measureText(a).width>340?26:32;
       paragraph(ctx,a,68,y+rowH/2+sz/3,328,sz,"400",1.15);
       paragraph(ctx,b,split+18,y+rowH/2+11,277,32,"400",1.15);
       y+=rowH;
     });
   }else{
     let size=[0,47,39,35,33][d.level],lines;
     do {font(ctx,size);lines=wrap(ctx,body,624);if(lines.length*size*1.48<=bottom-y-30||size<=25)break;size--;}while(true);
     ctx.fillStyle="#ffffff";rounded(ctx,48,y-27,664,Math.min(bottom-y+22,Math.max(145,lines.length*size*1.48+30)),17);ctx.fill();
     ctx.fillStyle="#263b33";
     const isPoem=d.slug==="teide-versos";paragraph(ctx,body,isPoem?380:68,y+size,624,size,"400",1.48,isPoem?"center":"left");
     if(hasPhoto)cropPhoto(ctx,atlas,d.tile,48,710,664,235);
   }
   ctx.fillStyle="#526057";font(ctx,22);ctx.fillText(d.genre,48,1019);ctx.textAlign="right";ctx.fillText(String(index)+" / 7",712,1019);ctx.textAlign="left";
 }
 return cn.toDataURL("image/jpeg",.88);
}
const items=[];
for(const d of editions){
 const id="exploradores-genero-"+d.slug;
 const alts=[d.title,...d.p.map(([head,body])=>head+". "+body.replace(/\|/g,",").replace(/\n/g," "))];
 const pages=alts.map((_,i)=>render(d,i,null));
 const item={id,title:d.title,letter:EXPLORER_LEVELS[d.level-1],type:"Exploradores",theme:d.theme,genre:d.genre,pages,cover:pages[0],alts,sequenceLabels:d.labels};
 BOOKS.push(item);items.push([d,item]);
 const vocab=d.voc.map(([word,page,meaning])=>({word,page,meaning,options:[meaning,"Una clase de fruta.","Un tipo de zapato."],wordOptions:[word,...d.voc.filter(v=>v[0]!==word).map(v=>v[0]),"nube"]}));
 ACTIVIDADES[id]={dictation:{word:d.dict[1],page:d.dict[0]},vocab,phonology:d.phon.map(([mode,word,correct,options])=>({mode,word,correct,options})),clue:d.clue,questions:d.q};
 SEQUENCE_CARDS[id]=d.seq.map(([page,text])=>[page,text,W/H,1]);
}
// Las fotografías ilustrativas se componen localmente con el texto, no contienen texto generado.
// Las páginas siguen disponibles y legibles incluso si la imagen tarda en cargar.
const atlas=new Image();
atlas.onload=()=>{
 for(const [d,item] of items){
   item.pages[0]=render(d,0,atlas);item.cover=item.pages[0];
   for(const i of photoPages[d.slug]||[])item.pages[i]=render(d,i,atlas);
 }
 if(typeof renderShelf==="function")renderShelf();
 if(typeof book!=="undefined"&&book&&items.some(([,item])=>item===book)&&typeof index==="number"&&index<book.pages.length){
   const image=document.getElementById("page"); // lector ya abierto
   if(image instanceof HTMLImageElement)image.src=book.pages[index];
 }
};
atlas.src="exploradores/generos-ilustraciones.png";
})();
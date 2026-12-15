/* ==========================================================================
   Diez sellos — Recetario Crispi para Sara (Edición v4 · Datos estáticos)
   Fuentes: textos v3 completos, enlaces Oriental Market y créditos originales.
   ========================================================================== */

window.RECETARIO_DATA = {
  recipes: [
    {
      id: 1,
      slug: "padron-ponzu-katsuobushi",
      title: "Pimientos de Padrón con ponzu y katsuobushi",
      shortTitle: "Pimientos de Padrón",
      hanko: "獅子唐",
      country: "Japón × Galicia",
      regionGroup: "japon",
      servings: "Aperitivo para 2–3",
      time: "15 min",
      timeMinutes: 15,
      timeDetail: "5 min de trabajo + 8–10 min de Crispi",
      difficulty: "Fácil",
      spice: "Pica alguno",
      spiceLevel: "mild",
      spiceNote: "Uno de cada diez",
      container: "3,8 L · 1 tanda (2 si no caben en una capa)",
      img: "img/p01.webp",
      baseCredit: "Platings & Pairings",
      baseUrl: "https://www.platingsandpairings.com/?p=64479",
      jars: [3, 4, 6, 7, 8, 9],
      timers: [
        {
          id: "r1-1",
          label: "Tramo 1 · hasta sacudir",
          minutes: 4,
          mode: "Air Fry",
          note: "Luego sacude el recipiente y pulsa START."
        },
        {
          id: "r1-2",
          label: "Remate · piel con ampollas",
          minutes: 5,
          mode: "Air Fry",
          note: "4–6 min (llega a los 10 min totales si aún están tersos)."
        }
      ],
      story:
        "Según se cuenta, monjes franciscanos trajeron las semillas de México al convento de Herbón (Padrón) en el siglo XVII. Japón tiene un primo, el shishitō: también pica uno de cada diez.",
      howEaten:
        "En Galicia, fritos en aceite de oliva, con sal gruesa y de tapa; en Japón, el shishitō salteado es aperitivo de izakaya.",
      drink: "Albariño joven de Rías Baixas, bien frío.",
      word: {
        script: "獅子唐辛子 · ししとう",
        reading: "shishitō",
        meaning: "«chile león»: su punta recuerda la cabeza de un león (獅子 = león; 唐辛子 = chile).",
        proverb: "Os pementos de Padrón, uns pican e outros non."
      },
      leftoversTitle: "Otra vuelta",
      leftovers:
        "Para mojar, mayonesa con una punta de yuzu kosho [Nº7], además del ponzu.",
      ingredients: [
        {
          group: "Base",
          items: [
            "225 g de pimientos de Padrón",
            "1 cda de aceite de sésamo [Nº9]"
          ]
        },
        {
          group: "Para terminar",
          items: [
            "Sal en escamas y unas gotas de limón",
            "Un puñado de katsuobushi [Nº4]",
            "Sésamo negro [Nº8] o furikake [Nº6]"
          ]
        },
        {
          group: "Para mojar",
          items: [
            "3 cdas de ponzu [Nº3]"
          ]
        }
      ],
      beforeStart: [
        "Lava los pimientos y sécalos bien con un paño: el agua que quede los cuece al vapor en vez de ampollarlos.",
        "Pon el ponzu en un cuenco y deja a mano el katsuobushi: el final va rápido y se sirven al momento.",
        "Rejilla dentro del recipiente de 3,8 L y el pod sobre el adaptador. No hace falta precalentar."
      ],
      steps: [
        "Pincha cada pimiento una vez con la punta de un cuchillo: así suelta el vapor y no revienta dentro. Deja el rabo, que sirve de asa (no se come).",
        "En un bol, mézclalos con el aceite de sésamo hasta que brillen todos. No laves el bol: vuelven a él al final.",
        "Extiéndelos sobre la rejilla en una sola capa. Si se montan, haz dos tandas: amontonados se cuecen y salen blandos, sin ampollas.",
        "Cocina 4 min, sacude el recipiente y 4–6 min más (Air Fry). Al levantar el pod la cocción se pausa: vuelve a pulsar START.",
        "Están cuando la piel se ha llenado de ampollas, tienen zonas negras y se han arrugado. Si aún se ven tersos y verdes por todas partes, deja que lleguen a los 10 min (Air Fry).",
        "Devuélvelos al bol con la sal en escamas y unas gotas de limón, y dales dos vueltas. La sal, al final: así cruje y no se disuelve.",
        "Pásalos a la fuente y echa el katsuobushi por encima en el último segundo: con el calor, las virutas se mueven, «bailan».",
        "Espolvorea el sésamo negro o el furikake y lleva el ponzu aparte para mojar. A la mesa enseguida: en pocos minutos se ablandan.",
        "Si has hecho dos tandas, no guardes la primera esperando a la segunda: sírvela ya y que la segunda sea otra ronda."
      ],
      tips: [
        "Truco: 2 gotas de aceite de sésamo en el ponzu.",
        "Ojo: uno de cada diez pica."
      ],
      plating:
        "En una fuente baja, o en el propio recipiente de cristal sobre su base, con el bonito por encima y el cuenco de ponzu al lado."
    },
    {
      id: 2,
      slug: "cha-gio",
      title: "Chả giò — rollitos crujientes de papel de arroz",
      shortTitle: "Chả giò",
      hanko: "chả giò",
      country: "Vietnam",
      regionGroup: "sudeste",
      servings: "10 rollitos",
      time: "2 h 45 min",
      timeMinutes: 165,
      timeDetail: "35 min de trabajo + remojo 20–30 min + nevera 1 h + Crispi 2 × 25–30 min",
      difficulty: "Media",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "La salsa, un poco",
      container: "3,8 L · 2 tandas de 5",
      img: "img/p02.webp",
      baseCredit: "Domestic Dreamboat (media receta)",
      baseUrl: "https://domesticdreamboat.com/air-fryer-vietnamese-spring-rolls/",
      jars: [11, 12, 13, 15, 16, 17],
      timers: [
        {
          id: "r2-1",
          label: "Tanda · primera cara",
          minutes: 14,
          mode: "Air Fry",
          note: "13–15 min · luego dales la vuelta con pinzas."
        },
        {
          id: "r2-2",
          label: "Tanda · segunda cara",
          minutes: 13,
          mode: "Air Fry",
          note: "12–15 min hasta verlos dorados, crujientes y a 74 °C en el centro."
        },
        {
          id: "r2-3",
          label: "Si te sobran · recalentar",
          minutes: 3,
          mode: "Recrisp",
          note: "3–4 min hasta que estén calientes por dentro."
        }
      ],
      story:
        "En el norte de Vietnam se llaman nem rán; en el sur, chả giò. Fuera de Vietnam, muchos restaurantes cambiaron el papel de arroz por obleas de trigo.",
      howEaten:
        "Es uno de los platos más populares del Tết (Año Nuevo lunar): calientes, envueltos en lechuga con hierbas y mojados en nước chấm.",
      drink: "Una lager rubia ligera, muy fría.",
      word: {
        script: "chả giò · nem rán",
        reading: "chả giò (sur) · nem rán (norte)",
        meaning: "«nem frito» (rán = freír en el norte; chả = embutido)."
      },
      leftoversTitle: "Si te sobran",
      leftovers:
        "Recalienta 3–4 min (Recrisp), hasta que estén calientes por dentro, córtalos y sírvelos sobre fideo de cristal [Nº16] con hierbas y nước chấm, como un bún chả giò (allí, con fideo de arroz).",
      ingredients: [
        {
          group: "Relleno",
          items: [
            "35 g de fideo de cristal [Nº16]",
            "2 sombreros de shiitake [Nº17]",
            "1 chalota",
            "225 g de cerdo picado",
            "1 zanahoria rallada",
            "1–2 ajos",
            "½ cdta de jengibre rallado",
            "1 cda de salsa de pescado [Nº13]",
            "½ cda de aceite",
            "½ cdta de azúcar",
            "½ cdta de sal",
            "Una pizca de pimienta blanca"
          ]
        },
        {
          group: "Montaje",
          items: [
            "10 obleas de papel de arroz [Nº15]",
            "120 ml de agua con 1 cdta de azúcar",
            "Aceite para pintar"
          ]
        },
        {
          group: "Nước chấm (salsa para mojar)",
          items: [
            "2 cdas de azúcar",
            "2 cdas de zumo de lima",
            "2 cdas de salsa de pescado [Nº13]",
            "4–6 cdas de agua",
            "1 ajo picado",
            "1 cdta de Lao Gan Ma [Nº12]"
          ]
        }
      ],
      beforeStart: [
        "Pon fideos y shiitake a remojo en agua caliente, en cuencos separados. Mientras, ralla la zanahoria y pica la chalota y los ajos.",
        "Haz ya el nước chấm: remueve hasta que se disuelva el azúcar, pruébalo (si está fuerte, 1–2 cdas más de agua) y a la nevera. Si lo quieres para el moo ping, aparta una parte limpia antes de mojar.",
        "Busca una rejilla sobre una bandeja que quepa en la nevera (ahí se secan los rollitos) y un plato hondo y ancho donde quepa una oblea entera."
      ],
      steps: [
        "Escurre fideos y setas. El shiitake puede pedir más remojo que los fideos: debe quedar blando hasta el centro. Quita el pie duro y guarda el agua del remojo en un tarro en la nevera: te sirve para el onigiri (1–2 días como mucho).",
        "Pica fideos, setas y chalota finos, a cuchillo o con unos golpes de picadora. Mézclalos con el cerdo y el resto del relleno sin amasar de más: que quede suelto, no una pasta.",
        "Disuelve el azúcar en el agua, en el plato ancho. Moja una oblea unos 5 s, escurre el exceso y extiéndela en la tabla. Al principio parece algo rígida: se ablanda sola mientras la rellenas.",
        "Pon unos 60 ml de relleno (¼ de taza) a un cuarto del borde de abajo y dale forma de cilindro de 10–12 cm.",
        "Dobla el borde de abajo sobre el relleno, después los dos lados hacia dentro, y enrolla hacia arriba apretando sin rasgar. Que no queden bolsas de aire: son las que se hinchan y rompen el papel.",
        "Deja cada rollito en la rejilla, con la juntura hacia abajo y sin que se toquen.",
        "Nevera, en la rejilla y destapados, 1 h como mínimo: el papel se seca, y eso es lo que luego cruje. Si van a esperar más de 2 h, tápalos sin apretar.",
        "Píntalos con una capa muy fina y uniforme de aceite, por todos los lados. Con mucho aceite quedan grasientos.",
        "Coloca 5 sobre la rejilla del recipiente, separados. Cocina 13–15 min, dales la vuelta con pinzas y 12–15 min más (Air Fry).",
        "Al principio se ven pálidos y gomosos: es normal. Están cuando se ven dorados y crujientes por todos lados; con termómetro, 74 °C en el centro.",
        "Sácalos a la rejilla, no a un plato, y haz la segunda tanda igual: 13–15 min, vuelta y 12–15 min más (Air Fry).",
        "Sirve con el nước chấm frío."
      ],
      tips: [
        "Truco: no te saltes la nevera.",
        "Truco: el jengibre, congelado, se ralla mucho mejor.",
        "Otra salsa: 2 cdas de vinagre negro [Nº11] con jengibre en juliana."
      ],
      plating:
        "Corta alguno al bies para que se vea el relleno y sírvelos sobre hojas de lechuga con hierbas frescas, con el nước chấm en cuencos pequeños."
    },
    {
      id: 3,
      slug: "nasu-dengaku",
      title: "Nasu dengaku — berenjena con miso",
      shortTitle: "Nasu dengaku",
      hanko: "田楽",
      country: "Japón",
      regionGroup: "japon",
      servings: "2 de guarnición",
      time: "30 min",
      timeMinutes: 30,
      timeDetail: "10 min de trabajo + 20–25 min de Crispi",
      difficulty: "Fácil",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "La variante coreana, un poco",
      container: "3,8 L · 1 tanda",
      img: "img/p03.webp",
      baseCredit: "Earth to Veg",
      baseUrl: "https://earthtoveg.com/nasu-dengaku-eggplant-air-fryer/",
      jars: [1, 2, 4, 8, 9, 10],
      timers: [
        {
          id: "r3-1",
          label: "Asar · corte hacia abajo",
          minutes: 13,
          mode: "Air Fry",
          note: "12–15 min hasta que un cuchillo entre sin resistencia."
        },
        {
          id: "r3-2",
          label: "Glasear · corte hacia arriba",
          minutes: 8,
          mode: "Air Fry",
          note: "8–10 min · vigila desde el minuto 6 para que no se queme el miso."
        }
      ],
      story:
        "El dengaku era música y danza de los arrozales, a veces sobre zancos. El tofu con miso asado en palitos cortos recordaba esos zancos: de ahí el nombre.",
      howEaten:
        "En Kioto se hace con la berenjena redonda de Kamo, de mayo a principios de otoño; se sirve de guarnición o con arroz.",
      drink: "Manzanilla de Sanlúcar muy fría: salina, contra el dulce del miso.",
      word: {
        script: "茄子田楽 · なすでんがく",
        reading: "nasu dengaku",
        meaning: "«berenjena dengaku» (茄子 = berenjena; 田楽 = música de los arrozales)."
      },
      leftoversTitle: "Otra vuelta",
      leftovers:
        "El dengaku clásico: el mismo glaseado sobre tofu firme en lonchas gruesas y bien secas, 8–10 min (Air Fry), vigilando el miso.",
      ingredients: [
        {
          group: "Base",
          items: [
            "1 berenjena de 18 cm como máximo",
            "1 cda de aceite de sésamo [Nº9]"
          ]
        },
        {
          group: "Glaseado",
          items: [
            "1 cda de miso (el tuyo)",
            "1 cda de mirin [Nº1]",
            "1 cdta de sake [Nº2]",
            "1 cdta de azúcar",
            "1 cdta de sésamo negro [Nº8]"
          ]
        },
        {
          group: "Para servir",
          items: [
            "1 cebolleta",
            "Katsuobushi [Nº4]"
          ]
        }
      ],
      beforeStart: [
        "Mide la berenjena: si pasa de 18 cm, no cabe a lo largo; córtala en rodajas de 2,5 cm (mira «Trucos y variantes»).",
        "Mezcla el glaseado con una cucharilla, aplastando el miso contra el cuenco hasta que no queden grumos.",
        "Pica la cebolleta en aros finos y deja el pincel junto al glaseado."
      ],
      steps: [
        "Quita el tallo a la berenjena y pártela por la mitad a lo largo.",
        "Haz cortes en diagonal en la carne, primero en un sentido y luego en el otro, para dibujar rombos. Llega hasta 1 cm de la piel, sin atravesarla: si cortas la piel, la mitad se abre.",
        "Unta toda la superficie cortada con el aceite de sésamo, metiéndolo en los cortes, y pasa el resto por la piel. Hazlo justo antes de cocinar: la berenjena lo absorbe enseguida.",
        "Coloca las dos mitades sobre la rejilla, con el corte hacia abajo.",
        "Cocina 12–15 min (Air Fry). Está cuando un cuchillo entra por la parte más gruesa sin resistencia; si aún nota dureza, apura hasta los 15.",
        "Dales la vuelta con pinzas: ahora el corte mira hacia arriba. Cuidado, que el cristal y la berenjena queman.",
        "Pinta la carne con todo el glaseado, empujándolo dentro de los rombos. No glasees antes de este punto: el miso se quemaría antes de que la berenjena estuviera hecha.",
        "Cocina 8–10 min (Air Fry), mirando a partir del minuto 6. Buscas un glaseado que burbujea y se tuesta; si aparecen puntos negros, sácala ya: el miso pasa de tostado a quemado en un minuto.",
        "Termina con la cebolleta y el katsuobushi, que se moverá con el calor."
      ],
      tips: [
        "Variante coreana: ½ cdta de gochujang [Nº10] en el glaseado.",
        "Si la berenjena es grande: rodajas de 2,5 cm."
      ],
      plating:
        "Las dos mitades en un plato alargado, con el glaseado hacia arriba y un bol de arroz blanco al lado; la carne se saca a cucharadas desde la piel."
    },
    {
      id: 4,
      slug: "tofu-crujiente",
      title: "Tofu crujiente con ajo, chile y vinagre negro",
      shortTitle: "Tofu crujiente",
      hanko: "豆腐",
      country: "China",
      regionGroup: "china",
      servings: "2 raciones",
      time: "45 min",
      timeMinutes: 45,
      timeDetail: "15 trabajo + 5–10 salmuera + 30–35 Crispi (1 h 20 min si haces 2 tandas)",
      difficulty: "Fácil",
      spice: "Sí pica",
      spiceLevel: "hot",
      spiceNote: "Salsa picante de ajo",
      container: "3,8 L · 1–2 tandas",
      img: "img/p04.webp",
      baseCredit: "Tiffy Cooks",
      baseUrl: "https://tiffycooks.com/air-fryer-spicy-garlic-tofu/",
      jars: [4, 8, 11, 12, 16, 18],
      timers: [
        {
          id: "r4-1",
          label: "Primera cara · dorar",
          minutes: 15,
          mode: "Air Fry",
          note: "Una capa con aire entre dados; luego dales la vuelta."
        },
        {
          id: "r4-2",
          label: "Segunda cara · crujiente",
          minutes: 17,
          mode: "Air Fry",
          note: "15–20 min hasta que estén dorados y firmes al apretar."
        }
      ],
      story:
        "La leyenda atribuye el tofu al príncipe Liu An (179–122 a. C.), pero no se hizo popular en China hasta la dinastía Song (960–1279).",
      howEaten:
        "En China, el tofu frito se come a menudo tal cual, con soja y ajo; Tiffy, taiwanesa, copia aquí la salsa de ajo picante de los mercados nocturnos.",
      drink: "Riesling alemán semiseco (Kabinett), frío: el azúcar calma el picante.",
      word: {
        script: "豆腐",
        reading: "dòufu",
        meaning: "«judía cuajada» (豆 = judía, legumbre; 腐 = fermentado, cuajado)."
      },
      leftoversTitle: "Si te sobra salsa",
      leftovers:
        "Aliña fideo de cristal [Nº16] cocido y frío, con pepino en bastones. También va sobre verduras o dumplings.",
      ingredients: [
        {
          group: "Tofu",
          items: [
            "1 bloque de tofu firme (~400 g)",
            "Salmuera: 1 cda de sal en 480 ml de agua",
            "1–2 cdas de harina de arroz [Nº18]",
            "Un poco de aceite (mejor en spray)"
          ]
        },
        {
          group: "Salsa",
          items: [
            "2 cdas de soja",
            "3 cdas de vinagre negro [Nº11]",
            "1,5 cdas de Lao Gan Ma [Nº12]",
            "½ cda de chile en copos (o nada)",
            "½ cda de sésamo negro [Nº8]",
            "Lo blanco de 1 cebolleta",
            "2 ajos",
            "60 ml de aceite neutro"
          ]
        },
        {
          group: "Para servir",
          items: [
            "Cilantro"
          ]
        }
      ],
      beforeStart: [
        "Escurre el tofu y apriétalo con suavidad entre dos paños para que suelte agua.",
        "Pica fino el ajo y lo blanco de la cebolleta.",
        "Para la salsa, elige un bol amplio y resistente al calor. No uses el cristal de la Crispi: frío, no admite nada muy caliente."
      ],
      steps: [
        "Corta el tofu en dados de 2 cm y déjalos en la salmuera 5–10 min: así se sazona por dentro, pierde el sabor a soja cruda y luego cruje mejor.",
        "Mientras, en el bol amplio, junta soja, vinagre, Lao Gan Ma, copos, sésamo, cebolleta y ajo.",
        "Calienta el aceite en un cazo pequeño. Está a punto cuando, al meter el mango de una cuchara de madera, salen burbujitas a su alrededor.",
        "Viértelo sobre la salsa poco a poco, apartando la cara, porque chisporrotea, y remueve. El ajo debe sisear y oler, no ennegrecerse. Reserva.",
        "Escurre el tofu y sécalo muy bien con papel de cocina: el agua es enemiga del crujiente.",
        "Pásalo por la harina de arroz en un bol, moviéndolo hasta que tenga un velo fino. Sacude lo que sobre.",
        "Rocía los dados con un poco de aceite hasta que no se vea harina blanca: las zonas secas salen harinosas.",
        "Colócalos sobre la rejilla en una sola capa, con aire entre ellos. Si no caben todos, haz dos tandas.",
        "Cocina 15 min, dales la vuelta y 15–20 min más (Air Fry).",
        "Están cuando se ven dorados por todas las caras y, al apretarlos con las pinzas, están firmes por fuera.",
        "A la fuente, la salsa por encima justo al servir (antes los ablanda) y el cilantro."
      ],
      tips: [
        "Opcional: virutas de katsuobushi [Nº4] encima."
      ],
      plating:
        "En un bol o plato hondo, con la salsa a cucharadas por encima para que el tofu no nade en ella, y el cilantro en hojas enteras."
    },
    {
      id: 5,
      slug: "salmon-gochujang",
      title: "Salmón con glaseado de gochujang",
      shortTitle: "Salmón con gochujang",
      hanko: "고추장",
      country: "Corea",
      regionGroup: "corea",
      servings: "2 raciones",
      time: "20 min",
      timeMinutes: 20,
      timeDetail: "5–8 min de trabajo + 11–14 min de Crispi",
      difficulty: "Fácil",
      spice: "Pica un poco",
      spiceLevel: "mild",
      spiceNote: "Dulce y picante suave",
      container: "3,8 L · 1 tanda",
      img: "img/p05.webp",
      baseCredit: "Tasting Table (media receta)",
      baseUrl: "https://www.tastingtable.com/1146572/korean-style-air-fryer-salmon-recipe/",
      jars: [6, 8, 9, 10],
      timers: [
        {
          id: "r5-1",
          label: "Cocción principal",
          minutes: 11,
          mode: "Air Fry",
          note: "Sin dar la vuelta · revisa bordes caramelizados y punto a 63 °C."
        },
        {
          id: "r5-2",
          label: "Extra · si lomo grueso",
          minutes: 2,
          mode: "Air Fry",
          note: "De minuto en minuto si hace falta, sin pasar de 14 min totales."
        }
      ],
      story:
        "El chile llegó a Asia oriental en el siglo XVI con los portugueses. Libros coreanos del XVIII ya nombran el gochujang, y Sunchang era famoso por el suyo.",
      howEaten:
        "En Corea, el gochujang adoba carnes como el bulgogi, y con él (o con soja) se asa la anguila: jangeo-gui.",
      drink: "Rosado de garnacha de Navarra, frío.",
      word: {
        script: "고추장 연어구이",
        reading: "gochujang yeoneo-gui",
        meaning: "«salmón asado con gochujang» (고추장 = pasta de chile; 연어 = salmón; 구이 = asado). Es un nombre descriptivo, no un plato tradicional con nombre fijo."
      },
      leftoversTitle: "Si te sobra",
      leftovers:
        "Desmígalo sobre arroz caliente con furikake [Nº6] y unas gotas de aceite de sésamo [Nº9].",
      ingredients: [
        {
          group: "Base",
          items: [
            "2 lomos de salmón (de 150–200 g)"
          ]
        },
        {
          group: "Glaseado",
          items: [
            "1 cda de gochujang [Nº10]",
            "2 cdas de soja",
            "½ cda de azúcar moreno",
            "½ cdta de ajo rallado",
            "½ cdta de jengibre rallado",
            "½ cdta de aceite de sésamo [Nº9]"
          ]
        },
        {
          group: "Para servir",
          items: [
            "Cebolleta",
            "Sésamo negro [Nº8]"
          ]
        }
      ],
      beforeStart: [
        "Pasa los dedos por el lomo a contrapelo: si notas espinas, sácalas con unas pinzas.",
        "Bate el glaseado y aparta 1 cda en un cuenco limpio antes de tocar el pescado.",
        "Si lo acompañas con arroz, ponlo ya: el salmón está en un cuarto de hora."
      ],
      steps: [
        "Seca bien los lomos con papel de cocina por todas las caras: si están húmedos, el glaseado resbala y no carameliza.",
        "Píntalos con generosidad con el resto del glaseado, por arriba y por los lados. Lo que quede en ese cuenco ha tocado pescado crudo: se tira.",
        "Colócalos sobre la rejilla, con la piel hacia abajo y separados.",
        "Cocina 11–14 min (Air Fry), sin darles la vuelta.",
        "Mira a los 11 min: los bordes deben verse oscuros y caramelizados. Si tus lomos son finos (la receta original usa de 113 g), puede que ya estén.",
        "Comprueba la parte más gruesa: 63 °C con el termómetro, pinchado de lado hasta el centro del lomo; sin termómetro, que la carne se separe en lascas al empujarla con un tenedor. Si falta, sigue de minuto en minuto, sin pasar de 14 (Air Fry).",
        "Si un lomo es más fino que el otro, estará antes: sácalo y deja solo el grueso 1–2 min más (Air Fry).",
        "Sácalos en cuanto estén: dentro del cristal caliente se siguen haciendo.",
        "Píntalos con la cucharada apartada, que les da brillo.",
        "Termina con cebolleta en aros finos y sésamo negro."
      ],
      tips: [
        "Ojo: manda el termómetro, no el reloj."
      ],
      plating:
        "Cada lomo sobre arroz blanco, con verdura al vapor o salteada (judías verdes, espárragos o zanahoria) al lado."
    },
    {
      id: 6,
      slug: "karaage",
      title: "Karaage",
      shortTitle: "Karaage",
      hanko: "唐揚げ",
      country: "Japón",
      regionGroup: "japon",
      servings: "4 raciones",
      time: "2 h",
      timeMinutes: 120,
      timeDetail: "25 min trabajo + 1 h adobo + Crispi 2 × 18 min",
      difficulty: "Media",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "La salsa, un toque",
      container: "3,8 L · 2 tandas",
      img: "img/p06.webp",
      baseCredit: "I Heart Umami",
      baseUrl: "https://iheartumami.com/?p=59512",
      jars: [1, 2, 3, 7, 11, 18],
      timers: [
        {
          id: "r6-1",
          label: "Tanda · primer lado",
          minutes: 10,
          mode: "Air Fry",
          note: "Al abrir, espera 10–15 s antes de girar y vuelve a rociar spray."
        },
        {
          id: "r6-2",
          label: "Tanda · segundo lado",
          minutes: 8,
          mode: "Air Fry",
          note: "Dorados y a 74 °C · reposo en rejilla (no en plato)."
        },
        {
          id: "r6-3",
          label: "Si te sobra · recalentar",
          minutes: 4,
          mode: "Recrisp",
          note: "4–5 min hasta que esté caliente por dentro."
        }
      ],
      story:
        "Ya aparece, escrito 空揚, a finales del siglo XVII. El de pollo se popularizó como comida «a la china» en los años 30 y despegó tras la guerra desde Nakatsu (Ōita).",
      howEaten:
        "En casa, en el bentō, en el konbini o para llevar al peso; Nakatsu, con más de 60 tiendas, es su «tierra santa».",
      drink: "Highball: whisky con soda y mucho hielo.",
      word: {
        script: "唐揚げ · からあげ",
        reading: "karaage",
        meaning: "«fritura china» (唐 = Tang, China; 揚げ = frito)."
      },
      leftoversTitle: "Si te sobra",
      leftovers:
        "Recalienta 4–5 min (Recrisp), hasta que esté caliente por dentro, y mételo en un onigiri (receta 9) en vez de umeboshi.",
      ingredients: [
        {
          group: "Base",
          items: [
            "450 g de muslo de pollo deshuesado"
          ]
        },
        {
          group: "Adobo",
          items: [
            "½ cdta de sal gruesa",
            "¼ cdta de pimienta",
            "2 ajos rallados",
            "4 cm de jengibre rallado",
            "1 cda de soja",
            "1 cda de sake [Nº2]",
            "1 huevo (se añade después)"
          ]
        },
        {
          group: "Rebozo",
          items: [
            "10 cdas de fécula de patata (~95 g)",
            "5 cdas de harina de arroz [Nº18] (~44 g)",
            "Aceite en spray"
          ]
        },
        {
          group: "Para mojar",
          items: [
            "3 cdas de ponzu [Nº3] + ¼ cdta de yuzu kosho [Nº7]"
          ]
        },
        {
          group: "Para servir",
          items: [
            "Pepino y limón"
          ]
        }
      ],
      beforeStart: [
        "Usa muslo, no pechuga: la pechuga se seca.",
        "Haz el adobo con tiempo: 1 h como mínimo, y hasta 24 h si lo dejas de la víspera.",
        "Mezcla la fécula y la harina en un bol grande y ten al lado una bandeja para las piezas rebozadas.",
        "Disuelve el yuzu kosho en el ponzu, aplastándolo con la cucharilla, y guárdalo en la nevera."
      ],
      steps: [
        "Quita el exceso de grasa y corta el pollo en trozos de 5–6 cm.",
        "En un recipiente con tapa, mézclalo con sal, pimienta, ajo, jengibre, soja y sake, y masajea para que todo se impregne. A la nevera, 1 h como mínimo y 24 h como máximo: cuanto más, más sabor.",
        "Añade el huevo al mismo recipiente, sin escurrir el adobo, y mezcla con la mano. Ese líquido es lo que luego forma las escamas crujientes.",
        "Reboza las piezas de una en una, apretando la mezcla en todos los pliegues hasta que no se vea nada de carne. Si se acaba, prepara más: siempre 2 partes de fécula por 1 de harina.",
        "Déjalas 5 min en la bandeja: el rebozo se hidrata y se agarra.",
        "Rocía la rejilla con spray y coloca la mitad del pollo en una capa, con espacio entre las piezas.",
        "Rocía por encima hasta que no se vea fécula blanca: lo que queda seco sale pálido y harinoso.",
        "Cocina 10 min (Air Fry).",
        "Abre y espera 10–15 s antes de girar, o el rebozo se rompe. Dales la vuelta, rocía otra vez y cocina 8 min más (Air Fry).",
        "Están cuando se ven dorados y crujientes y la pieza más gruesa marca 74 °C.",
        "Déjalos reposar sobre una rejilla, no en un plato, para que la base no se ablande. Haz la segunda tanda igual: 10 min, vuelta y spray, y 8 min más (Air Fry).",
        "Sirve con la salsa para mojar, el pepino y el limón. Exprime el limón justo al comer: antes, ablanda la costra."
      ],
      tips: [
        "Variante nanban: recién hecho, mójalo en mirin [Nº1], soja, azúcar y un toque de vinagre negro [Nº11]."
      ],
      plating:
        "Amontonado en un plato, con el pepino cortado al bies, un gajo de limón y el cuenco de ponzu al lado."
    },
    {
      id: 7,
      slug: "moo-ping",
      title: "Moo ping — brochetitas de cerdo al coco",
      shortTitle: "Moo ping",
      hanko: "หมูปิ้ง",
      country: "Tailandia",
      regionGroup: "sudeste",
      servings: "~22 minibrochetas",
      time: "unas 5 h",
      timeMinutes: 300,
      timeDetail: "40 trabajo + 4 h adobo (brochetas a remojo) + Crispi 2–3 tandas de 10–12 min",
      difficulty: "Media",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "Con Lao Gan Ma opcional",
      container: "3,8 L · 2–3 tandas",
      img: "img/p07.webp",
      baseCredit: "FairPrice",
      baseUrl: "https://www.fairprice.com.sg/recipes/mooping-thai-style-pork-skewers/",
      jars: [12, 13, 14],
      timers: [
        {
          id: "r7-1",
          label: "Tanda · primer lado",
          minutes: 6,
          mode: "Air Fry",
          note: "6–7 min · pintadas con el primer cuenco de leche de coco."
        },
        {
          id: "r7-2",
          label: "Tanda · segundo lado",
          minutes: 5,
          mode: "Air Fry",
          note: "4–5 min · gira, pinta con el segundo cuenco (74 °C)."
        }
      ],
      story:
        "Se popularizó hacia 1952, cuando los carros de transporte de comida se convirtieron en puestos ambulantes. Algunas versiones, como esta, llevan leche de coco en el adobo.",
      howEaten:
        "Es el desayuno para llevar: brochetas con una bolsita de arroz glutinoso, en mercados de mañana y a la puerta de los colegios.",
      drink: "Verdejo joven de Rueda, frío.",
      word: {
        script: "หมูปิ้ง · ข้าวเหนียวหมูปิ้ง",
        reading: "mu ping (moo ping)",
        meaning: "«cerdo asado a la parrilla». Con arroz glutinoso: khao niao mu ping."
      },
      leftoversTitle: "Otra vuelta",
      leftovers:
        "El mismo adobo con muslo de pollo deshuesado, hasta que marque 74 °C (Air Fry).",
      ingredients: [
        {
          group: "Base",
          items: [
            "500 g de presa o aguja de cerdo",
            "Brochetas de 10–12 cm"
          ]
        },
        {
          group: "Adobo",
          items: [
            "5–6 raíces o tallos de cilantro",
            "2 ajos",
            "1 cdta de pimienta blanca en grano",
            "2 cdas de azúcar moreno",
            "1 cda de salsa de pescado [Nº13]",
            "2 cdtas de salsa de ostras [Nº14]",
            "2 cdtas de soja",
            "⅛ cdta de bicarbonato",
            "1 cda de leche de coco",
            "1 cda de aceite"
          ]
        },
        {
          group: "Para pintar",
          items: [
            "40–50 ml de leche de coco, en dos cuencos (uno por mano; tira lo que sobre)"
          ]
        }
      ],
      beforeStart: [
        "Organízate: el adobo necesita 4 h como mínimo; mejor, déjalo hecho la víspera.",
        "Mete la carne 20–30 min en el congelador: firme, se corta en láminas finas mucho más fácil.",
        "Si tus brochetas son largas, córtalas a 10–12 cm: irán a remojo 1–2 h mientras la carne se adoba."
      ],
      steps: [
        "Corta la carne en láminas finas, con el cuchillo inclinado (al bies, unos 45°).",
        "Aplánalas con un mazo o con el culo de un cazo, entre dos hojas de film. Cuanto más las golpees, más tiernas.",
        "Maja en el mortero el cilantro, el ajo y la pimienta hasta hacer una pasta (vale la batidora). Añade el azúcar, la salsa de pescado, la de ostras, la soja, el bicarbonato, la cucharada de leche de coco y el aceite.",
        "Mezcla la carne con el adobo hasta que cubra todas las láminas. Tapa y a la nevera, 4 h como mínimo, o toda la noche.",
        "Si quieres ajustar la sal o el dulce, haz en una sartén un trocito de carne adobada y pruébalo antes de ensartar.",
        "Remoja las brochetas 1–2 h en agua: secas, se queman.",
        "Ensarta 3–4 trozos por brocheta, bien juntos y planos, sin trozos colgando (lo que cuelga se quema), y deja libre un extremo del palo para agarrarla.",
        "Coloca una tanda sobre la rejilla sin que se monten; caben menos de las que parece, y mejor tres tandas que una amontonada. Píntalas con la leche de coco del primer cuenco.",
        "Cocina 6–7 min (Air Fry). Dales la vuelta, píntalas con el segundo cuenco y cocina 4–5 min más (Air Fry).",
        "Están cuando los bordes se han tostado y caramelizado y la carne ya no está rosada por dentro (74 °C, si consigues pinchar el termómetro).",
        "Repite con el resto de tandas: 6–7 min, vuelta y 4–5 min más (Air Fry). Al terminar, tira la leche de coco que sobre: ha tocado carne cruda.",
        "Sírvelas calientes."
      ],
      tips: [
        "Para mojar: nước chấm de la receta 2, apartado sin usar.",
        "Con picante: ½ cdta de Lao Gan Ma [Nº12]."
      ],
      plating:
        "En manojo sobre papel de estraza, con un cuenco de arroz (glutinoso, si lo encuentras) y la salsa al lado, como el desayuno de la calle."
    },
    {
      id: 8,
      slug: "alitas-coreanas-gochujang",
      title: "Alitas coreanas de gochujang",
      shortTitle: "Alitas de gochujang",
      hanko: "양념치킨",
      country: "Corea",
      regionGroup: "corea",
      servings: "8 piezas para 2",
      time: "40 min",
      timeMinutes: 40,
      timeDetail: "10 min de trabajo + ~30 min de Crispi (la salsa se hace mientras)",
      difficulty: "Fácil",
      spice: "Pica un poco",
      spiceLevel: "mild",
      spiceNote: "Salsa dulce y picante",
      container: "3,8 L · 1 tanda",
      img: "img/p08.webp",
      baseCredit: "Well Plated",
      baseUrl: "https://www.wellplated.com/korean-air-fryer-chicken-wings/",
      jars: [8, 9, 10, 11],
      timers: [
        {
          id: "r8-1",
          label: "Tramo 1 · fundir grasa",
          minutes: 12,
          mode: "Air Fry",
          note: "Piel hacia arriba; al acabar, dales la vuelta con pinzas."
        },
        {
          id: "r8-2",
          label: "Tramo 2 · cocción",
          minutes: 12,
          mode: "Air Fry",
          note: "Mientras, hierve la salsa 1 min al fuego."
        },
        {
          id: "r8-3",
          label: "Remate crujiente",
          minutes: 5,
          mode: "Max Crisp",
          note: "5–6 min, gira a mitad · vigila desde el minuto 3 (74 °C)."
        }
      ],
      story:
        "A principios de los 80, Yoon Jong-gye, dueño de un local de pollo frito en Daegu, dio tras meses de pruebas con la salsa dulce y picante del yangnyeom.",
      howEaten:
        "Con cerveza —chimaek: chicken + maekju, «cerveza»— y rábano encurtido, como cena, picoteo o anju para acompañar la bebida.",
      drink: "Una caña bien tirada: es el chimaek.",
      word: {
        script: "양념치킨 · 치맥",
        reading: "yangnyeom chikin · chimaek",
        meaning: "«pollo sazonado» y «pollo + cerveza» (chimaek)."
      },
      leftoversTitle: "Otra vuelta",
      leftovers:
        "Esta salsa también va sobre el tofu crujiente de la receta 4, en vez de la suya.",
      ingredients: [
        {
          group: "Base",
          items: [
            "~550 g de alitas (8 piezas: muslito y ala separados)",
            "½ cdta de sal fina"
          ]
        },
        {
          group: "Salsa",
          items: [
            "2 cdas de soja baja en sal (o 1½ cdas de soja normal)",
            "2 cdas de sirope de arce",
            "1 cda de vinagre de arroz (o 1 cda de vinagre negro [Nº11])",
            "1 cda de ajo picado",
            "2 cdtas de jengibre picado",
            "½ cda de gochujang [Nº10] (o más)",
            "2 cdtas de aceite de sésamo [Nº9]"
          ]
        },
        {
          group: "Para servir",
          items: [
            "Cebolleta",
            "Sésamo negro [Nº8]"
          ]
        }
      ],
      beforeStart: [
        "Si las alitas vienen enteras, corta la punta y tírala; luego separa muslito y ala por la articulación, buscando con el cuchillo el punto blando entre los dos huesos.",
        "Si puedes, unas horas antes: sécalas, sálalas y déjalas destapadas en la nevera. La piel cruje más.",
        "Pica el ajo y el jengibre y deja la salsa medida junto al cazo."
      ],
      steps: [
        "Seca muy bien las alitas con papel de cocina y, si no lo hiciste antes, sálalas por todos lados. Piel seca, piel que cruje.",
        "Colócalas sobre la rejilla en una capa, con la piel hacia arriba y sin que se toquen mucho. Si no caben, pon los muslitos de pie contra las paredes del recipiente.",
        "Cocina 12 min (Air Fry). En este tramo se funde la grasa de la piel.",
        "Dales la vuelta con pinzas y cocina 12 min más (Air Fry).",
        "Mientras, en un cazo, pon soja, arce, vinagre, ajo, jengibre y gochujang. Lleva a hervor a fuego medio-alto y deja 1 min, removiendo con varillas, hasta que espese un poco.",
        "Pásala a un bol grande, donde luego quepan las alitas, y añade el aceite de sésamo fuera del fuego. Prueba: si la quieres más picante, más gochujang.",
        "Remate: cocina 5–6 min (Max Crisp), dándoles la vuelta a mitad. Vigila desde el minuto 3: es el tramo en que más fácil se pasan.",
        "Están cuando la piel se ve dorada y crujiente y el muslito marca 74 °C junto al hueso, sin tocarlo con la punta.",
        "Echa las alitas en el bol con parte de la salsa y remueve hasta que brillen. El resto, a un cuenco para mojar.",
        "Cebolleta y sésamo por encima, y a la mesa calientes."
      ],
      tips: [
        "Ojo: el remate es una adaptación; la receta original sube a 200 °C, que la Crispi no permite elegir."
      ],
      plating:
        "En una fuente o en el propio recipiente sobre su base, con la salsa para mojar al lado y, si tienes, rábano encurtido en dados."
    },
    {
      id: 9,
      slug: "yaki-onigiri",
      title: "Yaki onigiri con umeboshi u okaka",
      shortTitle: "Yaki onigiri",
      hanko: "焼きおにぎり",
      country: "Japón",
      regionGroup: "japon",
      servings: "3 onigiri",
      time: "35 min",
      timeMinutes: 35,
      timeDetail: "10 trabajo + ~25 Crispi (con el arroz ya cocido)",
      difficulty: "Media",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "Sabroso y tostado",
      container: "2,3 L · 1 tanda",
      img: "img/p09.webp",
      baseCredit: "Umami Recipes",
      baseUrl: "https://www.umami.recipes/recipe/AdFkOj0LyiyBfv1EXGWx",
      jars: [1, 2, 4, 5, 6, 8, 17],
      timers: [
        {
          id: "r9-1",
          label: "Costra · primera cara",
          minutes: 9,
          mode: "Air Fry",
          note: "Gira con espátula con cuidado."
        },
        {
          id: "r9-2",
          label: "Costra · segunda cara",
          minutes: 9,
          mode: "Air Fry",
          note: "Deben quedar firmes antes de empezar con el glaseado."
        },
        {
          id: "r9-3",
          label: "Glaseado (×3 pasadas)",
          minutes: 3,
          mode: "Air Fry",
          repeatTotal: 3,
          note: "2–3 min cada pasada · pinta las dos caras y repite 3 veces."
        }
      ],
      story:
        "En 1987 aparecieron en Ishikawa bolas de arroz carbonizado de hace unos 2.000 años: «el onigiri más antiguo». Hoy se cree que era arroz cocido envuelto, más tipo zongzi.",
      howEaten:
        "Se vende también congelado, y es tentempié de medianoche: solo, o en ochazuke, con té o caldo caliente por encima.",
      drink: "Genmaicha caliente (té verde con arroz tostado): arroz con arroz.",
      word: {
        script: "焼きおにぎり",
        reading: "yaki onigiri",
        meaning: "«bola de arroz asada» (焼き = asado a la parrilla; おにぎり = bola de arroz)."
      },
      leftoversTitle: "Si te sobra",
      leftovers:
        "Ochazuke: el onigiri en un bol, té verde o agua del shiitake [Nº17] caliente por encima, y furikake [Nº6].",
      ingredients: [
        {
          group: "Base",
          items: [
            "300 g de arroz recién cocido, aún caliente (japonés o redondo)",
            "Opcional: 1 cdta de furikake [Nº6] o de sésamo negro [Nº8] en el arroz"
          ]
        },
        {
          group: "Relleno (uno por onigiri)",
          items: [
            "½ umeboshi [Nº5] deshuesado",
            "u okaka: 1 g de katsuobushi [Nº4] con unas gotas de soja"
          ]
        },
        {
          group: "Glaseado",
          items: [
            "1 cda de azúcar",
            "2 cdas de soja",
            "1 cda de mirin [Nº1]",
            "1 cda de sake [Nº2]"
          ]
        },
        {
          group: "Además",
          items: [
            "Aceite para la rejilla",
            "Un cuenco de agua para mojarte las manos"
          ]
        }
      ],
      beforeStart: [
        "Cuece el arroz para que esté listo justo ahora: frío o de nevera no se compacta, y los triángulos se abren al girarlos.",
        "Prepara los rellenos: deshuesa la umeboshi y pártela; para el okaka, mezcla el bonito con unas gotas de soja.",
        "Templa el glaseado en un cazo pequeño, a fuego suave, hasta que se disuelva el azúcar.",
        "Pinta con aceite la rejilla del recipiente de 2,3 L: el arroz se pega."
      ],
      steps: [
        "Si usas furikake o sésamo, mézclalo con el arroz.",
        "Mójate las manos, para que no se pegue, y toma unos 100 g de arroz caliente. Hunde el pulgar en el centro, pon el relleno y tápalo con un poco más de arroz.",
        "Forma el triángulo: una mano, ahuecada en «V», hace la punta; la otra aprieta plana por encima. Gira el onigiri un tercio de vuelta y repite 3–4 veces. Aprieta firme, sin aplastar los granos.",
        "Comprueba que aguanta: cogido por una punta, no debe abrirse. Haz los otros dos igual, mojándote las manos cada vez.",
        "Colócalos sobre la rejilla, separados.",
        "Cocina 9 min, dales la vuelta con una espátula, con cuidado, y 9 min más (Air Fry). Deben formar una costra dorada y firme: es lo que los sostiene.",
        "Primera pasada: pinta la cara de arriba con glaseado, gíralos, pinta la otra y cocina 2–3 min (Air Fry).",
        "Segunda pasada, igual: glaseado por las dos caras y 2–3 min (Air Fry).",
        "Tercera pasada, igual: glaseado por las dos caras y 2–3 min (Air Fry).",
        "Buscas una costra brillante con algunos puntos tostados. Si se oscurecen demasiado, sáltate la última pasada o acórtala: no hace falta gastar todo el glaseado.",
        "Sírvelos calientes."
      ],
      tips: [
        "Truco: 1 cda del agua de remojo del shiitake [Nº17] en el glaseado (guardada en nevera, 1–2 días como mucho)."
      ],
      plating:
        "En un plato pequeño, con la punta hacia arriba y la cara más tostada a la vista, y un té caliente al lado."
    },
    {
      id: 10,
      slug: "daigaku-imo",
      title: "Daigaku imo — boniato caramelizado",
      shortTitle: "Daigaku imo",
      hanko: "大学芋",
      country: "Japón",
      regionGroup: "japon",
      servings: "Postre para 4",
      time: "50 min",
      timeMinutes: 50,
      timeDetail: "10 trabajo + 10 remojo + 25–30 Crispi (1 h 20 min en 2 tandas)",
      difficulty: "Fácil",
      spice: "No pica",
      spiceLevel: "none",
      spiceNote: "Postre caramelizado",
      container: "3,8 L · 1–2 tandas",
      img: "img/p10.webp",
      baseCredit: "RoundGlass Living",
      baseUrl: "https://roundglassliving.com/food/recipes/daigaku-imo",
      jars: [8, 9],
      timers: [
        {
          id: "r10-1",
          label: "Tramo 1 · antes de sacudir",
          minutes: 10,
          mode: "Air Fry",
          note: "Sacude el recipiente al acabar."
        },
        {
          id: "r10-2",
          label: "Tramo 2 · segundo dorado",
          minutes: 10,
          mode: "Air Fry",
          note: "Sacude otra vez al acabar."
        },
        {
          id: "r10-3",
          label: "Remate · bordes crujientes",
          minutes: 7,
          mode: "Air Fry",
          note: "5–10 min · prueba del palillo; al final haz el sirope."
        }
      ],
      story:
        "Nadie sabe seguro el porqué del nombre. La versión más contada: a principios de la era Shōwa, estudiantes de la Universidad de Tokio lo vendían para pagarse la matrícula.",
      howEaten:
        "En tiendas especializadas todo el año —en Asakusa hay varias, cerca del templo Sensō-ji—, templado o a temperatura ambiente; sabe más a otoño.",
      drink: "Moscatel de Valencia muy frío.",
      word: {
        script: "大学芋",
        reading: "daigaku imo",
        meaning: "«boniato de la universidad» (大学 = universidad; 芋 = tubérculo)."
      },
      leftoversTitle: "Si te sobra",
      leftovers:
        "Frío, al día siguiente, sobre yogur griego con un poco más de sésamo negro [Nº8].",
      ingredients: [
        {
          group: "Base",
          items: [
            "450 g de boniato pelado, en dados de 2,5 cm",
            "1 cdta de aceite de sésamo [Nº9] + 1 cdta de aceite neutro"
          ]
        },
        {
          group: "Glaseado",
          items: [
            "60 ml de sirope de arce",
            "1 cdta de soja",
            "14 g de mantequilla"
          ]
        },
        {
          group: "Para terminar",
          items: [
            "1 cda (9 g) de sésamo negro [Nº8]",
            "Opcional: matcha (el tuyo) y azúcar glas"
          ]
        }
      ],
      beforeStart: [
        "Corta los dados lo más iguales posible: si hay de varios tamaños, unos se queman y otros quedan crudos.",
        "Extiende un paño limpio para secarlos.",
        "Deja el sirope, la soja y la mantequilla medidos en un cazo pequeño."
      ],
      steps: [
        "Remoja los dados 10 min en agua fría.",
        "Escurre, aclara, vuelve a escurrir y extiéndelos sobre el paño. Sécalos muy bien: húmedos, se cuecen al vapor y no se doran.",
        "En un bol, mézclalos con los dos aceites hasta que brillen todos.",
        "Extiéndelos en una capa sobre la rejilla. Si se amontonan, haz dos tandas: deja la primera fuera, sobre una rejilla, y glasea todo junto al final.",
        "Cocina 10 min, sacude; 10 min más, sacude otra vez; y 5–10 min más (Air Fry).",
        "Están cuando los bordes se ven dorados y crujientes y un palillo entra sin resistencia hasta el centro.",
        "En los últimos minutos, calienta el sirope, la soja y la mantequilla a fuego medio hasta que se funda la mantequilla. Deja que hierva suave 1–2 min, hasta que la burbuja se haga más gruesa y quede pegajoso, no líquido. Cuidado: el sirope caliente quema mucho.",
        "Echa el boniato en un bol, vierte el sirope y mezcla con suavidad, con una espátula, para que se cubra sin romperse.",
        "Espolvorea el sésamo negro mientras el glaseado aún está pegajoso, para que se quede pegado.",
        "Sirve templado o a temperatura ambiente."
      ],
      tips: [
        "Truco: matcha con azúcar glas por encima, amargo contra dulce."
      ],
      plating:
        "En un bol o en vasitos, con palillos o brochetas para pinchar, y un velo de matcha con azúcar glas tamizado por encima si te apetece."
    }
  ],

  pantry: [
    {
      id: 1,
      name: "Hon mirin",
      brand: "Hakutsuru · 500 ml (~14 % alc.)",
      description: "Mirin auténtico: arroz glutinoso, koji y shochu; dulce, ~14 % de alcohol.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d01.webp",
      url: "https://www.orientalmarket.es/shop/hon-mirin-hakutsuru-500ml-alc14.html",
      recipes: [3, 6, 9],
      recipeNotes: { 6: "variante nanban" }
    },
    {
      id: 2,
      name: "Sake",
      brand: "Tanrei Junmai Hakutsuru · 180 ml",
      description: "Bebida japonesa de arroz pulido fermentado; 15–20 % de alcohol.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d02.webp",
      url: "https://www.orientalmarket.es/shop/sake-tanrei-junmai-hakutsuru-180-ml.html",
      recipes: [3, 6, 9]
    },
    {
      id: 3,
      name: "Ponzu de yuzu",
      brand: "Shibanuma · 300 ml",
      description: "Salsa cítrica: mirin, vinagre de arroz, bonito, alga y yuzu; ácida.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d03.webp",
      url: "https://www.orientalmarket.es/shop/salsa-ponzu-yuzu-katsuo-shibanuma-300ml.html",
      recipes: [1, 6]
    },
    {
      id: 4,
      name: "Katsuobushi",
      brand: "Wadakyu · 40 g",
      description: "Bonito listado cocido, ahumado y fermentado, en virutas: puro umami.",
      storage: "alacena",
      storageLabel: "Alacena · bien cerrado",
      img: "img/d04.webp",
      url: "https://www.orientalmarket.es/shop/lamina-de-bonito-wadakyu-40g.html",
      recipes: [1, 3, 4, 9],
      recipeNotes: { 4: "opcional" }
    },
    {
      id: 5,
      name: "Umeboshi con shiso",
      brand: "Nakata · 100 g",
      description: "Ume en salmuera, teñido de rojo con shiso; muy ácido y salado.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d05.webp",
      url: "https://www.orientalmarket.es/shop/umeboshi-shiso-nakata.html",
      recipes: [9]
    },
    {
      id: 6,
      name: "Furikake Noritama",
      brand: "Marumiya · 28 g",
      description: "Condimento seco para espolvorear el arroz: alga nori y huevo endulzado.",
      storage: "alacena",
      storageLabel: "Alacena · lugar seco",
      img: "img/d06.webp",
      url: "https://www.orientalmarket.es/shop/furikake-noritama-marumiya-30-g.html",
      recipes: [1, 5, 9],
      recipeNotes: { 1: "opcional", 5: "si sobra", 9: "opcional" }
    },
    {
      id: 7,
      name: "Yuzu kosho",
      brand: "S&B · 43 g",
      description: "Pasta fermentada de piel de yuzu, chile y sal; cítrica, picante suave.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d07.webp",
      url: "https://www.orientalmarket.es/shop/pasta-yuzu-kosho-con-pimienta-sb-43gr.html",
      recipes: [1, 6],
      recipeNotes: { 1: "otra vuelta" }
    },
    {
      id: 8,
      name: "Sésamo negro",
      brand: "Shikou · 190 g",
      description: "Más intenso que el blanco; terroso, con un punto amargo.",
      storage: "alacena",
      storageLabel: "Alacena · lugar fresco",
      img: "img/d08.webp",
      url: "https://www.orientalmarket.es/shop/sesamo-negro-sk-c12x190g-.html",
      recipes: [1, 3, 4, 5, 8, 9, 10]
    },
    {
      id: 9,
      name: "Aceite de sésamo",
      brand: "Camill · 150 ml",
      description: "Tostado, ámbar, aroma a fruto seco; para aliñar y rematar, no freír.",
      storage: "alacena",
      storageLabel: "Alacena · lejos de la luz",
      img: "img/d09.webp",
      url: "https://www.orientalmarket.es/shop/aceite-sesamo-camill-100-pure-150ml.html",
      recipes: [1, 3, 5, 8, 10]
    },
    {
      id: 10,
      name: "Gochujang",
      brand: "Sempio · 500 g",
      description: "Pasta coreana fermentada de chile, arroz glutinoso y soja; dulce, picante, sabrosa.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d10.webp",
      url: "https://www.orientalmarket.es/shop/pasta-gochujang-de-soja-fermentada-con-arroz-y-guindilla-sempio-500g.html",
      recipes: [3, 5, 8],
      recipeNotes: { 3: "variante coreana" }
    },
    {
      id: 11,
      name: "Vinagre negro Chinkiang",
      brand: "Heng Shun · 550 ml",
      description: "Vinagre de arroz glutinoso de Zhenjiang; suave, malteado, algo dulce.",
      storage: "alacena",
      storageLabel: "Alacena · lugar fresco",
      img: "img/d11.webp",
      url: "https://www.orientalmarket.es/shop/vinagre-perfumado-chinkiang-jumbo-550ml.html",
      recipes: [2, 4, 6, 8],
      recipeNotes: { 2: "otra salsa", 6: "nanban", 8: "sustituto" }
    },
    {
      id: 12,
      name: "Lao Gan Ma",
      brand: "210 g",
      description: "Chile crujiente en aceite, de Guizhou; salado, picante, se echa a cucharadas.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d12.webp",
      url: "https://www.orientalmarket.es/shop/salsa-picante-743030-laoganma-210g.html",
      recipes: [2, 4, 7],
      recipeNotes: { 7: "con picante" }
    },
    {
      id: 13,
      name: "Salsa de pescado",
      brand: "Cock · 200 ml",
      description: "Pescado (a menudo anchoa) fermentado con sal; salada, mucho umami.",
      storage: "alacena",
      storageLabel: "Alacena o nevera al abrir",
      img: "img/d13.webp",
      url: "https://www.orientalmarket.es/shop/salsa-pescado-cock.html",
      recipes: [2, 7]
    },
    {
      id: 14,
      name: "Salsa de ostras",
      brand: "Lee Kum Kee · 255 g",
      description: "Ostras cocidas y reducidas: espesa, oscura, dulce con punto salado.",
      storage: "nevera",
      storageLabel: "Nevera al abrir",
      img: "img/d14.webp",
      url: "https://www.orientalmarket.es/shop/salsa-de-ostras-lkk-255g.html",
      recipes: [7]
    },
    {
      id: 15,
      name: "Papel de arroz",
      brand: "Twin Lions 22 cm · 400 g",
      description: "Obleas de harina de arroz, tapioca, agua y sal; se ablandan mojándolas.",
      storage: "alacena",
      storageLabel: "Alacena · bien cerrado",
      img: "img/d15.webp",
      url: "https://www.orientalmarket.es/shop/papel-de-arroz-de-22-cm-twin-lions-400-g.html",
      recipes: [2]
    },
    {
      id: 16,
      name: "Fideo de cristal",
      brand: "Bioasia BIO · 100 g",
      description: "Fideo de almidón (p. ej., judía mungo); transparente al cocerlo.",
      storage: "alacena",
      storageLabel: "Alacena · lugar seco",
      img: "img/d16.webp",
      url: "https://www.orientalmarket.es/shop/fideo-de-cristal-bio-bioasia-100g.html",
      recipes: [2, 4],
      recipeNotes: { 4: "si sobra salsa" }
    },
    {
      id: 17,
      name: "Shiitake seco",
      brand: "Porto-Muiños ECO · 25 g",
      description: "Más umami que el fresco; su agua de remojo sirve de caldo.",
      storage: "alacena",
      storageLabel: "Alacena · bote hermético",
      img: "img/d17.webp",
      url: "https://www.orientalmarket.es/shop/shiitake-deshidratado-eco-porto-muinos-25g.html",
      recipes: [2, 9],
      recipeNotes: { 9: "truco agua remojo" }
    },
    {
      id: 18,
      name: "Harina de arroz",
      brand: "Cock · 400 g",
      description: "Arroz molido fino; sin gluten, el rebozo absorbe menos aceite.",
      storage: "alacena",
      storageLabel: "Alacena · bien cerrada",
      img: "img/d18.webp",
      url: "https://www.orientalmarket.es/shop/harina-de-arroz-400gm.html",
      recipes: [4, 6]
    }
  ],

  menus: [
    {
      id: "menu-1",
      number: "Menú 1",
      title: "Izakaya en casa",
      origin: "Japón",
      summary: "Pimientos de Padrón + Karaage + Yaki onigiri · unos 75 min de Crispi.",
      dishIds: [9, 6, 1],
      pantryIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18],
      prepNote: "Antes: adobo del karaage (1 h como mínimo) y arroz recién cocido.",
      timeline: [
        {
          order: "1.º",
          recipeId: 9,
          label: "Yaki onigiri",
          detail: "18 min + 3 pasadas de glaseado, unos 25 min (Air Fry). El onigiri aguanta templado."
        },
        {
          order: "2.º",
          recipeId: 6,
          label: "Karaage (2 tandas)",
          detail: "Unos 36 min (2 × 10 + 8 min, Air Fry). Reposo en rejilla mientras sale lo demás."
        },
        {
          order: "3.º",
          recipeId: 1,
          label: "Pimientos de Padrón",
          detail: "8–10 min (Air Fry): directos a la mesa, que se ablandan."
        }
      ],
      drink: "Highball o caña.",
      shoppingList: [
        { group: "Frescos", items: [
          { id: "m1-f1", text: "225 g de pimientos de Padrón (R1)" },
          { id: "m1-f2", text: "450 g de muslo de pollo deshuesado (R6)" },
          { id: "m1-f3", text: "1 pepino (R6)" },
          { id: "m1-f4", text: "1–2 limones (R1, R6)" },
          { id: "m1-f5", text: "Ajo y jengibre fresco (~4 cm) (R6)" },
          { id: "m1-f6", text: "1 huevo (R6)" }
        ]},
        { group: "Básicos del súper", items: [
          { id: "m1-b1", text: "300 g de arroz japonés o redondo (R9)" },
          { id: "m1-b2", text: "Salsa de soja japonesa (R6, R9)" },
          { id: "m1-b3", text: "Fécula de patata (~95 g) (R6)" },
          { id: "m1-b4", text: "Aceite en spray o suave (R6, R9)" },
          { id: "m1-b5", text: "Sal en escamas, sal gruesa, pimienta negra y azúcar (R1, R6, R9)" },
          { id: "m1-b6", text: "Bebida: whisky + soda o cerveza (highball o caña)" }
        ]}
      ]
    },
    {
      id: "menu-2",
      number: "Menú 2",
      title: "Calle de Saigón a Bangkok",
      origin: "Vietnam, Tailandia y Japón",
      summary: "Chả giò + Moo ping + Daigaku imo · 1 h 45 min – 2 h de Crispi: menú de sábado, que se sirve por rondas, como en la calle.",
      dishIds: [10, 2, 7],
      pantryIds: [8, 9, 11, 12, 13, 14, 15, 16, 17],
      prepNote: "La víspera: adobo del moo ping (toda la noche). El día: rollitos montados y a la nevera (1 h como mínimo); brochetas a remojo.",
      timeline: [
        {
          order: "1.º",
          recipeId: 10,
          label: "Daigaku imo",
          detail: "25–30 min (Air Fry): los dados esperan; el sirope, al fuego justo antes del postre."
        },
        {
          order: "2.º",
          recipeId: 2,
          label: "Chả giò (2 tandas)",
          detail: "25–30 min cada una (Air Fry). Primera ronda a la mesa."
        },
        {
          order: "3.º",
          recipeId: 7,
          label: "Moo ping (2–3 tandas)",
          detail: "10–12 min por tanda (Air Fry): segunda ronda, mojando en el nước chấm apartado."
        }
      ],
      drink: "Lager muy fría.",
      shoppingList: [
        { group: "Frescos y carnicería", items: [
          { id: "m2-f1", text: "225 g de cerdo picado (R2)" },
          { id: "m2-f2", text: "500 g de presa o aguja de cerdo (R7)" },
          { id: "m2-f3", text: "450 g de boniato (R10)" },
          { id: "m2-f4", text: "1 zanahoria y 1 chalota (R2)" },
          { id: "m2-f5", text: "1 manojo de cilantro con raíces o tallos (R7)" },
          { id: "m2-f6", text: "Ajo (R2, R7) y jengibre fresco (R2)" },
          { id: "m2-f7", text: "1–2 limas (R2)" },
          { id: "m2-f8", text: "Lechuga y hierbas frescas para servir (R2)" }
        ]},
        { group: "Básicos del súper", items: [
          { id: "m2-b1", text: "Leche de coco (~65 ml) (R7)" },
          { id: "m2-b2", text: "60 ml de sirope de arce y 14 g de mantequilla (R10)" },
          { id: "m2-b3", text: "Salsa de soja (R7, R10)" },
          { id: "m2-b4", text: "Azúcar blanco, azúcar moreno y bicarbonato (R2, R7)" },
          { id: "m2-b5", text: "Pimienta blanca (en grano y molida), sal y aceite neutro (R2, R7, R10)" },
          { id: "m2-b6", text: "Brochetas de madera de 10–12 cm (R7)" },
          { id: "m2-b7", text: "Opcional postre: matcha (ya en casa) y azúcar glas (R10)" },
          { id: "m2-b8", text: "Bebida: cerveza lager rubia muy fría" }
        ]}
      ]
    },
    {
      id: "menu-3",
      number: "Menú 3",
      title: "Noche coreana con guiño de Kioto",
      origin: "Corea y Japón",
      summary: "Alitas + Salmón con gochujang + Nasu dengaku (versión clásica, sin gochujang: ya hay bastante) · unos 65 min de Crispi.",
      dishIds: [8, 3, 5],
      pantryIds: [1, 2, 4, 8, 9, 10, 11],
      prepNote: "Si puedes, sala las alitas unas horas antes y déjalas destapadas en la nevera. Prepara el glaseado de la berenjena y aparta 1 cda del glaseado del salmón antes de pintar.",
      timeline: [
        {
          order: "1.º",
          recipeId: 8,
          label: "Alitas · base",
          detail: "12 + 12 min (Air Fry). Fuera, a la rejilla."
        },
        {
          order: "2.º",
          recipeId: 3,
          label: "Nasu dengaku",
          detail: "12–15 + 8–10 min (Air Fry). Mientras, la salsa de las alitas."
        },
        {
          order: "3.º",
          recipeId: 8,
          label: "Alitas · remate",
          detail: "5–6 min (Max Crisp): vuelven a la mesa crujientes y a 74 °C. Entrante."
        },
        {
          order: "4.º",
          recipeId: 5,
          label: "Salmón con gochujang",
          detail: "11–14 min (Air Fry) mientras os coméis las alitas; sale con la berenjena."
        }
      ],
      drink: "Caña (chimaek) y, con el salmón, rosado.",
      shoppingList: [
        { group: "Frescos", items: [
          { id: "m3-f1", text: "~550 g de alitas de pollo (8 piezas) (R8)" },
          { id: "m3-f2", text: "2 lomos de salmón de 150–200 g (R5)" },
          { id: "m3-f3", text: "1 berenjena de 18 cm como máximo (R3)" },
          { id: "m3-f4", text: "1 manojo de cebolletas (R3, R5, R8)" },
          { id: "m3-f5", text: "Ajo y jengibre fresco (R5, R8)" }
        ]},
        { group: "Básicos del súper", items: [
          { id: "m3-b1", text: "Miso clásico (ya en casa) (R3)" },
          { id: "m3-b2", text: "Salsa de soja japonesa y soja baja en sal (R5, R8)" },
          { id: "m3-b3", text: "Sirope de arce (2 cdas) y vinagre de arroz o negro [Nº11] (R8)" },
          { id: "m3-b4", text: "Azúcar blanco, azúcar moreno y sal fina (R3, R5, R8)" },
          { id: "m3-b5", text: "Opcional guarnición: arroz blanco, judías/espárragos y rábano encurtido" },
          { id: "m3-b6", text: "Bebida: cerveza (chimaek) y vino rosado de Navarra" }
        ]}
      ]
    }
  ],

  crispiGuide: {
    modes: [
      {
        name: "Air Fry",
        purpose: "Casi todo, con poco o nada de aceite. No para congelados.",
        inBook: "Todas las recetas",
        accent: true
      },
      {
        name: "Max Crisp",
        purpose: "Congelados envasados (patatas, nuggets).",
        inBook: "El último golpe de las alitas (8)",
        accent: true
      },
      {
        name: "Roast",
        purpose: "Piezas grandes de carne.",
        inBook: "—",
        accent: false
      },
      {
        name: "Recrisp",
        purpose: "Sobras, para que vuelvan a crujir. No para congelados.",
        inBook: "«Si te sobra» (chả giò, karaage)",
        accent: true
      },
      {
        name: "Keep Warm",
        purpose: "Mantener caliente hasta servir.",
        inBook: "Si la mesa se retrasa",
        accent: false
      }
    ],
    temperatures: [
      { temp: "74 °C", what: "Pollo y cerdo", detail: "En el centro del trozo o junto al hueso (sin tocarlo): chả giò, karaage, moo ping y alitas." },
      { temp: "63 °C", what: "Salmón", detail: "Pinchando el termómetro de lado hasta el centro de la parte más gruesa del lomo." }
    ],
    buttonsAndSetup: [
      "START/POWER: enciende. Con el pod puesto, empieza o para. Mantenlo 2 s para apagar.",
      "MODE: pasa de un modo a otro (la temperatura no se elige: la pone cada modo).",
      "TIME – / +: cambia el tiempo, antes o durante la cocción.",
      "No hace falta precalentar.",
      "Con el recipiente grande (3,8 L) o el mediano (2,3 L), el pod va siempre sobre el adaptador, hasta que haga clic.",
      "Las asas del recipiente quedan a los lados del pod, no delante y detrás. Si la pantalla dice «LID», el pod no está bien asentado.",
      "Deja 15 cm libres alrededor y por encima."
    ],
    goldenRules: [
      "Rejilla puesta siempre que quieras crujiente: el aire pasa por debajo.",
      "Una sola capa. Si se monta, sacude a mitad de tiempo.",
      "Levantar el pod pausa la cocción: sacude o da la vuelta y vuelve a pulsar START.",
      "Las proteínas en trozos de unos 2,5 cm se hacen antes.",
      "Verdura fresca y patata: al menos 1 cucharada de aceite.",
      "Rebozados: harina, huevo y pan rallado (o panko), y aprieta bien para que el ventilador no lo levante.",
      "Lo ligero sale volando: sujétalo con un palillo.",
      "No mezcles en la misma tanda crudo, congelado y precocinado.",
      "Saca la comida en cuanto acabe el tiempo: dentro se sigue haciendo.",
      "Termómetro de pincho: pollo y cerdo a 74 °C, salmón a 63 °C."
    ],
    glassAndCleaning: [
      "Nada frío en el cristal caliente, ni nada caliente en el cristal frío.",
      "No apoyes el cristal caliente en superficies frías o mojadas.",
      "Su base aislante deja ponerlo en la mesa: puedes servir y comer del propio recipiente.",
      "Con su tapa sirve para guardar en la nevera, el congelador o el microondas, pero no lo tapes recién hecho.",
      "No va al horno ni al fuego.",
      "Recipientes, rejillas, adaptador y tapas: lavavajillas (las tapas, arriba).",
      "El pod, solo con un paño húmedo. Nunca al agua.",
      "Deja enfriar el cristal poco a poco antes de lavarlo. El adaptador quema unos 10 min."
    ],
    errors: [
      { code: "«LID»", fix: "Recoloca el pod o el adaptador hasta notar el clic (las asas del recipiente quedan a los lados)." },
      { code: "«E»", fix: "Avería; llama a Ninja (900 839 453)." },
      { code: "Humo negro", fix: "Desenchufa y espera a que se enfríe." },
      { code: "Pantalla en negro", fix: "Está en reposo; pulsa START/POWER." }
    ]
  }
};

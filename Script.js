(function () {
  "use strict";
  /* ---------- Configuración ---------- */
  var YEAR = 2026;        
  var MONTH = 11;         
  var TOTAL_DAYS = 24;

  function getNow() {
    var param = new URLSearchParams(window.location.search).get("fecha");
    if (param) {
      var d = new Date(param + "T12:00:00");
      if (!isNaN(d.getTime())) return d;
    }
    return new Date();
  }

  /* ---------- Contenido (edítalo a tu gusto) ----------
     kind:   carta | cupon | reto | recuerdo | nota | final
     wide:   true -> la tarjeta ocupa 2 columnas
     acrostic: true -> la primera estrofa se muestra como acróstico
                       (primera letra de cada verso grande y en color)
     riddle: acertijo que hay que responder antes de ver el body
     answer: respuesta o lista de respuestas válidas para el acertijo
     previewText: texto corto para la tarjeta cuando el body está oculto
     image:  URL opcional (se ve en la tarjeta y en la ventana)
     coupon: código opcional del vale
     links:   lista opcional de enlaces: [{ text: "Nuestra canción", url: "https://..." }]
     gallery: lista opcional de fotos: ["foto1.webp", "foto2.webp"]
     audio:   archivo o URL de audio opcional: "mensaje.mp3"
     video:   archivo o URL de video opcional: "video.mp4"
     beforeAfter: comparador de dos fotos superpuestas (día 8):
                  { before, after, beforeAlt, afterAlt, beforeLabel,
                    afterLabel, title, hint, caption, start }
                  `start` es la posición inicial de la barra (0-100).
     tree:    true -> muestra el árbol luminoso (día 24)
     candle:  true -> muestra la velita animada (día 7)
     game:    minijuego Happy Bird (día 12):
              { target, coupon, avatar, text }
     puzzle:  rompecabezas de arrastrar y soltar (día 15):
              { image, imageAlt, pieces, title, hint, winTitle, winText,
                winToast }
              `image` es la foto del rompecabezas, independiente de la
              `image` del día (esa se queda para la tarjeta). `pieces` es la
              cantidad de piezas (25 = 5×5). La foto y la cantidad se cambian
              solo desde aquí, no desde la interfaz.
     (en body puedes usar saltos de línea con \n)

     Estilo opcional por día (si no lo pones, todo queda como ahora):
       align:     "center" | "right" -> alinea el texto de la tarjeta y la ventana
       textSize:  "sm" | "lg" | "xl" -> tamaño del texto del body
       font:      "display" | "mono" -> tipografía del texto del body
       textColor: "rosa" o "#c04a7a" -> color del texto del body
                  (rojo, verde, oro, azul, rosa, morado, naranja,
                   menta, gris, vino, cafe o cualquier color #hex)

     Formato dentro de cualquier body:
       <b>texto</b> / <strong>texto</strong>   -> negrita
       <i>texto</i> / <em>texto</em>           -> cursiva
       <u>texto</u>                            -> subrayado
       <grande>texto</grande>                  -> más grande
       <enorme>texto</enorme>                  -> aún más grande
       <pequeno>texto</pequeno>                -> más pequeño
       <rojo>texto</rojo>                      -> rojo
       <verde>texto</verde>                    -> verde
       <oro>texto</oro>                        -> dorado
       <azul>texto</azul>                      -> azul
       <rosa>, <morado>, <naranja>, <menta>, <gris>, <vino>, <cafe>
       <color:#ff8800>texto</color>            -> color personalizado
       <centro>texto</centro>                  -> línea centrada
       <derecha>texto</derecha>                -> línea a la derecha
       <izquierda>texto</izquierda>            -> línea a la izquierda
       <serif>texto</serif>                    -> letra elegante
       <mono>texto</mono>                      -> letra de máquina
       <mayus>texto</mayus>                    -> MAYÚSCULAS
     Se pueden combinar: <grande><b><rojo>texto</rojo></b></grande>

     Cada etiqueta se cierra sola al final de su línea, aunque olvides
     escribir el cierre. Si repites la apertura (<b>texto<b>) también
     se interpreta como cierre.
  ------------------------------------------------------ */

  var IMG_CHOCOLATE = "https://www.sdpnoticias.com/resizer/v2/RH4PXC5WENH4RIGTIVYKM2X5KU.jpg?smart=true&auth=6f41c1613ef61e793469365fe22f9e65bac15b71d215ca82c94761925ee65cb3&width=1200&height=628";
  var IMG_FINAL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs_0OUzJ6Bz6ytCJBCls9RLgKsnsLeJG7pTlHajiDr-w&s=10";
  var IMG_CORONA = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPtlmfBTm6iU1iWLX_CMcULgUWThpDQJsycN_5z2Wkkse32UtAxv76u1I&s=10";

  var DAYS = [
    { day: 1, kind: "carta", wide: true, title: "Inicio de diciembre", 
      image: IMG_CHOCOLATE, imageAlt: "Taza de chocolate caliente junto a una carta navideña",
      body: "¡Feliz diciembre! Hoy empieza nuestro calendario de Adviento. Cada día encontrarás una sorpresa diferente: un recuerdo, un reto, un cupón o una nota especial. ¡Disfrútalo! \nEsta idea se me ocurrio ya que lo vi en un video y me pareció muy bonito y me recordo a ti, así que decidí hacerlo para ti para que disfrutes esta navidad. \n\nEspero que te guste y que lo disfrutes tanto como yo disfruté prepararlo.\n Te dejo unas fotos de nuestra primera navidad juntos y te hagan muy feliz haci como a mi me hace feliz estar contigo. \n🎄🎄<b>¡Feliz Navidad!</b> 🎅🎅 \nCon cariño, tu persona favorita💗.\n\n PD: solo se abre una tarjeta por dia porque se que eres muy desesperada.",
      gallery: ["./img/img1.webp", "./img/img2.webp"],
      action: "Guardar recuerdo" },
    { day: 2, kind: "cupon", title: "Papitas",
      body: "Vale por una de las cosas que mas te gusta en esta vida, <b>las papitas de limon🍟🍋‍🟩<b>.\n\nPero hoy no va a ser un dia tan sencillo, mira este acertijo y guarda su respuesta para mas adelante:\n<i><b>'Todos lo tenemos, pero nadie lo puede guardar. Contigo siempre se me pasa volando, y aun así es el mejor regalo que se puede dar.'<i>\n\n<azul><b>¿Qué es? <i>Pista: 6 letras.<i><b><azul>\n\n<b><rojo>PD:<rojo><b> Los cupones me los debes enviar al interno para ocuparlos solo tienen un uso💗", coupon: "PAPITAS-02DIC" },
    { day: 3, kind: "reto", title: "Manos a la masa",
      body: "<grande><b><rojo>COMPETENCIA\n\n<b>Reto de hoy<b>: Como aún tienes mantequilla y cosas para hacer galletas, el reto que te propongo hoy jueves sera cocinar y el que mejor decore las galletas se ganara un premio por parte del perdedor, <i>el premio lo eligieremso como tu quieras<i>.\n\nVamos a ver quien a mejorado mas con sus habilidades en la cocina,\n<b>!MANOS A LA MASA!</b>",
      gallery: ["./img/img3.webp"], 
      action: "Marcar como completado" },
    { day: 4, kind: "recuerdo", wide: true, title: "Corona de pino", image: IMG_CORONA, imageAlt: "Corona de pino con luces y adornos navideños",
      body: "Ya van 3 navidades que veremos juntos y cada una te amo mas y me gustaria pasar el resto contigo y formar una familia solo contigo por el resto de las navidades que vean mis ojos, ya sea una o mil.\n\nAqui tienes el otro acertijo:\n<b><i>'Brillo en la punta del árbol y una noche guié a tres reyes hasta un portal. En el cielo soy una entre millones, y aun así hay quien me pide deseos.'\n\n<azul><b>¿Qué soy? Pista: 8 letras</b>\n\n<i>PD:La palabra anterior fue tiempo", action: "Guardar recuerdo",
      gallery: ["./img/img43.webp", "./img/img7.webp", "./img/img23.webp", "./img/img21.webp"] },
    { day: 5, kind: "nota", title: "Acrostico navideño", acrostic: true,
      body: "Son más bonitas las luces cuando estás cerca,\nAún falta todo por vivir juntos.\nReparas lo que se rompe con un abrazo,\nAmándote cada día un poco más.\n\nEsto es lo que siento cada vez que escucho tu nombre o leo tu nombre", action: "Guardar recuerdo" },
    { day: 6, kind: "cupon", title: "Cine y un buen masaje", ticTacToe: true,
      body: "Se que no estamos en los mejores momentos, pero nos amamos y eso es lo que importa entonces que te parece un poco de tranquilidad y que nos demostremos lo mucho que nos queremos.\n\nVeamos una pelicua, tú eliges la película que quieras; debe ser entretenida, y yo me encargo de los masajes por el tiempo que quieras en la película y tú de los mimos.\n\n<i>PD:Los cupones me los debes enviar al interno para ocuparlos solo tienen un uso, y se usan el dia que me los envies💗\n\n<i>PD:Que te vaya bien comprando ropa.", coupon: "CINE-MASAJE-06" },
    { day: 7, kind: "reto", big: true, previewIgnoreColors: true, candle: true, title: "Dia de las velitas",
      body: "<rojo><grande>Un dia mas en nuestra historia\n\nHoy es el dia de las velitas y la velita que mas se demore en apagarse es el ganador del premio; unos mimos, abrazos o besos por parte del perdedor; el ganador escoge.\n\nTe dejo unas fotos de las veces que hemos prendido velitas juntos y te dejo el otro acertijo más:\n<i><b>'Tengo dos brazos y no tengo cuerpo. No me compran ni me venden, solo me dan. Si me das largo y fuerte, arreglo hasta el peor día'.\n\n<b><azul>¿Qué soy?Pista: 6 letras.</b>\n\n<i>PD:La palabra anterior fue <b>'Estrella'<b> y la anterior a esa fue <b>'Tiempo'<b><i>",
      action: "Marcar como completado",
      gallery: ["./img/img14.webp", "./img/img11.webp", "./img/img4.webp", "./img/img16.webp"] },
    { day: 8, kind: "recuerdo", title: "Recuerdos",
      body: "En este dia quiero mostrarte y que recuerdes algunas de las cosas que te hice alguna vez y quizas no te cuerdas.\n\n<centro><b><rojo><grande>💗💗Te amo mucho💗💗<b><rojo></centro>\nEspero que te guste y que te haga recordar lo mucho que te amo y lo mucho que me haces feliz.",
      beforeAfter: {
        before: "./img/antes.webp",
        after: "./img/despues.webp",
        beforeAlt: "Nosotros de pie junto a la figura de luces",
        afterAlt: "Nosotros arrodillados junto a la figura de luces",
        beforeLabel: "Antes",
        afterLabel: "Después",
        title: "Antes y después",
        hint: "Desliza la barra para comparar",
        caption: "💗Tu y yo para siempre💗",
        start: 50
      },
      audio: "./audio/audio.ogg",
      links: [{text: "Felíz primer año",url: "https://beautiful-melomakarona-59a987.netlify.app"},{text: "Te amo mucho",url: "https://elaborate-alpaca-676927.netlify.app"}] },
    { day: 9, kind: "reto", title: "Dia de fotos",
      body: "Recreemos fotos viejas y fotos que siempre hemos querido, que este sea la navidad con mas fotos de nuestra historia juntos, mua mua.",
      gallery: ["./img/foto1.webp", "./img/foto2.webp", "./img/foto3.webp", "./img/foto4.webp",
                "./img/foto5.webp", "./img/foto6.webp", "./img/foto7.webp", "./img/foto8.webp",
                "./img/foto9.webp", "./img/foto10.webp", "./img/foto11.webp", "./img/foto12.webp",
                "./img/foto13.webp", "./img/foto14.webp", "./img/foto15.webp", "./img/foto16.webp"],
      action: "Guardar recuerdo" },
    { day: 10, kind: "reto", title: "Playlist navideña",
      body: "Hoy es un dia mas tranquilo, entonces quiero que hagamos una playlist para lo que quieras, no tiene que ser especificamente navideña, puede ser para coger o para lo que quieras.\n\nAdemas quiero que veas",beforeAfter: {
        before: "./img/luna1.webp",
        after: "./img/luna2.webp",
        beforeAlt: "luna 1",
        afterAlt: "luna 2",
        beforeLabel: "Luna de cuando nacíste",
        afterLabel: "Luna de cuando nací",
        title: "Tú luna y mi luna",
        hint: "Desliza la barra para comparar",
        caption: "💗Tu y yo desde el cielo💗",
        start: 50
      }, 
      links: [{text:"Playlist", url:"https://open.spotify.com/playlist/5ZxQVaKdyl4QOYxvnqYVU3?si=d0d6d5d63209459c&pt=08ba250b382e3873f73726e6e330eeb8"}],
      action: "Marcar como completado" },
    { day: 11, kind: "nota", title: "Lo que más me gusta",
      body: "Cinco cosas pequeñas de ti que me hacen feliz sin que te des cuenta:<grande>\n\n<rojo><b>1-<rojo><b>Que me abraces de repente.\n<rojo><b>2-<b><rojo><b>Que me beses de repente.\n<rojo><b>3-<b><rojo><b>Que me digas cosas lindas.\n<rojo><b>4-<b><rojo><b>Cuando te pones mimada y quieres mi amor como un bebe.\n<rojo><b>5-<b><rojo><b>Cuando me miras como perro regañado\n\nY muchas cosas mas que no puedo nombrar pero todo me encanta de ti. te amo muchisimo mvd, ya casi vamos por la mitad.", action: "Guardar nota" },
    { day: 12, kind: "carta", wide: true, title: "Promesa del proximo año",
      game: {
        target: 20,
        coupon: "BIRD-20",
        avatar: "./img/cinna.gif",
        text: "Vale por un premio especial de Navidad: un dia cumpliendo y haciendo todo lo que quiera, solo uno."
      },
      riddle: "Soy suave y calentita. No soy un abrigo, pero en las noches de película me compartes, y cuando hace frío nos envuelve a los dos.\n¿Qué soy? Pista: 5 letras o su diminutivo.",
      answer: ["manta", "mantita"],
      previewText: "Resuelve el acertijo y juega a Flappy Cinna para ganar un cupón especial.",
      body: "Ya vamos por la mitad de este calendario. Y a día de hoy no tengo nada mas para decir, que estoy muy orgulloso de ti y que cada dia te amo mas, y que me comprometo a mejorar como pareja, y algún dia esposarte; es decri comprometerme contigo.", action: "Guardar recuerdo" },
    { day: 13, kind: "cupon", title: "Masaje de 20 minutos",
      body: "Vale por un masaje de espalda con música navideña de fondo o lo que quieras. Sin prisa y sin móviles.", coupon: "MASAJE-13DIC" },
    { day: 14, kind: "reto", wide: true, title: "Metas para 2027 entre los dos",
      body: "Reto de hoy: vamos a hacer una lista de metas y deseos entre los dos para este nuevo año nos llene de muchas cosas lindas.\n\n <rojo><b>Acertijo:<b><rojo><i><n>'Soy uno de los tres regalos que le llevaron al niño en el portal. Soy amarillo, brillo y valgo mucho, pero lo mejor que tienes no se compra conmigo'.\n\n<b><azul>¿Qué soy? Pista: 3 letras.", action: "Marcar como completado" },
    { day: 15, kind: "recuerdo", title: "Rompecabezas de invierno", image: "https://i.pinimg.com/736x/79/92/b2/7992b20201b41866995132312103f68c.jpg", imageAlt: "Foto de invierno con luces y nieve",
      body: "Hoy la foto es un juego: arrastra cada pieza hasta su hueco. Si no encaja, vuelve a intentarlo; cuando todas estén en su sitio, la foto aparecerá completa.\n\n<i>Cada pieza tiene un único lugar. Tómate tu tiempo y disfruta el armado.</i>",
      puzzle: {
        image: "./img/15.webp",
        imageAlt: "Foto de invierno de la pareja",
        pieces: 25,
        title: "Arma la foto",
        hint: "Arrastra cada pieza a su hueco. Si no encaja, vuelve a intentarlo.",
        winTitle: "¡Rompecabezas completado!",
        winText: "Cada pieza encontró su sitio, igual que tú y yo.",
        winToast: "¡Lo lograste! Foto completa."
      },
      action: "Guardar recuerdo" },
    { day: 16, kind: "cupon", title: "tú decides",
      body: "Otro cupón para otras papitas porque se que te encantan, este cupon puede ser canjeado tambien y pagado por especie a la persona.", coupon: "Papitas-16DIC" },
    { day: 17, kind: "nota", title: "Carta corta",
      body: "Hay días en que solo hace falta decirlo: gracias por estar. Gracias por todo este año. Este año hemos pasado tanto por cosas buenas como malas, al fin y a cabo somos humanos pero lo importante es que cada día luchamos por estar juntos y seguir adelante, muchas gracias por hacer parte de mi vida y de esta navidad. Te amo de aqui hasta el infinito a velocidad de carol de ida y regreso, mua mua.", 
      audio: "./audio/2.ogg",
      video: "./video/video.mp4",
      action: "Guardar recuerdo" },
    { day: 18, kind: "reto", title: "Escribe un deseo", riddle: "Siempre estoy por llegar, pero nunca me alcanzas: cuando llego, ya me llaman 'hoy'. Contigo quiero que sean los más bonitos.\n¿Qué soy?Pista: 6 letras",
      answer: ["Mañana", "mañana", "manana", "Manana"],
      body: "Reto de hoy: escribe un deseo para el año nuevo en un papelito y guárdalo hasta el 31, para que lo leamos. \n\n<i>PD:Ya casi se acaban los acertijos solo te faltan 3, estas lista para saber que hacer con todas estas respuestas ??", action: "Marcar como completado"},
    { day: 19, kind: "nota", title: "Magia",
      body: "Vale por un cupon magico, lo puedes canjear por lo que quiera y no me puedo negar. Quedo en tus manos", coupon: "MAGIA-19DIC" },
    { day: 20, kind: "reto", wide: true, title: "Tarjeta hecha a mano",
      riddle: "Cada 7 de diciembre me encienden, lloro lágrimas de cera y alumbro deseos. Cuanto más trabajo, menos soy'.\n¿Qué soy? Pista: 4 letras.",
      answer: ["Vela", "vela", "VELA"],
      body: "Analiza cada cosa y ponte en el rol de un detective, ve hallando la contraseña y no solo eso, sino tambien en donde se podra poner dicha contraseña.\n\nAdemas quiero decirte que las palabras no son suficientes para expresar lo mucho que siento por, todas estas palabras se me quedarian cortas y ni la pagina lograria abrir, entonces lo resumo en una sola frase y es que por mas tropiezos, caidas o problemas, eres la persona con la que quiero seguir adelanta, paso a paso pero agarrado de tu mano. ", action: "Marcar como completado" },
    { day: 21, kind: "nota", title: "La noche más larga",
      body: "<b><rojo>Hoy es el solsticio<b></rojo>: la noche más larga del año. Asi como aquella noche en la cual viniste a mi casa por primera vez con ojos de amor, para mi fue la noche mas larga de mi vida, una noche infinita que ojala durara para siempre, para ver tus hermosos ojos mirandome a mi y solo a mi.", action: "Guardar recuerdo" },
    { day: 22, kind: "cupon", title: "Paseo de luces",
      body: "Vale por un paseo en un picnigth.", coupon: "LUCES-22DIC" },
    { day: 23, kind: "carta", wide: true, title: "Víspera de Navidad",
      riddle: "Última pista antes de Nochebuena: mañana el regalo más grande te está esperando y deberas saber como decifrarlo, estoy seguro que lo haras super rapido. Acertijo: Soy el último de los doce, pero el primero en el que se encienden las luces, huele a buñuelos y empiezan las novenas.\n ¿Qué soy?Pista: soy un mes.",
      answer: ["Diciembre", "diciembre", "DICIEMBRE"],
      body: "Quiero decirte que he disfrutado hacerte cada uno de estos dia y esta pagina en general, te amo te amo mucho, ya mañana es el dia de navidad y ojala la pasemos muy bien y tambien te haya gustado hacer todo esto conmigo mua.", action: "Guardar recuerdo", tree: true },
    { day: 24, kind: "final", title: "Regalo especial de Nochebuena", image: IMG_FINAL, imageAlt: "Cinnamoroll navideño sobre una nube con estrellas doradas y regalo",
      riddle: "Aqui va la contraseña que aprendiste y descubriste durante todo este trayecto en el calendario\nPista: 8 letras.",
      answer: ["TEAMOMVD", "teamomvd", "Teamomvd", "TeAmOmvD", "TeAmOmvd", "TEAMOMvD", "TEAMOMVd", "TEAMOMVD"],
      body: "Bueno, haz llegado al final pero aun queda algo que puedes hacer para obtener mas pistas de lo que recebiras, siempre viste a un cinna siempre que hacias algo pero nunca te pusiste a pensar que pasaba si lo tocabas, pues por ahi va el punto final", action: "Abrir regalo"}
  ];

  /*Respuestas de los acertijos.*/
  var RIDDLE_ANSWERS = [
    { day: 2, letter: "T", word: "Tiempo" },
    { day: 4, letter: "E", word: "Estrella" },
    { day: 7, letter: "A", word: "Abrazo" },
    { day: 12, letter: "M", word: "Manta" },
    { day: 14, letter: "O", word: "Oro" },
    { day: 18, letter: "M", word: "Mañana" },
    { day: 20, letter: "V", word: "Vela" },
    { day: 23, letter: "D", word: "Diciembre" }
  ];

  // Opciones de estilo por día: escala del texto y colores con nombre.
  var TEXT_SCALES = { sm: 0.92, lg: 1.12, xl: 1.28 };
  var TEXT_COLORS = {
    rojo: "#ad312f",
    verde: "#1b4332",
    oro: "#5d4200",
    dorado: "#5d4200",
    azul: "#2f5d8a",
    rosa: "#b74a70",
    morado: "#6b4a9e",
    naranja: "#c4651f",
    gris: "#5b625d",
    cafe: "#7a5535",
  };

  var KIND_META = {
    carta:    { label: "Carta",    icon: "mail" },
    cupon:    { label: "Cupón",    icon: "confirmation_number" },
    reto:     { label: "Reto",     icon: "emoji_events" },
    recuerdo: { label: "Recuerdo", icon: "photo_camera" },
    nota:     { label: "Nota",     icon: "favorite" },
    final:    { label: "Gran sorpresa final", icon: "redeem" }
  };

  var MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* ---------- Referencias al DOM ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid");
  var progressLabel = $("progress-label");
  var statusTitle = $("status-title");
  var statusSub = $("status-sub");
  var statusCard = $("status-card");
  var brandTree = $("brand-tree");
  var statusGift = $("status-gift");
  var answersOpen = $("answers-open");
  var answersModal = $("answers-modal");
  var answersList = $("answers-list");
  var answersEmpty = $("answers-empty");
  var answersSubtitle = $("answers-subtitle");
  var answersCount = $("answers-count");
  var answersSecret = $("answers-secret");
  var toast = $("toast");
  var toastMessage = $("toast-message");
  var modal = $("modal");
  var modalBadge = $("modal-badge");
  var modalTitle = $("modal-title");
  var modalSubtitle = $("modal-subtitle");
  var modalImage = $("modal-image");
  var modalTree = $("modal-tree");
  var modalCandle = $("modal-candle");
  var modalTicTacToe = $("modal-tictactoe");
  var modalGame = $("modal-game");
  var gameStage = $("game-stage");
  var gameCanvas = $("game-canvas");
  var gameOverlay = $("game-overlay");
  var gameOverlayEyebrow = $("game-overlay-eyebrow");
  var gameOverlayTitle = $("game-overlay-title");
  var gameOverlayText = $("game-overlay-text");
  var gameStartBtn = $("game-start");
  var gameAvatar = $("game-avatar");
  var gameScoreEl = $("game-score");
  var gameLevelEl = $("game-level");
  var gameBestEl = $("game-best");
  var gameTargetEl = $("game-target");
  var gameScoreTargetEl = $("game-score-target");
  var gameReward = $("game-reward");
  var gameCouponCode = $("game-coupon-code");
  var gameCouponDate = $("game-coupon-date");
  var gameCouponText = $("game-coupon-text");
  var gameCouponCopy = $("game-coupon-copy");
  var modalPuzzle = $("modal-puzzle");
  var puzzleBoard = $("puzzle-board");
  var puzzleTitleEl = $("puzzle-title");
  var puzzleHintText = $("puzzle-hint-text");
  var puzzleCountEl = $("puzzle-count");
  var puzzleMissesEl = $("puzzle-misses");
  var puzzlePlacedEl = $("puzzle-placed");
  var puzzleTrayEl = $("puzzle-tray");
  var puzzleTrayCountEl = $("puzzle-tray-count");
  var puzzleTrayEmptyEl = $("puzzle-tray-empty");
  var puzzlePreview = $("puzzle-preview");
  var puzzlePreviewImg = $("puzzle-preview-img");
  var puzzlePreviewBtn = $("puzzle-preview-btn");
  var puzzleShuffle = $("puzzle-shuffle");
  var puzzleWin = $("puzzle-win");
  var puzzleWinTitle = $("puzzle-win-title");
  var puzzleWinText = $("puzzle-win-text");
  var puzzleRestart = $("puzzle-restart");
  var modalBeforeAfter = $("modal-beforeafter");
  var beforeAfterTitle = $("beforeafter-title");
  var beforeAfterHintText = $("beforeafter-hint-text");
  var beforeAfterStage = $("beforeafter-stage");
  var beforeAfterImageBefore = $("beforeafter-img-before");
  var beforeAfterImageAfter = $("beforeafter-img-after");
  var beforeAfterLabelBefore = $("beforeafter-label-before");
  var beforeAfterLabelAfter = $("beforeafter-label-after");
  var beforeAfterHandle = $("beforeafter-handle");
  var beforeAfterCaption = $("beforeafter-caption");
  var modalRiddle = $("modal-riddle");
  var modalRiddleText = $("modal-riddle-text");
  var modalRiddleForm = $("modal-riddle-form");
  var modalRiddleInput = $("modal-riddle-input");
  var modalRiddleFeedback = $("modal-riddle-feedback");
  var modalBody = $("modal-body");
  var modalExtras = $("modal-extras");
  var modalCoupon = $("modal-coupon");
  var modalCode = $("modal-code");
  var modalCouponDate = $("modal-coupon-date");
  var modalAction = $("modal-action");
  var lightbox = $("lightbox");
  var lightboxImage = $("lightbox-image");
  var lightboxCounter = $("lightbox-counter");
  var lightboxPrev = $("lightbox-prev");
  var lightboxNext = $("lightbox-next");
  var xmasModal = $("xmas-modal");
  var xmasStars = $("xmas-stars");
  var xmasSnow = $("xmas-snow");
  var xmasFireworksCanvas = $("xmas-fireworks");
  var xmasGiftPanel = $("xmas-gift-panel");
  var xmasGiftContent = xmasModal
    ? xmasModal.querySelector(".xmas__content")
    : null;
  var xmasGiftClose = $("xmas-gift-close");
  var xmasGiftPrev = $("xmas-gift-prev");
  var xmasGiftNext = $("xmas-gift-next");
  var xmasGiftEyebrow = $("xmas-gift-eyebrow");
  var xmasGiftIcon = $("xmas-gift-icon");
  var xmasGiftTitle = $("xmas-gift-title");
  var xmasGiftText = $("xmas-gift-text");
  var xmasGiftClue = $("xmas-gift-clue");
  var xmasGiftClueText = $("xmas-gift-clue-text");
  var xmasGiftCount = $("xmas-gift-count");
  var xmasGiftButtons = Array.prototype.slice.call(
    document.querySelectorAll("#xmas-modal .xmas-gift")
  );
  var motionToggle = $("motion-toggle");

  var currentFilter = "all";
  var currentDay = null;
  var solvedRiddles = {};
  var beforeAfterPosition = 50;
  var beforeAfterPointerId = null;
  var beforeAfterStartX = 0;
  var beforeAfterStartY = 0;
  var beforeAfterDragging = false;
  var beforeAfterMoved = false;
  var toastTimer = null;
  var todaySpotlightTimer = null;
  var smoothScrollToken = 0;
  var tapTimer = null;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lightboxTouchX = null;
  var lightboxTouchY = null;
  var sparklesControl = null;
  var snowControl = null;
  var fireworksControl = null;
  var game = null;
  var gameCtx = null;
  var gameBirdImage = null;

  /* ---------- Animaciones encendidas/apagadas ----------*/
  var MOTION_KEY = "adviento-animaciones";
  var motionEnabled = readMotionPreference();

  function readMotionPreference() {
    try {
      var stored = window.localStorage.getItem(MOTION_KEY);
      if (stored === "on") return true;
      if (stored === "off") return false;
    } catch (e) {
      // Sin almacenamiento disponible: se usa la preferencia del sistema.
    }
    try {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return true;
    }
  }

  function saveMotionPreference() {
    try {
      window.localStorage.setItem(MOTION_KEY, motionEnabled ? "on" : "off");
    } catch (e) {}
  }

  function animationsOff() {
    return !motionEnabled;
  }

  function updateMotionToggle() {
    if (!motionToggle) return;
    motionToggle.classList.toggle("is-off", !motionEnabled);
    motionToggle.setAttribute("aria-pressed", motionEnabled ? "true" : "false");
    var label = motionEnabled ? "Desactivar animaciones" : "Activar animaciones";
    motionToggle.setAttribute("aria-label", label);
    motionToggle.title = label;
    var text = motionToggle.querySelector(".motion-toggle__text");
    if (text) text.textContent = motionEnabled ? "Animaciones" : "Sin animaciones";
  }

  function applyMotionPreference() {
    document.documentElement.classList.toggle("motion-off", !motionEnabled);
    updateMotionToggle();
  }

  if (motionToggle) {
    motionToggle.addEventListener("click", function () {
      motionEnabled = !motionEnabled;
      saveMotionPreference();
      applyMotionPreference();
      if (sparklesControl) sparklesControl.setEnabled(motionEnabled);
      if (snowControl) snowControl.setEnabled(motionEnabled);
      if (fireworksControl) fireworksControl.setEnabled(motionEnabled);
      if (!motionEnabled) {
        resetFilterTransition();
        stopLockedShakes();
      } else {
        scheduleLockedShake();
      }
      showToast(motionEnabled ? "Animaciones activadas." : "Animaciones desactivadas.");
    });
  }

  applyMotionPreference();

  /* ---------- Lógica de fechas ---------- */
  function unlockDate(n) {
    return new Date(YEAR, MONTH, n, 0, 0, 0, 0);
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  // "locked" | "today" | "open"
  function getStatus(n, now) {
    if (now < unlockDate(n)) return "locked";
    var isToday = now.getFullYear() === YEAR && now.getMonth() === MONTH && now.getDate() === n;
    return isToday ? "today" : "open";
  }

  function daysUntil(n, now) {
    var startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((unlockDate(n) - startOfToday) / 86400000);
  }

  function countdownText(n, now) {
    var d = daysUntil(n, now);
    if (d <= 0) return "Hoy a medianoche";
    if (d === 1) return "Mañana";
    return "Faltan " + d + " días";
  }

  function dateText(n) {
    return n + " de " + MONTHS[MONTH];
  }

  /* ---------- Render ---------- */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Formato del texto del body ---------------------------------------------------------------- */
  var RICH_TAGS = {
    b: "strong",
    strong: "strong",
    negrita: "strong",
    i: "em",
    em: "em",
    cursiva: "em",
    u: "u",
    subrayado: "u",
    big: "txt-big",
    grande: "txt-big",
    enorme: "txt-huge",
    pequeno: "txt-small",
    "pequeño": "txt-small",
    chico: "txt-small",
    rojo: "txt-rojo",
    verde: "txt-verde",
    oro: "txt-oro",
    dorado: "txt-oro",
    azul: "txt-azul",
    rosa: "txt-rosa",
    morado: "txt-morado",
    naranja: "txt-naranja",
    menta: "txt-menta",
    gris: "txt-gris",
    vino: "txt-vino",
    cafe: "txt-cafe",
    "café": "txt-cafe",
    centro: "txt-center",
    centrado: "txt-center",
    derecha: "txt-right",
    izquierda: "txt-left",
    serif: "txt-serif",
    mono: "txt-mono",
    mayus: "txt-upper",
    mayusculas: "txt-upper",
    "mayúsculas": "txt-upper"
  };

  function formatLine(line) {
    var safe = escapeHtml(line);
    var openTags = [];

    function isSpanTarget(target) {
      return target.indexOf("txt-") === 0 || target.indexOf("color:") === 0;
    }

    function outputFor(target, closing) {
      if (closing) return isSpanTarget(target) ? "</span>" : "</" + target + ">";
      return isSpanTarget(target) ? '<span class="' + target + '">' : "<" + target + ">";
    }

    function openingMarkup(target) {
      if (target.indexOf("color:") === 0) {
        return '<span style="color:' + target.slice(6) + '">';
      }
      return outputFor(target, false);
    }

    function closeFrom(index) {
      var out = "";
      for (var i = openTags.length - 1; i >= index; i--) {
        out += outputFor(openTags[i], true);
      }
      openTags.length = index;
      return out;
    }

    var html = safe.replace(
      /&lt;(\/?)([a-záéíóúüñ]+|color\s*:\s*#[0-9a-f]{3,8})&gt;/gi,
      function (match, slash, rawTag) {
        var tag = rawTag.toLowerCase().replace(/\s+/g, "");
        var colorMatch = /^color:(#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8}))$/.exec(tag);
        var target = colorMatch ? "color:" + colorMatch[1] : RICH_TAGS[tag];
        var closesCustomColor = slash && tag === "color";

        if (slash) {
          var closingIndex = -1;

          if (closesCustomColor) {
            for (var i = openTags.length - 1; i >= 0; i--) {
              if (openTags[i].indexOf("color:") === 0) {
                closingIndex = i;
                break;
              }
            }
            if (closingIndex === -1) return "";
          } else {
            if (!target) return match;
            closingIndex = openTags.lastIndexOf(target);
            // Un cierre sin apertura se ignora (no aparece como texto raro).
            if (closingIndex === -1) return "";
          }

          return closeFrom(closingIndex);
        }

        if (!target) return match;

        var existing = openTags.lastIndexOf(target);
        if (existing !== -1) return closeFrom(existing);

        openTags.push(target);
        return openingMarkup(target);
      }
    );

    if (openTags.length) html += closeFrom(0);
    return html;
  }

  function formatBody(text, options) {
    var bodyText = String(text == null ? "" : text);
    if (options && options.ignoreColors) {
      bodyText = bodyText
        .replace(/<\/?(?:rojo|verde|oro|dorado|azul|rosa|morado|naranja|menta|gris|vino|cafe)>/gi, "")
        .replace(/<color\s*:\s*#[0-9a-f]{3,8}>/gi, "")
        .replace(/<\/color>/gi, "");
    }
    return bodyText
      .split("\n")
      .map(formatLine)
      .join("\n");
  }

  function resolveTextColor(value) {
    if (!value) return "";
    var v = String(value).trim().toLowerCase();
    if (TEXT_COLORS[v]) return TEXT_COLORS[v];
    return /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(v) ? v : "";
  }

  function applyBodyStyle(item) {
    var scale = TEXT_SCALES[item.textSize];
    if (scale) modalBody.style.setProperty("--body-scale", String(scale));
    else modalBody.style.removeProperty("--body-scale");

    var color = resolveTextColor(item.textColor);
    if (color) {
      modalBody.style.color = color;
      modalBody.style.setProperty("--acrostic-letter-color", color);
    } else {
      modalBody.style.removeProperty("color");
      modalBody.style.removeProperty("--acrostic-letter-color");
    }

    modalBody.classList.toggle("modal__body--display", item.font === "display");
    modalBody.classList.toggle("modal__body--mono", item.font === "mono");
    modalBody.classList.toggle("modal__body--align-center", item.align === "center");
    modalBody.classList.toggle("modal__body--align-right", item.align === "right");
  }

  function renderModalBody(item) {
    applyBodyStyle(item);
    if (item.acrostic) {
      modalBody.classList.add("acrostic");
      modalBody.innerHTML = renderAcrostic(item.body);
    } else {
      modalBody.classList.remove("acrostic");
      modalBody.innerHTML = formatBody(item.body);
    }
  }

  /* ---------- Acertijos ----------*/
  function normalizeAnswer(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[¿?¡!.,;:]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^(?:una|un|la|el|las|los)\s+/, "");
  }

  function isRiddleSolved(item) {
    return !!(item && item.riddle && solvedRiddles[item.day]);
  }

  function checkRiddleAnswer(item, value) {
    var given = normalizeAnswer(value);
    if (!given || !item || !item.answer) return false;
    var answers = Array.isArray(item.answer) ? item.answer : [item.answer];
    return answers.some(function (answer) {
      return normalizeAnswer(answer) === given;
    });
  }

  function updateSolvedCard(item) {
    var card = grid.querySelector('.card[data-day="' + item.day + '"]');
    if (!card) return;
    var text = card.querySelector(".card__text");
    if (text) text.innerHTML = formatBody(item.body);
    var mediaIcon = card.querySelector(".card__media .material-symbols-outlined");
    if (mediaIcon) mediaIcon.textContent = KIND_META[item.kind].icon;
  }

  function revealRiddle(item) {
    solvedRiddles[item.day] = true;
    modalRiddleInput.blur();
    modalRiddle.hidden = true;
    modalBody.hidden = false;
    renderModalBody(item);
    modalBody.classList.remove("is-revealing");
    void modalBody.offsetWidth;
    modalBody.classList.add("is-revealing");
    modalAction.hidden = false;
    updateSolvedCard(item);
    showToast("¡Correcto! Carta desbloqueada.");
    showCinna();
  }

  /* ---------- Acróstico ---------- */
  function renderAcrostic(text) {
    var lines = String(text == null ? "" : text).split("\n");
    var firstStanza = true;
    var hasVerse = false;
    var html = "";

    lines.forEach(function (line) {
      if (!line.trim()) {
        if (firstStanza && hasVerse) {
          firstStanza = false;
          html += '<span class="acrostic__gap" aria-hidden="true"></span>';
        }
        return;
      }

      if (!firstStanza) {
        html += '<span class="acrostic__closing">' + formatBody(line) + "</span>";
        return;
      }

      hasVerse = true;
      var formatted = formatBody(line);
      var parts = formatted.match(/^((?:<[^>]+>)*)(\s*)(&[a-zA-Z]+;|&#\d+;|[\s\S])([\s\S]*)$/);

      html += parts
        ? '<span class="acrostic__line">' + parts[1] + parts[2] +
          '<span class="acrostic__letter">' + parts[3] + "</span>" + parts[4] +
          "</span>"
        : '<span class="acrostic__line">' + formatted + "</span>";
    });

    return html;
  }

  function hintHtml(item, now) {
    return "<strong>" + countdownText(item.day, now) + "</strong>" + dateText(item.day);
  }

  function icon(name, extra) {
    return '<span class="material-symbols-outlined ' + (extra || "") + '" aria-hidden="true">' + name + "</span>";
  }

  function attachCardMediaFallback(btn) {
    var media = btn.querySelector("img.card__media");
    if (!media) return;

    function replaceWithIcon() {
      if (!media.parentNode) return;
      var placeholder = document.createElement("span");
      placeholder.className = "card__media card__icon";
      placeholder.innerHTML = icon("photo_camera");
      media.replaceWith(placeholder);
    }

    media.addEventListener("error", replaceWithIcon);
    if (media.complete && media.naturalWidth === 0) replaceWithIcon();
  }

  /* ---------- Picos de hielo ----------*/
  function iceSpikesMarkup(day, daysLeft) {
    if (daysLeft <= 0) return "";

    var closeness = Math.min(1, daysLeft / 22);
    var count = Math.max(2, Math.round(2 + closeness * 9));
    var tallest = 7 + closeness * 10;
    var html = '<span class="card__icicles" aria-hidden="true">';

    for (var i = 0; i < count; i++) {
      var spread = (i + 0.5) / count;
      var wobble = (((day * 37 + i * 61) % 13) - 6) / 100;
      var left = Math.min(97, Math.max(3, Math.round((spread + wobble) * 100)));
      var width = 5 + ((day * 7 + i * 5) % 5);
      var height = Math.round(tallest * (0.6 + (((day * 13 + i * 29) % 10) / 10) * 0.5));
      html += '<span class="card__ice" style="left:' + left + '%;width:' + width + 'px;height:' + height + 'px"></span>';
    }

    return html + "</span>";
  }

  function buildCard(item, status, now) {
    var meta = KIND_META[item.kind];
    var locked = status === "locked";
    var num = pad(item.day);
    var cls = ["card", "card--" + item.kind, "is-" + status];
    if (item.big) cls.push("card--big");
    else if (item.wide) cls.push("card--wide");
    if (item.align === "center") cls.push("card--align-center");
    else if (item.align === "right") cls.push("card--align-right");

    var html = "";

    if (item.kind === "final") {
      html =
        '<div class="card__stack">' +
          '<div class="card__tagline">' +
            '<span class="card__num">' + num + "</span>" +
            '<span class="tag">' + meta.label + "</span>" +
            (locked ? '<span class="card__lockbox">' + icon("lock") + "</span>" : "") +
          "</div>" +
          '<h3 class="card__title">' + escapeHtml(locked ? "Regalo especial de Nochebuena" : item.title) + "</h3>" +
          '<p class="card__text">' + (locked
            ? "Se desbloquea el 24 de diciembre a las 00:00. " + countdownText(item.day, now) + "."
            : formatBody(item.body)) + "</p>" +
        "</div>" +
        '<img class="card__hero" src="' + item.image + '" alt="' + escapeHtml(item.imageAlt || "") + '" loading="lazy">';

    } else if (item.big) {
      html =
        '<div class="card__top">' +
          '<div class="card__stack">' +
            '<span class="tag">' + meta.label + "</span>" +
            '<span class="card__num card__num--xl">' + num + "</span>" +
          "</div>" +
          '<span class="card__giftbox">' + icon(locked ? "lock" : "featured_seasonal_and_gifts", "fill") + "</span>" +
        "</div>" +
        '<div class="card__stack">' +
          '<h3 class="card__title card__title--display">' + escapeHtml(locked ? "Sorpresa especial" : item.title) + "</h3>" +
          '<p class="card__text">' + (locked ? "Se desbloquea el " + dateText(item.day) + "." : formatBody(item.body, { ignoreColors: item.previewIgnoreColors })) + "</p>" +
        "</div>" +
        '<span class="cta">' + (locked
          ? icon("lock") + countdownText(item.day, now)
          : "Abrir día " + num + icon("arrow_forward")) + "</span>";

    } else if (item.wide) {
      var riddleLocked = !!item.riddle && !isRiddleSolved(item);
      var media = (!locked && item.image)
        ? '<img class="card__media" src="' + item.image + '" alt="' + escapeHtml(item.imageAlt || "") + '" loading="lazy">'
        : '<span class="card__media card__icon">' + icon(locked ? "lock" : (riddleLocked ? "key" : meta.icon)) + "</span>";
      var cardText = locked
        ? "Se abre el " + dateText(item.day) + "."
        : (riddleLocked
          ? formatBody(item.previewText || "Resuelve el acertijo para descubrir el contenido.")
          : formatBody(item.body));
      html =
        '<div class="card__row">' +
          '<div class="card__stack">' +
            '<div class="card__tagline">' +
              '<span class="card__num">' + num + "</span>" +
              '<span class="tag">' + meta.label + "</span>" +
            "</div>" +
            '<h3 class="card__title">' + escapeHtml(locked ? countdownText(item.day, now) : item.title) + "</h3>" +
          "</div>" +
          media +
        "</div>" +
        '<p class="card__text">' + cardText + "</p>";

    } else {
      html =
        '<div class="card__top">' +
          '<span class="card__num">' + num + "</span>" +
          icon(locked ? "lock" : meta.icon, "card__icon") +
        "</div>" +
        '<div class="card__stack">' +
          '<span class="card__kind">' + meta.label + "</span>" +
          (locked
            ? '<p class="card__hint">' + hintHtml(item, now) + "</p>"
            : '<h3 class="card__title">' + escapeHtml(item.title) + "</h3>") +
        "</div>";
    }

    if (locked) {
      html += iceSpikesMarkup(item.day, daysUntil(item.day, now));
    }

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = cls.join(" ");
    btn.setAttribute("data-day", item.day);
    btn.setAttribute("data-status", status);
    if (locked) {
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("aria-label", "Día " + item.day + ", bloqueado hasta el " + dateText(item.day));
    } else {
      btn.setAttribute("aria-label", "Abrir día " + item.day + ": " + item.title);
    }
    btn.innerHTML = html;
    attachCardMediaFallback(btn);

    var hero = btn.querySelector(".card__hero");
    if (hero) hero.addEventListener("error", function () { hero.hidden = true; });

    btn.addEventListener("click", function (event) { handleCardClick(item.day, btn, event); });
    return btn;
  }

  function render() {
    var now = getNow();
    var available = 0;
    var frag = document.createDocumentFragment();

    DAYS.forEach(function (item) {
      var status = getStatus(item.day, now);
      if (status !== "locked") available++;
      frag.appendChild(buildCard(item, status, now));
    });

    grid.innerHTML = "";
    grid.appendChild(frag);
    progressLabel.textContent = pad(available) + " / " + TOTAL_DAYS;
    updateStatusCard(now, available);
    updateAnswersButton(now);
    applyFilter();
    setupCardReveals();
  }

  /* ---------- Entrada de las tarjetas ----------*/
  var cardObserver = null;

  function setupCardReveals() {
    if (cardObserver) {
      cardObserver.disconnect();
      cardObserver = null;
    }

    var cards = grid.querySelectorAll(".card");
    if (!cards.length) return;

    if (!("IntersectionObserver" in window) || animationsOff()) {
      Array.prototype.forEach.call(cards, function (card) {
        card.classList.add("is-revealed");
      });
      grid.classList.remove("js-reveal");
      return;
    }

    grid.classList.add("js-reveal");

    cardObserver = new IntersectionObserver(function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        var card = entry.target;
        var delay = Math.min(order, 5) * 55;
        card.style.setProperty("--reveal-delay", delay + "ms");
        card.classList.add("is-revealed", "is-revealing");

        var onEnd = function (e) {
          if (e.animationName !== "card-in") return;
          card.classList.remove("is-revealing");
          card.removeEventListener("animationend", onEnd);
          card.removeEventListener("animationcancel", onEnd);
        };
        card.addEventListener("animationend", onEnd);
        card.addEventListener("animationcancel", onEnd);

        cardObserver.unobserve(card);
        order++;
      });
    }, { rootMargin: "0px 0px 80px 0px", threshold: 0.01 });

    Array.prototype.forEach.call(cards, function (card) {
      cardObserver.observe(card);
    });
  }

  function setStatusCardLink(item) {
    if (!statusCard) return;
    if (!item) {
      statusCard.classList.remove("is-linked");
      statusCard.removeAttribute("role");
      statusCard.removeAttribute("tabindex");
      statusCard.removeAttribute("aria-label");
      statusCard.removeAttribute("title");
      return;
    }
    statusCard.classList.add("is-linked");
    statusCard.setAttribute("role", "button");
    statusCard.setAttribute("tabindex", "0");
    statusCard.setAttribute("aria-label", "Hoy es " + dateText(item.day) + ". Ir a la caja del día " + item.day + ".");
    statusCard.title = "Ir a la caja de hoy";
  }

  function updateStatusCard(now, available) {
    var first = unlockDate(1);
    if (now < first) {
      var d = daysUntil(1, now);
      statusTitle.textContent = "El calendario empieza el 1 de diciembre";
      statusSub.textContent = d <= 1 ? "Empieza mañana a medianoche" : "Faltan " + d + " días para abrir la primera ventana";
      setStatusCardLink(null);
      return;
    }
    var todayItem = DAYS.filter(function (i) { return getStatus(i.day, now) === "today"; })[0];
    if (todayItem) {
      statusTitle.textContent = "Hoy es " + dateText(todayItem.day) + " · día " + pad(todayItem.day);
      statusSub.textContent = "Tienes 1 sorpresa lista para abrir";
      setStatusCardLink(todayItem);
    } else {
      statusTitle.textContent = "Calendario completo";
      statusSub.textContent = "Ya se han desbloqueado los " + available + " días. ¡Feliz Navidad!";
      setStatusCardLink(null);
    }
  }

  /* ---------- Atajo al día de hoy ----------*/
  function smoothScrollToY(targetY, duration, done) {
    var startY = window.pageYOffset || window.scrollY || 0;
    var distance = targetY - startY;

    if (Math.abs(distance) < 1) {
      if (done) done();
      return;
    }

    var token = ++smoothScrollToken;
    var startTime = null;
    var cancelled = false;

    function cancel() {
      cancelled = true;
      cleanup();
    }

    function cleanup() {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    }

    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);

    function frame(timestamp) {
      if (cancelled || token !== smoothScrollToken) return;
      if (startTime === null) startTime = timestamp;

      var progress = Math.min((timestamp - startTime) / duration, 1);

      var eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        cleanup();
        if (done) done();
      }
    }

    requestAnimationFrame(frame);
  }

  function spotlightCard(card) {
    clearTimeout(todaySpotlightTimer);
    card.classList.remove("is-spotlight");
    void card.offsetWidth;
    card.classList.add("is-spotlight");
    todaySpotlightTimer = setTimeout(function () {
      card.classList.remove("is-spotlight");
    }, 1400);
  }

  function goToTodayCard() {
    var card = grid.querySelector(".card.is-today");
    if (!card) return;

    if (card.classList.contains("is-hidden")) {
      setActiveFilter("all");
      applyFilter(false);
    }

    var currentY = window.pageYOffset || window.scrollY || 0;
    var rect = card.getBoundingClientRect();
    var targetY = rect.top + currentY - (window.innerHeight - rect.height) / 2;
    var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    targetY = Math.max(0, Math.min(targetY, maxY));

    smoothScrollToY(targetY, 760, function () {
      spotlightCard(card);

      try {
        card.focus({ preventScroll: true });
      } catch (e) {
        card.focus();
      }
    });
  }

  function handleStatusCardActivate(event) {
    if (event && event.target && event.target.closest && event.target.closest("#status-gift")) return;
    goToTodayCard();
  }

  if (statusCard) {
    statusCard.addEventListener("click", handleStatusCardActivate);
    statusCard.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      handleStatusCardActivate(event);
    });
  }

  /* ---------- Respuestas de los acertijos ----------*/

  function answerRevealDay(item) {
    return item.revealDay || item.day + 1;
  }

  function getUnlockedAnswers(now) {
    return RIDDLE_ANSWERS.filter(function (item) {
      return now >= unlockDate(answerRevealDay(item));
    });
  }

  function updateAnswersButton(now) {
    var count = getUnlockedAnswers(now).length;
    answersCount.textContent = count + "/" + RIDDLE_ANSWERS.length;
    answersOpen.setAttribute(
      "aria-label",
      "Mirar respuestas de acertijos. " +
        count + " de " + RIDDLE_ANSWERS.length + " guardadas."
    );
  }

  var answersSequenceProgress = 0;
  var answersSecretFound = false;

  function resetAnswerSequence() {
    answersSequenceProgress = 0;
    var lit = answersList.querySelectorAll(".answers-item__letter.is-lit");
    Array.prototype.forEach.call(lit, function (el) {
      el.classList.remove("is-lit");
    });
  }

  function revealAnswerSecret() {
    answersSecretFound = true;
    answersSequenceProgress = RIDDLE_ANSWERS.length;

    var letters = answersList.querySelectorAll(".answers-item__letter");
    Array.prototype.forEach.call(letters, function (el) {
      el.classList.add("is-lit");
    });

    answersSecret.hidden = false;

    var scroller = answersSecret.closest(".modal__content");
    if (scroller) {
      requestAnimationFrame(function () {
        scroller.scrollTop = scroller.scrollHeight;
      });
    }
  }

  function handleAnswerLetterTap(index, button) {
    var unlocked = getUnlockedAnswers(getNow());
    if (unlocked.length < RIDDLE_ANSWERS.length || answersSecretFound) return;

    if (index === answersSequenceProgress) {
      answersSequenceProgress++;
      button.classList.add("is-lit");
      if (answersSequenceProgress === RIDDLE_ANSWERS.length) {
        revealAnswerSecret();
      }
      return;
    }

    resetAnswerSequence();
    button.classList.remove("is-wrong");
    void button.offsetWidth;
    button.classList.add("is-wrong");
    setTimeout(function () { button.classList.remove("is-wrong"); }, 360);
  }

  function renderAnswers(now) {
    var unlocked = getUnlockedAnswers(now);

    if (unlocked.length < RIDDLE_ANSWERS.length) {
      answersSequenceProgress = 0;
      answersSecretFound = false;
    }

    answersList.innerHTML = "";
    answersList.hidden = unlocked.length === 0;
    answersEmpty.hidden = unlocked.length > 0;
    answersSecret.hidden = !answersSecretFound;
    answersSubtitle.textContent =
      unlocked.length + " de " + RIDDLE_ANSWERS.length +
      " guardadas · se añaden solas al día siguiente de cada acertijo.";

    unlocked.forEach(function (item, index) {
      var revealDay = answerRevealDay(item);

      var li = document.createElement("li");
      li.className = "answers-item";
      li.style.setProperty("--answer-delay", Math.min(index, 8) * 45 + "ms");

      var letter = document.createElement("button");
      letter.type = "button";
      letter.className = "answers-item__letter";
      letter.textContent = item.letter;
      letter.setAttribute("aria-label", "Letra " + item.letter);
      if (answersSecretFound || index < answersSequenceProgress) {
        letter.classList.add("is-lit");
      }
      letter.addEventListener("click", function () {
        handleAnswerLetterTap(index, letter);
      });

      var body = document.createElement("div");
      body.className = "answers-item__body";

      var word = document.createElement("p");
      word.className = "answers-item__word";
      word.textContent = item.word;

      var meta = document.createElement("p");
      meta.className = "answers-item__meta";
      meta.textContent =
        "Acertijo del día " + item.day +
        " · guardada el " + revealDay + " de diciembre";

      body.appendChild(word);
      body.appendChild(meta);
      li.appendChild(letter);
      li.appendChild(body);
      answersList.appendChild(li);
    });
  }

  /* ---------- Filtros ---------- */

  var FILTER_EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  var filterAnimations = [];
  var filterGhosts = [];
  var filterCleanupTimer = null;

  function cardMatchesFilter(card) {
    var locked = card.getAttribute("data-status") === "locked";
    return currentFilter === "all" ||
      (currentFilter === "available" && !locked) ||
      (currentFilter === "locked" && locked);
  }

  function setFilterState() {
    Array.prototype.forEach.call(grid.querySelectorAll(".card"), function (card) {
      card.classList.toggle("is-hidden", !cardMatchesFilter(card));
    });
  }

  function clearFilterClasses() {
    Array.prototype.forEach.call(grid.querySelectorAll(".card"), function (card) {
      card.classList.remove("is-filter-entering", "is-defrosting");
      card.style.removeProperty("--filter-delay");
    });
  }

  function removeFilterGhost(ghost) {
    if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
  }

  function resetFilterTransition() {
    if (filterCleanupTimer) {
      clearTimeout(filterCleanupTimer);
      filterCleanupTimer = null;
    }
    filterAnimations.forEach(function (animation) {
      try { animation.cancel(); } catch (e) {}
    });
    filterAnimations = [];
    filterGhosts.forEach(removeFilterGhost);
    filterGhosts = [];
    clearFilterClasses();
    grid.style.height = "";
    grid.style.overflow = "";
  }

  function makeFilterGhost(card, rect) {
    var ghost = card.cloneNode(true);
    ghost.classList.remove("is-filter-entering", "is-defrosting", "is-revealing", "is-tapped");
    ghost.classList.add("is-revealed", "card--filter-ghost");
    ghost.removeAttribute("data-day");
    ghost.setAttribute("aria-hidden", "true");
    ghost.tabIndex = -1;
    ghost.style.left = rect.left + "px";
    ghost.style.top = rect.top + "px";
    ghost.style.width = rect.width + "px";
    ghost.style.height = rect.height + "px";
    document.body.appendChild(ghost);
    filterGhosts.push(ghost);

    var animation = ghost.animate(
      [
        { opacity: 1, transform: "scale(1)" },
        { opacity: 0, transform: "scale(0.96)" }
      ],
      { duration: 320, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
    );
    filterAnimations.push(animation);
  }

  function animateFilterChange() {
    if (typeof grid.animate !== "function") return false;

    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    var before = [];
    var changed = false;

    cards.forEach(function (card) {
      var wasVisible = !card.classList.contains("is-hidden");
      var willShow = cardMatchesFilter(card);
      if (wasVisible !== willShow) changed = true;
      if (wasVisible) before.push({ card: card, rect: card.getBoundingClientRect() });
    });

    if (!changed) return true;

    var oldHeight = grid.getBoundingClientRect().height;
    var vanishing = [];

    before.forEach(function (item) {
      if (cardMatchesFilter(item.card)) return;
      var rect = item.rect;
      if (rect.bottom < 0 || rect.top > window.innerHeight || !rect.width) return;
      vanishing.push(item);
    });

    resetFilterTransition();

    vanishing.forEach(function (item) {
      makeFilterGhost(item.card, item.rect);
    });

    setFilterState();

    var newHeight = grid.getBoundingClientRect().height;
    grid.style.height = oldHeight + "px";
    grid.style.overflow = "visible";
    grid.getBoundingClientRect();

    var entering = 0;
    cards.forEach(function (card) {
      if (card.classList.contains("is-hidden")) return;

      if (!card.classList.contains("is-revealed")) {
        card.classList.add("is-revealed");
        if (cardObserver) cardObserver.unobserve(card);
      }

      var previous = null;
      for (var i = 0; i < before.length; i++) {
        if (before[i].card === card) { previous = before[i]; break; }
      }

      if (previous) {
        var now = card.getBoundingClientRect();
        var dx = previous.rect.left - now.left;
        var dy = previous.rect.top - now.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          var move = card.animate(
            [
              { transform: "translate(" + dx + "px, " + dy + "px)" },
              { transform: "translate(0, 0)" }
            ],
            { duration: 500, easing: FILTER_EASE }
          );
          filterAnimations.push(move);
        }

        if (currentFilter === "locked" && card.getAttribute("data-status") === "locked") {
          var existingDelay = Math.min(entering, 6) * 45;
          entering++;
          card.style.setProperty("--filter-delay", existingDelay + "ms");
          card.classList.add("is-defrosting");
        }
        return;
      }

      var delay = Math.min(entering, 6) * 45;
      entering++;
      card.style.setProperty("--filter-delay", delay + "ms");
      card.classList.remove("is-revealing");
      card.classList.add("is-revealed", "is-filter-entering");
      if (card.getAttribute("data-status") === "locked") {
        card.classList.add("is-defrosting");
      }
      if (cardObserver) cardObserver.unobserve(card);
    });

    if (Math.abs(newHeight - oldHeight) > 0.5) {
      var height = grid.animate(
        [
          { height: oldHeight + "px" },
          { height: newHeight + "px" }
        ],
        { duration: 480, easing: FILTER_EASE, fill: "both" }
      );
      filterAnimations.push(height);
    }

    filterCleanupTimer = setTimeout(function () {
      resetFilterTransition();
    }, 1250);

    return true;
  }

  function applyFilter(animate) {
    if (animate && !animationsOff() && animateFilterChange()) return;
    resetFilterTransition();
    setFilterState();
  }

  function setActiveFilter(name) {
    currentFilter = name;
    Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-filter") === name);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (btn) {
    btn.addEventListener("click", function () {
      setActiveFilter(btn.getAttribute("data-filter"));
      applyFilter(true);
    });
  });

  /* ---------- Temblor aleatorio de las bloqueadas ----------*/
  var lockedShakeTimer = null;
  var lockedShakeBursts = [];

  function stopLockedShakes() {
    if (lockedShakeTimer) {
      clearTimeout(lockedShakeTimer);
      lockedShakeTimer = null;
    }
    lockedShakeBursts.forEach(function (timer) { clearTimeout(timer); });
    lockedShakeBursts = [];
    Array.prototype.forEach.call(grid.querySelectorAll(".card.is-shaking"), function (card) {
      card.classList.remove("is-shaking");
    });
  }

  function scheduleLockedShake() {
    if (lockedShakeTimer) clearTimeout(lockedShakeTimer);
    if (animationsOff() || document.hidden) return;
    lockedShakeTimer = setTimeout(runLockedShake, 5000 + Math.random() * 5000);
  }

  function runLockedShake() {
    lockedShakeTimer = null;
    lockedShakeBursts = [];

    var locked = [];
    Array.prototype.forEach.call(grid.querySelectorAll(".card.is-locked:not(.is-hidden)"), function (card) {
      if (!card.classList.contains("is-defrosting") && !card.classList.contains("is-filter-entering")) {
        locked.push(card);
      }
    });

    if (animationsOff() || document.hidden || modal.open || filterCleanupTimer || locked.length <= 10) {
      scheduleLockedShake();
      return;
    }

    // Barajado para no repetir siempre las mismas tarjetas.
    for (var i = locked.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = locked[i];
      locked[i] = locked[j];
      locked[j] = tmp;
    }

    var total = 1 + Math.floor(Math.random() * Math.min(3, locked.length));
    for (var k = 0; k < total; k++) {
      (function (card, delay) {
        var timer = setTimeout(function () {
      if (!card.isConnected || card.classList.contains("is-hidden")) return;
          shakeCard(card);
        }, delay);
        lockedShakeBursts.push(timer);
      })(locked[k], k * 110 + Math.round(Math.random() * 80));
    }

    scheduleLockedShake();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopLockedShakes();
    } else {
      scheduleLockedShake();
    }
  });

  /* ---------- Toast ---------- */

  function showToast(msg) {
    toastMessage.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2800);
  }

  /* ---------- Secuencias de toques ----------*/
  function bindTapSequence(target, needed, timeout, onTap, onComplete) {
    var count = 0;
    var timer = null;

    function reset() {
      count = 0;
      clearTimeout(timer);
      timer = null;
    }

    if (!target) return;

    target.addEventListener("click", function (event) {
      count++;
      if (onTap) onTap(count, event);

      clearTimeout(timer);
      if (count >= needed) {
        reset();
        onComplete(event);
        return;
      }
      timer = setTimeout(reset, timeout);
    });
  }

  /* ---------- Modal ---------- */

  /* ---------- Animación al pulsar una tarjeta ---------- */

  function spawnTapSparkles(x, y) {
    if (animationsOff()) return;

    var layer = document.createElement("span");
    layer.className = "tap-sparkles";
    layer.setAttribute("aria-hidden", "true");
    layer.style.left = x + "px";
    layer.style.top = y + "px";

    var colors = ["#ffd98a", "#e8b45a", "#c9973b", "#ad312f", "#fff4d6"];
    var pieces = 14;

    for (var i = 0; i < pieces; i++) {
      var spark = document.createElement("i");
      var angle = (Math.PI * 2 * i) / pieces + (Math.random() - 0.5) * 0.45;
      var distance = 44 + Math.random() * 56;

      spark.style.setProperty("--dx", Math.cos(angle) * distance + "px");
      spark.style.setProperty("--dy", Math.sin(angle) * distance + "px");
      spark.style.setProperty("--spark-color", colors[i % colors.length]);
      spark.style.setProperty("--spark-delay", Math.round(Math.random() * 40) + "ms");
      spark.style.setProperty("--spark-size", (7 + Math.random() * 6).toFixed(1) + "px");
      layer.appendChild(spark);
    }

    document.body.appendChild(layer);
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 800);
  }

  function playCardTap(card, event) {
    card.classList.remove("is-tapped");
    void card.offsetWidth;
    card.classList.add("is-tapped");

    var rect = card.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;

    // Con teclado (Enter/Espacio) no hay coordenadas de puntero.
    if (event && event.detail > 0 && typeof event.clientX === "number") {
      x = event.clientX;
      y = event.clientY;
    }

    spawnTapSparkles(x, y);
    setTimeout(function () { card.classList.remove("is-tapped"); }, 340);
  }

  function shakeCard(card) {
    if (!card || animationsOff()) return;
    var shaking = grid.querySelectorAll(".card.is-locked.is-shaking");
    if (!card.classList.contains("is-shaking") && shaking.length >= 3) return;
    card.classList.remove("is-shaking");
    void card.offsetWidth;
    card.classList.add("is-shaking");
    setTimeout(function () { card.classList.remove("is-shaking"); }, 360);
  }

  function handleCardClick(n, card, event) {
    var now = getNow();
    // Se vuelve a comprobar la fecha en el momento del clic
    if (getStatus(n, now) === "locked") {
      shakeCard(card);
      showToast("Aún falta para el " + dateText(n) + ". " + countdownText(n, now) + ".");
      return;
    }

    if (modal.open || tapTimer) return;

    if (animationsOff()) {
      openModal(n);
      return;
    }

    // Deja ver la animación de la tarjeta antes de abrir la ventana.
    playCardTap(card, event);
    tapTimer = setTimeout(function () {
      tapTimer = null;
      if (getStatus(n, getNow()) === "locked") return;
      openModal(n);
    }, 220);
  }

  // Enlaces, fotos, audio y video opcionales dentro de la ventana
  function renderExtras(item) {
    modalExtras.innerHTML = "";

    if (item.gallery && item.gallery.length) {
      var g = document.createElement("div");
      g.className = "extras__gallery" + (item.gallery.length === 1 ? " is-single" : "");
      var broken = 0;
      item.gallery.forEach(function (src, index) {
        var thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "extras__thumb";
        thumb.setAttribute("aria-label", "Ampliar foto " + (index + 1) + " de " + item.gallery.length);

        var img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.draggable = false;

        thumb.style.setProperty("--thumb-delay", Math.min(index, 8) * 55 + "ms");

        var zoom = document.createElement("span");
        zoom.className = "material-symbols-outlined extras__zoom";
        zoom.setAttribute("aria-hidden", "true");
        zoom.textContent = "zoom_in";

        thumb.appendChild(img);
        thumb.appendChild(zoom);
        img.addEventListener("error", function () {
          thumb.hidden = true;
          broken++;
          if (broken === item.gallery.length) g.hidden = true;
        });
        thumb.addEventListener("click", function () { openLightbox(item.gallery, index); });
        g.appendChild(thumb);
      });
      modalExtras.appendChild(g);
    }

    if (item.video) {
      var v = document.createElement("video");
      v.className = "extras__video";
      v.src = item.video;
      v.controls = true;
      v.playsInline = true;
      v.preload = "metadata";
      modalExtras.appendChild(v);
    }

    if (item.audio) {
      var a = document.createElement("audio");
      a.className = "extras__audio";
      a.src = item.audio;
      a.controls = true;
      a.preload = "none";
      modalExtras.appendChild(a);
    }

    if (item.links && item.links.length) {
      item.links.forEach(function (l) {
        var link = document.createElement("a");
        link.className = "extras__link";
        link.href = l.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        var label = document.createElement("span");
        label.textContent = l.text || l.url;
        var ic = document.createElement("span");
        ic.className = "material-symbols-outlined";
        ic.setAttribute("aria-hidden", "true");
        ic.textContent = "open_in_new";
        link.appendChild(label);
        link.appendChild(ic);
        modalExtras.appendChild(link);
      });
    }

    modalExtras.hidden = !modalExtras.children.length;
  }

  /* ---------- Comparador de fotos "antes y después" ----------
     El día 8 puede definir `beforeAfter` con dos fotos. La foto de antes
     queda debajo y la de después se recorta desde la barra hacia la derecha,
     así que al arrastrarla se ven más o menos partes de cada una. */
  function setBeforeAfterPosition(value) {
    var pct = Math.max(0, Math.min(100, Number(value)));
    if (isNaN(pct)) pct = 50;
    beforeAfterPosition = pct;
    beforeAfterStage.style.setProperty("--ba-pos", pct + "%");
    beforeAfterHandle.setAttribute("aria-valuenow", String(Math.round(pct)));
    beforeAfterHandle.setAttribute(
      "aria-valuetext",
      "Se ve el " + Math.round(pct) + " % de la foto de antes"
    );

    // Cuando una de las dos fotos casi no se ve, su etiqueta desaparece.
    beforeAfterLabelBefore.style.opacity = pct < 12 ? "0" : "";
    beforeAfterLabelAfter.style.opacity = pct > 88 ? "0" : "";
  }

  function beforeAfterPositionFromClientX(clientX) {
    var rect = beforeAfterStage.getBoundingClientRect();
    if (!rect.width) return beforeAfterPosition;
    return ((clientX - rect.left) / rect.width) * 100;
  }

  function renderBeforeAfter(item) {
    var config = item.beforeAfter;
    if (!config || !config.before || !config.after) {
      modalBeforeAfter.hidden = true;
      return;
    }

    modalBeforeAfter.hidden = false;
    cancelBeforeAfterDrag();

    beforeAfterTitle.textContent = config.title || "Antes y después";
    beforeAfterHintText.textContent = config.hint || "Desliza la barra para comparar";
    beforeAfterLabelBefore.textContent = config.beforeLabel || "Antes";
    beforeAfterLabelAfter.textContent = config.afterLabel || "Después";
    beforeAfterImageBefore.src = config.before;
    beforeAfterImageBefore.alt = config.beforeAlt || "Foto de antes";
    beforeAfterImageAfter.src = config.after;
    beforeAfterImageAfter.alt = config.afterAlt || "Foto de después";
    beforeAfterCaption.textContent = config.caption || "";
    beforeAfterCaption.hidden = !config.caption;
    setBeforeAfterPosition(config.start == null ? 50 : config.start);
  }

  // Si una de las dos fotos no carga, es preferible ocultar el comparador
  // antes que dejar un rectángulo roto dentro de la ventana.
  function hideBrokenBeforeAfter() {
    if (!modalBeforeAfter.hidden) modalBeforeAfter.hidden = true;
  }
  beforeAfterImageBefore.addEventListener("error", hideBrokenBeforeAfter);
  beforeAfterImageAfter.addEventListener("error", hideBrokenBeforeAfter);

  function resetBeforeAfterDrag() {
    beforeAfterPointerId = null;
    beforeAfterStartX = 0;
    beforeAfterStartY = 0;
    beforeAfterDragging = false;
    beforeAfterMoved = false;
    beforeAfterStage.classList.remove("is-dragging");
  }

  function cancelBeforeAfterDrag() {
    if (beforeAfterPointerId !== null) {
      try { beforeAfterStage.releasePointerCapture(beforeAfterPointerId); } catch (e) {}
    }
    resetBeforeAfterDrag();
  }

  function beginBeforeAfterDrag(event) {
    if (modalBeforeAfter.hidden || beforeAfterPointerId !== null) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    beforeAfterPointerId = event.pointerId;
    beforeAfterStartX = event.clientX;
    beforeAfterStartY = event.clientY;
    beforeAfterDragging = false;
    beforeAfterMoved = false;

    // Con ratón se puede empezar a arrastrar de inmediato. En táctil
    // esperamos a ver si el gesto es horizontal o vertical: así se puede
    // seguir desplazando la ventana aunque el dedo empiece sobre la foto.
    if (event.pointerType === "mouse") {
      beforeAfterDragging = true;
      beforeAfterStage.classList.add("is-dragging");
      setBeforeAfterPosition(beforeAfterPositionFromClientX(event.clientX));
      try { beforeAfterStage.setPointerCapture(event.pointerId); } catch (e) {}
      beforeAfterHandle.focus({ preventScroll: true });
      event.preventDefault();
    }
  }

  function moveBeforeAfterDrag(event) {
    if (beforeAfterPointerId === null || event.pointerId !== beforeAfterPointerId) return;

    var dx = event.clientX - beforeAfterStartX;
    var dy = event.clientY - beforeAfterStartY;

    if (!beforeAfterDragging) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;

      if (Math.abs(dy) > Math.abs(dx)) {
        // Es un desplazamiento vertical: dejamos que la ventana haga scroll.
        cancelBeforeAfterDrag();
        return;
      }

      beforeAfterDragging = true;
      beforeAfterStage.classList.add("is-dragging");
      try { beforeAfterStage.setPointerCapture(event.pointerId); } catch (e) {}
      beforeAfterHandle.focus({ preventScroll: true });
    }

    beforeAfterMoved = true;
    setBeforeAfterPosition(beforeAfterPositionFromClientX(event.clientX));
    event.preventDefault();
  }

  function endBeforeAfterDrag(event) {
    if (beforeAfterPointerId === null) return;
    if (event && event.pointerId !== beforeAfterPointerId) return;

    var pointerId = beforeAfterPointerId;
    var wasDragging = beforeAfterDragging;
    var moved = beforeAfterMoved;

    // Un toque rápido (sin arrastrar) mueve la barra hasta ese punto.
    if (!wasDragging && !moved) {
      setBeforeAfterPosition(beforeAfterPositionFromClientX(event.clientX));
      beforeAfterHandle.focus({ preventScroll: true });
    }

    resetBeforeAfterDrag();
    try {
      beforeAfterStage.releasePointerCapture(pointerId);
    } catch (e) {}
  }

  beforeAfterStage.addEventListener("pointerdown", beginBeforeAfterDrag);
  beforeAfterStage.addEventListener("pointermove", moveBeforeAfterDrag);
  beforeAfterStage.addEventListener("pointerup", endBeforeAfterDrag);
  beforeAfterStage.addEventListener("pointercancel", cancelBeforeAfterDrag);
  beforeAfterStage.addEventListener("lostpointercapture", cancelBeforeAfterDrag);

  beforeAfterHandle.addEventListener("keydown", function (event) {
    var step = event.shiftKey ? 10 : 2;
    var next = null;

    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = beforeAfterPosition - step;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = beforeAfterPosition + step;
    else if (event.key === "PageDown") next = beforeAfterPosition - 10;
    else if (event.key === "PageUp") next = beforeAfterPosition + 10;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = 100;

    if (next === null) return;
    event.preventDefault();
    setBeforeAfterPosition(next);
  });

  /* ---------- Visor de fotos ampliadas ---------- */

  function updateLightbox() {
    var current = lightboxItems[lightboxIndex];
    if (!current) return;

    var multiple = lightboxItems.length > 1;
    lightboxImage.classList.remove("is-switching");
    lightboxImage.onload = function () {
      if (animationsOff()) return;
      lightboxImage.classList.remove("is-switching");
      void lightboxImage.offsetWidth;
      lightboxImage.classList.add("is-switching");
    };
    lightboxImage.src = current.src;
    lightboxImage.alt = current.alt || ("Foto ampliada " + (lightboxIndex + 1) + " de " + lightboxItems.length);
    lightboxCounter.textContent = (lightboxIndex + 1) + " / " + lightboxItems.length;
    lightboxCounter.hidden = !multiple;
    lightboxPrev.hidden = !multiple;
    lightboxNext.hidden = !multiple;
  }

  function openLightbox(items, index) {
    lightboxItems = items.map(function (item) {
      return typeof item === "string" ? { src: item, alt: "" } : item;
    });
    if (!lightboxItems.length) return;

    lightboxIndex = Math.max(0, Math.min(index || 0, lightboxItems.length - 1));
    updateLightbox();
    if (!lightbox.open) lightbox.showModal();
  }

  function moveLightbox(step) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + step + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  }

  function openModal(n) {
    var item = DAYS.filter(function (i) { return i.day === n; })[0];
    if (!item) return;
    currentDay = item;

    modalBadge.textContent = KIND_META[item.kind].label;
    modalTitle.textContent = "Día " + pad(item.day) + " · " + item.title;
    modalSubtitle.textContent = dateText(item.day);

    var riddleActive = !!item.riddle;
    var riddleSolved = riddleActive && isRiddleSolved(item);

    modalRiddle.hidden = !riddleActive || riddleSolved;
    modalRiddle.classList.remove("is-shaking");
    modalRiddleText.textContent = riddleActive ? item.riddle : "";
    modalRiddleForm.hidden = false;
    modalRiddleInput.value = "";
    modalRiddleInput.removeAttribute("aria-invalid");
    modalRiddleFeedback.textContent = "";
    modalRiddleFeedback.classList.remove("is-error", "is-correct");

    modalBody.hidden = riddleActive && !riddleSolved;
    modalBody.classList.remove("is-revealing");
    if (modalBody.hidden) {
      modalBody.innerHTML = "";
    } else {
      renderModalBody(item);
    }
    renderExtras(item);

    modalTree.hidden = !item.tree;
    modalCandle.hidden = !item.candle;
    modalTicTacToe.hidden = !item.ticTacToe;
    if (item.game) {
      showGame(item);
    } else {
      hideGame();
    }
    renderBeforeAfter(item);
    if (item.puzzle) {
      showPuzzle(item);
    } else {
      hidePuzzle();
    }

    if (item.image && !item.puzzle) {
      modalImage.src = item.image;
      modalImage.alt = item.imageAlt || "";
      modalImage.hidden = false;
    } else {
      modalImage.hidden = true;
    }

    if (item.coupon) {
      modalCode.textContent = item.coupon;
      modalCouponDate.textContent =
        pad(item.day) + "/" + pad(MONTH + 1) + "/" + String(YEAR).slice(-2);
      modalCoupon.hidden = false;
      modalAction.textContent = "Copiar código";
    } else {
      modalCoupon.hidden = true;
      modalAction.textContent = item.action || "Guardar";
    }

    modalAction.hidden = riddleActive && !riddleSolved;
    modal.showModal();
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      area.setSelectionRange(0, area.value.length);
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("No se pudo copiar"));
    });
  }

  // En PC algunos navegadores bloquean la API moderna (sobre todo en file://),
  // así que se intenta primero y se recurre al método clásico si falla.
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        return navigator.clipboard.writeText(text).catch(function () {
          return legacyCopy(text);
        });
      } catch (e) {
        return legacyCopy(text);
      }
    }
    return legacyCopy(text);
  }

  /* ---------- Cinna de recompensa ----------
     Cada acción completada (copiar un cupón, guardar un recuerdo…) muestra
     a Cinna en la esquina superior derecha. El GIF dura 2,8 s y está en
     bucle infinito, así que lo retiramos al acabar su primera vuelta.
     En PC, además, cinco clics seguidos en una zona vacía (fuera de
     tarjetas y controles) también la invocan. */

  var CINNA_SRC = "./img/cinna.gif";
  var CINNA_DURATION = 2800; // una vuelta completa del GIF
  var CINNA_LEAVE = 240;     // fundido de salida
  var cinnaTimer = null;

  // Los <dialog> abiertos viven en la capa superior: si hay uno delante,
  // Cinna se inserta dentro para que no quede tapada por el fondo oscuro.
  function cinnaHost() {
    if (lightbox.open) return lightbox;
    if (modal.open) return modal;
    return document.body;
  }

  function clearCinna() {
    clearTimeout(cinnaTimer);
    cinnaTimer = null;
    var current = document.querySelector(".cinna");
    if (current && current.parentNode) current.parentNode.removeChild(current);
  }

  function showCinna() {
    clearCinna();

    // Es un <button> para que responda igual a clic, toque y teclado.
    var button = document.createElement("button");
    button.type = "button";
    button.className = "cinna";
    button.setAttribute("aria-label", "Abrir felicitación navideña");
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "xmas-modal");

    var img = document.createElement("img");
    img.className = "cinna__img";
    img.src = CINNA_SRC;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.setAttribute("aria-hidden", "true");

    button.appendChild(img);

    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openXmas();
    });

    // Crear una imagen nueva cada vez hace que el GIF empiece siempre
    // desde el primer fotograma (el navegador lo cachea tras la primera vez).
    cinnaHost().appendChild(button);

    cinnaTimer = setTimeout(function () {
      button.classList.add("is-leaving");
      cinnaTimer = setTimeout(function () {
        if (button.parentNode) button.parentNode.removeChild(button);
      }, CINNA_LEAVE);
    }, CINNA_DURATION);
  }

  /* ---------- Felicitación de Navidad ----------*/
  var xmasSeeded = false;
  var XMAS_GIFTS = [
    {
      icon: "🎁",
      title: "Para empezar la noche",
      text: "El primer regalo que recebiras en navidad lo puedes encontrar en esta escena entonces adivina que sera.",
      clue: "Es algo muy lindo y verde."
    },
    {
      icon: "🧸",
      title: "Segundo",
      text: "la cantidad de las cosas que recibirar supera la cantidad de extremidas que tienes.",
      clue: "extremidades largas y complejas."
    },
    {
      icon: "💌",
      title: "Una carta sin sobre",
      text: "Es hora de jugar.",
      clue: "no necesitas nada mas para adivinar."
    },
    {
      icon: "⭐",
      title: "Pide un deseo",
      text: "El deseo sera que te amare para toda la vida.",
      clue: "algo que siempre te lo recordara."
    },
    {
      icon: "🎶",
      title: "Division",
      text: "",
      clue: "Tendre que dividir la cantidad de regalos que recibiras."
    },
    {
      icon: "💗",
      title: "Una promesa",
      text: "Dinero.",
      clue: "Es para que guardes tu dinero."
    },
    {
      icon: "🎄",
      title: "El regalo de verdad",
      text: "No está dentro de ninguna caja: es seguir aquí contigo, con todo lo que nos queda por vivir. Feliz Navidad, bebé.",
      clue: ""
    }
  ];

  var xmasGiftIndex = 0;
  var xmasGiftReturnFocus = null;

  // Escena reducida para celulares y pantallas táctiles pequeñas.
  function isMobileScene() {
    if (window.matchMedia) {
      return window.matchMedia(
        "(max-width: 767px), (max-height: 500px), (hover: none) and (pointer: coarse)"
      ).matches;
    }
    return window.innerWidth < 768;
  }

  function xmasRandom(min, max) {
    return min + Math.random() * (max - min);
  }

  // Estrellas y copos se crean una sola vez, la primera vez que se abre.
  function seedXmasScene() {
    if (xmasSeeded) return;
    xmasSeeded = true;

    var compactScene = isMobileScene();

    if (xmasStars) {
      var starFrag = document.createDocumentFragment();
      var starCount = compactScene ? 36 : 108;
      var sparkChance = compactScene ? 0.1 : 0.16;
      for (var i = 0; i < starCount; i++) {
        var star = document.createElement("span");
        var isSpark = Math.random() < sparkChance;
        star.className = "xmas__star" + (isSpark ? " xmas__star--spark" : "");
        star.style.left = xmasRandom(0, 100).toFixed(2) + "%";
        star.style.top = xmasRandom(0, 66).toFixed(2) + "%";
        star.style.setProperty(
          "--star-size",
          (isSpark ? xmasRandom(5, 9) : xmasRandom(1, 2.8)).toFixed(1) + "px"
        );
        star.style.setProperty("--star-opacity", xmasRandom(0.35, 0.95).toFixed(2));
        star.style.setProperty("--star-duration", xmasRandom(2.6, 6.2).toFixed(2) + "s");
        star.style.setProperty("--star-delay", (-xmasRandom(0, 6)).toFixed(2) + "s");
        starFrag.appendChild(star);
      }
      xmasStars.appendChild(starFrag);
    }

    if (xmasSnow) {
      var flakeFrag = document.createDocumentFragment();
      var flakeCount = compactScene ? 16 : 40;
      for (var j = 0; j < flakeCount; j++) {
        var flake = document.createElement("span");
        flake.className = "xmas__flake";
        flake.style.setProperty("--flake-x", xmasRandom(0, 100).toFixed(2) + "%");
        flake.style.setProperty("--flake-size", xmasRandom(2.4, 6).toFixed(1) + "px");
        flake.style.setProperty("--flake-duration", xmasRandom(9, 19).toFixed(1) + "s");
        flake.style.setProperty("--flake-delay", (-xmasRandom(0, 19)).toFixed(1) + "s");
        flake.style.setProperty("--flake-drift", xmasRandom(-60, 70).toFixed(0) + "px");
        flake.style.setProperty("--flake-opacity", xmasRandom(0.4, 0.9).toFixed(2));
        flakeFrag.appendChild(flake);
      }
      xmasSnow.appendChild(flakeFrag);
    }
  }

  function updateXmasGift(index, animate) {
    if (!xmasGiftPanel || !XMAS_GIFTS.length) return;
    var total = XMAS_GIFTS.length;
    xmasGiftIndex = ((index % total) + total) % total;
    var gift = XMAS_GIFTS[xmasGiftIndex];

    if (xmasGiftEyebrow) {
      xmasGiftEyebrow.textContent = "Regalo " + (xmasGiftIndex + 1) + " de " + total;
    }
    if (xmasGiftCount) {
      xmasGiftCount.textContent = (xmasGiftIndex + 1) + " / " + total;
    }
    if (xmasGiftIcon) xmasGiftIcon.textContent = gift.icon || "🎁";
    if (xmasGiftTitle) xmasGiftTitle.textContent = gift.title || "Una sorpresa para ti";
    if (xmasGiftText) xmasGiftText.textContent = gift.text || "";

    if (xmasGiftClue) {
      xmasGiftClue.hidden = !gift.clue;
      if (xmasGiftClueText) xmasGiftClueText.textContent = gift.clue || "";
    }

    for (var i = 0; i < xmasGiftButtons.length; i++) {
      var isCurrent = i === xmasGiftIndex;
      xmasGiftButtons[i].classList.toggle("is-open", isCurrent);
      xmasGiftButtons[i].setAttribute("aria-expanded", isCurrent ? "true" : "false");
    }

    var card = xmasGiftPanel.querySelector(".xmas-gift-panel__card");
    if (card) {
      card.classList.remove("is-switching");
      if (animate) {
        void card.offsetWidth;
        card.classList.add("is-switching");
      }
    }
  }

  function openXmasGift(index) {
    if (!xmasGiftPanel) return;
    xmasGiftReturnFocus = document.activeElement;
    if (xmasGiftPanel.hidden) {
      xmasGiftPanel.hidden = false;
      if (xmasGiftContent) xmasGiftContent.inert = true;
      if (xmasModal) xmasModal.classList.add("xmas-panel-open");
      if (fireworksControl) fireworksControl.setPaused(true);
    }
    updateXmasGift(index, false);
    if (xmasGiftClose) xmasGiftClose.focus({ preventScroll: true });
  }

  function closeXmasGift(restoreFocus) {
    if (!xmasGiftPanel || xmasGiftPanel.hidden) return;
    xmasGiftPanel.hidden = true;
    if (xmasGiftContent) xmasGiftContent.inert = false;
    if (xmasModal) xmasModal.classList.remove("xmas-panel-open");
    if (fireworksControl) fireworksControl.setPaused(false);

    for (var i = 0; i < xmasGiftButtons.length; i++) {
      xmasGiftButtons[i].classList.remove("is-open");
      xmasGiftButtons[i].setAttribute("aria-expanded", "false");
    }

    var target = xmasGiftReturnFocus;
    xmasGiftReturnFocus = null;
    if (
      restoreFocus !== false &&
      target &&
      target.isConnected &&
      typeof target.focus === "function"
    ) {
      target.focus({ preventScroll: true });
    }
  }

  function createXmasFireworks(canvas) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var PALETTE = [
      [255, 216, 122], // dorado
      [255, 128, 146], // rojo
      [255, 166, 205], // rosa
      [134, 238, 207], // menta
      [140, 196, 255], // azul hielo
      [255, 246, 224], // crema
      [204, 162, 255]  // lavanda
    ];

    var sprites = PALETTE.map(function (rgb) {
      var sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      var sctx = sprite.getContext("2d");
      var grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,0.98)");
      grad.addColorStop(0.16, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",0.95)");
      grad.addColorStop(0.42, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",0.38)");
      grad.addColorStop(1, "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ",0)");
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 64, 64);
      return sprite;
    });

    var width = 0;
    var height = 0;
    var dpr = 1;
    var active = false;
    var enabled = motionEnabled;
    var paused = false;
    var rafId = null;
    var lastTime = 0;
    var elapsed = 0;
    var nextLaunchAt = 0;
    var rockets = [];
    var sparks = [];
    var flashes = [];
    var pendingBursts = [];
    var resizeTimer = null;

    function rgba(rgb, alpha) {
      return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha.toFixed(3) + ")";
    }

    function isSmall() {
      return isMobileScene() || width < 700 || height < 620;
    }

    function resize() {
      width = Math.max(1, canvas.clientWidth || window.innerWidth);
      height = Math.max(1, canvas.clientHeight || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, isMobileScene() ? 1.25 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function clearCanvas() {
      ctx.clearRect(0, 0, width, height);
    }

    function pickBurstType() {
      var r = Math.random();
      if (r < 0.36) return "peony";
      if (r < 0.56) return "chrysanthemum";
      if (r < 0.74) return "ring";
      if (r < 0.9) return "willow";
      return "duo";
    }

    function burstAt(x, y, colorIndex, forcedType) {
      var small = isSmall();
      var compact = isMobileScene();
      var budget = (compact ? 160 : small ? 280 : 520) - sparks.length;
      if (budget < 14) return;

      var type = forcedType || pickBurstType();
      var scale = Math.min(width, height);
      var count, radius, drag, gravity, lifeMin, lifeMax, secondColor;
      var primary = colorIndex;

      if (type === "ring") {
        count = small ? 30 : 44;
        radius = scale * xmasRandom(0.15, 0.19);
        drag = 2.45;
        gravity = scale * 0.07;
        lifeMin = 1.05;
        lifeMax = 1.5;
      } else if (type === "willow") {
        primary = 0;
        count = small ? 34 : 50;
        radius = scale * xmasRandom(0.17, 0.21);
        drag = 1.8;
        gravity = scale * 0.17;
        lifeMin = 1.45;
        lifeMax = 2.15;
      } else if (type === "chrysanthemum") {
        count = small ? 38 : 56;
        radius = scale * xmasRandom(0.18, 0.235);
        drag = 2.1;
        gravity = scale * 0.085;
        lifeMin = 1.25;
        lifeMax = 1.85;
      } else if (type === "duo") {
        count = small ? 36 : 52;
        radius = scale * xmasRandom(0.17, 0.22);
        drag = 2.25;
        gravity = scale * 0.075;
        lifeMin = 1.1;
        lifeMax = 1.7;
        secondColor = (primary + 2 + Math.floor(Math.random() * 4)) % PALETTE.length;
      } else {
        count = small ? 32 : 46;
        radius = scale * xmasRandom(0.17, 0.23);
        drag = 2.35;
        gravity = scale * 0.072;
        lifeMin = 1.05;
        lifeMax = 1.65;
      }

      if (compact) count = Math.max(12, Math.round(count * 0.65));
      count = Math.min(count, budget);
      var baseSpeed = radius * drag;

      flashes.push({
        x: x,
        y: y,
        colorIndex: primary,
        life: 0.28,
        maxLife: 0.28,
        size: radius * 2.1
      });

      for (var i = 0; i < count; i++) {
        var angle = (i / count) * Math.PI * 2 + xmasRandom(-0.08, 0.08);
        var speedFactor;
        if (type === "ring") {
          speedFactor = xmasRandom(0.94, 1.03);
        } else {
          speedFactor = xmasRandom(0.74, 1.04);
          if (Math.random() < 0.2) speedFactor *= xmasRandom(0.42, 0.72);
        }

        var color = primary;
        if (type === "duo" && i % 2 === 0) {
          color = secondColor;
          speedFactor *= 0.68;
        }

        var speed = baseSpeed * speedFactor;
        var life = xmasRandom(lifeMin, lifeMax) * (type === "ring" ? 1 : 0.86 + speedFactor * 0.16);
        sparks.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: life,
          maxLife: life,
          size: small ? xmasRandom(1.1, 2.2) : xmasRandom(1.2, 2.5),
          colorIndex: color,
          alpha: xmasRandom(0.72, 1),
          drag: drag,
          gravity: gravity,
          twinklePhase: xmasRandom(0, Math.PI * 2),
          twinkleSpeed: xmasRandom(6, 16),
          flicker: type === "willow" ? true : Math.random() < 0.25
        });
      }
    }

    function launchRocket() {
      var startX = xmasRandom(width * 0.14, width * 0.86);
      var targetX = Math.max(
        width * 0.08,
        Math.min(width * 0.92, startX + xmasRandom(-width * 0.08, width * 0.08))
      );
      var targetY = xmasRandom(height * 0.13, height * 0.42);
      var startY = height + 12;
      var flight = xmasRandom(0.78, 1.18);
      var colorIndex = Math.floor(Math.random() * PALETTE.length);
      if (Math.random() < 0.2) colorIndex = 0;

      rockets.push({
        x: startX,
        y: startY,
        vx: (targetX - startX) / flight,
        vy: (targetY - startY) / flight,
        targetY: targetY,
        flight: flight,
        age: 0,
        colorIndex: colorIndex
      });
    }

    function drawRocket(rocket) {
      var rgb = PALETTE[rocket.colorIndex];
      var tailX = rocket.x - rocket.vx * 0.08;
      var tailY = rocket.y - rocket.vy * 0.08;
      var grad = ctx.createLinearGradient(tailX, tailY, rocket.x, rocket.y);
      grad.addColorStop(0, rgba(rgb, 0));
      grad.addColorStop(1, rgba(rgb, 0.9));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(rocket.x, rocket.y);
      ctx.stroke();
      ctx.globalAlpha = 0.95;
      ctx.drawImage(sprites[rocket.colorIndex], rocket.x - 10, rocket.y - 10, 20, 20);
      ctx.globalAlpha = 1;
    }

    function step(dt) {
      elapsed += dt;

      if (elapsed >= nextLaunchAt) {
        var compact = isMobileScene();
        var small = isSmall();
        launchRocket();
        if (!compact && Math.random() < (small ? 0.08 : 0.24)) launchRocket();
        nextLaunchAt = elapsed + (compact
          ? xmasRandom(1.05, 1.75)
          : xmasRandom(small ? 0.8 : 0.52, small ? 1.5 : 1.1));
      }

      for (var p = pendingBursts.length - 1; p >= 0; p--) {
        if (elapsed >= pendingBursts[p].at) {
          var pending = pendingBursts[p];
          pendingBursts.splice(p, 1);
          burstAt(pending.x, pending.y, pending.colorIndex, pending.type);
        }
      }

      for (var f = flashes.length - 1; f >= 0; f--) {
        flashes[f].life -= dt;
        if (flashes[f].life <= 0) flashes.splice(f, 1);
      }

      for (var r = rockets.length - 1; r >= 0; r--) {
        var rocket = rockets[r];
        rocket.age += dt;
        rocket.x += rocket.vx * dt;
        rocket.y += rocket.vy * dt;

        if (rocket.age >= rocket.flight || rocket.y <= rocket.targetY) {
          rockets.splice(r, 1);
          var burstX = rocket.x;
          var burstY = rocket.y;
          burstAt(burstX, burstY, rocket.colorIndex);

          if (!isSmall() && Math.random() < 0.32) {
            pendingBursts.push({
              at: elapsed + xmasRandom(0.16, 0.34),
              x: burstX + xmasRandom(-10, 10),
              y: burstY + xmasRandom(-10, 10),
              colorIndex: (rocket.colorIndex + 2 + Math.floor(Math.random() * 4)) % PALETTE.length,
              type: Math.random() < 0.5 ? "ring" : "chrysanthemum"
            });
          }
        }
      }

      for (var s = sparks.length - 1; s >= 0; s--) {
        var spark = sparks[s];
        spark.life -= dt;
        if (spark.life <= 0) {
          sparks.splice(s, 1);
          continue;
        }
        var damping = Math.exp(-spark.drag * dt);
        spark.vx *= damping;
        spark.vy = spark.vy * damping + spark.gravity * dt;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
      }
    }

    function render() {
      clearCanvas();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      for (var f = 0; f < flashes.length; f++) {
        var flash = flashes[f];
        var flashT = flash.life / flash.maxLife;
        var flashSize = flash.size * (1.25 - flashT * 0.35);
        ctx.globalAlpha = flashT * 0.85;
        ctx.drawImage(
          sprites[flash.colorIndex],
          flash.x - flashSize / 2,
          flash.y - flashSize / 2,
          flashSize,
          flashSize
        );
      }

      for (var r = 0; r < rockets.length; r++) {
        drawRocket(rockets[r]);
      }

      for (var s = 0; s < sparks.length; s++) {
        var spark = sparks[s];
        var t = spark.life / spark.maxLife;
        var fade = t > 0.5 ? 1 : t / 0.5;
        var tw = Math.sin(spark.twinklePhase + elapsed * spark.twinkleSpeed);
        var shimmer = spark.flicker ? 0.58 + 0.42 * tw : 0.84 + 0.16 * tw;
        var alpha = spark.alpha * fade * shimmer;
        if (alpha <= 0.015) continue;

        var rgb = PALETTE[spark.colorIndex];
        ctx.strokeStyle = rgba(rgb, alpha * 0.55);
        ctx.lineWidth = spark.size * 0.95;
        ctx.beginPath();
        ctx.moveTo(spark.x - spark.vx * 0.048, spark.y - spark.vy * 0.048);
        ctx.lineTo(spark.x, spark.y);
        ctx.stroke();

        var glowSize = spark.size * (spark.flicker ? 12 : 10) * (spark.flicker ? 0.85 + 0.15 * tw : 1);
        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprites[spark.colorIndex],
          spark.x - glowSize / 2,
          spark.y - glowSize / 2,
          glowSize,
          glowSize
        );
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function frame(now) {
      if (!active || !enabled || paused) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(frame);
      if (!width || !height) resize();
      var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      step(dt);
      render();
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function startLoop() {
      stopLoop();
      clearCanvas();
      rockets.length = 0;
      sparks.length = 0;
      flashes.length = 0;
      pendingBursts.length = 0;
      elapsed = 0;
      lastTime = 0;
      launchRocket();
      launchRocket();
      nextLaunchAt = xmasRandom(0.55, 0.9);
      rafId = requestAnimationFrame(frame);
    }

    function seededRandom(seed) {
      var value = seed >>> 0;
      return function () {
        value = (value * 1664525 + 1013904223) >>> 0;
        return value / 4294967296;
      };
    }

    // Con las animaciones apagadas se dibuja una composición fija de fuegos
    // artificiales: la escena sigue teniendo magia sin gastar batería.
    function drawStaticBurst(cx, cy, radius, colorIndex, count, seed) {
      var rnd = seededRandom(seed);
      var rgb = PALETTE[colorIndex];
      var glowSize = radius * 1.1;
      ctx.globalAlpha = 0.42;
      ctx.drawImage(sprites[colorIndex], cx - glowSize / 2, cy - glowSize / 2, glowSize, glowSize);

      for (var i = 0; i < count; i++) {
        var angle = (i / count) * Math.PI * 2 + rnd() * 0.32;
        var speedFactor = 0.66 + rnd() * 0.4;
        if (rnd() < 0.2) speedFactor *= 0.6;
        var dist = radius * speedFactor;
        var drop = radius * 0.08 * speedFactor * speedFactor;
        var x = cx + Math.cos(angle) * dist;
        var y = cy + Math.sin(angle) * dist + drop;
        var innerDist = dist * (0.6 + rnd() * 0.16);
        var innerX = cx + Math.cos(angle) * innerDist;
        var innerY = cy + Math.sin(angle) * innerDist + drop * 0.45;
        var alpha = 0.45 + rnd() * 0.5;

        ctx.strokeStyle = rgba(rgb, alpha * 0.5);
        ctx.lineWidth = 1.1 + rnd() * 1.1;
        ctx.beginPath();
        ctx.moveTo(innerX, innerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        var dot = 5 + rnd() * 7;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprites[colorIndex], x - dot / 2, y - dot / 2, dot, dot);
      }
      ctx.globalAlpha = 1;
    }

    function drawStatic() {
      resize();
      clearCanvas();
      var scale = Math.min(width, height);
      var small = isSmall();
      var k = small ? 0.72 : 1;
      var leftX = small ? 0.12 : 0.15;
      var rightX = small ? 0.88 : 0.85;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      drawStaticBurst(width * leftX, height * 0.28, scale * 0.12 * k, 0, small ? 28 : 40, 11);
      drawStaticBurst(width * rightX, height * 0.23, scale * 0.105 * k, 2, small ? 24 : 34, 29);
      drawStaticBurst(width * 0.77, height * 0.42, scale * 0.07 * k, 3, small ? 18 : 24, 47);
      drawStaticBurst(width * 0.24, height * 0.45, scale * 0.065 * k, 4, small ? 16 : 22, 71);
      drawStaticBurst(width * 0.91, height * 0.46, scale * 0.055 * k, 0, 16, 101);
      ctx.globalCompositeOperation = "source-over";
    }

    function setActive(on) {
      active = !!on;
      stopLoop();
      if (!active) {
        rockets.length = 0;
        sparks.length = 0;
        flashes.length = 0;
        pendingBursts.length = 0;
        return;
      }
      resize();
      clearCanvas();
      if (!enabled) drawStatic();
      else if (!paused && !document.hidden) startLoop();
    }

    function setEnabled(on) {
      enabled = !!on;
      if (!active) return;
      stopLoop();
      if (!enabled) {
        drawStatic();
        return;
      }
      if (paused || document.hidden) return;
      resize();
      startLoop();
    }

    // Se congela el último fotograma mientras el panel de un regalo está
    // abierto y se reanuda al cerrarlo, sin reiniciar los fuegos.
    function setPaused(on) {
      paused = !!on;
      if (!active) return;
      if (paused) {
        stopLoop();
        return;
      }
      if (!enabled) return;
      resize();
      if (!document.hidden && rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (!active) return;
        resize();
        if (!enabled) drawStatic();
        else if (!paused) clearCanvas();
      }, 160);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (!active || !enabled) return;
      if (document.hidden) {
        stopLoop();
      } else if (!paused && rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(frame);
      }
    });

    return { setActive: setActive, setEnabled: setEnabled, setPaused: setPaused };
  }

  function openXmas() {
    if (!xmasModal || xmasModal.open) return;
    clearCinna();
    seedXmasScene();
    if (xmasGiftPanel && !xmasGiftPanel.hidden) closeXmasGift(false);
    if (xmasGiftContent) xmasGiftContent.inert = false;
    document.documentElement.classList.add("xmas-open");
    if (sparklesControl) sparklesControl.setPaused(true);
    if (snowControl) snowControl.setPaused(true);
    xmasModal.showModal();
    if (fireworksControl) fireworksControl.setActive(true);
  }

  function closeXmas() {
    if (xmasModal && xmasModal.open) xmasModal.close();
  }

  if (xmasModal) {
    if (xmasFireworksCanvas) {
      fireworksControl = createXmasFireworks(xmasFireworksCanvas);
    }
    var xmasClose = $("xmas-close");
    var xmasCloseBottom = $("xmas-close-bottom");
    if (xmasClose) xmasClose.addEventListener("click", closeXmas);
    if (xmasCloseBottom) xmasCloseBottom.addEventListener("click", closeXmas);

    if (xmasGiftPanel) {
      if (xmasGiftClose) {
        xmasGiftClose.addEventListener("click", function () { closeXmasGift(); });
      }
      var giftBackdrop = xmasGiftPanel.querySelector("[data-gift-close]");
      if (giftBackdrop) {
        giftBackdrop.addEventListener("click", function () { closeXmasGift(); });
      }
      if (xmasGiftPrev) {
        xmasGiftPrev.addEventListener("click", function () {
          updateXmasGift(xmasGiftIndex - 1, true);
        });
      }
      if (xmasGiftNext) {
        xmasGiftNext.addEventListener("click", function () {
          updateXmasGift(xmasGiftIndex + 1, true);
        });
      }

      xmasGiftPanel.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          updateXmasGift(xmasGiftIndex - 1, true);
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          updateXmasGift(xmasGiftIndex + 1, true);
          return;
        }
        if (e.key !== "Tab") return;

        var focusables = xmasGiftPanel.querySelectorAll("button:not([disabled])");
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });

      for (var giftButtonIndex = 0; giftButtonIndex < xmasGiftButtons.length; giftButtonIndex++) {
        (function (index) {
          var giftButton = xmasGiftButtons[index];
          var giftData = XMAS_GIFTS[index];
          if (giftData) {
            giftButton.setAttribute(
              "aria-label",
              "Abrir regalo " + (index + 1) + ": " + (giftData.title || "sorpresa")
            );
          }
          giftButton.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();
            openXmasGift(index);
          });
        })(giftButtonIndex);
      }
    }

    xmasModal.addEventListener("close", function () {
      document.documentElement.classList.remove("xmas-open");
      if (fireworksControl) fireworksControl.setActive(false);
      if (xmasGiftPanel && !xmasGiftPanel.hidden) closeXmasGift(false);
      if (sparklesControl) sparklesControl.setPaused(false);
      if (snowControl) snowControl.setPaused(false);
    });
  }

  /* Cinco clics seguidos sobre una zona vacía (solo con ratón) */
  var EMPTY_CLICKS_NEEDED = 5;
  var EMPTY_CLICKS_TIMEOUT = 2000;
  var emptyClickCount = 0;
  var emptyClickTimer = null;

  function isPcPointer() {
    return window.matchMedia
      ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
      : !("ontouchstart" in window);
  }

  function isEmptyPageClick(target) {
    if (!(target instanceof Element)) return false;
    return !target.closest(
      ".card, button, a, input, textarea, select, label, summary, dialog, [role='button'], [role='slider'], .beforeafter, .toast"
    );
  }

  document.addEventListener("click", function (e) {
    // e.detail === 0 corresponde a activaciones por teclado.
    if (!isPcPointer() || e.detail === 0) return;

    if (!isEmptyPageClick(e.target)) {
      emptyClickCount = 0;
      clearTimeout(emptyClickTimer);
      return;
    }

    emptyClickCount++;
    clearTimeout(emptyClickTimer);

    if (emptyClickCount >= EMPTY_CLICKS_NEEDED) {
      emptyClickCount = 0;
      showCinna();
      return;
    }

    emptyClickTimer = setTimeout(function () {
      emptyClickCount = 0;
    }, EMPTY_CLICKS_TIMEOUT);
  });

  /* Siete toques al pino de la cabecera: pide un deseo. */
  var treeNudgeTimer = null;
  var treeWishTimer = null;

  bindTapSequence(brandTree, 7, 3000, function () {
    brandTree.classList.remove("is-nudged");
    void brandTree.offsetWidth;
    brandTree.classList.add("is-nudged");
    clearTimeout(treeNudgeTimer);
    treeNudgeTimer = setTimeout(function () {
      brandTree.classList.remove("is-nudged");
    }, 190);
  }, function () {
    brandTree.classList.remove("is-nudged");
    var treeRect = brandTree.getBoundingClientRect();
    spawnTapSparkles(treeRect.left + treeRect.width / 2, treeRect.top + treeRect.height / 2);

    brandTree.classList.remove("is-wishing");
    void brandTree.offsetWidth;
    brandTree.classList.add("is-wishing");
    clearTimeout(treeWishTimer);
    treeWishTimer = setTimeout(function () {
      brandTree.classList.remove("is-wishing");
    }, 820);

    showToast("Pide un deseo… este árbol guarda los tuyos y los míos.");
  });

  /* Tres toques al regalo de la tarjeta de estado: Cinna también en celular. */
  bindTapSequence(statusGift, 3, 1800, null, function () {
    var giftRect = statusGift.getBoundingClientRect();
    spawnTapSparkles(giftRect.left + giftRect.width / 2, giftRect.top + giftRect.height / 2);
    showCinna();
  });

  $("modal-close-x").addEventListener("click", function () { modal.close(); });
  $("modal-close-btn").addEventListener("click", function () { modal.close(); });
  modalImage.addEventListener("error", function () { modalImage.hidden = true; });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  // Al cerrar se vacía el contenido extra (así el audio y el video se detienen)
  modal.addEventListener("close", function () {
    if (lightbox.open) lightbox.close();
    hideGame();
    hidePuzzle();
    modalExtras.innerHTML = "";
    cancelBeforeAfterDrag();
    modalBeforeAfter.hidden = true;
    modalRiddle.classList.remove("is-shaking");
    modalRiddleFeedback.textContent = "";
    modalRiddleFeedback.classList.remove("is-error", "is-correct");
    modalRiddleInput.value = "";
    modalRiddleInput.removeAttribute("aria-invalid");
  });

  /* ---------- Ventana de respuestas guardadas ---------- */

  answersOpen.addEventListener("click", function () {
    renderAnswers(getNow());
    answersModal.showModal();
  });
  $("answers-close-x").addEventListener("click", function () { answersModal.close(); });
  $("answers-close-btn").addEventListener("click", function () { answersModal.close(); });
  answersModal.addEventListener("click", function (e) {
    if (e.target === answersModal) answersModal.close();
  });

  /* ---------- Respuesta del acertijo ---------- */

  modalRiddleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var item = currentDay;
    if (!item || !item.riddle || isRiddleSolved(item)) return;

    if (!normalizeAnswer(modalRiddleInput.value)) {
      modalRiddleFeedback.textContent = "Escribe una respuesta para comprobarla.";
      modalRiddleFeedback.classList.add("is-error");
      modalRiddleFeedback.classList.remove("is-correct");
      modalRiddleInput.setAttribute("aria-invalid", "true");
      modalRiddleInput.focus();
      return;
    }

    if (checkRiddleAnswer(item, modalRiddleInput.value)) {
      modalRiddleInput.removeAttribute("aria-invalid");
      revealRiddle(item);
      return;
    }

    modalRiddleFeedback.textContent = "Esa no es... piensa un poquito más e inténtalo de nuevo.";
    modalRiddleFeedback.classList.add("is-error");
    modalRiddleFeedback.classList.remove("is-correct");
    modalRiddleInput.setAttribute("aria-invalid", "true");
    modalRiddle.classList.remove("is-shaking");
    void modalRiddle.offsetWidth;
    modalRiddle.classList.add("is-shaking");
    modalRiddleInput.focus();
    modalRiddleInput.select();
  });

  modalRiddleInput.addEventListener("input", function () {
    if (!modalRiddleInput.hasAttribute("aria-invalid")) return;
    modalRiddleInput.removeAttribute("aria-invalid");
    modalRiddleFeedback.textContent = "";
    modalRiddleFeedback.classList.remove("is-error");
  });

  /* ---------- Controles del visor de fotos ---------- */

  $("lightbox-close").addEventListener("click", function () { lightbox.close(); });
  lightboxPrev.addEventListener("click", function () { moveLightbox(-1); });
  lightboxNext.addEventListener("click", function () { moveLightbox(1); });

  // Un toque/clic fuera de la foto (en el fondo) cierra el visor
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target.classList.contains("lightbox__stage")) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveLightbox(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      moveLightbox(1);
    }
  });

  // Escape cierra solo la capa superior (Chrome cerraría también la ventana
  // del día si hay dos <dialog> modales abiertos a la vez).
  window.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (xmasGiftPanel && !xmasGiftPanel.hidden) {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeXmasGift();
      return;
    }
    if (xmasModal.open) {
      e.preventDefault();
      e.stopImmediatePropagation();
      xmasModal.close();
      return;
    }
    if (lightbox.open) {
      e.preventDefault();
      e.stopImmediatePropagation();
      lightbox.close();
    }
  }, true);

  // Pasar fotos deslizando el dedo en el celular
  lightboxImage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) {
      lightboxTouchX = null;
      return;
    }
    lightboxTouchX = e.touches[0].clientX;
    lightboxTouchY = e.touches[0].clientY;
  }, { passive: true });

  lightboxImage.addEventListener("touchend", function (e) {
    if (lightboxTouchX === null) return;
    var touch = e.changedTouches[0];
    var dx = touch.clientX - lightboxTouchX;
    var dy = touch.clientY - lightboxTouchY;
    lightboxTouchX = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      moveLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  lightbox.addEventListener("close", function () {
    lightboxImage.removeAttribute("src");
    lightboxItems = [];
    lightboxIndex = 0;
    lightboxTouchX = null;
    lightboxTouchY = null;
  });

  modalAction.addEventListener("click", function () {
    var item = currentDay;

    // Solo los cupones copian su código. La ventana se queda abierta para
    // que se vea el código y la confirmación en el mismo sitio.
    if (item && item.coupon) {
      copyText(item.coupon).then(
        function () {
          showToast("Código " + item.coupon + " copiado.");
          showCinna();
          modalAction.textContent = "¡Copiado!";
          setTimeout(function () {
            if (modal.open && currentDay === item && item.coupon) {
              modalAction.textContent = "Copiar código";
            }
          }, 1600);
        },
        function () {
          showToast("Tu código es " + item.coupon + ".");
        }
      );
      return;
    }

    modal.close();
    showToast("¡Listo! Sorpresa guardada.");
    showCinna();
  });

  /* ---------- Destellos dorados ----------
     Un único canvas fijo dibuja polvo dorado flotando. Usa un sprite ya
     renderizado (sin sombras por frame), pocas partículas, DPR limitado y
     se pausa al ocultar la pestaña para no gastar batería en celular. */
  function startSparkles() {
    if (sparklesControl) return sparklesControl;

    var canvas = document.createElement("canvas");
    canvas.className = "sparkles";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var width = 0;
    var height = 0;
    var particles = [];
    var rafId = null;
    var lastDraw = 0;
    var resizeTimer = null;
    var suspended = false;

    var sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    var sctx = sprite.getContext("2d");
    var glow = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, "rgba(255, 248, 224, 1)");
    glow.addColorStop(0.35, "rgba(201, 151, 59, 0.8)");
    glow.addColorStop(1, "rgba(201, 151, 59, 0)");
    sctx.fillStyle = glow;
    sctx.fillRect(0, 0, 32, 32);

    function rand(min, max) { return min + Math.random() * (max - min); }

    function makeParticle(initial) {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : -16,
        size: rand(2, 5),
        speed: rand(10, 26),
        sway: rand(8, 26),
        phase: Math.random() * Math.PI * 2,
        spin: rand(0.3, 0.9),
        twinkle: rand(0.6, 1.6),
        alpha: rand(0.18, 0.42)
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = Math.max(9, Math.min(44, Math.round(width / 30)));
      particles = [];
      for (var i = 0; i < count; i++) particles.push(makeParticle(true));
    }

    function frame(time) {
      rafId = requestAnimationFrame(frame);

      // El polvo se mueve despacio: 30 fps dan de sobra y ahorran batería.
      if (time - lastDraw < 33) return;
      var dt = lastDraw ? Math.min((time - lastDraw) / 1000, 0.06) : 0.016;
      lastDraw = time;

      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y += p.speed * dt;
        p.phase += p.spin * dt;

        if (p.y > height + 16) {
          particles[i] = makeParticle(false);
          continue;
        }

        var x = p.x + Math.sin(p.phase) * p.sway;
        var flicker = 0.6 + 0.4 * Math.sin(p.phase * p.twinkle * 2.2);
        ctx.globalAlpha = p.alpha * flicker;
        ctx.drawImage(sprite, x - p.size, p.y - p.size, p.size * 2, p.size * 2);
      }
      ctx.globalAlpha = 1;
    }

    function play() {
      if (rafId === null && !document.hidden && !suspended) {
        lastDraw = 0;
        rafId = requestAnimationFrame(frame);
      }
    }

    function pause() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function setEnabled(enabled) {
      if (enabled) {
        canvas.hidden = false;
        resize();
        play();
      } else {
        pause();
        canvas.hidden = true;
      }
    }

    function setPaused(on) {
      suspended = !!on;
      if (suspended) pause();
      else if (motionEnabled) play();
    }

    sparklesControl = { setEnabled: setEnabled, setPaused: setPaused };
    setEnabled(motionEnabled);

    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pause(); else if (motionEnabled) play();
    });

    return sparklesControl;
  }

  /* ---------- Nieve sutil por rachas ----------
     Un canvas aparte dibuja copos suaves durante unos segundos y luego
     descansa. Usa sprites ya renderizados, DPR limitado y se pausa al
     ocultar la pestaña para no gastar batería. */
  function startSnow() {
    if (snowControl) return snowControl;

    var canvas = document.createElement("canvas");
    canvas.className = "snow";
    canvas.setAttribute("aria-hidden", "true");
    canvas.hidden = true;
    document.body.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var width = 0;
    var height = 0;
    var flakes = [];
    var rafId = null;
    var timerId = null;
    var resizeTimer = null;
    var running = false;
    var suspended = false;
    var enabled = true;
    var startedAt = 0;
    var duration = 0;
    var lastDraw = 0;

    function rand(min, max) { return min + Math.random() * (max - min); }

    function drawArms(c, radius) {
      for (var i = 0; i < 6; i++) {
        var angle = (Math.PI / 3) * i;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        c.stroke();
      }
    }

    function makeSoftSprite() {
      var sprite = document.createElement("canvas");
      sprite.width = sprite.height = 32;
      var c = sprite.getContext("2d");
      var glow = c.createRadialGradient(16, 16, 0, 16, 16, 16);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      glow.addColorStop(0.32, "rgba(246, 251, 254, 0.92)");
      glow.addColorStop(0.62, "rgba(168, 195, 211, 0.5)");
      glow.addColorStop(1, "rgba(176, 201, 215, 0)");
      c.fillStyle = glow;
      c.fillRect(0, 0, 32, 32);
      return sprite;
    }

    function makeCrystalSprite() {
      var sprite = document.createElement("canvas");
      sprite.width = sprite.height = 32;
      var c = sprite.getContext("2d");
      c.translate(16, 16);
      c.lineCap = "round";

      // Un borde frío muy tenue hace visible el copo sobre fondos claros.
      c.strokeStyle = "rgba(150, 178, 193, 0.5)";
      c.lineWidth = 3;
      drawArms(c, 10);

      c.strokeStyle = "rgba(255, 255, 255, 0.96)";
      c.lineWidth = 1.3;
      drawArms(c, 9.4);

      c.fillStyle = "rgba(255, 255, 255, 0.95)";
      c.beginPath();
      c.arc(0, 0, 1.7, 0, Math.PI * 2);
      c.fill();
      return sprite;
    }

    var softSprite = makeSoftSprite();
    var crystalSprite = makeCrystalSprite();

    function makeFlake(initial) {
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : rand(-26, -10),
        size: rand(1.3, 3.4),
        speed: rand(18, 44),
        sway: rand(8, 30),
        phase: Math.random() * Math.PI * 2,
        spin: rand(0.18, 0.55),
        alpha: rand(0.34, 0.72),
        crystal: Math.random() < 0.16
      };
    }

    function fillFlakes() {
      var count = Math.max(18, Math.min(64, Math.round(width / 22)));
      flakes = [];
      for (var i = 0; i < count; i++) flakes.push(makeFlake(true));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (running) fillFlakes();
    }

    function frame(time) {
      if (!running || !enabled) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(frame);

      if (!startedAt) startedAt = time;
      if (time - lastDraw < 33) return;
      var dt = lastDraw ? Math.min((time - lastDraw) / 1000, 0.06) : 0.016;
      lastDraw = time;

      var elapsed = time - startedAt;
      if (elapsed >= duration) {
        stopBurst(true);
        return;
      }

      // La racha entra y sale con un fundido suave.
      var fadeIn = Math.min(1, elapsed / 2200);
      var fadeOut = Math.min(1, Math.max(0, duration - elapsed) / 2400);
      var envelope = Math.min(fadeIn, fadeOut);
      envelope = envelope * envelope * (3 - 2 * envelope);

      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < flakes.length; i++) {
        var p = flakes[i];
        p.y += p.speed * dt;
        p.phase += p.spin * dt;

        if (p.y > height + 14) {
          if (elapsed < duration - 2400) {
            flakes[i] = makeFlake(false);
          }
          continue;
        }

        var x = p.x + Math.sin(p.phase) * p.sway;
        var drawSize = p.size * (p.crystal ? 2.6 : 2.1);
        ctx.globalAlpha = p.alpha * envelope;
        ctx.drawImage(
          p.crystal ? crystalSprite : softSprite,
          x - drawSize / 2,
          p.y - drawSize / 2,
          drawSize,
          drawSize
        );
      }
      ctx.globalAlpha = 1;
    }

    function stopBurst(scheduleNext) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      running = false;
      startedAt = 0;
      lastDraw = 0;
      ctx.clearRect(0, 0, width, height);
      canvas.hidden = true;

      if (scheduleNext !== false && enabled && !suspended && !document.hidden) {
        scheduleBurst(rand(18000, 30000));
      }
    }

    function startBurst() {
      timerId = null;
      if (!enabled || suspended || document.hidden || running) return;

      resize();
      fillFlakes();
      startedAt = 0;
      duration = rand(12000, 16000);
      lastDraw = 0;
      running = true;
      canvas.hidden = false;
      rafId = requestAnimationFrame(frame);
    }

    function scheduleBurst(delay) {
      if (!enabled || suspended || document.hidden) return;
      if (timerId !== null) clearTimeout(timerId);
      timerId = setTimeout(startBurst, delay);
    }

    function setEnabled(on) {
      enabled = on;
      if (!enabled) {
        stopBurst(false);
      } else {
        scheduleBurst(2200);
      }
    }

    function setPaused(on) {
      suspended = !!on;
      if (suspended) {
        stopBurst(false);
      } else if (enabled) {
        scheduleBurst(1200);
      }
    }

    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopBurst(false);
      } else if (enabled && !suspended) {
        scheduleBurst(1800);
      }
    });

    resize();
    snowControl = { setEnabled: setEnabled, setPaused: setPaused };
    setEnabled(motionEnabled);
    return snowControl;
  }

  /* ---------- Happy Bird · minijuego del día 12 ----------
     Un Flappy Bird casero con la foto `happy.png`. Cada 4 puntos sube el
     nivel: los obstáculos van más rápido y el hueco se estrecha. Al llegar
     a 20 se desbloquea un cupón especial que queda guardado en el navegador. */

  var GAME_KEY = "adviento-happy-bird";
  var GAME_DEFAULT_TARGET = 20;
  var GAME_DEFAULT_COUPON = "HAPPY-BIRD-20";
  var GAME_AVATAR = "./img/happy.png";

  function readGameRecord() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(GAME_KEY) || "{}");
      return {
        best: Math.max(0, Math.min(GAME_DEFAULT_TARGET, parseInt(saved.best, 10) || 0)),
        rewardWon: !!saved.rewardWon
      };
    } catch (e) {
      return { best: 0, rewardWon: false };
    }
  }

  function saveGameRecord() {
    if (!game) return;
    try {
      window.localStorage.setItem(GAME_KEY, JSON.stringify({
        best: game.best,
        rewardWon: game.rewardWon
      }));
    } catch (e) {
      // Sin almacenamiento disponible: el récord dura solo esta visita.
    }
  }

  function createGameState() {
    var record = readGameRecord();
    return {
      status: "idle", // idle | playing | over | won
      config: null,
      target: GAME_DEFAULT_TARGET,
      score: 0,
      best: record.best,
      rewardWon: record.rewardWon,
      level: 1,
      width: 0,
      height: 0,
      groundY: 0,
      bird: { x: 0, y: 0, vy: 0, r: 18, rot: 0 },
      pipes: [],
      flakes: [],
      spawnIn: 0,
      elapsed: 0,
      lastTime: 0,
      raf: null,
      hitTimer: null
    };
  }

  function updateGameHud() {
    if (!game) return;
    if (gameScoreEl) gameScoreEl.textContent = game.score;
    if (gameScoreTargetEl) gameScoreTargetEl.textContent = game.target;
    if (gameTargetEl) gameTargetEl.textContent = game.target;
    if (gameLevelEl) gameLevelEl.textContent = 1 + Math.floor(game.score / 4);
    if (gameBestEl) gameBestEl.textContent = game.best;
  }

  function setGameOverlay(title, text, label) {
    if (!gameOverlay) return;
    gameOverlay.hidden = false;
    if (gameOverlayTitle) gameOverlayTitle.textContent = title;
    if (gameOverlayText) gameOverlayText.textContent = text;
    if (gameStartBtn) gameStartBtn.textContent = label;
  }

  function setupGameCoupon(item) {
    var config = item.game || {};
    if (gameCouponCode) gameCouponCode.textContent = config.coupon || GAME_DEFAULT_COUPON;
    if (gameCouponDate) {
      gameCouponDate.textContent =
        pad(item.day) + "/" + pad(MONTH + 1) + "/" + String(YEAR).slice(-2);
    }
    if (gameCouponText) {
      gameCouponText.textContent = config.text ||
        "Vale por un premio especial de Navidad: tú eliges el plan y yo lo preparo todo. Envíame este código al interno para canjearlo.";
    }
  }

  function showGame(item) {
    if (!modalGame || !game) return;
    modalGame.hidden = false;
    game.config = item.game || {};
    game.target = Math.max(1, parseInt(game.config.target, 10) || GAME_DEFAULT_TARGET);
    setupGameCoupon(item);
    var avatar = game.config.avatar || GAME_AVATAR;
    if (gameAvatar && gameAvatar.getAttribute("src") !== avatar) gameAvatar.src = avatar;
    if (gameBirdImage && gameBirdImage.getAttribute("src") !== avatar) gameBirdImage.src = avatar;
    if (gameReward) gameReward.hidden = !game.rewardWon;
    resetGameRound();
    updateGameHud();
    window.setTimeout(resizeGame, 0);
    window.setTimeout(resizeGame, 340);
  }

  function hideGame() {
    if (!game) return;
    stopGameLoop();
    game.status = "idle";
    if (modalGame) modalGame.hidden = true;
  }

  function resetGameRound() {
    if (!game) return;
    stopGameLoop();
    game.status = "idle";
    game.score = 0;
    game.level = 1;
    game.pipes = [];
    game.spawnIn = 0;
    game.elapsed = 0;
    game.bird.vy = 0;
    game.bird.rot = 0;
    if (game.width > 0 && game.height > 0) {
      game.bird.x = game.width * 0.26;
      game.bird.y = game.height * 0.46;
    }
    if (gameStage) gameStage.classList.remove("is-hit", "is-won");
    if (gameOverlayEyebrow) {
      gameOverlayEyebrow.textContent = game.rewardWon ? "Premio desbloqueado" : "Flappy Cinna";
    }
    setGameOverlay(
      game.rewardWon ? "¡Cupón conseguido!" : "¡Vuela hasta " + game.target + "!",
      game.rewardWon
        ? "Ya tienes tu cupón especial. Puedes volver a jugar cuando quieras."
        : "Toca la pantalla o pulsa Espacio para aletear. La dificultad sube cada 4 puntos.",
      game.rewardWon ? "Jugar otra vez" : "Jugar"
    );
    drawGame();
  }

  function startGame() {
    if (!game || !modalGame || modalGame.hidden) return;
    if (game.status === "playing") return;

    resizeGame();
    if (!game.width || !game.height) return;

    game.status = "playing";
    game.score = 0;
    game.level = 1;
    game.pipes = [];
    game.elapsed = 0;
    game.spawnIn = 0.8;
    game.bird.x = game.width * 0.26;
    game.bird.y = game.height * 0.46;
    game.bird.vy = -game.height * 0.32;
    game.bird.rot = 0;
    if (gameReward) gameReward.hidden = !game.rewardWon;
    if (gameOverlay) gameOverlay.hidden = true;
    if (gameStage) gameStage.classList.remove("is-hit", "is-won");
    updateGameHud();

    try {
      gameCanvas.focus({ preventScroll: true });
    } catch (e) {
      gameCanvas.focus();
    }
    startGameLoop();
  }

  function startGameLoop() {
    if (!game || game.raf !== null) return;
    game.lastTime = 0;
    game.raf = requestAnimationFrame(gameFrame);
  }

  function stopGameLoop() {
    if (!game || game.raf === null) return;
    cancelAnimationFrame(game.raf);
    game.raf = null;
  }

  function gameSpeed(level) {
    return Math.min(330, 160 + (level - 1) * 22 + (game ? game.score : 0) * 1.4);
  }

  function flapGame() {
    if (!game || game.status !== "playing") return;
    game.bird.vy = -Math.max(310, Math.min(480, game.height * 1.35));
  }

  function spawnGamePipe() {
    if (!game) return;
    var level = 1 + Math.floor(game.score / 4);
    // El hueco se mide con la altura del lienzo para que en celular no
    // quede casi toda la pantalla libre.
    var gap = Math.max(96, game.height * (0.61 - (level - 1) * 0.045));
    var pipeW = Math.max(44, Math.min(72, game.width * 0.15));
    var margin = Math.max(24, game.height * 0.12);
    var playable = game.groundY - gap - margin * 2;
    if (playable < 1) playable = 1;
    var gapY = margin + Math.random() * playable;

    game.pipes.push({
      x: game.width + 24,
      w: pipeW,
      gapY: gapY,
      gap: gap,
      scored: false
    });

    var spacing = Math.max(232, game.width * 0.64) - (level - 1) * 10;
    game.spawnIn = Math.max(0.72, spacing / gameSpeed(level));
  }

  function circleHitsRect(cx, cy, radius, rx, ry, rw, rh) {
    if (rw <= 0 || rh <= 0) return false;
    var nx = Math.max(rx, Math.min(cx, rx + rw));
    var ny = Math.max(ry, Math.min(cy, ry + rh));
    var dx = cx - nx;
    var dy = cy - ny;
    return dx * dx + dy * dy < radius * radius;
  }

  function updateGame(dt) {
    if (!game || game.status !== "playing") return;

    game.elapsed += dt;
    game.level = 1 + Math.floor(game.score / 4);

    var speed = gameSpeed(game.level);
    var gravity = Math.max(980, Math.min(1750, game.height * 4.4));
    var bird = game.bird;

    bird.vy += gravity * dt;
    if (bird.vy > 980) bird.vy = 980;
    bird.y += bird.vy * dt;
    bird.rot = Math.max(-0.28, Math.min(0.9, bird.vy / 760));

    if (bird.y - bird.r < 0) {
      bird.y = bird.r;
      if (bird.vy < 0) bird.vy = 0;
    }

    if (bird.y + bird.r >= game.groundY) {
      bird.y = game.groundY - bird.r;
      loseGame();
      return;
    }

    game.spawnIn -= dt;
    if (game.spawnIn <= 0) spawnGamePipe();

    for (var i = 0; i < game.pipes.length; i++) {
      var pipe = game.pipes[i];
      pipe.x -= speed * dt;

      if (!pipe.scored && pipe.x + pipe.w < bird.x) {
        pipe.scored = true;
        game.score++;
        updateGameHud();
        if (game.score >= game.target) {
          winGame();
          return;
        }
      }

      if (
        circleHitsRect(bird.x, bird.y, bird.r, pipe.x, 0, pipe.w, pipe.gapY) ||
        circleHitsRect(
          bird.x, bird.y, bird.r,
          pipe.x, pipe.gapY + pipe.gap, pipe.w,
          game.groundY - pipe.gapY - pipe.gap
        )
      ) {
        loseGame();
        return;
      }
    }

    game.pipes = game.pipes.filter(function (pipe) {
      return pipe.x + pipe.w > -30;
    });

    for (var k = 0; k < game.flakes.length; k++) {
      var flake = game.flakes[k];
      flake.y += flake.speed * dt;
      flake.phase += dt * flake.spin;
      if (flake.y > game.height + 6) {
        flake.y = -6;
        flake.x = Math.random() * game.width;
      }
    }
  }

  function gameFrame(timestamp) {
    if (!game || game.status !== "playing" || document.hidden) {
      if (game) game.raf = null;
      return;
    }

    if (!game.lastTime) game.lastTime = timestamp;
    var dt = (timestamp - game.lastTime) / 1000;
    game.lastTime = timestamp;
    if (!isFinite(dt) || dt <= 0) dt = 1 / 60;
    if (dt > 0.05) dt = 0.05;

    updateGame(dt);
    drawGame();

    if (game.status === "playing") {
      game.raf = requestAnimationFrame(gameFrame);
    } else {
      game.raf = null;
    }
  }

  function loseGame() {
    if (!game || game.status !== "playing") return;
    game.status = "over";
    stopGameLoop();
    game.best = Math.max(game.best, game.score);
    saveGameRecord();
    updateGameHud();

    if (gameStage) {
      gameStage.classList.remove("is-hit");
      void gameStage.offsetWidth;
      gameStage.classList.add("is-hit");
      window.clearTimeout(game.hitTimer);
      game.hitTimer = window.setTimeout(function () {
        if (gameStage) gameStage.classList.remove("is-hit");
      }, 460);
    }

    if (gameOverlayEyebrow) gameOverlayEyebrow.textContent = "Flappy Cinna";
    setGameOverlay(
      "¡Casi!",
      game.score > 0
        ? "Te quedaste en " + game.score + " punto" + (game.score === 1 ? "" : "s") +
          ". Llega a " + game.target + " para conseguir el cupón."
        : "Toca la pantalla para aletear y pasar entre los obstáculos. ¡Tú puedes!",
      "Reintentar"
    );
    drawGame();
  }

  function winGame() {
    if (!game || game.status !== "playing") return;
    game.status = "won";
    stopGameLoop();
    game.best = Math.max(game.best, game.score);
    game.rewardWon = true;
    saveGameRecord();
    updateGameHud();

    if (gameReward) gameReward.hidden = false;
    if (gameStage) gameStage.classList.add("is-won");
    if (gameOverlayEyebrow) gameOverlayEyebrow.textContent = "¡Premio conseguido!";
    setGameOverlay(
      "¡Cupón desbloqueado!",
      "Llegaste a " + game.target + " puntos. Tu premio especial te espera justo abajo.",
      "Jugar otra vez"
    );
    showToast("¡Cupón especial desbloqueado!");
    showCinna();
    drawGame();

    window.setTimeout(function () {
      if (!game || game.status !== "won" || !modal.open) return;
      if (gameReward && gameReward.scrollIntoView) {
        gameReward.scrollIntoView({ block: "nearest" });
      }
    }, 120);
  }

  function roundedRectPath(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function drawGamePine(c, x, base, height) {
    var width = height * 0.44;
    c.fillStyle = "rgba(27, 67, 50, 0.3)";
    c.beginPath();
    c.moveTo(x, base - height);
    c.lineTo(x + width / 2, base);
    c.lineTo(x - width / 2, base);
    c.closePath();
    c.fill();

    c.fillStyle = "rgba(255, 255, 255, 0.36)";
    c.beginPath();
    c.moveTo(x, base - height);
    c.lineTo(x + width * 0.22, base - height * 0.66);
    c.lineTo(x - width * 0.2, base - height * 0.66);
    c.closePath();
    c.fill();
  }

  function drawGameBackground(c) {
    var w = game.width;
    var h = game.height;
    var groundY = game.groundY;

    var sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#a9d7ea");
    sky.addColorStop(0.5, "#e2f1f5");
    sky.addColorStop(0.86, "#fff4dd");
    sky.addColorStop(1, "#fff8e9");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    var sun = c.createRadialGradient(w * 0.8, h * 0.18, 0, w * 0.8, h * 0.18, h * 0.7);
    sun.addColorStop(0, "rgba(255, 246, 205, 0.95)");
    sun.addColorStop(0.32, "rgba(255, 231, 171, 0.45)");
    sun.addColorStop(1, "rgba(255, 231, 171, 0)");
    c.fillStyle = sun;
    c.fillRect(0, 0, w, h);

    c.fillStyle = "rgba(169, 205, 190, 0.55)";
    c.beginPath();
    c.moveTo(0, h * 0.72);
    c.quadraticCurveTo(w * 0.18, h * 0.58, w * 0.38, h * 0.71);
    c.quadraticCurveTo(w * 0.6, h * 0.84, w * 0.78, h * 0.66);
    c.quadraticCurveTo(w * 0.9, h * 0.57, w, h * 0.68);
    c.lineTo(w, groundY);
    c.lineTo(0, groundY);
    c.closePath();
    c.fill();

    var spots = [0.07, 0.16, 0.3, 0.62, 0.75, 0.9];
    for (var i = 0; i < spots.length; i++) {
      var pineHeight = h * (0.1 + (i % 3) * 0.026);
      drawGamePine(c, w * spots[i], groundY - 1, pineHeight);
    }

    var ground = c.createLinearGradient(0, groundY, 0, h);
    ground.addColorStop(0, "#ffffff");
    ground.addColorStop(0.45, "#f2faf8");
    ground.addColorStop(1, "#cfe5df");
    c.fillStyle = ground;
    c.fillRect(0, groundY, w, h - groundY);

    c.strokeStyle = "rgba(201, 151, 59, 0.6)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, groundY + 1);
    c.lineTo(w, groundY + 1);
    c.stroke();

    c.fillStyle = "rgba(255, 255, 255, 0.85)";
    for (var m = 0; m < 5; m++) {
      var mx = (m + 0.5) * (w / 5);
      var radius = Math.min(18, w * 0.035);
      c.beginPath();
      c.arc(mx, groundY + 2, radius, Math.PI, 0);
      c.fill();
    }
  }

  function drawGamePipeBody(c, x, y, w, h) {
    if (h <= 0) return;
    var grad = c.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, "#0a2b1d");
    grad.addColorStop(0.22, "#1b4332");
    grad.addColorStop(0.5, "#3f8a68");
    grad.addColorStop(0.72, "#1b4332");
    grad.addColorStop(1, "#08251a");
    c.fillStyle = grad;
    roundedRectPath(c, x, y, w, h, Math.min(10, w * 0.18));
    c.fill();

    c.fillStyle = "rgba(255, 255, 255, 0.16)";
    c.fillRect(x + w * 0.2, y, Math.max(2, w * 0.06), h);
  }

  function drawGamePipeCap(c, x, w, edgeY, isBottom) {
    var capW = w + 10;
    var capX = x - 5;
    var capH = Math.max(13, Math.min(20, w * 0.3));
    var capY = isBottom ? edgeY : edgeY - capH;

    var gold = c.createLinearGradient(capX, capY, capX, capY + capH);
    gold.addColorStop(0, "#f7df9b");
    gold.addColorStop(0.45, "#c9973b");
    gold.addColorStop(1, "#8a5f1c");
    c.fillStyle = gold;
    roundedRectPath(c, capX, capY, capW, capH, Math.min(7, capH / 2));
    c.fill();
    c.strokeStyle = "rgba(65, 45, 0, 0.35)";
    c.lineWidth = 1;
    c.stroke();

    if (isBottom) {
      c.fillStyle = "#ffffff";
      roundedRectPath(c, capX - 2, capY - 4, capW + 4, 7, 3.5);
      c.fill();
    } else {
      c.fillStyle = "rgba(226, 245, 255, 0.95)";
      for (var i = 0; i < 3; i++) {
        var ix = capX + capW * (0.25 + i * 0.25);
        var length = 4 + (i % 2) * 3;
        c.beginPath();
        c.moveTo(ix - 3, edgeY);
        c.lineTo(ix + 3, edgeY);
        c.lineTo(ix, edgeY + length);
        c.closePath();
        c.fill();
      }
    }
  }

  function drawGameFlakes(c) {
    for (var i = 0; i < game.flakes.length; i++) {
      var flake = game.flakes[i];
      c.globalAlpha = flake.alpha;
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(
        flake.x + Math.sin(flake.phase) * flake.sway,
        flake.y,
        flake.r,
        0,
        Math.PI * 2
      );
      c.fill();
    }
    c.globalAlpha = 1;
  }

  function drawGameBird(c) {
    var bird = game.bird;
    var r = bird.r;

    c.save();
    c.globalAlpha = 0.12;
    c.fillStyle = "#0a2b1d";
    c.beginPath();
    c.ellipse(
      bird.x,
      game.groundY + 3,
      r * 0.8,
      r * 0.24,
      0, 0, Math.PI * 2
    );
    c.fill();
    c.restore();

    c.save();
    c.translate(bird.x, bird.y);
    c.rotate(bird.rot);

    c.shadowColor = "rgba(201, 151, 59, 0.5)";
    c.shadowBlur = 12;
    c.fillStyle = "#fffaf0";
    c.beginPath();
    c.arc(0, 0, r + 3, 0, Math.PI * 2);
    c.fill();
    c.shadowBlur = 0;

    c.lineWidth = Math.max(2, r * 0.14);
    c.strokeStyle = "#c9973b";
    c.beginPath();
    c.arc(0, 0, r + 3, 0, Math.PI * 2);
    c.stroke();

    c.save();
    c.beginPath();
    c.arc(0, 0, r, 0, Math.PI * 2);
    c.clip();

    if (gameBirdImage && gameBirdImage.complete && gameBirdImage.naturalWidth > 0) {
      var iw = gameBirdImage.naturalWidth;
      var ih = gameBirdImage.naturalHeight;
      var scale = Math.max((r * 2) / iw, (r * 2) / ih);
      var dw = iw * scale;
      var dh = ih * scale;
      c.drawImage(gameBirdImage, -dw / 2, -dh / 2, dw, dh);
    } else {
      c.fillStyle = "#ffe7b8";
      c.fillRect(-r, -r, r * 2, r * 2);
      c.fillStyle = "#1a1c1a";
      c.beginPath();
      c.arc(r * 0.3, -r * 0.16, r * 0.1, 0, Math.PI * 2);
      c.arc(-r * 0.3, -r * 0.16, r * 0.1, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#e58b2b";
      c.beginPath();
      c.moveTo(r * 0.62, 0);
      c.lineTo(r * 1.02, r * 0.14);
      c.lineTo(r * 0.62, r * 0.28);
      c.closePath();
      c.fill();
    }
    c.restore();

    c.fillStyle = "#ad312f";
    c.beginPath();
    c.moveTo(r * 0.45, r * 0.6);
    c.lineTo(r * 1.25, r * 0.85);
    c.lineTo(r * 0.5, r * 1.15);
    c.closePath();
    c.fill();

    c.restore();
  }

  function drawGame() {
    if (!game || !gameCtx || game.width < 2 || game.height < 2) return;
    var c = gameCtx;

    c.clearRect(0, 0, game.width, game.height);
    drawGameBackground(c);

    for (var i = 0; i < game.pipes.length; i++) {
      var pipe = game.pipes[i];
      drawGamePipeBody(c, pipe.x, 0, pipe.w, pipe.gapY);
      drawGamePipeBody(
        c,
        pipe.x,
        pipe.gapY + pipe.gap,
        pipe.w,
        game.groundY - pipe.gapY - pipe.gap
      );
      drawGamePipeCap(c, pipe.x, pipe.w, pipe.gapY, false);
      drawGamePipeCap(c, pipe.x, pipe.w, pipe.gapY + pipe.gap, true);
    }

    drawGameFlakes(c);
    drawGameBird(c);
  }

  function seedGameFlakes() {
    if (!game) return;
    var count = Math.max(12, Math.min(36, Math.round(game.width / 26)));
    game.flakes = [];
    for (var i = 0; i < count; i++) {
      game.flakes.push({
        x: Math.random() * game.width,
        y: Math.random() * game.height,
        r: 0.8 + Math.random() * 1.8,
        speed: 10 + Math.random() * 20,
        sway: 5 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        spin: 0.6 + Math.random() * 1.2,
        alpha: 0.35 + Math.random() * 0.45
      });
    }
  }

  function resizeGame() {
    if (!game || !gameCanvas || !gameCtx) return;
    var rect = gameCanvas.getBoundingClientRect();
    if (!rect || rect.width < 2 || rect.height < 2) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var oldWidth = game.width;
    var oldHeight = game.height;

    gameCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    gameCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    gameCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    game.width = rect.width;
    game.height = rect.height;
    game.groundY = rect.height - Math.max(18, rect.height * 0.085);
    game.bird.r = Math.max(13, Math.min(24, rect.height * 0.072));
    game.bird.x = rect.width * 0.26;

    if (oldWidth > 1 && oldHeight > 1) {
      var sx = rect.width / oldWidth;
      var sy = rect.height / oldHeight;
      game.bird.y = Math.min(
        game.groundY - game.bird.r,
        Math.max(game.bird.r, game.bird.y * sy)
      );
      game.pipes.forEach(function (pipe) {
        pipe.x *= sx;
        pipe.w *= sx;
        pipe.gapY *= sy;
        pipe.gap *= sy;
      });
    } else {
      game.bird.y = rect.height * 0.46;
    }

    seedGameFlakes();
    if (game.status !== "playing") drawGame();
  }

  function initHappyBird() {
    if (!modalGame || !gameCanvas) return;

    gameCtx = gameCanvas.getContext("2d");
    game = createGameState();

    gameBirdImage = new Image();
    gameBirdImage.decoding = "async";
    gameBirdImage.onload = function () {
      if (game && game.status !== "playing") drawGame();
    };
    // La imagen se pide al abrir el día 12 (showGame), no al cargar la página.

    // El juego va después de la carta, no entre el acertijo y el texto.
    if (modalBody && modalBody.parentNode === modalGame.parentNode) {
      modalBody.parentNode.insertBefore(modalGame, modalBody.nextSibling);
    }

    gameCanvas.addEventListener("pointerdown", function (event) {
      if (!game || game.status !== "playing") return;
      event.preventDefault();
      flapGame();
    });

    gameCanvas.addEventListener("keydown", function (event) {
      var key = event.key;
      var isFlapKey = key === " " || key === "Spacebar" || key === "ArrowUp" ||
        key === "w" || key === "W" || event.code === "Space";
      if (!isFlapKey) return;
      event.preventDefault();
      if (game && game.status === "playing") {
        flapGame();
      } else {
        startGame();
      }
    });

    if (gameStartBtn) {
      gameStartBtn.addEventListener("click", startGame);
    }

    if (gameCouponCopy) {
      gameCouponCopy.addEventListener("click", function () {
        var code = gameCouponCode ? gameCouponCode.textContent : "";
        if (!code) return;
        copyText(code).then(
          function () {
            showToast("Código " + code + " copiado.");
            showCinna();
            gameCouponCopy.textContent = "¡Copiado!";
            window.setTimeout(function () {
              if (gameCouponCopy) gameCouponCopy.textContent = "Copiar código";
            }, 1600);
          },
          function () {
            showToast("Tu código es " + code + ".");
          }
        );
      });
    }

    if ("ResizeObserver" in window && gameStage) {
      new ResizeObserver(function () { resizeGame(); }).observe(gameStage);
    }
    window.addEventListener("resize", resizeGame, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (!game) return;
      if (document.hidden) {
        if (game.status === "playing") stopGameLoop();
      } else if (game.status === "playing" && modal.open && !modalGame.hidden) {
        game.lastTime = 0;
        startGameLoop();
      }
    });

    // Lectura del estado para poder comprobar el minijuego desde la consola.
    window.AdvientoGame = {
      state: function () {
        if (!game) return null;
        var next = null;
        for (var i = 0; i < game.pipes.length; i++) {
          if (game.pipes[i].x + game.pipes[i].w > game.bird.x - game.bird.r) {
            next = game.pipes[i];
            break;
          }
        }
        return {
          status: game.status,
          score: game.score,
          target: game.target,
          best: game.best,
          rewardWon: game.rewardWon,
          birdX: game.bird.x,
          birdY: game.bird.y,
          birdR: game.bird.r,
          gapY: next ? next.gapY : null,
          gap: next ? next.gap : null,
          pipes: game.pipes.length,
          spawnIn: game.spawnIn,
          rafActive: game.raf !== null,
          hidden: document.hidden,
          width: game.width,
          height: game.height
        };
      }
    };
  }

  /* ---------- Rompecabezas · minijuego del día 15 ----------
     El día define `puzzle` con su propia foto (independiente de `image`) y
     la cantidad de piezas. Ambos se ajustan solo desde la configuración. La
     foto se reparte en una bandeja de piezas desordenadas; cada hueco del
     tablero enseña su trozo en tono tenue y la pieza se arrastra (o se toca
     y luego se toca el hueco) hasta él. */

  var PUZZLE_DEFAULT_PIECES = 25; // 5×5
  var PUZZLE_DRAG_DISTANCE = 6;

  var puzzle = {
    item: null,
    image: "",
    imageAlt: "",
    aspect: 1,
    cols: 5,
    rows: 5,
    pieces: 0,
    order: [],
    placed: [],
    misses: 0,
    selected: -1,
    solved: false,
    previewing: false,
    winTimer: 0,
    drag: null,
    hoverSlot: null
  };

  // La cantidad de piezas debe formar una cuadrícula cuadrada: 9, 16, 25…
  function puzzlePiecesFor(item) {
    var config = (item && item.puzzle) || {};
    var pieces = parseInt(config.pieces, 10);
    if (!pieces || pieces < 4 || pieces > 100) return PUZZLE_DEFAULT_PIECES;
    var side = Math.round(Math.sqrt(pieces));
    if (side * side !== pieces) return PUZZLE_DEFAULT_PIECES;
    return pieces;
  }

  // La foto del rompecabezas nunca sale de `item.image`: solo de `puzzle`.
  function puzzleDefaultImage(item) {
    var config = (item && item.puzzle) || {};
    return typeof config.image === "string" ? config.image : "";
  }

  function shufflePuzzleOrder(pieces) {
    var order = [];
    for (var i = 0; i < pieces; i++) order.push(i);
    if (pieces < 2) return order;

    // Barajado de Fisher-Yates. Se repite si la foto queda ya resuelta.
    do {
      for (var j = order.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = order[j];
        order[j] = order[k];
        order[k] = tmp;
      }
    } while (puzzleOrderSolved(order));

    return order;
  }

  function puzzleOrderSolved(order) {
    if (!order || !order.length) return false;
    for (var i = 0; i < order.length; i++) {
      if (order[i] !== i) return false;
    }
    return true;
  }

  function puzzlePlacedCount() {
    var count = 0;
    for (var i = 0; i < puzzle.placed.length; i++) {
      if (puzzle.placed[i]) count++;
    }
    return count;
  }

  // Cada pieza se recorta de un cuadrado central de la foto (como
  // `object-fit: cover`) aunque la imagen original no sea cuadrada.
  function puzzleTileMetrics(pieceId) {
    var cols = puzzle.cols;
    var rows = puzzle.rows;
    var ratio = puzzle.aspect || 1;
    var col = pieceId % cols;
    var row = Math.floor(pieceId / cols);
    var sizeX;
    var sizeY;
    var posX;
    var posY;

    if (ratio >= 1) {
      sizeX = ratio * cols * 100;
      sizeY = rows * 100;
      posX = cols * (ratio - 1) / 2 + col;
      posX = (posX / (cols * ratio - 1)) * 100;
      posY = rows > 1 ? (row / (rows - 1)) * 100 : 0;
    } else {
      sizeX = cols * 100;
      sizeY = (rows / ratio) * 100;
      posX = cols > 1 ? (col / (cols - 1)) * 100 : 0;
      posY = rows * (1 - ratio) / 2 + row * ratio;
      posY = (posY / (rows - ratio)) * 100;
    }

    return {
      size: sizeX + "% " + sizeY + "%",
      pos: posX + "% " + posY + "%"
    };
  }

  function applyPuzzleCrop(el, pieceId) {
    if (!el || !puzzle.image) return;
    var metrics = puzzleTileMetrics(pieceId);
    var url = 'url("' + String(puzzle.image).replace(/"/g, '\\"') + '")';
    el.style.backgroundImage = url;
    el.style.backgroundSize = metrics.size;
    el.style.backgroundPosition = metrics.pos;
  }

  // Si la foto se termina de cargar después de pintar, solo se recalculan
  // los recortes: no se pierde la partida ni el foco.
  function refreshPuzzleCrops() {
    if (puzzleBoard) {
      Array.prototype.forEach.call(puzzleBoard.children, function (slot, index) {
        applyPuzzleCrop(slot, index);
      });
    }
    if (puzzleTrayEl) {
      Array.prototype.forEach.call(
        puzzleTrayEl.querySelectorAll(".puzzle__piece"),
        function (piece) {
          applyPuzzleCrop(piece, parseInt(piece.getAttribute("data-piece"), 10));
        }
      );
    }
  }

  function loadPuzzleAspect(src) {
    if (!src) return;
    var img = new Image();
    img.onload = function () {
      if (puzzle.image !== src) return;
      if (!img.naturalWidth || !img.naturalHeight) return;
      var aspect = img.naturalWidth / img.naturalHeight;
      if (Math.abs(aspect - puzzle.aspect) < 0.001) return;
      puzzle.aspect = aspect;
      refreshPuzzleCrops();
    };
    img.onerror = function () {
      if (puzzle.image !== src) return;
      showToast("No se pudo cargar la foto del rompecabezas.");
    };
    img.src = src;
  }

  function renderPuzzleBoard() {
    if (!puzzleBoard) return;
    puzzleBoard.innerHTML = "";
    puzzleBoard.style.setProperty("--puzzle-cols", puzzle.cols);
    puzzleBoard.setAttribute(
      "aria-label",
      "Tablero del rompecabezas de " + puzzle.cols + " por " + puzzle.rows
    );

    var frag = document.createDocumentFragment();
    for (var position = 0; position < puzzle.pieces; position++) {
      var filled = !!puzzle.placed[position];
      var slot = document.createElement("button");
      slot.type = "button";
      slot.className = "puzzle__slot";
      slot.setAttribute("data-slot", position);
      slot.setAttribute("aria-disabled", filled ? "true" : "false");
      slot.setAttribute(
        "aria-label",
        "Hueco " + (position + 1) + (filled ? ", pieza colocada" : ", vacío")
      );
      if (filled) slot.classList.add("is-filled");
      applyPuzzleCrop(slot, position);
      frag.appendChild(slot);
    }
    puzzleBoard.appendChild(frag);
  }

  function renderPuzzleTray() {
    if (!puzzleTrayEl) return;
    puzzleTrayEl.innerHTML = "";

    var frag = document.createDocumentFragment();
    puzzle.order.forEach(function (pieceId, index) {
      var active = puzzle.selected === pieceId;
      var piece = document.createElement("button");
      piece.type = "button";
      piece.className = "puzzle__piece";
      piece.setAttribute("data-piece", pieceId);
      piece.setAttribute(
        "aria-label",
        "Pieza " + (pieceId + 1) + " de " + puzzle.pieces
      );
      piece.setAttribute("aria-pressed", active ? "true" : "false");
      if (active) piece.classList.add("is-selected");
      piece.style.setProperty("--puzzle-delay", Math.min(index, 16) * 18 + "ms");
      applyPuzzleCrop(piece, pieceId);
      frag.appendChild(piece);
    });
    puzzleTrayEl.appendChild(frag);
    updatePuzzleAim();
  }

  function updatePuzzleAim() {
    if (!puzzleBoard) return;
    puzzleBoard.classList.toggle(
      "is-aiming",
      puzzle.selected !== -1 && !puzzle.solved
    );
  }

  function updatePuzzleTrayMeta() {
    if (puzzleTrayCountEl) puzzleTrayCountEl.textContent = puzzle.order.length;
    if (puzzleTrayEmptyEl) {
      puzzleTrayEmptyEl.hidden = puzzle.order.length !== 0;
    }
  }

  function updatePuzzleHud() {
    if (puzzleCountEl) puzzleCountEl.textContent = puzzle.pieces;
    if (puzzleMissesEl) puzzleMissesEl.textContent = puzzle.misses;
    if (puzzlePlacedEl) puzzlePlacedEl.textContent = puzzlePlacedCount();
    updatePuzzleTrayMeta();
  }

  function setPuzzlePreview(on) {
    if (!puzzlePreview || !puzzlePreviewBtn) return;
    puzzle.previewing = !!on;
    puzzlePreview.hidden = !puzzle.previewing;
    puzzlePreviewBtn.setAttribute("aria-pressed", puzzle.previewing ? "true" : "false");
    puzzlePreviewBtn.textContent = puzzle.previewing ? "Ocultar foto" : "Ver foto";
  }

  function startPuzzleRound(pieces) {
    if (!puzzleBoard) return;
    if (puzzle.winTimer) {
      window.clearTimeout(puzzle.winTimer);
      puzzle.winTimer = 0;
    }
    var side = Math.max(2, Math.round(Math.sqrt(pieces)));
    puzzle.pieces = side * side;
    puzzle.cols = side;
    puzzle.rows = side;
    puzzle.order = shufflePuzzleOrder(puzzle.pieces);
    puzzle.placed = [];
    for (var i = 0; i < puzzle.pieces; i++) puzzle.placed.push(false);
    puzzle.selected = -1;
    puzzle.misses = 0;
    puzzle.solved = false;
    puzzle.winTimer = 0;

    puzzleBoard.classList.remove("is-solved", "is-aiming");
    if (puzzleWin) puzzleWin.hidden = true;
    setPuzzlePreview(false);
    renderPuzzleBoard();
    renderPuzzleTray();
    updatePuzzleHud();
  }

  function clearPuzzleSelection() {
    if (puzzle.selected === -1) return;
    puzzle.selected = -1;
    if (puzzleTrayEl) {
      Array.prototype.forEach.call(
        puzzleTrayEl.querySelectorAll(".puzzle__piece"),
        function (piece) {
          piece.classList.remove("is-selected");
          piece.setAttribute("aria-pressed", "false");
        }
      );
    }
    updatePuzzleAim();
  }

  function selectPuzzlePiece(pieceId, viaKeyboard) {
    if (puzzle.solved || isNaN(pieceId)) return;
    if (pieceId < 0 || pieceId >= puzzle.pieces || puzzle.placed[pieceId]) return;

    var next = puzzle.selected === pieceId ? -1 : pieceId;
    clearPuzzleSelection();
    if (next === -1) return;

    puzzle.selected = next;
    var piece = puzzlePieceElement(next);
    if (piece) {
      piece.classList.add("is-selected");
      piece.setAttribute("aria-pressed", "true");
    }
    updatePuzzleAim();
    if (viaKeyboard) focusPuzzleBoardSlot();
  }

  function focusPuzzleBoardSlot() {
    if (!puzzleBoard) return;
    var slot = puzzleBoard.querySelector(".puzzle__slot:not(.is-filled)");
    if (slot) slot.focus({ preventScroll: true });
  }

  function focusPuzzleNextPiece() {
    if (!puzzleTrayEl) return;
    var piece = puzzleTrayEl.querySelector(".puzzle__piece:not(.is-placed)");
    if (piece) piece.focus({ preventScroll: true });
  }

  // Flechas para recorrer los huecos vacíos del tablero sin depender del tabulador.
  function puzzleBoardTarget(index, key) {
    var dc = 0;
    var dr = 0;
    if (key === "ArrowLeft") dc = -1;
    else if (key === "ArrowRight") dc = 1;
    else if (key === "ArrowUp") dr = -1;
    else if (key === "ArrowDown") dr = 1;
    else return -1;

    var cols = puzzle.cols;
    var rows = puzzle.rows;
    var col = (index % cols) + dc;
    var row = Math.floor(index / cols) + dr;

    for (; col >= 0 && col < cols && row >= 0 && row < rows; col += dc, row += dr) {
      var target = row * cols + col;
      if (!puzzle.placed[target]) return target;
    }
    return -1;
  }

  function puzzlePieceElement(pieceId) {
    if (!puzzleTrayEl) return null;
    var pieces = puzzleTrayEl.querySelectorAll(".puzzle__piece");
    for (var i = 0; i < pieces.length; i++) {
      if (parseInt(pieces[i].getAttribute("data-piece"), 10) === pieceId) {
        return pieces[i];
      }
    }
    return null;
  }

  function shakePuzzlePiece(piece) {
    if (!piece || typeof piece.animate !== "function") return;
    piece.animate(
      [
        { transform: "translateX(0) rotate(0deg)" },
        { transform: "translateX(-4px) rotate(-2deg)" },
        { transform: "translateX(4px) rotate(2deg)" },
        { transform: "translateX(-3px) rotate(-1deg)" },
        { transform: "translateX(0) rotate(0deg)" }
      ],
      { duration: 340, easing: "ease-in-out" }
    );
  }

  function shakePuzzleSlot(slot) {
    if (!slot) return;
    slot.classList.remove("is-wrong");
    void slot.offsetWidth;
    slot.classList.add("is-wrong");
    window.setTimeout(function () { slot.classList.remove("is-wrong"); }, 420);
  }

  function placePuzzlePiece(pieceId, slotIndex, viaKeyboard) {
    if (puzzle.solved || !puzzleBoard) return false;
    if (isNaN(pieceId) || isNaN(slotIndex)) return false;
    if (pieceId < 0 || pieceId >= puzzle.pieces) return false;
    if (slotIndex < 0 || slotIndex >= puzzle.pieces) return false;
    if (puzzle.placed[pieceId]) return false;

    var slot = puzzleBoard.children[slotIndex];
    if (!slot) return false;

    if (pieceId !== slotIndex) {
      puzzle.misses++;
      updatePuzzleHud();
      shakePuzzleSlot(slot);
      shakePuzzlePiece(puzzlePieceElement(pieceId));
      return false;
    }

    puzzle.placed[pieceId] = true;
    clearPuzzleSelection();

    var orderIndex = puzzle.order.indexOf(pieceId);
    if (orderIndex !== -1) puzzle.order.splice(orderIndex, 1);

    slot.classList.add("is-filled", "is-dropping");
    slot.setAttribute("aria-disabled", "true");
    slot.setAttribute(
      "aria-label",
      "Hueco " + (slotIndex + 1) + ", pieza colocada"
    );
    window.setTimeout(function () {
      slot.classList.remove("is-dropping");
    }, 480);

    var piece = puzzlePieceElement(pieceId);
    if (piece) {
      piece.classList.add("is-placed");
      piece.setAttribute("aria-hidden", "true");
      window.setTimeout(function () {
        if (piece.parentNode) piece.parentNode.removeChild(piece);
        updatePuzzleTrayMeta();
      }, 240);
    }

    updatePuzzleHud();
    if (viaKeyboard) focusPuzzleNextPiece();

    if (puzzlePlacedCount() === puzzle.pieces && !puzzle.winTimer) {
      puzzle.winTimer = window.setTimeout(winPuzzle, 430);
    }
    return true;
  }

  function winPuzzle() {
    if (!puzzle.item || puzzle.solved) return;
    puzzle.solved = true;
    puzzle.winTimer = 0;
    clearPuzzleSelection();
    if (puzzleBoard) puzzleBoard.classList.add("is-solved");
    setPuzzlePreview(false);
    updatePuzzleHud();

    var config = puzzle.item.puzzle || {};
    if (puzzleWinTitle) {
      puzzleWinTitle.textContent = config.winTitle || "¡Rompecabezas completado!";
    }
    if (puzzleWinText) {
      puzzleWinText.textContent = config.winText ||
        "Colocaste las " + puzzle.pieces + " piezas con " +
        puzzle.misses + " fallo" + (puzzle.misses === 1 ? "" : "s") + ".";
    }
    if (puzzleWin) puzzleWin.hidden = false;
    if (puzzleRestart) puzzleRestart.focus({ preventScroll: true });

    showToast(config.winToast || "¡Rompecabezas completado!");
    showCinna();
  }

  function puzzleSlotAt(x, y) {
    if (!puzzleBoard) return null;
    var el = document.elementFromPoint(x, y);
    var slot = el && el.closest ? el.closest(".puzzle__slot") : null;
    if (!slot || slot.parentNode !== puzzleBoard) return null;
    return slot;
  }

  function setPuzzleHover(slot) {
    if (puzzle.hoverSlot === slot) return;
    if (puzzle.hoverSlot) puzzle.hoverSlot.classList.remove("is-hover");
    puzzle.hoverSlot = slot;
    if (slot) slot.classList.add("is-hover");
  }

  function positionPuzzleGhost(drag, x, y) {
    if (!drag.ghost) return;
    drag.ghost.style.left = (x - drag.offsetX) + "px";
    drag.ghost.style.top = (y - drag.offsetY) + "px";
  }

  function startPuzzleDragGhost(drag) {
    var ghost = document.createElement("div");
    ghost.className = "puzzle__drag";
    ghost.style.width = drag.width + "px";
    ghost.style.height = drag.height + "px";
    ghost.style.backgroundImage = drag.el.style.backgroundImage;
    ghost.style.backgroundSize = drag.el.style.backgroundSize;
    ghost.style.backgroundPosition = drag.el.style.backgroundPosition;
    // Dentro del <dialog> para que quede por encima del resto de la página.
    (modal || document.body).appendChild(ghost);

    drag.ghost = ghost;
    drag.active = true;
    drag.el.classList.add("is-dragging");
    clearPuzzleSelection();
    setPuzzlePreview(false);
    positionPuzzleGhost(drag, drag.startX, drag.startY);
  }

  function beginPuzzleDrag(event, piece) {
    if (puzzle.solved || puzzle.drag) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    var pieceId = parseInt(piece.getAttribute("data-piece"), 10);
    if (isNaN(pieceId)) return;

    var rect = piece.getBoundingClientRect();
    puzzle.drag = {
      id: pieceId,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      active: false,
      el: piece,
      ghost: null
    };

    try {
      if (piece.setPointerCapture) piece.setPointerCapture(event.pointerId);
    } catch (err) {
      // Algunos navegadores no permiten capturar el puntero aquí.
    }
  }

  function movePuzzleDrag(event) {
    var drag = puzzle.drag;
    if (!drag || event.pointerId !== drag.pointerId) return;

    var dx = event.clientX - drag.startX;
    var dy = event.clientY - drag.startY;
    if (!drag.active) {
      if (Math.sqrt(dx * dx + dy * dy) < PUZZLE_DRAG_DISTANCE) return;
      startPuzzleDragGhost(drag);
    }
    if (!drag.active) return;

    event.preventDefault();
    positionPuzzleGhost(drag, event.clientX, event.clientY);

    var slot = puzzleSlotAt(event.clientX, event.clientY);
    if (slot && slot.classList.contains("is-filled")) slot = null;
    setPuzzleHover(slot);
  }

  function cancelPuzzleDrag() {
    var drag = puzzle.drag;
    if (!drag) return;

    if (drag.ghost && drag.ghost.parentNode) {
      drag.ghost.parentNode.removeChild(drag.ghost);
    }
    if (drag.el) drag.el.classList.remove("is-dragging");
    try {
      if (
        drag.el &&
        drag.el.releasePointerCapture &&
        drag.el.hasPointerCapture &&
        drag.el.hasPointerCapture(drag.pointerId)
      ) {
        drag.el.releasePointerCapture(drag.pointerId);
      }
    } catch (err) {
      // Ignorar: el navegador ya liberó el puntero.
    }

    puzzle.drag = null;
    setPuzzleHover(null);
  }

  function endPuzzleDrag(event) {
    var drag = puzzle.drag;
    if (!drag) return;
    if (event.pointerId !== undefined && event.pointerId !== drag.pointerId) return;

    var active = drag.active;
    var pieceId = drag.id;
    var slot = active ? puzzleSlotAt(event.clientX, event.clientY) : null;
    cancelPuzzleDrag();

    if (!active) {
      selectPuzzlePiece(pieceId);
      return;
    }
    if (!slot || slot.classList.contains("is-filled")) return;
    placePuzzlePiece(pieceId, parseInt(slot.getAttribute("data-slot"), 10));
  }

  function setPuzzleImage(src, alt) {
    if (!src) return;
    puzzle.image = src;
    puzzle.imageAlt = alt || "Foto del rompecabezas";
    puzzle.aspect = 1;

    if (puzzlePreviewImg) {
      puzzlePreviewImg.src = src;
      puzzlePreviewImg.alt = puzzle.imageAlt;
    }

    loadPuzzleAspect(src);
    startPuzzleRound(puzzlePiecesFor(puzzle.item));
  }

  function showPuzzle(item) {
    if (!modalPuzzle) return;

    var config = item.puzzle;
    var image = puzzleDefaultImage(item);
    if (!config || !image) {
      hidePuzzle();
      return;
    }

    modalPuzzle.hidden = false;

    var samePuzzle = puzzle.item === item &&
      puzzle.image &&
      puzzle.pieces > 0 &&
      puzzle.placed.length === puzzle.pieces;

    puzzle.item = item;

    if (puzzleTitleEl) puzzleTitleEl.textContent = config.title || "Rompecabezas";
    if (puzzleHintText) {
      puzzleHintText.textContent = config.hint ||
        "Arrastra cada pieza a su hueco. También puedes tocarla y luego tocar el hueco.";
    }

    if (samePuzzle) {
      updatePuzzleHud();
      return;
    }

    setPuzzleImage(image, config.imageAlt || "Foto del rompecabezas");
  }

  function hidePuzzle() {
    if (!modalPuzzle) return;
    cancelPuzzleDrag();
    modalPuzzle.hidden = true;
    setPuzzlePreview(false);
  }

  function initPuzzle() {
    if (!modalPuzzle || !puzzleBoard) return;

    if (modalBody && modalBody.parentNode === modalPuzzle.parentNode) {
      modalBody.parentNode.insertBefore(modalPuzzle, modalBody);
    }

    puzzleBoard.addEventListener("click", function (event) {
      var slot = event.target.closest ? event.target.closest(".puzzle__slot") : null;
      if (!slot || slot.parentNode !== puzzleBoard) return;
      var slotIndex = parseInt(slot.getAttribute("data-slot"), 10);
      if (isNaN(slotIndex) || puzzle.placed[slotIndex]) return;
      if (puzzle.selected === -1) return;
      placePuzzlePiece(puzzle.selected, slotIndex, event.detail === 0);
    });

    puzzleBoard.addEventListener("keydown", function (event) {
      if (event.key.indexOf("Arrow") !== 0) return;
      var slot = event.target.closest ? event.target.closest(".puzzle__slot") : null;
      if (!slot || slot.parentNode !== puzzleBoard) return;
      var slotIndex = parseInt(slot.getAttribute("data-slot"), 10);
      if (isNaN(slotIndex)) return;
      event.preventDefault();
      var target = puzzleBoardTarget(slotIndex, event.key);
      if (target !== -1) puzzleBoard.children[target].focus();
    });

    if (puzzleTrayEl) {
      puzzleTrayEl.addEventListener("pointerdown", function (event) {
        var piece = event.target.closest ? event.target.closest(".puzzle__piece") : null;
        if (!piece || piece.parentNode !== puzzleTrayEl) return;
        beginPuzzleDrag(event, piece);
      });

      puzzleTrayEl.addEventListener("click", function (event) {
        if (event.detail !== 0) return;
        var piece = event.target.closest ? event.target.closest(".puzzle__piece") : null;
        if (!piece || piece.parentNode !== puzzleTrayEl) return;
        selectPuzzlePiece(parseInt(piece.getAttribute("data-piece"), 10), true);
      });
    }

    if (puzzleShuffle) {
      puzzleShuffle.addEventListener("click", function () {
        if (!puzzle.item) return;
        startPuzzleRound(puzzle.pieces);
        showToast("Piezas mezcladas. ¡A armar!");
      });
    }

    if (puzzlePreviewBtn) {
      puzzlePreviewBtn.addEventListener("click", function () {
        setPuzzlePreview(!puzzle.previewing);
      });
    }

    if (puzzleRestart) {
      puzzleRestart.addEventListener("click", function () {
        startPuzzleRound(puzzle.pieces);
      });
    }

    document.addEventListener("pointermove", movePuzzleDrag, { passive: false });
    document.addEventListener("pointerup", endPuzzleDrag);
    document.addEventListener("pointercancel", cancelPuzzleDrag);

    window.AdvientoPuzzle = {
      state: function () {
        return {
          day: puzzle.item ? puzzle.item.day : null,
          image: puzzle.image,
          aspect: puzzle.aspect,
          pieces: puzzle.pieces,
          cols: puzzle.cols,
          rows: puzzle.rows,
          misses: puzzle.misses,
          placed: puzzlePlacedCount(),
          solved: puzzle.solved,
          selected: puzzle.selected,
          previewing: puzzle.previewing,
          trayCount: puzzle.order.length,
          tray: puzzle.order.slice(),
          slots: puzzle.placed.slice(),
          dragging: puzzle.drag ? { id: puzzle.drag.id, active: puzzle.drag.active } : null
        };
      }
    };
  }

  /* ---------- Sombra del encabezado al hacer scroll ---------- */
  var topbar = document.querySelector(".topbar");
  var scrollTick = false;

  function updateTopbar() {
    if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 6);
  }

  window.addEventListener("scroll", function () {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      updateTopbar();
    });
  }, { passive: true });

  /* ---------- Arranque ---------- */
  window.Adviento = {
    formatBody: formatBody,
    renderAcrostic: renderAcrostic,
    showCinna: showCinna,
    openXmas: openXmas,
    openGift: openXmasGift
  };

  initHappyBird();
  initPuzzle();
  startSparkles();
  startSnow();
  render();
  updateTopbar();
  scheduleLockedShake();

  var lastDate = getNow().toDateString();
  setInterval(function () {
    var nowStr = getNow().toDateString();
    if (nowStr === lastDate) return;
    lastDate = nowStr;
    if (!modal.open) {
      render();
    } else {
      updateAnswersButton(getNow());
    }
    if (answersModal.open) renderAnswers(getNow());
  }, 60000);
})();

/* ==========================================================
   Adviento Bento — lógica
   Cada día se desbloquea a las 00:00 (hora local) de su fecha.
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Configuración ---------- */

  var YEAR = 2026;        // año del calendario
  var MONTH = 11;         // 11 = diciembre (los meses de JS empiezan en 0)
  var TOTAL_DAYS = 24;

  // Para probar sin esperar: abre index.html?fecha=2026-12-07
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
        // Reemplaza estas dos rutas por tus fotos de antes y después.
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
      audio: "./img/audio.ogg",
      links: [{text: "Felíz primer año",url: "https://beautiful-melomakarona-59a987.netlify.app"},{text: "Te amo mucho",url: "https://elaborate-alpaca-676927.netlify.app"}] },
    { day: 9, kind: "reto", title: "Dia de fotos",
      body: "recreemos fotos viejas o que siempre haz querido",
      gallery: ["./img/foto1.webp", "./img/foto2.webp", "./img/foto3.webp", "./img/foto4.webp",
                "./img/foto5.webp", "./img/foto6.webp", "./img/foto7.webp", "./img/foto8.webp",
                "./img/foto9.webp", "./img/foto10.webp", "./img/foto11.webp", "./img/foto12.webp",
                "./img/foto13.webp", "./img/foto14.webp", "./img/foto15.webp", "./img/foto16.webp"],
      action: "Guardar recuerdo" },
    { day: 10, kind: "reto", title: "Playlist navideña",
      body: "Reto de hoy: hornear una tanda de galletas y decorarlas con la cara más rara que se nos ocurra.", action: "Marcar como completado" },
    { day: 11, kind: "nota", title: "Lo que más me gusta",
      body: "Cinco cosas pequeñas de ti que me hacen feliz sin que te des cuenta.", action: "Guardar recuerdo" },
    { day: 12, kind: "carta", wide: true, title: "Promesa del proximo año",
      riddle: "Soy suave y calentita. No soy un abrigo, pero en las noches de película me compartes, y cuando hace frío nos envuelve a los dos.\n¿Qué soy? Pista: 5 letras o su diminutivo.",
      answer: ["manta", "mantita"],
      previewText: "Resuelve el acertijo para descubrir la carta.",
      body: "Ya vamos por la mitad. Gracias por abrir cada ventana con tanta ilusión; lo mejor todavía está por llegar.", action: "Guardar recuerdo" },
    { day: 13, kind: "cupon", title: "Masaje de 20 minutos",
      body: "Vale por un masaje de espalda con música navideña de fondo. Sin prisa y sin móviles.", coupon: "MASAJE-13DIC" },
    { day: 14, kind: "recuerdo", wide: true, title: "Foto secreta", image: "https://i.pinimg.com/736x/79/92/b2/7992b20201b41866995132312103f68c.jpg", imageAlt: "Foto de invierno con luces y nieve",
      body: "Una foto de invierno que guardé para este día. Mírala despacio y cuéntame qué recuerdas.", action: "Guardar recuerdo" },
    { day: 15, kind: "reto", title: "•	Hacer una lista de 10 metas para 2027 entre los dos",
      body: "Reto de hoy: cantar un villancico completo juntos. Se valora la desafinación con entusiasmo. Acertijo:Soy uno de los tres regalos que le llevaron al niño en el portal. Soy amarillo, brillo y valgo mucho, pero lo mejor que tienes no se compra conmigo.\n ¿Qué soy? Pista: 3 letras.", action: "Marcar como completado" },
    { day: 16, kind: "cupon", title: "tú decides",
      body: "Tú eliges el restaurante o el menú casero, y yo pongo la mesa, las velas y el postre.", coupon: "CENA-16DIC" },
    { day: 17, kind: "nota", title: "Carta corta",
      body: "Hay días en que solo hace falta decirlo: gracias por estar. Gracias por todo este año.", action: "Guardar recuerdo" },
    { day: 18, kind: "reto", title: "Escribe un deseo",
      body: "Reto de hoy: escribe un deseo para el año nuevo en un papelito y guárdalo hasta el 31.Acertijo:Siempre estoy por llegar, pero nunca me alcanzas: cuando llego, ya me llaman 'hoy'. Contigo quiero que sean los más bonitos. \n¿Qué soy?Pista: 6 letras.", action: "Marcar como completado" },
    { day: 19, kind: "nota", title: "audio",
      body: "Vale por una mañana entera en pijama: desayuno largo, series y cero planes.", coupon: "PIJAMA-19DIC" },
    { day: 20, kind: "reto", wide: true, title: "Tarjeta hecha a mano",
      body: "Mini-actividad navideña: hagamos juntos una tarjeta con recortes, brillantina y mucho pegamento. acertijo: Cada 7 de diciembre me encienden, lloro lágrimas de cera y alumbro deseos. Cuanto más trabajo, menos soy. \n¿Qué soy?Pista: 4 letras.", action: "Marcar como completado" },
    { day: 21, kind: "nota", title: "La noche más larga",
      body: "Hoy es el solsticio: la noche más larga del año. Perfecta para mantas, luces y una buena conversación.", action: "Guardar recuerdo" },
    { day: 22, kind: "cupon", title: "Paseo de luces",
      body: "Vale por un paseo nocturno para ver las luces del barrio, con chocolate para llevar.", coupon: "LUCES-22DIC" },
    { day: 23, kind: "carta", wide: true, title: "Víspera de Navidad",
      body: "Última pista antes de Nochebuena: mañana el regalo más grande te está esperando. Acertijo: Soy el último de los doce, pero el primero en el que se encienden las luces, huele a buñuelos y empiezan las novenas.\n ¿Qué mes soy?Pista: 9 letras.", action: "Guardar recuerdo", tree: true },
    { day: 24, kind: "final", title: "Regalo especial de Nochebuena", image: IMG_FINAL, imageAlt: "Cinnamoroll navideño sobre una nube con estrellas doradas y regalo",
      body: "Ha llegado el momento: aquí está la gran sorpresa final de este calendario. ¡Feliz Navidad!", coupon: "NOCHEBUENA-24", action: "Copiar código"}
  ];

  /* Respuestas de los acertijos.
     Se guardan solas al día siguiente de cada acertijo: la del día 2
     aparece el 3, la del día 4 el 5, etc. La última es la del acertijo
     del día 23 y aparece el 24, para completar el mensaje en Nochebuena. */
  var RIDDLE_ANSWERS = [
    { day: 2, letter: "T", word: "Tiempo" },
    { day: 4, letter: "E", word: "Estrella" },
    { day: 7, letter: "A", word: "Abrazo" },
    { day: 12, letter: "M", word: "Manta" },
    { day: 15, letter: "O", word: "Oro" },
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
    menta: "#2f7d63",
    gris: "#5b625d",
    vino: "#7a2233",
    cafe: "#7a5535",
    "café": "#7a5535"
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
  var tapTimer = null;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lightboxTouchX = null;
  var lightboxTouchY = null;
  var sparklesControl = null;
  var snowControl = null;

  /* ---------- Animaciones encendidas/apagadas ----------
     Por defecto están encendidas aunque Windows tenga los efectos de
     animación desactivados. El botón del encabezado guarda la elección. */
  var MOTION_KEY = "adviento-animaciones";
  var motionEnabled = readMotionPreference();

  function readMotionPreference() {
    try {
      return window.localStorage.getItem(MOTION_KEY) !== "off";
    } catch (e) {
      return true;
    }
  }

  function saveMotionPreference() {
    try {
      window.localStorage.setItem(MOTION_KEY, motionEnabled ? "on" : "off");
    } catch (e) {
      // Sin almacenamiento disponible: la elección dura solo esta visita.
    }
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

  /* ---------- Formato del texto del body ----------
     `formatBody` convierte las etiquetas permitidas en HTML seguro.
     Primero escapa TODO el texto y después reactiva solo estas etiquetas,
     así que cualquier otro HTML se muestra como texto normal.

     Cada línea se procesa por separado: si una etiqueta queda abierta,
     se cierra automáticamente al terminar su línea (así el formato nunca
     se desborda al párrafo siguiente). También se toleran estos errores:
       - Repetir una apertura: <b>texto<b>  ->  negrita y cierre
       - Cerrar mal el anidado: <b><i>texto</b>  ->  cierra ambas
       - Un cierre suelto: </b>  ->  se ignora

     Ejemplos para editar el body:
       "Hoy toca <b>galletas</b>."
       "Te quiero <grande>muchísimo</grande>."
       "<rojo>Importante:</rojo> no olvides el abrigo."
       "<grande><b><oro>S</oro></b></grande>orpresa"
  ------------------------------------------------------ */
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

    // <color:#ff8800> se convierte en un span con estilo en línea. El valor
    // se valida como hexadecimal antes de llegar aquí, así que es seguro.
    function openingMarkup(target) {
      if (target.indexOf("color:") === 0) {
        return '<span style="color:' + target.slice(6) + '">';
      }
      return outputFor(target, false);
    }

    // Cierra todas las etiquetas abiertas desde `index` hacia arriba.
    // Se usa al cerrar una etiqueta exterior o al terminar la línea.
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

        // "<b>texto<b>" es el error más habitual al escribir a mano:
        // la segunda apertura se interpreta como cierre.
        var existing = openTags.lastIndexOf(target);
        if (existing !== -1) return closeFrom(existing);

        openTags.push(target);
        return openingMarkup(target);
      }
    );

    // Al final de la línea no dejamos ninguna etiqueta abierta.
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

  /* ---------- Acertijos ----------
     Un día con `riddle` mantiene su body oculto hasta que se escribe una
     de las respuestas de `answer`. No se distinguen mayúsculas, tildes,
     signos ni artículos como "una" o "la". */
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

  /* ---------- Acróstico ----------
     Con `acrostic: true` en un día, la primera letra de cada verso de la
     primera estrofa (hasta la primera línea en blanco) se muestra más
     grande, en negrita y en color. El resto de líneas queda como cierre. */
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

  // Si una foto remota deja de estar disponible, la tarjeta no se queda
  // con el icono de imagen rota: muestra el icono de recuerdo.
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

  /* ---------- Picos de hielo ----------
     Las tarjetas bloqueadas cuelgan carámbanos del borde superior.
     Cuantos más días falten para abrirlas, más picos y más largos;
     cuando la fecha se acerca, la escarcha se reduce. */
  function iceSpikesMarkup(day, daysLeft) {
    if (daysLeft <= 0) return "";

    // Escala absoluta: 22 días de espera = máximo de hielo; 1 día = mínimo.
    var closeness = Math.min(1, daysLeft / 22);
    var count = Math.max(2, Math.round(2 + closeness * 9));
    var tallest = 7 + closeness * 10;
    var html = '<span class="card__icicles" aria-hidden="true">';

    for (var i = 0; i < count; i++) {
      var spread = (i + 0.5) / count;
      // Desorden estable (sin Math.random) para que no parezca una rejilla.
      var wobble = (((day * 37 + i * 61) % 13) - 6) / 100;
      var left = Math.min(97, Math.max(3, Math.round((spread + wobble) * 100)));
      var width = 5 + ((day * 7 + i * 5) % 5);
      var height = Math.round(tallest * (0.6 + (((day * 13 + i * 29) % 10) / 10) * 0.5));
      html += '<span class="card__ice" style="left:' + left + '%;width:' + width + 'px;height:' + height + 'px"></span>';
    }

    return html + "</span>";
  }

  // Todas las tarjetas del mismo día comparten estructura y tamaño sin importar su estado.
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

  /* ---------- Entrada de las tarjetas ----------
     Las tarjetas aparecen con un pequeño retardo en cascada cuando entran
     en pantalla. Solo se anima `opacity` y `transform` (barato en móvil)
     y, al terminar, la tarjeta recupera su estado normal para que el
     hover siga funcionando. */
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

        // Al terminar quitamos la animación para no bloquear el hover,
        // el "shake" de las tarjetas bloqueadas ni futuras transiciones.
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

  function updateStatusCard(now, available) {
    var first = unlockDate(1);
    if (now < first) {
      var d = daysUntil(1, now);
      statusTitle.textContent = "El calendario empieza el 1 de diciembre";
      statusSub.textContent = d <= 1 ? "Empieza mañana a medianoche" : "Faltan " + d + " días para abrir la primera ventana";
      return;
    }
    var todayItem = DAYS.filter(function (i) { return getStatus(i.day, now) === "today"; })[0];
    if (todayItem) {
      statusTitle.textContent = "Hoy es " + dateText(todayItem.day) + " · día " + pad(todayItem.day);
      statusSub.textContent = "Tienes 1 sorpresa lista para abrir";
    } else {
      statusTitle.textContent = "Calendario completo";
      statusSub.textContent = "Ya se han desbloqueado los " + available + " días. ¡Feliz Navidad!";
    }
  }

  /* ---------- Respuestas de los acertijos ----------
     Una respuesta se desbloquea al día siguiente del acertijo. La lista
     se calcula con la fecha actual, así que se añade sola y permanece
     guardada para los días posteriores. */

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

    // Si se sale del orden, se apagan todas y se vuelve a empezar.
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

  /* ---------- Filtros ----------
     Al cambiar de filtro las tarjetas no deben saltar: las que se quedan
     se deslizan hasta su nueva posición (FLIP), las que desaparecen se
     desvanecen en su sitio y el alto de la cuadrícula se anima para que
     el pie no dé un salto. Las bloqueadas que entran se descongelan. */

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
    // Keep card decorations (especially the floating "Hoy" badge and gold
    // halo) outside the grid's edge visible while its height animates.
    grid.style.overflow = "visible";
    grid.getBoundingClientRect();

    var entering = 0;
    cards.forEach(function (card) {
      if (card.classList.contains("is-hidden")) return;

      // Un filtro es una acción del usuario: si alguna tarjeta aún no se
      // había revelado por scroll, se muestra ya para que no quede en blanco.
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

        // Al elegir "Por abrir" también se escarchan las bloqueadas que ya
        // estaban visibles, no solo las que aparecen con el filtro.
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

  Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (btn) {
    btn.addEventListener("click", function () {
      currentFilter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      applyFilter(true);
    });
  });

  /* ---------- Temblor aleatorio de las bloqueadas ----------
     Cada 5-10 segundos tiemblan entre 1 y 3 tarjetas bloqueadas
     elegidas al azar. Solo se activa si hay más de 10 bloqueadas
     visibles; con pocas, el efecto desaparece. */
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

  /* ---------- Secuencias de toques ----------
     Un mismo ayudante para celular y PC: usa `click`, que se dispara
     igual con ratón, con el dedo y con el teclado. El contador se
     reinicia solo si pasa demasiado tiempo sin tocar el elemento. */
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
    renderBeforeAfter(item);

    if (item.image) {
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
  var cinnaPreload = null;

  function preloadCinna() {
    if (cinnaPreload) return;
    cinnaPreload = new Image();
    cinnaPreload.src = CINNA_SRC;
  }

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

    var img = document.createElement("img");
    img.className = "cinna";
    img.src = CINNA_SRC;
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.setAttribute("aria-hidden", "true");

    // Crear una imagen nueva cada vez hace que el GIF empiece siempre
    // desde el primer fotograma (el archivo ya está en la caché).
    cinnaHost().appendChild(img);

    cinnaTimer = setTimeout(function () {
      img.classList.add("is-leaving");
      cinnaTimer = setTimeout(function () {
        if (img.parentNode) img.parentNode.removeChild(img);
      }, CINNA_LEAVE);
    }, CINNA_DURATION);
  }

  // Se precarga en segundo plano para que la primera aparición sea rápida.
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preloadCinna, { timeout: 2500 });
  } else {
    setTimeout(preloadCinna, 1200);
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

  // Escape cierra solo el visor (Chrome cerraría también la ventana del día
  // si hay dos <dialog> modales abiertos a la vez).
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox.open) {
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
      if (rafId === null && !document.hidden) {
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

    sparklesControl = { setEnabled: setEnabled };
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

      if (scheduleNext !== false && enabled && !document.hidden) {
        scheduleBurst(rand(18000, 30000));
      }
    }

    function startBurst() {
      timerId = null;
      if (!enabled || document.hidden || running) return;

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
      if (!enabled || document.hidden) return;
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

    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopBurst(false);
      } else if (enabled) {
        scheduleBurst(1800);
      }
    });

    resize();
    snowControl = { setEnabled: setEnabled };
    setEnabled(motionEnabled);
    return snowControl;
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

  // También puedes probar el formato desde la consola del navegador:
  //   Adviento.formatBody("<b>Hola</b> <grande>mundo</grande>")
  window.Adviento = { formatBody: formatBody, renderAcrostic: renderAcrostic, showCinna: showCinna };

  startSparkles();
  startSnow();
  render();
  updateTopbar();
  scheduleLockedShake();

  // Se refresca cada minuto para que los días y las respuestas se abran
  // solos al cambiar la fecha.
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

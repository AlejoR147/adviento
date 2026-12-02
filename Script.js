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
     image:  URL opcional (se ve en la tarjeta y en la ventana)
     coupon: código opcional del vale
     links:   lista opcional de enlaces: [{ text: "Nuestra canción", url: "https://..." }]
     gallery: lista opcional de fotos: ["foto1.webp", "foto2.webp"]
     audio:   archivo o URL de audio opcional: "mensaje.mp3"
     video:   archivo o URL de video opcional: "video.mp4"
     tree:    true -> muestra el árbol luminoso (día 24)
     (en body puedes usar saltos de línea con \n)

     Formato dentro de cualquier body:
       <b>texto</b> / <strong>texto</strong>   -> negrita
       <i>texto</i> / <em>texto</em>           -> cursiva
       <u>texto</u>                            -> subrayado
       <grande>texto</grande>                  -> más grande
       <rojo>texto</rojo>                      -> rojo
       <verde>texto</verde>                    -> verde
       <oro>texto</oro>                        -> dorado
       <azul>texto</azul>                      -> azul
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
      body: "Vale por una de las cosas que mas te gusta en esta vida, las papitas de limon.\n\nPero hoy no va a ser un dia tan sencillo, mira este acertijo y guarda su respuesta para mas adelante:\nTodos lo tenemos, pero nadie lo puede guardar. Contigo siempre se me pasa volando, y aun así es el mejor regalo que se puede dar.\n\n<b>¿Qué es? Pista: 6 letras.</b>\n\nPD:Los cupones me los debes enviar al interno para ocuparlos solo tienen un uso💗", coupon: "PAPITAS-02DIC" },
    { day: 3, kind: "reto", title: "Manos a la masa",
      body: "Reto de hoy: Como aun tienes mantequilla y cosas para hacer galletas, el reto de hoy sera cocinar y el que mejor decore las galletas se ganara un premio por parte del perdedor.\n\nVamos a ver quien a mejorado mas con sus habilidades en la cocina,\n<b>!MANOS A LA MASA!</b>",
      gallery: ["./img/img3.webp"], 
      action: "Marcar como completado" },
    { day: 4, kind: "recuerdo", wide: true, title: "Corona de pino", image: IMG_CORONA, imageAlt: "Corona de pino con luces y adornos navideños",
      body: "Ya van 3 navidades que veremos juntos y cada una te amo mas y me gustaria pasar el resto contigo y formar una familia.\n\nAqui tienes el otro acertijo:\nBrillo en la punta del árbol y una noche guié a tres reyes hasta un portal. En el cielo soy una entre millones, y aun así hay quien me pide deseos.\n\n<b>¿Qué soy? Pista: 8 letras</b>", action: "Guardar recuerdo",
      gallery: ["./img/img43.webp", "./img/img7.webp", "./img/img23.webp", "./img/img21.webp"] },
    { day: 5, kind: "nota", title: "Acrostico navideño", acrostic: true,
      body: "Son más bonitas las luces cuando estás cerca,\nAún falta todo por vivir juntos.\nReparas lo que se rompe con un abrazo,\nAmándote cada día un poco más.\n\nEsto es lo que siento cada vez que escucho tu nombre", action: "Guardar recuerdo" },
    { day: 6, kind: "cupon", title: "Cine y un buen masaje",
      body: "Tú eliges la película navideña o lo que quieres ver, y yo me encargo de los masajes por casi toda la pelicula.\n\nPD:Los cupones me los debes enviar al interno para ocuparlos solo tienen un uso💗", coupon: "CINE-MASAJE-06" },
    { day: 7, kind: "reto", big: true, title: "Dia de las velitas",
      body: "Hoy es el dia de las velitas y la velita que mas se demore en apagarse es el que gama el premio; unos mimos, abrazos o besos por parte del perdedor.\n\nTe dejo unas fotos de las beses que hemos prendido velitas juntos y te dejo el otro acertijo:\n\nTengo dos brazos y no tengo cuerpo. No me compran ni me venden, solo me dan. Si me das largo y fuerte, arreglo hasta el peor día.\n\n<b>¿Qué soy?Pista: 6 letras.</b>",
      action: "Marcar como completado",
      gallery: ["./img/img14.webp", "./img/img11.webp", "./img/img4.webp", "./img/img16.webp"] },
    { day: 8, kind: "cupon", title: "Chocolate caliente a domicilio",
      body: "Vale por un chocolate caliente preparado por mí, con malvaviscos y toda la paciencia del mundo.",
      links: [{text: "Pagina",url: "https://beautiful-melomakarona-59a987.netlify.app"},{text: "Pagina",url: "https://app.netlify.com/projects/elaborate-alpaca-676927/overview"}] },
    { day: 9, kind: "recuerdo", title: "Galletas de jengibre",
      body: "Reto de hoy: hornear una tanda de galletas y decorarlas con la cara más rara que se nos ocurra.", action: "Marcar como completado" },
    { day: 10, kind: "reto", title: "Dia de fotos",
      body: "Escribe aquí el recuerdo que más te hace sonreír de las primeras fiestas juntos.", action: "Guardar recuerdo" },
    { day: 11, kind: "nota", title: "Lo que más me gusta",
      body: "Cinco cosas pequeñas de ti que me hacen feliz sin que te des cuenta.", action: "Guardar recuerdo" },
    { day: 12, kind: "carta", wide: true, title: "Mitad del camino",
      body: "Ya vamos por la mitad. Gracias por abrir cada ventana con tanta ilusión; lo mejor todavía está por llegar.", action: "Guardar recuerdo" },
    { day: 13, kind: "cupon", title: "Masaje de 20 minutos",
      body: "Vale por un masaje de espalda con música navideña de fondo. Sin prisa y sin móviles.", coupon: "MASAJE-13DIC" },
    { day: 14, kind: "recuerdo", wide: true, title: "Foto secreta",
      body: "Una foto de invierno que guardé para este día. Mírala despacio y cuéntame qué recuerdas.", action: "Guardar recuerdo" },
    { day: 15, kind: "reto", title: "Villancico a dúo",
      body: "Reto de hoy: cantar un villancico completo juntos. Se valora la desafinación con entusiasmo.", action: "Marcar como completado" },
    { day: 16, kind: "cupon", title: "Cena a tu elección",
      body: "Tú eliges el restaurante o el menú casero, y yo pongo la mesa, las velas y el postre.", coupon: "CENA-16DIC" },
    { day: 17, kind: "nota", title: "Carta corta",
      body: "Hay días en que solo hace falta decirlo: gracias por estar. Gracias por todo este año.", action: "Guardar recuerdo" },
    { day: 18, kind: "reto", title: "Escribe un deseo",
      body: "Reto de hoy: escribe un deseo para el año nuevo en un papelito y guárdalo hasta el 31.", action: "Marcar como completado" },
    { day: 19, kind: "cupon", title: "Mañana de pijama",
      body: "Vale por una mañana entera en pijama: desayuno largo, series y cero planes.", coupon: "PIJAMA-19DIC" },
    { day: 20, kind: "reto", wide: true, title: "Tarjeta hecha a mano",
      body: "Mini-actividad navideña: hagamos juntos una tarjeta con recortes, brillantina y mucho pegamento.", action: "Marcar como completado" },
    { day: 21, kind: "nota", title: "La noche más larga",
      body: "Hoy es el solsticio: la noche más larga del año. Perfecta para mantas, luces y una buena conversación.", action: "Guardar recuerdo" },
    { day: 22, kind: "cupon", title: "Paseo de luces",
      body: "Vale por un paseo nocturno para ver las luces del barrio, con chocolate para llevar.", coupon: "LUCES-22DIC" },
    { day: 23, kind: "carta", wide: true, title: "Víspera de Navidad",
      body: "Última pista antes de Nochebuena: mañana el regalo más grande te está esperando.", action: "Guardar recuerdo" },
    { day: 24, kind: "final", title: "Regalo especial de Nochebuena", image: IMG_FINAL, imageAlt: "Cinnamoroll navideño sobre una nube con estrellas doradas y regalo",
      body: "Ha llegado el momento: aquí está la gran sorpresa final de este calendario. ¡Feliz Navidad!", coupon: "NOCHEBUENA-24", action: "Copiar código", tree: true }
  ];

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
  var toast = $("toast");
  var toastMessage = $("toast-message");
  var modal = $("modal");
  var modalBadge = $("modal-badge");
  var modalTitle = $("modal-title");
  var modalSubtitle = $("modal-subtitle");
  var modalImage = $("modal-image");
  var modalTree = $("modal-tree");
  var modalBody = $("modal-body");
  var modalExtras = $("modal-extras");
  var modalCoupon = $("modal-coupon");
  var modalCode = $("modal-code");
  var modalAction = $("modal-action");
  var lightbox = $("lightbox");
  var lightboxImage = $("lightbox-image");
  var lightboxCounter = $("lightbox-counter");
  var lightboxPrev = $("lightbox-prev");
  var lightboxNext = $("lightbox-next");
  var motionToggle = $("motion-toggle");

  var currentFilter = "all";
  var currentDay = null;
  var toastTimer = null;
  var tapTimer = null;
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lightboxTouchX = null;
  var lightboxTouchY = null;
  var sparklesControl = null;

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
    rojo: "txt-rojo",
    verde: "txt-verde",
    oro: "txt-oro",
    dorado: "txt-oro",
    azul: "txt-azul"
  };

  function formatLine(line) {
    var safe = escapeHtml(line);
    var openTags = [];

    function outputFor(target, closing) {
      var isUtilityClass = target.indexOf("txt-") === 0;
      if (closing) return isUtilityClass ? "</span>" : "</" + target + ">";
      return isUtilityClass ? '<span class="' + target + '">' : "<" + target + ">";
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

    var html = safe.replace(/&lt;(\/?)([a-záéíóúüñ]+)&gt;/gi, function (match, slash, tag) {
      var target = RICH_TAGS[tag.toLowerCase()];
      if (!target) return match;

      if (slash) {
        var closingIndex = openTags.lastIndexOf(target);
        // Un cierre sin apertura se ignora (no aparece como texto raro).
        if (closingIndex === -1) return "";
        return closeFrom(closingIndex);
      }

      // "<b>texto<b>" es el error más habitual al escribir a mano:
      // la segunda apertura se interpreta como cierre.
      var existing = openTags.lastIndexOf(target);
      if (existing !== -1) return closeFrom(existing);

      openTags.push(target);
      return outputFor(target, false);
    });

    // Al final de la línea no dejamos ninguna etiqueta abierta.
    if (openTags.length) html += closeFrom(0);
    return html;
  }

  function formatBody(text) {
    return String(text == null ? "" : text)
      .split("\n")
      .map(formatLine)
      .join("\n");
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

  // Todas las tarjetas del mismo día comparten estructura y tamaño sin importar su estado.
  function buildCard(item, status, now) {
    var meta = KIND_META[item.kind];
    var locked = status === "locked";
    var num = pad(item.day);
    var cls = ["card", "card--" + item.kind, "is-" + status];
    if (item.big) cls.push("card--big");
    else if (item.wide) cls.push("card--wide");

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
          '<p class="card__text">' + (locked ? "Se desbloquea el " + dateText(item.day) + "." : formatBody(item.body)) + "</p>" +
        "</div>" +
        '<span class="cta">' + (locked
          ? icon("lock") + countdownText(item.day, now)
          : "Abrir día " + num + icon("arrow_forward")) + "</span>";

    } else if (item.wide) {
      var media = (!locked && item.image)
        ? '<img class="card__media" src="' + item.image + '" alt="' + escapeHtml(item.imageAlt || "") + '" loading="lazy">'
        : '<span class="card__media card__icon">' + icon(locked ? "lock" : meta.icon) + "</span>";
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
        '<p class="card__text">' + (locked ? "Se abre el " + dateText(item.day) + "." : formatBody(item.body)) + "</p>";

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

  /* ---------- Filtros ---------- */

  function applyFilter() {
    var cards = grid.querySelectorAll(".card");
    Array.prototype.forEach.call(cards, function (card) {
      var locked = card.getAttribute("data-status") === "locked";
      var show = currentFilter === "all" || (currentFilter === "available" && !locked) || (currentFilter === "locked" && locked);
      card.classList.toggle("is-hidden", !show);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (btn) {
    btn.addEventListener("click", function () {
      currentFilter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(document.querySelectorAll(".filter-btn"), function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      applyFilter();
    });
  });

  /* ---------- Toast ---------- */

  function showToast(msg) {
    toastMessage.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2800);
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
    if (item.acrostic) {
      modalBody.classList.add("acrostic");
      modalBody.innerHTML = renderAcrostic(item.body);
    } else {
      modalBody.classList.remove("acrostic");
      modalBody.innerHTML = formatBody(item.body);
    }
    renderExtras(item);

    modalTree.hidden = !item.tree;

    if (item.image) {
      modalImage.src = item.image;
      modalImage.alt = item.imageAlt || "";
      modalImage.hidden = false;
    } else {
      modalImage.hidden = true;
    }

    if (item.coupon) {
      modalCode.textContent = item.coupon;
      modalCoupon.hidden = false;
      modalAction.textContent = "Copiar código";
    } else {
      modalCoupon.hidden = true;
      modalAction.textContent = item.action || "Guardar";
    }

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

  $("modal-close-x").addEventListener("click", function () { modal.close(); });
  $("modal-close-btn").addEventListener("click", function () { modal.close(); });
  modalImage.addEventListener("error", function () { modalImage.hidden = true; });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  // Al cerrar se vacía el contenido extra (así el audio y el video se detienen)
  modal.addEventListener("close", function () {
    if (lightbox.open) lightbox.close();
    modalExtras.innerHTML = "";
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
  window.Adviento = { formatBody: formatBody, renderAcrostic: renderAcrostic };

  startSparkles();
  render();
  updateTopbar();

  // Se refresca cada minuto para que los días se abran solos al cambiar la fecha
  var lastDate = getNow().toDateString();
  setInterval(function () {
    var nowStr = getNow().toDateString();
    if (nowStr !== lastDate && !modal.open) {
      lastDate = nowStr;
      render();
    }
  }, 60000);
})();
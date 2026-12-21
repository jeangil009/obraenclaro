/* Directorio de software de presupuestos y cubicación de obra — Obra en Claro
   Datos tomados solo de la revisión de páginas oficiales (21-12-2026).
   Para usar un enlace de afiliado aprobado, complete el campo "affiliateUrl" de esa herramienta.
   Mientras "affiliateUrl" sea null, el botón lleva al sitio oficial. */

const HERRAMIENTAS = [
  {
    id: "brickcontrol",
    nombre: "BrickControl",
    resumen: "Presupuestador de obras en línea con presupuesto de precios unitarios y base de datos de precios. Pensado para constructoras, reformistas, obra civil y estudios de ingeniería y arquitectura.",
    perfil: "Constructoras, reformistas, obra civil, ingeniería y arquitectura",
    idioma: "espanol",
    idiomaTexto: "Español (y otros idiomas)",
    pdf: "no-indicado",
    apu: "si",
    prueba: "si",
    pruebaTexto: "Prueba gratis",
    enfoques: ["civil", "remodelacion"],
    etiquetas: ["obra civil", "constructoras", "reformistas", "ingeniería", "arquitectura", "precios unitarios", "APU"],
    officialUrl: "https://www.brickcontrol.com/es/",
    affiliateUrl: null
  },
  {
    id: "presto",
    nombre: "RIB Presto",
    resumen: "Programa de gestión del coste y del tiempo orientado a BIM, con presupuestos, mediciones y control de desviaciones. Para profesionales que redactan proyectos, directores de obra, constructoras y promotoras.",
    perfil: "Proyectistas, directores de obra, constructoras y promotoras",
    idioma: "espanol",
    idiomaTexto: "Español (y otros idiomas)",
    pdf: "no-indicado",
    apu: "no-indicado",
    prueba: "no-indicado",
    pruebaTexto: "Por consultar en su sitio",
    enfoques: ["civil"],
    etiquetas: ["mediciones", "presupuestos", "BIM", "constructoras", "obra civil"],
    officialUrl: "https://www.rib-software.com/es/",
    affiliateUrl: null
  },
  {
    id: "neodata",
    nombre: "Neodata",
    resumen: "Sistema de precios unitarios para presupuestos de obra, con versión en la nube y la base de datos ConstruBase. Para ingenieros, arquitectos y constructoras.",
    perfil: "Ingenieros, arquitectos y constructoras",
    idioma: "espanol",
    idiomaTexto: "Español",
    pdf: "no-indicado",
    apu: "si",
    prueba: "no-indicado",
    pruebaTexto: "Por consultar en su sitio",
    enfoques: ["civil"],
    etiquetas: ["precios unitarios", "APU", "presupuestos", "ingenieros", "constructoras"],
    officialUrl: "https://neodata.mx/",
    affiliateUrl: null
  },
  {
    id: "opus",
    nombre: "OPUS",
    resumen: "Software de presupuestos de obra que une el análisis de precios unitarios (APU), la programación de obra y el control de costos. Para ingenieros, arquitectos y constructoras en México y Latinoamérica.",
    perfil: "Ingenieros, arquitectos y constructoras",
    idioma: "espanol",
    idiomaTexto: "Español",
    pdf: "no-indicado",
    apu: "si",
    prueba: "demo",
    pruebaTexto: "Demo a solicitud",
    enfoques: ["civil"],
    etiquetas: ["precios unitarios", "APU", "programación de obra", "control de costos", "Latinoamérica"],
    officialUrl: "https://opus-planet.mx/",
    affiliateUrl: null
  },
  {
    id: "arquimedes",
    nombre: "CYPE Arquímedes",
    resumen: "Programa de mediciones, presupuestos, certificaciones y pliegos de condiciones. Para profesionales que preparan y controlan presupuestos de obra.",
    perfil: "Profesionales de mediciones y presupuestos",
    idioma: "espanol",
    idiomaTexto: "Español",
    pdf: "no-indicado",
    apu: "no-indicado",
    prueba: "no-indicado",
    pruebaTexto: "Por consultar en su sitio",
    enfoques: ["civil"],
    etiquetas: ["mediciones", "presupuestos", "certificaciones", "pliegos"],
    officialUrl: "https://www.cypelatam.com/arquimedes/",
    affiliateUrl: null
  },
  {
    id: "projul",
    nombre: "Projul",
    resumen: "Software de gestión para contratistas que incluye presupuestos y mediciones tomadas en obra. Con la aplicación completa en español.",
    perfil: "Contratistas generales, comerciales y residenciales, electricistas y remodeladores",
    idioma: "bilingue",
    idiomaTexto: "Bilingüe (español e inglés)",
    pdf: "no-indicado",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Prueba gratis",
    enfoques: ["remodelacion", "electrico"],
    etiquetas: ["contratistas", "electricistas", "remodeladores", "mediciones en obra", "gestión"],
    officialUrl: "https://projul.com/",
    affiliateUrl: null
  },
  {
    id: "stack",
    nombre: "STACK",
    resumen: "Cubicación y estimación en la nube: mide planos de forma digital y prepara ofertas. Para subcontratistas y contratistas generales, con sitio y capacitaciones en español.",
    perfil: "Subcontratistas y contratistas generales",
    idioma: "bilingue",
    idiomaTexto: "Inglés, con sitio en español",
    pdf: "parcial",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Versión gratis de cubicación y estimación",
    enfoques: ["remodelacion", "civil"],
    etiquetas: ["cubicación", "estimación", "subcontratistas", "contratistas generales", "planos"],
    officialUrl: "https://www.stackct.com/",
    affiliateUrl: null
  },
  {
    id: "houzz-pro",
    nombre: "Houzz Pro",
    resumen: "Plataforma para profesionales de la remodelación y el diseño, con cubicaciones a partir de planos en PDF que pasan al presupuesto.",
    perfil: "Constructores, remodeladores, diseñadores de interiores y arquitectos",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "si",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Prueba gratis de 30 días",
    enfoques: ["remodelacion"],
    etiquetas: ["remodelación", "diseño", "cubicación", "PDF", "constructores"],
    officialUrl: "https://www.houzz.com/pro",
    affiliateUrl: null
  },
  {
    id: "square-takeoff",
    nombre: "Square Takeoff",
    resumen: "Cubicación en línea: sube planos en PDF o imagen, mide áreas, longitudes y conteos, y exporta los cálculos a Excel.",
    perfil: "Contratistas, constructores y estimadores",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "si",
    apu: "no-indicado",
    prueba: "no-indicado",
    pruebaTexto: "Por consultar en su sitio",
    enfoques: ["remodelacion", "civil"],
    etiquetas: ["cubicación", "PDF", "planos", "estimadores", "Excel"],
    officialUrl: "https://squaretakeoff.com/",
    affiliateUrl: null
  },
  {
    id: "countfire",
    nombre: "Countfire",
    resumen: "Cubicación en PDF y estimación para contratistas eléctricos y mecánicos: eléctrico, iluminación, rociadores, alarmas y datos.",
    perfil: "Contratistas eléctricos y mecánicos",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "si",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Prueba gratis",
    enfoques: ["electrico"],
    etiquetas: ["eléctrico", "mecánico", "cubicación", "PDF", "iluminación", "rociadores"],
    officialUrl: "https://www.countfire.com/",
    affiliateUrl: null
  },
  {
    id: "jobtread",
    nombre: "JobTread",
    resumen: "Gestión de construcción con estimación y cubicación: permite subir planos, fijar la escala y medir. Para constructores de vivienda, remodeladores y contratistas especializados y comerciales.",
    perfil: "Constructores de vivienda, remodeladores y contratistas",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "parcial",
    apu: "no-indicado",
    prueba: "demo",
    pruebaTexto: "Demo (sin prueba gratis)",
    enfoques: ["remodelacion"],
    etiquetas: ["constructores", "remodeladores", "cubicación", "planos", "gestión"],
    officialUrl: "https://www.jobtread.com/",
    affiliateUrl: null
  },
  {
    id: "contractor-foreman",
    nombre: "Contractor Foreman",
    resumen: "Gestión de construcción con presupuestos y cubicaciones asistidas, y marcado de planos en PDF. Para contratistas, constructores y remodeladores.",
    perfil: "Contratistas, constructores y remodeladores",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "parcial",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Prueba gratis de 30 días",
    enfoques: ["remodelacion"],
    etiquetas: ["contratistas", "remodeladores", "presupuestos", "cubicación", "gestión"],
    officialUrl: "https://contractorforeman.com/",
    affiliateUrl: null
  },
  {
    id: "handoff",
    nombre: "Handoff",
    resumen: "Asistente para construcción residencial que prepara el presupuesto a partir del alcance, los planos o las fotos del proyecto.",
    perfil: "Constructores y remodeladores residenciales, contratistas de oficios",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "parcial",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Prueba gratis",
    enfoques: ["remodelacion"],
    etiquetas: ["residencial", "remodeladores", "constructores", "presupuestos", "planos"],
    officialUrl: "https://www.handoff.ai/",
    affiliateUrl: null
  },
  {
    id: "bidyou",
    nombre: "bidyou.ai",
    resumen: "Estimación con listas de cantidades (BoQ): acepta especificaciones en PDF o planos escaneados y extrae las partidas. Está en beta privada.",
    perfil: "Presupuestistas, quantity surveyors y contratistas eléctricos",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "parcial",
    apu: "no-indicado",
    prueba: "si",
    pruebaTexto: "Plan gratis para 3 proyectos",
    enfoques: ["electrico", "civil"],
    etiquetas: ["presupuestistas", "eléctrico", "listas de cantidades", "BoQ", "beta privada"],
    officialUrl: "https://bidyou.ai/",
    affiliateUrl: null
  },
  {
    id: "estimationpro",
    nombre: "EstimationPro",
    resumen: "Arma presupuestos por partidas a partir de fotos, notas de voz y medidas de la visita a la obra. Para contratistas de remodelación y oficios residenciales.",
    perfil: "Contratistas de remodelación y oficios residenciales",
    idioma: "ingles",
    idiomaTexto: "Inglés",
    pdf: "no",
    apu: "no",
    prueba: "no",
    pruebaTexto: "Sin prueba gratis (un trabajo por USD 9)",
    enfoques: ["remodelacion"],
    etiquetas: ["remodelación", "residencial", "fotos", "presupuestos", "oficios"],
    officialUrl: "https://estimationpro.ai/tools",
    affiliateUrl: null
  }
];

const PDF_TEXTO = { "si": "PDF: Sí", "parcial": "PDF: Parcial", "no": "PDF: No", "no-indicado": "PDF: por consultar" };
const APU_TEXTO = { "si": "APU: Sí", "no": "APU: No", "no-indicado": "APU: por consultar" };

const estado = { q: "", idioma: "todos", pdf: "todos", apu: false, prueba: false, enfoque: "todos", orden: "relevancia" };

function normalizar(s) {
  return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function textoBusqueda(h) {
  return normalizar([h.nombre, h.resumen, h.perfil, h.idiomaTexto, h.etiquetas.join(" ")].join(" "));
}

function cumple(h) {
  if (estado.q) {
    const palabras = normalizar(estado.q).split(/\s+/).filter(Boolean);
    const texto = textoBusqueda(h);
    if (!palabras.every(p => texto.includes(p))) return false;
  }
  if (estado.idioma === "espanol" && !(h.idioma === "espanol" || h.idioma === "bilingue")) return false;
  if (estado.idioma === "ingles" && h.idioma !== "ingles") return false;
  if (estado.pdf !== "todos" && h.pdf !== estado.pdf) return false;
  if (estado.apu && h.apu !== "si") return false;
  if (estado.prueba && h.prueba !== "si") return false;
  if (estado.enfoque !== "todos" && !h.enfoques.includes(estado.enfoque)) return false;
  return true;
}

function ordenar(lista) {
  if (estado.orden === "nombre") return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return lista; // relevancia: primero las opciones para obra en español, luego las especializadas
}

function escapar(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function enlaceDe(h) {
  return h.affiliateUrl ? h.affiliateUrl : h.officialUrl;
}

function tarjeta(h) {
  const afiliado = Boolean(h.affiliateUrl);
  const chips = [
    '<span class="chip chip-idioma">' + escapar(h.idiomaTexto) + "</span>",
    '<span class="chip' + (h.pdf === "si" ? " chip-si" : "") + '">' + escapar(PDF_TEXTO[h.pdf]) + "</span>",
    '<span class="chip' + (h.apu === "si" ? " chip-si" : "") + '">' + escapar(APU_TEXTO[h.apu]) + "</span>",
    '<span class="chip' + (h.prueba === "si" ? " chip-si" : "") + '">' + escapar(h.pruebaTexto) + "</span>"
  ].join("");
  return '<article class="tarjeta" id="' + h.id + '" data-id="' + h.id + '">' +
    '<h3>' + escapar(h.nombre) + "</h3>" +
    '<p class="resumen">' + escapar(h.resumen) + "</p>" +
    '<p class="perfil"><span>Para:</span> ' + escapar(h.perfil) + "</p>" +
    '<div class="chips">' + chips + "</div>" +
    '<a class="boton" href="' + escapar(enlaceDe(h)) + '" target="_blank" rel="noopener' + (afiliado ? " sponsored" : "") + '">Ver sitio oficial<span class="sr"> de ' + escapar(h.nombre) + "</span></a>" +
    "</article>";
}

function render() {
  const lista = ordenar(HERRAMIENTAS.filter(cumple));
  const cont = document.getElementById("tarjetas");
  cont.innerHTML = lista.map(tarjeta).join("");
  const n = lista.length;
  document.getElementById("contador").textContent = n === 1 ? "1 herramienta" : n + " herramientas";
  document.getElementById("vacio").hidden = n !== 0;
}

function renderTabla() {
  const cuerpo = document.getElementById("tabla-cuerpo");
  const pdf = { "si": "Sí", "parcial": "Parcial", "no": "No", "no-indicado": "Por consultar" };
  const apu = { "si": "Sí", "no": "No", "no-indicado": "Por consultar" };
  cuerpo.innerHTML = HERRAMIENTAS.map(h =>
    "<tr><th scope=\"row\"><a href=\"#" + h.id + "\">" + escapar(h.nombre) + "</a></th>" +
    "<td>" + escapar(h.idiomaTexto) + "</td>" +
    "<td>" + pdf[h.pdf] + "</td>" +
    "<td>" + apu[h.apu] + "</td>" +
    "<td>" + escapar(h.pruebaTexto) + "</td></tr>"
  ).join("");
}

function limpiar() {
  estado.q = ""; estado.idioma = "todos"; estado.pdf = "todos"; estado.apu = false; estado.prueba = false; estado.enfoque = "todos";
  document.getElementById("q").value = "";
  document.getElementById("idioma").value = "todos";
  document.getElementById("pdf").value = "todos";
  document.getElementById("enfoque").value = "todos";
  document.getElementById("apu").checked = false;
  document.getElementById("prueba").checked = false;
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("q").addEventListener("input", e => { estado.q = e.target.value; render(); });
  document.getElementById("idioma").addEventListener("change", e => { estado.idioma = e.target.value; render(); });
  document.getElementById("pdf").addEventListener("change", e => { estado.pdf = e.target.value; render(); });
  document.getElementById("enfoque").addEventListener("change", e => { estado.enfoque = e.target.value; render(); });
  document.getElementById("apu").addEventListener("change", e => { estado.apu = e.target.checked; render(); });
  document.getElementById("prueba").addEventListener("change", e => { estado.prueba = e.target.checked; render(); });
  document.getElementById("orden").addEventListener("change", e => { estado.orden = e.target.value; render(); });
  document.getElementById("limpiar").addEventListener("click", limpiar);
  document.getElementById("limpiar-vacio").addEventListener("click", limpiar);
  renderTabla();
  render();
});

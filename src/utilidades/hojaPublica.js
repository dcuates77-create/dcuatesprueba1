// LECTURAS PÚBLICAS DE LA HOJA (e55) — «Espacios» publicados y eventos aprobados de la pestaña «Agenda».
// Se piden al Apps Script (doGet ?a=espacios / ?a=agenda). Si falla internet o no existe la pestaña, devuelven lista vacía.
import { GOOGLE_SHEETS_URL } from "../datos/config.js";

const pedir = async (a) => {
  try {
    if (!GOOGLE_SHEETS_URL) return [];
    const r = await fetch(GOOGLE_SHEETS_URL + (GOOGLE_SHEETS_URL.includes("?") ? "&" : "?") + "a=" + a);
    const j = await r.json();
    return j && j.ok && Array.isArray(j.items) ? j.items : [];
  } catch (e) { return []; }
};
let espaciosP = null, espaciosT = 0;
export const cargarEspacios = () => {
  if (!espaciosP || Date.now() - espaciosT > 600000) { espaciosT = Date.now(); espaciosP = pedir("espacios"); }
  return espaciosP;
};
export const cargarAgendaHoja = () => pedir("agenda");

// e57 — publicaciones del tablón «Lo que compartimos» (Ofrezco / Necesito / Adopciones / Libros): solo las que tú marcas «Sí» en la hoja.
let pubP = null, pubT = 0;
export const cargarPublicados = () => {
  if (!pubP || Date.now() - pubT > 600000) { pubT = Date.now(); pubP = pedir("publicados"); }
  return pubP;
};

// e123 — nombres y enlaces de los botones «Ver…» de cada proyecto (pestaña «Botones VER»): [{ id, nombre, enlace }]
let bvP = null, bvT = 0;
export const cargarBotonesVer = () => {
  if (!bvP || Date.now() - bvT > 600000) { bvT = Date.now(); bvP = pedir("botonesver"); }
  return bvP;
};

// e128 — «LO + NUEVO» (pestaña «Lo más nuevo») y «GACETA DCUATES» (pestaña «Gaceta DCUATES»). Si la hoja no responde o está vacía, devuelven [].
let lnP = null, lnT = 0, gcP = null, gcT = 0;
export const cargarLoNuevo = () => {
  if (!lnP || Date.now() - lnT > 300000) { lnT = Date.now(); lnP = pedir("lonuevo"); }
  return lnP;
};
export const cargarGaceta = () => {
  if (!gcP || Date.now() - gcT > 300000) { gcT = Date.now(); gcP = pedir("gaceta"); }
  return gcP;
};

let ciP = null, ciT = 0;
// e130 — cintillo de anuncios y logros (pestaña «Cintillo»: Tipo | Emoji | Texto | Enlace | ¿Publicar?). Vacío = se usa lo de Baserow o los ejemplos.
export const cargarCintillo = () => {
  if (!ciP || Date.now() - ciT > 300000) { ciT = Date.now(); ciP = pedir("cintillo"); }
  return ciP;
};
let grP = null, grT = 0, gfP = null, gfT = 0;
export const cargarGacetaReel = () => {
  if (!grP || Date.now() - grT > 300000) { grT = Date.now(); grP = pedir("gacetareel"); }
  return grP;
};
export const cargarGacetaFrases = () => {
  if (!gfP || Date.now() - gfT > 300000) { gfT = Date.now(); gfP = pedir("gacetafrases"); }
  return gfP;
};

// e60 — consulta de folio (doGet ?a=folio&f=XXX-0000-AAA): { encontrado, proyecto, estado, fecha, respondido, respuesta } o { error: true }
export const consultarFolio = async (f) => {
  try {
    if (!GOOGLE_SHEETS_URL) return { error: true };
    const r = await fetch(GOOGLE_SHEETS_URL + (GOOGLE_SHEETS_URL.includes("?") ? "&" : "?") + "a=folio&f=" + encodeURIComponent(f));
    const j = await r.json();
    return j && j.ok ? j : { error: true };
  } catch (e) { return { error: true }; }
};

// e136 — «Actividades DCUATES», «Vida DCUATES» y «Proyectos DCUATES» (pestañas de la hoja). Si no responden o están vacías, devuelven [] y la página usa sus ejemplos.
let acP = null, acT = 0, viP = null, viT = 0, prP = null, prT = 0, seP = null, seT = 0, txP = null, txT = 0;
// e138: con ?previa=1 en la dirección, la página pide también las filas marcadas «Previa» (para revisarlas antes de publicar).
export const esPrevia = () => { try { return new URLSearchParams(window.location.search).get("previa") === "1"; } catch (e) { return false; } };
const conPrevia = (a) => a + (esPrevia() ? "&previa=1" : "");
export const cargarActividadesHoja = () => {
  if (!acP || Date.now() - acT > 300000) { acT = Date.now(); acP = pedir(conPrevia("actividades")); }
  return acP;
};
export const cargarVidaHoja = () => {
  if (!viP || Date.now() - viT > 300000) { viT = Date.now(); viP = pedir(conPrevia("vida")); }
  return viP;
};
// e138: pestañas «Secciones» (qué bloques hay, nombre, emoji, orden, límite) y «Textos INICIO» (textos fijos editables).
export const cargarSeccionesHoja = () => {
  if (!seP || Date.now() - seT > 300000) { seT = Date.now(); seP = pedir(conPrevia("secciones")); }
  return seP;
};
// e141: pestaña «Temporadas» (fondo de temporada editable)
let teP = null, teT = 0;
export const cargarTemporadasHoja = () => {
  if (!teP || Date.now() - teT > 300000) { teT = Date.now(); teP = pedir("temporadas"); }
  return teP;
};
export const cargarTextosHoja = () => {
  if (!txP || Date.now() - txT > 300000) { txT = Date.now(); txP = pedir(conPrevia("textos")); }
  return txP;
};
export const cargarProyectosHoja = () => {
  if (!prP || Date.now() - prT > 300000) { prT = Date.now(); prP = pedir("proyectos"); }
  return prP;
};

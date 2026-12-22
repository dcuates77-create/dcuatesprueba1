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

// e60 — consulta de folio (doGet ?a=folio&f=XXX-0000-AAA): { encontrado, proyecto, estado, fecha, respondido, respuesta } o { error: true }
export const consultarFolio = async (f) => {
  try {
    if (!GOOGLE_SHEETS_URL) return { error: true };
    const r = await fetch(GOOGLE_SHEETS_URL + (GOOGLE_SHEETS_URL.includes("?") ? "&" : "?") + "a=folio&f=" + encodeURIComponent(f));
    const j = await r.json();
    return j && j.ok ? j : { error: true };
  } catch (e) { return { error: true }; }
};

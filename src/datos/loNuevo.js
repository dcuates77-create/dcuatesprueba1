// e128 — «LO + NUEVO»: datos de ejemplo (se usan si la hoja aún no responde), áreas, destinos y «visto».
// En la hoja de Google: pestaña «Lo más nuevo» (columnas ID | Área | Emoji | Título | Texto | Fecha | Vence | Destacada | Destino | Imagen | ¿Publicar?)
// y pestaña «Gaceta DCUATES» (ID | Fecha | Categoría | Título | Resumen | Cuerpo | Imagen | Enlace | ¿Publicar?). El script e128 las crea con estos mismos ejemplos.
import { irASeccion } from "../utilidades/baserow.js";
import { GOOGLE_SHEETS_URL, esAdmin } from "./config.js";

export const AREAS_NUEVO = [
  { id: "general", e: "🌟", t: "DCUATES" },
  { id: "causas", e: "❤️", t: "Causas" },
  { id: "beneficios", e: "🎁", t: "Beneficios" },
  { id: "negocios", e: "🗺️", t: "Negocios" },
  { id: "club", e: "🪪", t: "Club y Pase CUATE" },
  { id: "agenda", e: "📅", t: "Agenda" },
  { id: "gratitud", e: "🙏", t: "Gratitud" },
  { id: "gaceta", e: "📰", t: "Gaceta DCUATES" }
];

// destino: seccion:<pestaña o id> · registro:<id> · negocio:<slug> · gaceta[:<id>] · agenda · club · tablon · directorio · todo · logros · plus · https://…
export const EJEMPLOS_NUEVO = [
  { id: "n01", area: "general", emoji: "🧭", titulo: "Ya está TODO LO QUE HAY", texto: "Un índice con todos los registros y secciones de la página, ordenados por áreas.", fecha: "2026-12-22", destacada: true, destino: "todo", ejemplo: true },
  { id: "n02", area: "causas", emoji: "🐾", titulo: "Adopciones y extraviados al día", texto: "Mira quién busca un hogar o ayuda a encontrar a su mascota.", fecha: "2026-12-21", destino: "tablon", ejemplo: true },
  { id: "n03", area: "causas", emoji: "🤝", titulo: "Suma tu tiempo: voluntariado", texto: "Elige cuándo y cómo quieres ayudar. Todo suma.", fecha: "2026-12-18", destino: "registro:voluntario", ejemplo: true },
  { id: "n04", area: "beneficios", emoji: "📚", titulo: "Libros en préstamo, trueque y donación", texto: "Comparte los que ya leíste o pide el que buscas.", fecha: "2026-12-20", destino: "registro:libros", ejemplo: true },
  { id: "n05", area: "beneficios", emoji: "🧠", titulo: "Asesorías gratuitas", texto: "Pide una asesoría o ofrécete a darla.", fecha: "2026-12-17", destino: "registro:asesorias", ejemplo: true },
  { id: "n06", area: "negocios", emoji: "📣", titulo: "Anuncia tu emprendimiento GRATIS", texto: "Un anuncio activo por 30 días, sin costo.", fecha: "2026-12-21", destino: "registro:anuncio", ejemplo: true },
  { id: "n07", area: "negocios", emoji: "🏪", titulo: "Conoce las páginas CUATE", texto: "Emprendimientos de la comunidad con página propia.", fecha: "2026-12-19", destino: "directorio", ejemplo: true },
  { id: "n08", area: "club", emoji: "🪪", titulo: "Tu Pase CUATE suma puntos", texto: "Participa, suma y canjea beneficios de la comunidad.", fecha: "2026-12-19", destino: "club", ejemplo: true },
  { id: "n09", area: "agenda", emoji: "📅", titulo: "Próximos eventos de la comunidad", texto: "Fechas, cuenta regresiva y recordatorios en un solo lugar.", fecha: "2026-12-20", destino: "agenda", ejemplo: true },
  { id: "n10", area: "gratitud", emoji: "🙏", titulo: "Cuéntanos a quién quieres agradecer", texto: "Un gracias también es una forma de sumar.", fecha: "2026-12-18", destino: "registro:gratitud", ejemplo: true },
  { id: "n11", area: "gaceta", emoji: "📰", titulo: "Nace la GACETA DCUATES", texto: "La bitácora de lo que pasa en DCUATES: noticias e información de valor.", fecha: "2026-12-22", destino: "gaceta:g01", ejemplo: true }
];

export const EJEMPLOS_GACETA = [
  { id: "g01", fecha: "2026-12-22", categoria: "Noticias", titulo: "Nace la GACETA DCUATES", resumen: "Aquí contamos lo que pasa en DCUATES.", cuerpo: "La GACETA DCUATES es la bitácora de la comunidad: noticias, avances de los proyectos e información de valor.\nEste es un artículo de ejemplo. Se edita en la hoja de Google, pestaña «Gaceta DCUATES».", imagen: "", enlace: "", ejemplo: true },
  { id: "g02", fecha: "2026-12-20", categoria: "Bitácora de proyectos", titulo: "Así va la Bibliobici y los libros compartidos", resumen: "Un repaso de lo que se ha compartido.", cuerpo: "Ejemplo de bitácora de un proyecto. Cambia este texto en la hoja.", imagen: "", enlace: "", ejemplo: true },
  { id: "g03", fecha: "2026-12-18", categoria: "Información de valor", titulo: "Cómo publicar tu anuncio gratis en 3 pasos", resumen: "Elige, llena y listo.", cuerpo: "Ejemplo de información de valor. Cambia este texto en la hoja.", imagen: "", enlace: "", ejemplo: true }
];

const hoyISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const fechaISO = (v) => { const s = String(v || "").slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : ""; };

// Filtra vencidas, ordena por fecha (la más nueva primero) y agrupa por área.
export function prepararNuevo(items) {
  const hoy = hoyISO();
  const vivos = (items || []).filter((x) => x && x.titulo && (!fechaISO(x.vence) || fechaISO(x.vence) >= hoy))
    .map((x) => ({ ...x, fecha: fechaISO(x.fecha) || hoy }))
    .sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0));
  const destacadas = vivos.filter((x) => x.destacada);
  const porArea = AREAS_NUEVO.map((a) => ({ ...a, items: vivos.filter((x) => x.area === a.id && !x.destacada) })).filter((a) => a.items.length);
  const otras = vivos.filter((x) => !x.destacada && !AREAS_NUEVO.some((a) => a.id === x.area));
  if (otras.length) porArea.push({ id: "otras", e: "✨", t: "Otras novedades", items: otras });
  return { vivos, destacadas, porArea };
}

// «Visto»: guarda hasta qué fecha ya miró la persona (solo en su navegador).
const CLAVE_VISTO = "dcuates_lonuevo_visto";
export const leerVisto = () => { try { return localStorage.getItem(CLAVE_VISTO) || ""; } catch (e) { return ""; } };
export const guardarVisto = (iso) => { try { localStorage.setItem(CLAVE_VISTO, iso); window.dispatchEvent(new CustomEvent("dcuates:lonuevo-visto")); } catch (e) { /* sin almacenamiento */ } };
export const esNuevo = (x, visto) => !visto || x.fecha > visto;
export const fechaMasReciente = (items) => (items || []).reduce((m, x) => (x.fecha > m ? x.fecha : m), "");

export const esNavegacion = (d) => /^(seccion:|gaceta(:|$))/.test(String(d || ""));
const TABS = ["nosotros", "beneficios", "causas", "negocios", "gratitud", "cierre"];
export function lanzarDestino(destino) {
  const d = String(destino || "").trim();
  if (!d) return;
  const ev = (n, det) => window.dispatchEvent(new CustomEvent(n, det !== undefined ? { detail: det } : undefined));
  const [k, ...r] = d.split(":"); const v = r.join(":");
  if (/^https?:\/\//i.test(d)) window.open(d, "_blank", "noopener");
  else if (k === "registro") ev("dcuates:registro-previo", { id: v });
  else if (k === "negocio") ev("dcuates:negocio", v);
  else if (k === "gaceta") ev("dcuates:abrir-gaceta", v || "");
  else if (k === "seccion") { if (TABS.includes(v)) ev("dcuates:abrir-seccion", v); else irASeccion(v); }
  else if (k === "agenda") ev("dcuates:abrir-agenda");
  else if (k === "club") ev("dcuates:club-info");
  else if (k === "tablon") ev("dcuates:abrir-tablon", "");
  else if (k === "directorio") ev("dcuates:directorio");
  else if (k === "todo") ev("dcuates:abrir-todo");
  else if (k === "logros") ev("dcuates:abrir-logros");
  else if (k === "plus") ev("dcuates:abrir-plus", "tablero");
}

// e129 — Reel de la Gaceta (pestaña «Gaceta reel»: ID | Tipo | Título | Enlace | Imagen | Artículo | ¿Publicar?) y frases del colofón (pestaña «Gaceta frases»: Frase | Autor | ¿Publicar?).
// Tipo: Foto · Video · PDF · Enlace. «Artículo» = ID de un artículo de la Gaceta al que lleva si no hay enlace.
export const EJEMPLOS_REEL = [
  { id: "r01", tipo: "Foto", titulo: "Bibliobici en acción", enlace: "", imagen: "/images/bibliobici-movil.webp", articulo: "g02", ejemplo: true },
  { id: "r02", tipo: "Foto", titulo: "Historias DCUATES", enlace: "", imagen: "/images/HistoriasDCUATES.webp", articulo: "g01", ejemplo: true },
  { id: "r03", tipo: "Foto", titulo: "Ecatepets: adopciones", enlace: "", imagen: "/images/Ecatepets.webp", articulo: "", ejemplo: true },
  { id: "r04", tipo: "Video", titulo: "Video de ejemplo", enlace: "", imagen: "/images/portada-causas.webp", articulo: "g01", ejemplo: true },
  { id: "r05", tipo: "PDF", titulo: "PDF de ejemplo", enlace: "", imagen: "/images/Noticias.webp", articulo: "g03", ejemplo: true }
];
export const EJEMPLOS_FRASES = [
  { id: "f01", frase: "Lo que puedas sumar es IMPORTANTE, pero más la intención con la que se COMPARTE.", autor: "DCUATES", ejemplo: true },
  { id: "f02", frase: "Solos vamos rápido; en comunidad llegamos lejos.", autor: "", ejemplo: true },
  { id: "f03", frase: "Un gracias a tiempo también construye barrio.", autor: "", ejemplo: true }
];
export const fraseDelDia = (frases) => { const l = (frases || []).filter((x) => x && x.frase); if (!l.length) return null; const d = Math.floor(Date.now() / 86400000); return l[d % l.length]; };

export const idYouTube = (url) => { const m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : ""; };

// Cuenta anónima de uso (qué novedades y artículos se tocan): suma 1 a la clave en la pestaña «Uso novedades». No guarda nada de la persona.
export function contarUso(clave) {
  try {
    if (typeof window === "undefined" || !GOOGLE_SHEETS_URL || esAdmin()) return;
    if (/^(localhost|127\.|\[::1\])/.test(window.location.hostname)) return;
    const k = String(clave || "").replace(/[^A-Za-z0-9:_-]/g, "").slice(0, 60);
    if (!k) return;
    fetch(GOOGLE_SHEETS_URL, { method: "POST", mode: "no-cors", keepalive: true, body: new URLSearchParams({ Tipo: "Uso", Clave: k }) }).catch(() => {});
  } catch (e) { /* la estadística nunca debe romper la página */ }
}

// Enlaces directos: ?nuevo=1, ?gaceta=<id|1>, #lo-nuevo, #gaceta, #gaceta-<id>
export function destinoDeEnlace() {
  try {
    const q = new URLSearchParams(window.location.search), h = decodeURIComponent(window.location.hash.replace("#", ""));
    const gq = q.get("gaceta");
    if (gq !== null) return { que: "gaceta", id: gq === "1" ? "" : gq };
    if (q.get("nuevo") !== null) return { que: "nuevo" };
    if (h === "gaceta") return { que: "gaceta", id: "" };
    if (/^gaceta-[A-Za-z0-9_-]+$/.test(h)) return { que: "gaceta", id: h.slice(7) };
    if (h === "lo-nuevo") return { que: "nuevo" };
  } catch (e) { /* sin enlace directo */ }
  return null;
}

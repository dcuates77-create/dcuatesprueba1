// INICIO v2 (e71) — portada rediseñada: se activa con ?v=2 (y se recuerda en este celular; ?v=1 regresa a la anterior).
// Conserva el cintillo, el encabezado y la barra inferior (viven fuera de aquí). Todos los botones llevan a lo mismo que antes.
import BotonCompartir from "./BotonCompartir.jsx"; // e145
import React, { useEffect, useState } from "react";
import { abrirQueEs } from "./QueEsDcuates.jsx";
import { BotonInstalar } from "./InstalarBoton.jsx";
import EntradaDcuates, { elegirPuerta, abrirVentanaEntrada, abrirTour } from "./PuertasDcuates.jsx";
import { BandaImpacto, TABS } from "./BloqueCentral.jsx";
import { Hoja, Atajos, BloqueLado, CSS as CSS_VI } from "./InicioNuevo.jsx";
import PieSeccion from "./PieSeccion.jsx";
import VidaDcuates from "./VidaDcuates.jsx"; // e104b
import { GacetaBoton } from "./GacetaDcuates.jsx";
import MiniPase, { PaseCompleto, CSS_MINIPASE, CSS_PASEEJ, CSS_PASECOMPLETO } from "./MiniPase.jsx";
import { proximos, fechaLinda, bajarIcs, enlaceGoogle, alternarRecordatorio, tieneRecordatorio, leerRecordatorios, quitarRecordatorio } from "./utilidades/calendario.js";
import { filasDe, agendaDesdeZona, RETOS_DIA, NECESIDADES_BASE, retosDesdeZona, necesidadesDesdeZona } from "./datos/zona.js";
import { CuatroBotones, ProyectosInsignia, VentanaCamino } from "./InicioNuevoV7.jsx"; // e135 (?v=7)
import { abrirLogros } from "./Extras.jsx";
import { ANUNCIOS_EJEMPLO, tipoAnuncio } from "./datos/plus.js";
import { NOTICIAS_GALERIA_ITEMS, CUPONES_PROMOS_ITEMS } from "./datos/proyectos.js";
import { abrirLegal } from "./componentes/legal.jsx";
import { LogoDcuates } from "./componentes/LogoDcuates.jsx";
import { WHATSAPP_NUMERO } from "./datos/config.js";
import { ACTIVIDADES_FIJAS } from "./datos/actividadesFijas.js";
import { VERSION_BUILD, esAdmin, verSello } from "./datos/config.js";
import { PUNTOS_EJEMPLOS, PREMIOS_EJEMPLOS, BENEFICIOS_EJEMPLOS } from "./datos/clubEjemplos.js";
import ClubTarjeta from "./ClubDcuates.jsx";
import PaginaCuateCTA, { abrirDirectorio } from "./PaginaCuateCTA.jsx";
import { abrirNegocio } from "./NegocioCuate.jsx";
import { useMisPuntos } from "./utilidades/tarjetaHoja.js";
import ComoFunciona from "./ComoFunciona.jsx";
import { abrirTablon, abrirTablonSolo } from "./Tablon.jsx";
import { abrirPromosTodas } from "./PromosTodas.jsx"; // e143
import { buscarEn } from "./utilidades/buscarLista.js"; // e143
import { abrirOfertaTodas, repartirPorNegocio } from "./OfertaTodas.jsx"; // e144
import { RetoVisitas } from "./PiezasEmprendimientos.jsx";
import { abrirPlus } from "./AgendaPlus.jsx";
import { abrirRegistroPrevio } from "./RegistroPrevio.jsx";
import { cargarActividadesHoja, cargarPublicados, esPrevia } from "./utilidades/hojaPublica.js";
import { useSecciones, mezclarSecciones, limitar, useTextos, tx } from "./utilidades/seccionesHoja.js"; // e138
import { lanzarDestino } from "./datos/loNuevo.js";
import { cargarDirectorio, promosVigentes, diasHasta, textoCuenta, cargarOferta, ofertaPlana } from "./datos/negocios.js";
import { ejecutar } from "./datos/secciones.js";
import { irASeccion, enlaceWhatsApp } from "./utilidades/baserow.js";
import { registrar } from "./analitica.js";
import { texto } from "./utilidades/tema.js";

const FOTOS = ["/images/portada-inicio.webp", "/images/bibliobici-movil.webp"];
const FOTO_CLUB = "/images/cuate/dcuates.webp";

// Íconos de trazo grueso, un solo estilo. Cada uno es un trazo simple de 24×24.
const TRAZOS = {
  gente: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 010 5.5M18 14c2 .6 3 2.4 3 5",
  corazon: "M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11z",
  tienda: "M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0M10 20v-5h4v5",
  mano: "M3 12l4-4 4 2 3-2 4 3 3-1M5 15l3 3c1 1 2 1 3 0l1-1 2 2c1 1 2 1 3 0l3-3M7 8l4 4",
  puerta: "M6 21V4h12v17M4 21h16M14 12.5v.5",
  brujula: "M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5z",
  agenda: "M5 6h14v14H5zM5 10h14M9 3v4M15 3v4",
  sol: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4",
  cohete: "M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9zM9 15l-3 4 4-1M15 15l3 4-4-1M12 10v.5",
  libro: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14",
  regalo: "M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0",
  video: "M4 6h12v12H4zM16 10l5-3v10l-5-3",
  alianza: "M3 12l5-4 4 2 4-2 5 4-5 5-3-2-3 2zM8 8l-5 4",
  estrella: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  ayuda: "M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1-1.5 2.2M12 16.5v.5",
  dar: "M12 20s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6-8 11-8 11zM12 9v5M9.5 11.5h5",
  mas: "M12 5v14M5 12h14",
  flecha: "M9 6l6 6-6 6",
  alzada: "M8 13V6.500a1.500 1.500 0 013 0V11M11 11V4.500a1.500 1.500 0 013 0V11M14 11V5.500a1.500 1.500 0 013 0V13M17 9.500a1.500 1.500 0 013 0V15c0 4-3 6-6.500 6S8.500 19.500 6.500 16.500L4.500 13a1.500 1.500 0 012.500-1.500L8 13",
  compartir: "M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.600 13.500l6.800 4M15.400 6.500l-6.800 4",
  premio: "M12 14a5 5 0 100-10 5 5 0 000 10zM8.5 13.5L7 21l5-3 5 3-1.5-7.5",
  llave: "M8 15a4 4 0 110-8 4 4 0 010 8zM11 11h10M17 11v3M20 11v2",
  escudo: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  carita: "M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 14c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2M9 9.5v.5M15 9.5v.5"
};
function Ico({ n, c = "#08743B", s = 26 }) {
  return (
    <svg className="v2-i" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={TRAZOS[n]} /></svg>
  );
}

// Colores de cada familia (se mantienen en toda la página).
const C = {
  verde: { f: "#E9F6D5", b: "#cfe5b0", t: "#26531f", i: "#2C8A2E" },
  naranja: { f: "#FFF0D9", b: "#f5d9ac", t: "#6a4310", i: "#E06A12" },
  amarillo: { f: "#FFF0A8", b: "#FFD84D", t: "#6b5200", i: "#C99700" },
  azul: { f: "#DCE8FF", b: "#bcd0f7", t: "#1f3f87", i: "#2B5BD7" },
  rojo: { f: "#FFE3E3", b: "#f2a9a9", t: "#7a1212", i: "#D32F2F" }
};

function HeroFade({ fotos }) {
  const [i, setI] = useState(0);
  const lista = fotos.length ? fotos : FOTOS;
  useEffect(() => {
    if (lista.length < 2) return undefined;
    const id = setInterval(() => setI((x) => (x + 1) % lista.length), 5500);
    return () => clearInterval(id);
  }, [lista.length]);
  return (
    <section className="v2-hero" aria-label="Bienvenida">
      {lista.map((s, k) => (
        <img key={s} className="v2-hero-i" style={{ opacity: k === i % lista.length ? 1 : 0 }} src={s} alt={k === 0 ? "Conectando: más oportunidades para crecer, aprender y compartir" : ""} aria-hidden={k === 0 ? undefined : "true"} onError={(e) => { e.currentTarget.style.display = "none"; }} />
      ))}
    </section>
  );
}

// Botón grande de lista dentro de una ventana: [ícono, título, subtítulo, familia, acción] (+ botón extra opcional).
function Fila({ n, t, s, fam, f, extra, pal = C }) {
  const c = pal[fam];
  return (
    <div className="v2-fila">
      <button type="button" className="v2-fb" style={{ background: c.f, borderColor: c.b }} onClick={f}>
        <span className="v2-fi" style={{ background: "#fff" }}><Ico n={n} c={c.i} s={28} /></span>
        <span className="v2-ft"><b style={c.tt ? { color: c.tt } : undefined}>{t}</b><small style={{ color: c.t }}>{s}</small></span>
        <Ico n="flecha" c={c.i} s={22} />
      </button>
      {extra && <button type="button" className="v2-fx" style={{ background: "#fff", borderColor: c.b, color: c.t }} onClick={extra.f}><Ico n={extra.n} c={c.i} s={20} />{extra.t}</button>}
    </div>
  );
}

// ACTIVIDADES DCUATES (antes «Hoy»): cuatro pestañas con lo real; si no hay nada, muestra ejemplos marcados.
const PEST = [["eventos", "Eventos", "verde"], ["avisos", "Avisos", "verde"], ["promos", "Promos", "naranja"], ["convoc", "Convocatorias", "azul"]];
const PEST7 = [["hoy", "Hoy", "naranja"], ...PEST, ["talleres", "Talleres y asesorías", "verde"], ["retos", "Retos del mes", "amarillo"], ["reconoc", "Reconocimientos", "rojo"], ["bienv", "Bienvenid@s", "azul"], ["dias", "Días especiales", "naranja"], ["oferta", "Oferta CUATE", "azul"]]; // e144: «oferta» va al final del arreglo (no mueve a las demás) pero se muestra después de Promos (orden 4.5)
const ORDEN7 = PEST7.map((x) => x[0]);
// e136: ejemplos (marcados «ejemplo») para las pestañas nuevas mientras la hoja «Actividades DCUATES» esté vacía.
const EJ7 = {
  convoc: [{ t: "Se buscan voluntarios/as para la Bibliobici", l1: "Un sábado al mes, 2 horas. Suma tu tiempo.", destino: "registro:voluntario" }],
  talleres: [{ t: "Taller de ahorro familiar", l1: "Cupo limitado: regístrate para apartar tu lugar.", destino: "registro:asesorias" }, { t: "Asesoría gratuita de negocio", l1: "Pide la tuya o sé asesor/a voluntario/a.", destino: "proyecto:asesorias" }],
  retos: [{ t: "Reto: lee 15 minutos al día", l1: "Cuéntanos qué leíste y gana semillas.", destino: "registro:reto" }],
  reconoc: [{ t: "Gracias a quienes donaron libros esta semana", l1: "Reconocemos a quienes suman (solo alias o folio).", destino: "registro:gratitud" }],
  bienv: [{ t: "¡Bienvenid@s, nuevos Cuates!", l1: "Cada semana damos la bienvenida a quienes se suman.", destino: "club" }]
};

// e135b: Días especiales (efemérides). Lista fija + filas opcionales de la tabla ZONA (TARJETA «dias»: FECHA dd/mm o aaaa-mm-dd, TITULO, INFO).
const DIAS_FIJOS = [
  [1,1,"Año Nuevo"],[1,6,"Día de Reyes"],[2,2,"Día de la Candelaria"],[2,14,"Día del Amor y la Amistad"],[2,24,"Día de la Bandera"],
  [3,8,"Día Internacional de la Mujer"],[3,21,"Natalicio de Benito Juárez"],[3,22,"Día Mundial del Agua"],[4,2,"Concienciación sobre el Autismo"],
  [4,7,"Día Mundial de la Salud"],[4,22,"Día de la Tierra"],[4,23,"Día Mundial del Libro"],[4,30,"Día del Niño y la Niña"],[5,1,"Día del Trabajo"],
  [5,10,"Día de las Madres"],[5,15,"Día del Maestro"],[6,5,"Día Mundial del Medio Ambiente"],[8,12,"Día Internacional de la Juventud"],
  [8,28,"Día de las Personas Abuelas"],[9,16,"Día de la Independencia"],[9,21,"Día Internacional de la Paz"],[10,1,"Día de las Personas Mayores"],
  [10,4,"Día Mundial de los Animales"],[11,1,"Día de Todos los Santos"],[11,2,"Día de Muertos"],[11,20,"Aniversario de la Revolución"],
  [11,25,"Día contra la violencia hacia las mujeres"],[12,3,"Día de las Personas con Discapacidad"],[12,5,"Día del Voluntariado"],
  [12,12,"Día de la Virgen de Guadalupe"],[12,16,"Inician las Posadas"],[12,24,"Nochebuena"],[12,25,"Navidad"],[12,31,"Fin de año"]
];
function diasEspeciales(filasZona, deHoja = []) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const MES = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
  const lista = [];
  const sig = (m, d) => { let f = new Date(hoy.getFullYear(), m - 1, d); if (f < hoy) f = new Date(hoy.getFullYear() + 1, m - 1, d); return f; };
  DIAS_FIJOS.forEach(([m, d, t]) => lista.push({ f: sig(m, d), t, l1: "", ejemplo: false }));
  // Día del Padre: tercer domingo de junio
  [hoy.getFullYear(), hoy.getFullYear() + 1].forEach((a) => { const j = new Date(a, 5, 1); const f = new Date(a, 5, 1 + ((7 - j.getDay()) % 7) + 14); if (f >= hoy) lista.push({ f, t: "Día del Padre", l1: "", ejemplo: false }); });
  try {
    filasDe(filasZona, "dias").forEach((r) => {
      const x = String(r.FECHA || "").trim(); let f = null;
      let m = x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) f = new Date(+m[1], +m[2] - 1, +m[3]);
      else { m = x.match(/^(\d{1,2})[\/-](\d{1,2})/); if (m) f = sig(+m[2], +m[1]); }
      if (f && f >= hoy) lista.push({ f, t: String(r.TITULO).trim(), l1: r.INFO ? String(r.INFO).trim() : "", ejemplo: false });
    });
  } catch (e) { /* sin filas */ }
  deHoja.forEach((r) => { // e136: «Actividades DCUATES» > Días especiales (Fecha aaaa-mm-dd, o --mm-dd si se repite cada año)
    const m = String(r.fecha || "").match(/^(?:(\d{4})-|--)(\d{2})-(\d{2})$/); if (!m) return;
    const f = !m[1] ? sig(+m[2], +m[3]) : new Date(+m[1], +m[2] - 1, +m[3]);
    if (f >= hoy) lista.push({ f, t: r.titulo, l1: r.texto || "", ejemplo: false });
  });
  return lista.sort((a, b) => a.f - b.f).slice(0, 5).map((x) => ({ t: x.t, l1: (x.f.getTime() === hoy.getTime() ? "HOY" : x.f.getDate() + " " + MES[x.f.getMonth()]) + (x.l1 ? " · " + x.l1 : ""), ejemplo: false }));
}
const ROTA_MS = 2000; // e135b: velocidad de fábrica; e139: se cambia en la hoja («Textos INICIO», clave actividades_segundos, de 1 a 30)
function Actividades({ agenda = [], filasZona = [], anuncios = [], v7 = false, onAbrirProyecto }) {
  // e150: «Mis eventos guardados» (recordatorios que se guardan en el celular; los mismos de la Agenda)
  const [, recarga] = useState(0);
  const [verGuard, setVerGuard] = useState(false);
  useEffect(() => { const g = () => recarga((n) => n + 1); window.addEventListener("dcuates:recordatorios", g); return () => window.removeEventListener("dcuates:recordatorios", g); }, []);
  const [tab0, setTab] = useState(v7 ? "hoy" : "eventos");
  const [hoja, setHoja] = useState([]); // e136: filas de la pestaña «Actividades DCUATES»
  const [dirNeg, setDirNeg] = useState([]); // e137: promos de las páginas CUATE
  useEffect(() => { if (!v7) return undefined; let vivo = true; cargarDirectorio().then((r) => { if (vivo) setDirNeg((r && r.items) || []); }).catch(() => {}); return () => { vivo = false; }; }, [v7]);
  const [ofer, setOfer] = useState([]); const [anuns, setAnuns] = useState([]); // e144: catálogo de las páginas CUATE y anuncios gratis publicados
  useEffect(() => { if (!v7) return undefined; let vivo = true; cargarOferta().then((x) => { if (vivo) setOfer(x || []); }).catch(() => {}); cargarPublicados().then((x) => { if (vivo) setAnuns((Array.isArray(x) ? x : []).filter((a) => /^ANU-/i.test(String(a.id || "")))); }).catch(() => {}); return () => { vivo = false; }; }, [v7]);
  const barra = React.useRef(null);
  const filasSec = useSecciones(); useTextos(); // e138: pestañas, orden y nombres desde «Secciones»
  const secs = React.useMemo(() => mezclarSecciones(PEST7.map(([k, t, fam]) => ({ k, nombre: t, fam, ...(k === "oferta" ? { orden: 4.5, emoji: "🛍️", limite: 4 } : {}) })), filasSec, "actividades").filter((x) => x.k !== "oferta" || ofer.length > 0), [filasSec, ofer]); // e144: «Oferta CUATE» solo se muestra si hay catálogos publicados
  const claves = secs.map((x) => x.k).join(",");
  const rotMs = (() => { const n = Number(String(tx("actividades_segundos", "")).replace(",", ".")); return n >= 1 && n <= 30 ? Math.round(n * 1000) : ROTA_MS; })(); // e139
  useEffect(() => { if (!v7) return undefined; let vivo = true; cargarActividadesHoja().then((x) => { if (vivo) setHoja(Array.isArray(x) ? x : []); }).catch(() => {}); return () => { vivo = false; }; }, [v7]);
  const tab = v7 && secs.length && !secs.some((x) => x.k === tab0) ? secs[0].k : tab0; // si la pestaña elegida se ocultó, se usa la primera
  useEffect(() => { // la pestaña activa siempre se ve en la barra deslizable
    const b = barra.current; if (!b) return;
    const a = b.querySelector(".v2-tab.on"); if (a) b.scrollTo({ left: Math.max(0, a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2), behavior: "smooth" });
  }, [tab]);
  const [pausa, setPausa] = useState(false);
  const [buscando, setBuscando] = useState(false), [q, setQ] = useState(""); // e143: buscador de Actividades
  // e135: en la portada nueva las pestañas rotan solas (con botón Pausar); respeta «Reducir movimiento».
  useEffect(() => {
    if (!v7 || pausa) return undefined;
    const orden = claves ? claves.split(",") : ORDEN7;
    const t = setInterval(() => { if (document.hidden || document.body.classList.contains("dc-quieto")) return; setTab((x) => orden[(orden.indexOf(x) + 1) % orden.length]); }, rotMs);
    return () => clearInterval(t);
  }, [v7, pausa, claves, rotMs]);
  const ev = (n, d) => window.dispatchEvent(new CustomEvent(n, { detail: d }));
  const ejemplos = (tipo) => (NOTICIAS_GALERIA_ITEMS || []).filter((x) => x.tipo === tipo).map((x) => ({ t: x.nombre, l1: x.descripcion, img: x.img, ejemplo: true }));
  let eventos = [];
  try { eventos = proximos([...agenda, ...agendaDesdeZona(filasZona)]).slice(0, 3).map((e) => ({ t: e.titulo, l1: fechaLinda(e), l2: e.lugar || "", ejemplo: false, cal: e })); } catch (e) { eventos = []; }
  const avisosReales = (anuncios || []).slice(0, 3).map((a) => ({ t: a.titulo, l1: a.texto, ejemplo: false, ic: tipoAnuncio(a.tipo)[1] }));
  const fijas = (ACTIVIDADES_FIJAS || []).map((a) => ({ t: a.titulo, l1: a.cuando, l2: a.lugar, ejemplo: !!a.ejemplo }));
  const evAll = [...eventos, ...fijas].slice(0, 4);
  const datos = {
    eventos: evAll.length ? evAll : ejemplos("Evento"),
    avisos: avisosReales.length ? avisosReales : [...ejemplos("Aviso"), ...ANUNCIOS_EJEMPLO.slice(0, 1).map((a) => ({ t: a.titulo, l1: a.texto, ejemplo: true }))].slice(0, 2),
    promos: (CUPONES_PROMOS_ITEMS || []).slice(0, 3).map((x) => ({ t: x.nombre, l1: x.descripcion, img: x.img, ejemplo: true })),
    convoc: ejemplos("Convocatoria")
  };
  const completo = {}; // e143: listas SIN recortar (para el buscador)
  if (v7) {
    const dia = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    const retos = (() => { const r = retosDesdeZona(filasZona); return r.length ? r : RETOS_DIA; })();
    const necs = (() => { const z = necesidadesDesdeZona(filasZona); return z.length ? z : NECESIDADES_BASE; })();
    const prox = eventos[0];
    const dh = (sec) => hoja.filter((x) => x.seccion === sec).map((x) => ({ t: x.titulo, l1: x.texto, l2: x.lugar, img: x.imagen, destino: x.destino, ejemplo: false }));
    const fijas7 = (k) => { const h = dh(k); return h.length ? h : (EJ7[k] || []).map((x) => ({ ...x, ejemplo: true })); };
    datos.dias = diasEspeciales(filasZona, hoja.filter((x) => x.seccion === "dias"));
    ["avisos", "promos"].forEach((k) => { const h = dh(k); if (h.length) { datos[k] = [...h, ...datos[k].filter((x) => !x.ejemplo)]; completo[k] = datos[k]; datos[k] = datos[k].slice(0, 4); } });
    { // e137: promos = hoja + TODAS las vigentes de las páginas CUATE (ejemplos incluidos mientras no haya reales), y «Ver todas»
      const pv = promosVigentes(dirNeg), ej = pv.some((x) => /^ejemplo-/.test(String(x.s)));
      const dePag = pv.slice(0, 4).map((x) => { const n = x.ov ? diasHasta(x.ov) : null; return { t: x.n, l1: "🎟️ " + x.ot, l2: n != null && n >= 0 ? "⏳ " + textoCuenta(n) : "", destino: "negocio:" + x.s, ejemplo: /^ejemplo-/.test(String(x.s)) }; });
      const base = [...(completo.promos || datos.promos).filter((x) => !x.ejemplo || !dePag.length), ...dePag].map((x) => (x.destino ? x : { ...x, destino: "proyecto:cupones-promos" }));
      completo.promos = base; datos.promos = base.slice(0, 4);
      const dAnu = anuns.map((a) => ({ t: a.t, l1: "📣 Anuncio gratis" + (a.d ? " · " + a.d : ""), destino: "promos-anuncio", ejemplo: false }));
      if (dAnu.length) { completo.promos = [...completo.promos, ...dAnu]; datos.promos = [...datos.promos.slice(0, 3), ...dAnu.slice(0, 1)]; }
      if (pv.length + anuns.length > 0) datos.promos.push({ t: "Ver todas las promociones (" + (pv.length + anuns.length) + ")", l1: ej ? "Incluye ejemplos de cómo se verían las tuyas" : "", destino: "promos-todas", ejemplo: false });
    }
    { // e144: Oferta CUATE = catálogo de las páginas CUATE (un producto por negocio, por turnos y distinto cada día)
      const plana = repartirPorNegocio(ofertaPlana(ofer)); completo.oferta = plana.map((x) => ({ t: x.n, l1: (x.p ? x.p + " · " : "") + x.neg, l2: "", destino: "negocio:" + x.s, ejemplo: x.ejemplo }));
      datos.oferta = [...completo.oferta, ...(plana.length ? [{ t: "Ver todas las ofertas de los emprendimientos (" + plana.length + ")", l1: "Catálogo de todas las páginas CUATE", destino: "oferta-todas", ejemplo: false }] : [])];
    }
    { const h = dh("convoc"); datos.convoc = h.length ? h : [...ejemplos("Convocatoria"), ...EJ7.convoc.map((x) => ({ ...x, ejemplo: true }))].slice(0, 3); }
    datos.talleres = fijas7("talleres"); datos.retos = fijas7("retos"); datos.reconoc = fijas7("reconoc"); datos.bienv = fijas7("bienv");
    datos.hoy = [...dh("hoy"),
      { t: prox ? prox.t : "Mira lo que viene en la comunidad", l1: prox ? "PRÓXIMO EVENTO · " + prox.l1 : "AGENDA", l2: prox ? prox.l2 : "", ejemplo: false },
      { t: retos[dia % retos.length], l1: "RETO DEL DÍA", ejemplo: false },
      { t: necs.length ? necs[dia % necs.length].titulo : "Mira cómo ayudar", l1: "SE NECESITA HOY", ejemplo: false }
    ].slice(0, 4);
    secs.filter((x) => x.propia).forEach((x) => { datos[x.k] = dh(x.k); }); // e138: secciones nuevas creadas en la hoja «Secciones»
  }
  const sc = v7 ? secs.find((x) => x.k === tab) : null;
  let lista = datos[tab] || [];
  if (sc && sc.limite) { const ver = lista.filter((x) => /^Ver todas/.test(String(x.t))); lista = [...limitar(lista.filter((x) => !ver.includes(x)), sc.limite, sc.rotar), ...ver]; }
  const resultados = (() => { // e143: busca en TODAS las pestañas (también lo que no se ve por el límite o la rotación)
    if (!v7 || !buscando || !q.trim()) return [];
    const todo = secs.flatMap((s) => (completo[s.k] || datos[s.k] || []).filter((x) => !/^Ver todas/.test(String(x.t))).map((x) => ({ ...x, _k: s.k, _n: (s.emoji ? s.emoji + " " : "") + s.nombre })));
    return buscarEn(todo, q, (x) => x.t + " " + (x.l1 || "") + " " + (x.l2 || "") + " " + x._n);
  })();
  const lanza = (d) => { if (d === "promos-todas") abrirPromosTodas(); else if (d === "promos-anuncio") abrirPromosTodas("anuncio"); else if (d === "oferta-todas") abrirOfertaTodas(); else if (d === "tablon-emprendimientos") abrirTablonSolo("Emprendimientos"); else if (/^proyecto:/.test(d)) { if (onAbrirProyecto) onAbrirProyecto(d.slice(9)); } else lanzarDestino(d); };
  const abre = (x, t = tab) => { registrar("v2_actividad", { tab: t }); if (x && x.destino) { lanza(x.destino); return; } if (t === "promos") { if (onAbrirProyecto) onAbrirProyecto("cupones-promos"); return; } if (t === "talleres" || t === "reconoc" || t === "bienv" || t === "retos") { if (t === "talleres") abrirRegistroPrevio("asesorias"); else if (t === "retos") abrirRegistroPrevio("reto"); else if (t === "reconoc") abrirRegistroPrevio("gratitud"); else lanzarDestino("club"); return; } if (t === "hoy") abrirVentanaEntrada("hoy"); else if (t === "dias") ev("dcuates:abrir-zona", "info:agenda"); else if (t === "eventos") ev("dcuates:abrir-zona", "info:agenda"); else if (t === "promos") ev("dcuates:abrir-zona", "gana"); else abrirPlus("tablero"); };
  return (
    <section className="v2-act" id="actividades-dcuates" aria-label="Actividades DCUATES">
      <div className="v2-act-h">
        <Ico n="agenda" c="#08743B" s={30} />
        <h2>{v7 ? tx("actividades_titulo", "Actividades DCUATES") : "Actividades DCUATES"}</h2>
        <BotonCompartir hash="actividades" titulo="Actividades DCUATES" texto="Lo que pasa y se ofrece en la comunidad" variante="circulo" />
        <button type="button" className="v2-ver" onClick={() => { registrar("v2_actividad", { tab: "todo" }); abrirPlus("tablero"); }}>Ver todo ›</button>
      </div>
      <div className={v7 ? "v2-tabs v2-tabs7" : "v2-tabs"} role="tablist" aria-label="Tipo de actividad" ref={barra}>
        {(v7 ? secs.map((x) => [x.k, (x.emoji ? x.emoji + " " : "") + x.nombre, x.fam]) : PEST).map(([k, t, fam]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? "v2-tab on" : "v2-tab"} style={tab === k ? undefined : { background: C[fam].f }} onClick={() => { setTab(k); setPausa(true); }}>{t}</button>
        ))}
      </div>
      {v7 && esPrevia() && <p className="v2-p" style={{ background: "#FFF3CD", borderRadius: 10, padding: "6px 10px", fontWeight: 800 }}>👁️ VISTA PREVIA: también se ven las filas marcadas «Previa».</p>}
      {v7 && <div style={{ display: "flex", gap: 8, flexWrap: "wrap", margin: "0 0 6px" }}>
        <button type="button" className="v2-ver" style={{ minHeight: 44 }} onClick={() => setPausa((v) => !v)} aria-pressed={pausa}>{pausa ? "▶ Seguir cambiando solo" : "⏸ Pausar"}</button>
        <button type="button" className="v2-ver" style={{ minHeight: 44 }} data-testid="act-buscar-btn" aria-expanded={buscando} onClick={() => { if (!buscando) { setPausa(true); registrar("v2_actividad", { tab: "buscar" }); } else setQ(""); setBuscando((b) => !b); }}>{buscando ? "✕ Cerrar búsqueda" : "🔎 Buscar"}</button>
      </div>}
      {v7 && buscando && <div className="v2-bus" data-testid="act-buscar">
        <input type="search" className="v2-bus-q" autoFocus data-testid="act-buscar-q" placeholder="Buscar en actividades: pan, taller, reto, mascotas…" aria-label="Buscar en actividades" value={q} onChange={(e) => setQ(e.target.value)} />
        {q.trim() && resultados.length === 0 && <p className="v2-p">No encontramos nada en las actividades con esa búsqueda.</p>}
        {resultados.map((x, i) => (
          <button key={x._k + i} type="button" className="v2-it" data-testid="act-resultado" onClick={() => abre(x, x._k)}>
            <span className="v2-it-t"><b>{x.t}{x.ejemplo && <em> (ejemplo)</em>}</b><span className="v2-bus-t">{x._n}</span>{x.l1 && <span>{x.l1}</span>}{x.l2 && <span>📍 {x.l2}</span>}</span>
          </button>
        ))}
        {q.trim() && <button type="button" className="v2-ver" style={{ margin: "8px 0 6px", minHeight: 44 }} data-testid="act-buscar-promos" onClick={() => abrirPromosTodas("", q)}>🎟️ Buscar «{q.trim()}» también en TODAS las promociones</button>}
        {q.trim() && <button type="button" className="v2-ver" style={{ margin: "0 0 6px", minHeight: 44 }} data-testid="act-buscar-oferta" onClick={() => abrirOfertaTodas(q)}>🛍️ Buscar «{q.trim()}» también en TODA la oferta CUATE</button>}
      </div>}
      {lista.length === 0 && <p className="v2-p">Pronto verás aquí lo nuevo.</p>}
      <div className="v2-act-cat" data-testid="act-catalogo">
        <button type="button" className="v2-ac1" onClick={() => { registrar("v2_actividad", { tab: "catalogo" }); abrirTablonSolo("Otros"); }}>🗂️ Catálogo CUATES</button>
        <button type="button" className="v2-ac2" onClick={() => { registrar("v2_actividad", { tab: "emprendimientos" }); abrirTablonSolo("Emprendimientos"); }}>🏪 Emprendimientos CUATE</button>
      </div>
      {tab === "eventos" && (() => {
        const ya = Date.now() - 3600000;
        const guard = leerRecordatorios().filter((r) => r && r.inicio && new Date(r.inicio).getTime() > ya).sort((a, b) => new Date(a.inicio) - new Date(b.inicio));
        if (!guard.length) return null;
        return (<div className="v2-guard" data-testid="act-guardados">
          <button type="button" className="v2-cal" aria-expanded={verGuard} onClick={() => setVerGuard((v) => !v)} data-testid="act-guardados-chip">♥ Mis eventos guardados ({guard.length})</button>
          {verGuard && <ul>{guard.map((r) => (<li key={r.k}><span><b>{r.titulo}</b><br />{fechaLinda({ inicio: new Date(r.inicio), todoElDia: r.todoElDia })}</span><button type="button" className="v2-cal" onClick={() => quitarRecordatorio(r.k)} aria-label={"Quitar de mis guardados: " + r.titulo}>Quitar</button></li>))}
            <li className="v2-guard-n">Se guardan en este celular. Al abrir la Agenda el día antes te lo recordamos.</li></ul>}
        </div>);
      })()}
      {lista.map((x, i) => (
        <React.Fragment key={tab + i}>
        <button type="button" className="v2-it" onClick={() => abre(x)}>
          <span className="v2-it-i"><Ico n={tab === "avisos" ? "ayuda" : tab === "promos" ? "regalo" : "agenda"} c="#08743B" s={40} />{x.img && <img src={x.img} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />}</span>
          <span className="v2-it-t">
            <b>{x.t}{x.ejemplo && <em> (ejemplo)</em>}</b>
            {x.l1 && <span>{x.l1}</span>}
            {x.l2 && <span>📍 {x.l2}</span>}
          </span>
        </button>
        {x.cal && <div className="v2-calw"><button type="button" className="v2-cal" data-testid="act-guardar" aria-pressed={tieneRecordatorio(x.cal)} onClick={() => { const on = alternarRecordatorio(x.cal); registrar("v2_evento_guardar", { on: on ? 1 : 0 }); }} aria-label={(tieneRecordatorio(x.cal) ? "Quitar de mis guardados: " : "Guardar en mis eventos: ") + x.t}>{tieneRecordatorio(x.cal) ? "✅ Guardado (quitar)" : "♥ Guardar"}</button><button type="button" className="v2-cal" data-testid="act-calendario-google" onClick={() => { registrar("v2_calendario", { via: "google" }); window.open(enlaceGoogle(x.cal), "_blank", "noopener"); }} aria-label={"Agregar a Google Calendar: " + x.t}>📅 Google Calendar</button><button type="button" className="v2-cal" data-testid="act-calendario" onClick={() => { registrar("v2_calendario", { via: "ics" }); bajarIcs(x.cal); }} aria-label={"Descargar para otro calendario: " + x.t}>⬇️ Otro calendario (.ics)</button></div>}
        </React.Fragment>
      ))}
    </section>
  );
}

// Pie de página: solo avisos legales y de seguridad, flanqueado por DCUATES COMUNIDAD.
function Pie({ onSugerencias }) {
  const L = [
    ["📋 Políticas de privacidad", () => abrirLegal("privacidad")],
    ["🔒 Aviso de privacidad", () => abrirLegal("privacidad")],
    ["⚠️ Aviso de seguridad", () => abrirLegal("seguridad")],
    ["🛡️ Escudo de seguridad", () => abrirLegal("escudo")],
    ...(onSugerencias ? [["💬 Sugerencias y quejas", onSugerencias]] : [])
  ];
  return (
    <footer className="v2-pie">
      <div className="v2-pie-l"><img src="/images/logo-circular.webp" alt="" width="44" height="44" /><b>DCUATES · REDES SOLIDARIAS</b><LogoDcuates alto={24} /></div>
      <nav className="v2-pie-n" aria-label="Avisos">
        {L.map(([t, f]) => <button key={t} type="button" onClick={f}>{t}</button>)}
      </nav>
      <p>© {new Date().getFullYear()} DCUATES, un programa de CONEXIONES CON CAUSA ♥</p>
      {verSello() && <p className="v2-sello" data-testid="sello-version">Versión {VERSION_BUILD}</p>}
    </footer>
  );
}

// e78 — «MIS PUNTOS»: pequeña ventana en el Club de la portada. Con Pase guardado muestra los puntos (los ve solo ese celular); sin Pase invita a unirse.
function MisPuntos({ onPase, onUnirse }) {
  const m = useMisPuntos();
  const num = !m.tiene ? "0" : m.oculto ? "•••" : m.puntos === null ? "…" : String(m.puntos);
  const frase = !m.tiene ? "Únete y recibe 50 puntos de bienvenida"
    : m.oculto || m.puntos === null ? "Toca para ver tu Pase y seguir sumando"
    : m.faltan ? "¡Te faltan " + m.faltan + " para tu próximo premio!"
    : m.puntos < 50 ? "¡Suma tus primeros puntos hoy!"
    : "Sigue SUMANDO y ganando";
  return (
    <button type="button" className="v2-mp" onClick={() => { registrar("v2_mis_puntos", { tiene: m.tiene }); (m.tiene ? onPase : onUnirse)(); }} aria-label={"Mis puntos: " + num + ". " + frase}>
      <span className="v2-mp-e" aria-hidden="true">✦</span>
      <span className="v2-mp-t"><small>MIS PUNTOS</small><b className={num.length >= 4 ? "v2-mp-n4" : num.length === 3 ? "v2-mp-n3" : ""}>{num}</b></span>
      <span className="v2-mp-f">{frase}</span>
    </button>
  );
}
// Frases que cambian solas (se detienen si la persona pidió menos movimiento: el CSS las deja fijas)
const FRASES_CLUB = ["Suma, comparte y gana: ¡tu comunidad te espera!", "Cada recomendación y cada ayuda suman puntos.", "Canjea tus puntos por libros, cursos, regalos y más.", "¡Hoy es un buen día para ser CUATE!"];
function FraseClub() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % FRASES_CLUB.length), 4200); return () => clearInterval(t); }, []);
  return <p className="v2-frase" key={i} aria-live="off">{FRASES_CLUB[i]}</p>;
}

export default function InicioV2({ onIr, logros = [], cargando = false, entrada = {}, portadas = {}, anuncios = [], onSugerencias, variante = "2" }) {
  const origen = React.useRef(null); // e136: desde qué ventana de la portada nueva se abrió «Cómo funciona» o «Club», para regresar ahí
  const [ven, setVen] = useState(null); // participar | conocer | causas | negocios | club | como
  // e113 (D194): cuenta qué botones se tocan en Inicio (sin guardar datos personales)
  const medirToque = (e) => {
    try {
      const el = e.target && e.target.closest ? e.target.closest("button,a") : null;
      if (!el) return;
      const t = (el.getAttribute("data-testid") || el.textContent || "").trim().toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
      if (t) registrar("inicio_toque", { b: t });
    } catch (x) { /* ignorar */ }
  };
  const imgs = (k) => (portadas[k] || []).filter((x) => x && x.tipo === "imagen" && x.img).map((x) => x.img);
  const fotosHero = imgs("inicio");
  const fotoClub = imgs("club")[0] || FOTO_CLUB;
  const tabNosotros = TABS[0];
  const ev = (n, d) => window.dispatchEvent(new CustomEvent(n, { detail: d }));
  const cierra = () => { origen.current = null; setVen(null); };
  const volverDe = () => { const o = origen.current; origen.current = null; setVen(o || "participar"); };
  const irInicio = () => { setVen(null); try { window.scrollTo({ top: 0 }); } catch (x) { /* sin scroll */ } };
  // La ventana se queda abierta debajo: al abrirse otra cosa encima (o al cambiar de sección) se oculta sola y REAPARECE al dar «Atrás».
  const va = (f, tag) => () => { if (tag) registrar("v2_boton", { b: tag }); f(); };

  useEffect(() => {
    const HASH = { "quiero-conocer": "conocer", "como-participar": "participar", "causas-y-beneficios": "causas", "ganar-ganar": "negocios", "club-dcuates": "club", "club-puntos": "club-puntos", "club-premios": "club-premios", "club-beneficios": "club-benef", "conoce-dcuates": "v7-conoce", "que-necesitas": "v7-solicitar", "como-compartir": "v7-compartir", "como-sumar": "v7-sumar" };
    const leer = () => { const k = HASH[decodeURIComponent((window.location.hash || "").replace("#", ""))]; if (k) setTimeout(() => setVen(k), 400); };
    leer();
    const directo = () => setVen(null); // al tocar «Inicio» en el menú de abajo se ve la portada limpia
    window.addEventListener("dcuates:inicio-directo", directo);
    window.addEventListener("hashchange", leer);
    return () => { window.removeEventListener("dcuates:inicio-directo", directo); window.removeEventListener("hashchange", leer); };
  }, []);
  useEffect(() => {
    const ir = (e) => { const k = e.detail; if (k === "causas" || k === "club" || k === "participar") setVen(k); };
    window.addEventListener("dcuates:que-es-ir", ir);
    return () => window.removeEventListener("dcuates:que-es-ir", ir);
  }, []);
  useEffect(() => {
    const abrir = () => setVen("participar");
    window.addEventListener("dcuates:abrir-entrada", abrir);
    return () => window.removeEventListener("dcuates:abrir-entrada", abrir);
  }, []);

  const abre = (k) => () => { registrar("v2_tarjeta", { k }); setVen(k); };
  const P3 = {
    conocer: { f: "#EDE7FC", b: "#B9A7EE", t: "#4A2FB0", i: "#5B3FC0", tt: "#3A2394" },
    participar: { f: "#FFE6DE", b: "#F6A996", t: "#A13520", i: "#E8553F", tt: "#B13A22" },
    causas: { f: "#FFE0EC", b: "#F59CC0", t: "#A3144F", i: "#D6246E", tt: "#8E0F45" },
    negocios: { f: "#D6F1EC", b: "#82CFC2", t: "#0B5A53", i: "#0B6E66", tt: "#07504A" }
  };
  const PAL = variante === "3" || variante === "5" || variante === "6" ? { ...C, ...P3 } : { ...C, conocer: C.azul, participar: C.azul, causas: C.naranja, negocios: C.verde };
  const queEs = () => { registrar("v2_tarjeta", { k: "que_es" }); abrirQueEs(); };
  const tres = [
    ["conocer", "Quiero conocer DCUATES", "Todos ganamos", "azul", "carita"],
    ["causas", "Causas y Beneficios", "Apoya y gana", "naranja", "corazon"],
    ["negocios", "Emprendimientos, alianzas y patrocinios", "Crecemos juntos", "verde", "tienda"]
  ];
  const compartir = () => { registrar("v2_tarjeta", { k: "compartimos" }); abrirTablon(""); };
  const todoHay = () => { registrar("v2_todo"); window.dispatchEvent(new CustomEvent("dcuates:abrir-todo")); };
  const reg3 = [
    ["ofrezco", "OFREZCO", "Algo para compartir", "verde", "regalo", () => abrirRegistroPrevio("ofrezco", {})],
    ["necesito", "NECESITO", "Algo que me hace falta", "naranja", "ayuda", () => abrirRegistroPrevio("necesito", {})],
    ["registros", "REGISTROS", "Otras opciones", "azul", "agenda", () => ev("dcuates:abrir-acceso", "registros")]
  ];
  const Ancho = ({ n, fam, t, sub, f }) => (
    <button type="button" className="v2-bigb" style={{ borderColor: C[fam].b, boxShadow: "0 4px 0 " + C[fam].b }} onClick={f}>
      <span className="v2-bi" style={{ background: C[fam].f }}><Ico n={n} c={C[fam].i} s={46} /></span>
      <span className="v2-bt"><b>{t}</b><small style={{ color: C[fam].t }}>{sub}</small></span>
      <span className="v2-fl" style={{ background: C[fam].i }}><Ico n="flecha" c="#fff" s={20} /></span>
    </button>
  );
  const registra = (
    <section className="v2-reg" aria-label="Registra aquí tu información">
      <div className="v2-reg-t"><span className="v2-reg-i"><Ico n="mas" c="#fff" s={22} /></span><b>Registra aquí tu información</b></div>
      <div className="v2-reg-g">
        {reg3.map(([k, t, s, fam, ic, f]) => (
          <button key={k} type="button" className="v2-rb" style={{ background: C[fam].f, borderColor: C[fam].b, boxShadow: "0 4px 0 " + C[fam].b }} onClick={() => { registrar("v2_tarjeta", { k }); f(); }}>
            <Ico n={ic} c={C[fam].i} s={50} /><b>{t}</b><small style={{ color: C[fam].t }}>{s}</small>
          </button>
        ))}
      </div>
    </section>
  );
  const base = (
    <>
      <Ancho n="ayuda" fam="naranja" t="¿QUÉ ES DCUATES?" sub="Descubre quiénes somos" f={queEs} />
      <div className="v2-tres">
        {tres.map(([k, t, s, fam, ic]) => (
          <button key={k} type="button" className="v2-card" style={{ background: C[fam].f, borderColor: C[fam].b, boxShadow: "0 4px 0 " + C[fam].b }} onClick={abre(k)}>
            <span className="v2-fl v2-fl-c" style={{ background: C[fam].i }} aria-hidden="true"><Ico n="flecha" c="#fff" s={16} /></span>
            <span className="v2-ci"><Ico n={ic} c={C[fam].i} s={60} /></span>
            <b>{t}</b>
            <small style={{ color: C[fam].t }}>{s}</small>
          </button>
        ))}
      </div>
      <Ancho n="compartir" fam="verde" t="¿QUÉ COMPARTIMOS / RECIBIMOS?" sub="Lo que hay, se recomienda y se recibe" f={compartir} />
      <Ancho n="brujula" fam="rojo" t="TODO LO QUE HAY" sub="Índice general por áreas" f={todoHay} />
    </>
  );
  // v3 «Impacto»: bandas de color sólido (índigo · coral · dorado · verde azulado), letras blancas y ícono grande.
  const banda = (k, ic, t, sub, g, f, oscuro) => (
    <button key={k} type="button" className={"v3-b" + (oscuro ? " v3-osc" : "")} style={{ background: g }} onClick={f}>
      <span className="v3-b-i"><Ico n={ic} c="#fff" s={34} /></span>
      <span className="v3-b-t"><b>{t}</b><small>{sub}</small></span>
      <span className="v3-b-f"><Ico n="flecha" c={oscuro ? "#3b2a00" : "#fff"} s={17} /></span>
    </button>
  );
  const solido = (
    <>
      <section className="v3-sol" aria-label="Explora DCUATES">
        {banda("q", "ayuda", "¿QUÉ ES DCUATES?", "Encuentra tu camino: guía rápida", "linear-gradient(120deg,#E07410,#F2A900)", queEs)}
        {banda("c", "carita", "Quiero conocer DCUATES", "Todos ganamos", "linear-gradient(120deg,#5B3FC0,#8B6FE8)", abre("conocer"))}
        {banda("a", "corazon", "Causas y Beneficios", "Apoya y gana", "linear-gradient(120deg,#D6246E,#FF6FA3)", abre("causas"))}
        {banda("n", "tienda", "Ganar-Ganar", "Emprendimientos, alianzas y patrocinios", "linear-gradient(120deg,#0B6E66,#2BB3A3)", abre("negocios"))}
        {banda("s", "compartir", "¿QUÉ COMPARTIMOS / RECIBIMOS?", "Lo que hay, se recomienda y se recibe", "linear-gradient(120deg,#F2A900,#FFD24D)", compartir, true)}
        {banda("t", "brujula", "TODO LO QUE HAY", "Índice general por áreas", "linear-gradient(120deg,#B71C1C,#E53935)", todoHay)}
      </section>
      <section className="v3-reg" aria-label="Registra aquí tu información">
        <div className="v2-reg-t"><span className="v2-reg-i" style={{ background: "#12355B" }}><Ico n="mas" c="#fff" s={22} /></span><b>Registra aquí tu información</b></div>
        <div className="v2-reg-g">
          {[["OFREZCO", "regalo", "#0B6E66", reg3[0][5]], ["NECESITO", "ayuda", "#E8553F", reg3[1][5]], ["REGISTROS", "agenda", "#3B3FA8", reg3[2][5]]].map(([t, ic, col, f]) => (
            <button key={t} type="button" className="v3-rt" style={{ background: col }} onClick={f}><Ico n={ic} c="#fff" s={46} /><b>{t}</b></button>
          ))}
        </div>
      </section>
    </>
  );
  // v5 «Bento»: mosaico asimétrico sobre fondo azul noche, con un gran botón principal.
  const bt = (k, cls, g, ic, t, sub, f, oscuro) => (
    <button key={k} type="button" className={"v5-t " + cls + (oscuro ? " v5-osc" : "")} style={{ background: g }} onClick={f}>
      <Ico n={ic} c={oscuro ? "#7a4b00" : "#fff"} s={cls === "v5-big" ? 88 : 44} />
      <b>{t}</b>
      {sub && <small>{sub}</small>}
      {cls === "v5-big" && <span className="v5-cta">Empezar ›</span>}
    </button>
  );
  const bento = (
    <>
      <section className="v5-wrap" aria-label="Elige tu camino">
        <h2>Elige tu camino</h2>
        <div className="v5-grid">
          {bt("p", "v5-big", "linear-gradient(160deg,#E8553F,#FF9A6F)", "alzada", "¿CÓMO PUEDO PARTICIPAR?", "Empieza aquí: es fácil y gratis", abre("participar"))}
          {bt("q", "v5-s", "linear-gradient(135deg,#E07410,#F2A900)", "ayuda", "¿QUÉ ES DCUATES?", "", queEs)}
          {bt("c", "v5-s", "linear-gradient(135deg,#5B3FC0,#8B6FE8)", "carita", "Quiero conocer DCUATES", "", abre("conocer"))}
          {bt("a", "v5-s", "linear-gradient(135deg,#D6246E,#FF6FA3)", "corazon", "Causas y Beneficios", "", abre("causas"))}
          {bt("n", "v5-m", "linear-gradient(135deg,#0B6E66,#2BB3A3)", "tienda", "Ganar-Ganar", "Emprendimientos, alianzas y patrocinios", abre("negocios"))}
          {bt("s", "v5-m", "linear-gradient(135deg,#F2A900,#FFD24D)", "compartir", "¿QUÉ COMPARTIMOS / RECIBIMOS?", "Lo que hay, se recomienda y se recibe", compartir, true)}
          {bt("t", "v5-m", "linear-gradient(135deg,#B71C1C,#E53935)", "brujula", "TODO LO QUE HAY", "Índice general por áreas", todoHay)}
          <button type="button" className="v5-hoy" onClick={() => { registrar("v2_tarjeta", { k: "hoy" }); abrirVentanaEntrada("hoy"); }}>
            <Ico n="sol" c="#FFD24D" s={34} /><span><b>Hoy en DCUATES</b><small>Mira qué pasa hoy en tu comunidad</small></span><Ico n="flecha" c="#FFD24D" s={22} />
          </button>
        </div>
        <div className="v5-reg">
          <b>Registra aquí tu información</b>
          <div className="v2-reg-g">
            {[["OFREZCO", "regalo", "#0B6E66", reg3[0][5]], ["NECESITO", "ayuda", "#E8553F", reg3[1][5]], ["REGISTROS", "agenda", "#5B3FC0", reg3[2][5]]].map(([t, ic, col, f]) => (
              <button key={t} type="button" className="v3-rt" style={{ background: col }} onClick={f}><Ico n={ic} c="#fff" s={42} /><b>{t}</b></button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
  // v6 «Vitrina»: accesos redondos arriba, gran tarjeta de bienvenida con 3 pasos y tarjetas "de cristal".
  const hist = [
    ["alzada", "Participa", "linear-gradient(135deg,#E8553F,#FF9A6F)", abre("participar")],
    ["ayuda", "¿Qué es?", "linear-gradient(135deg,#E07410,#F2A900)", queEs],
    ["carita", "Conoce", "linear-gradient(135deg,#5B3FC0,#8B6FE8)", abre("conocer")],
    ["corazon", "Causas", "linear-gradient(135deg,#D6246E,#FF6FA3)", abre("causas")],
    ["tienda", "Ganar-Ganar", "linear-gradient(135deg,#0B6E66,#2BB3A3)", abre("negocios")],
    ["compartir", "Compartimos", "linear-gradient(135deg,#F2A900,#FFD24D)", compartir],
    ["regalo", "Ofrezco", "linear-gradient(135deg,#0B6E66,#2BB3A3)", reg3[0][5]],
    ["ayuda", "Necesito", "linear-gradient(135deg,#E8553F,#FF9A6F)", reg3[1][5]],
    ["agenda", "Registros", "linear-gradient(135deg,#5B3FC0,#8B6FE8)", reg3[2][5]]
  ];
  const tarjeta6 = (k, ic, t, sub, g, f, osc) => (
    <button key={k} type="button" className={"v6-c" + (osc ? " v6-osc" : "")} onClick={f}>
      <span className="v6-c-i" style={{ background: g }}><Ico n={ic} c={osc ? "#7a4b00" : "#fff"} s={40} /></span>
      <b>{t}</b><small>{sub}</small>
      <span className="v6-c-f" style={{ background: g }}><Ico n="flecha" c={osc ? "#7a4b00" : "#fff"} s={16} /></span>
    </button>
  );
  const vitrina = (
    <>
      <nav className="v6-st" aria-label="Accesos rápidos">
        {hist.map(([ic, t, g, f]) => (
          <button key={t} type="button" onClick={f}><span className="v6-ring" style={{ background: g }}><span className="v6-in"><Ico n={ic} c="#2b2b2b" s={32} /></span></span><small>{t}</small></button>
        ))}
      </nav>
      <button type="button" className="v6-feat" onClick={abre("participar")}>
        <span className="v6-feat-h"><Ico n="alzada" c="#fff" s={64} /><span><b>¿CÓMO PUEDO PARTICIPAR?</b><small>Empieza aquí: es fácil y gratis</small></span></span>
        <span className="v6-pasos"><span><i>1</i>Conoce</span><span><i>2</i>Elige tu puerta</span><span><i>3</i>Participa y gana</span></span>
        <span className="v6-feat-b">Empezar ›</span>
      </button>
      <section className="v6-g">
        {tarjeta6("q", "ayuda", "¿QUÉ ES DCUATES?", "Descubre quiénes somos", "linear-gradient(135deg,#E07410,#F2A900)", queEs)}
        {tarjeta6("c", "carita", "Quiero conocer DCUATES", "Todos ganamos", "linear-gradient(135deg,#5B3FC0,#8B6FE8)", abre("conocer"))}
        {tarjeta6("a", "corazon", "Causas y Beneficios", "Apoya y gana", "linear-gradient(135deg,#D6246E,#FF6FA3)", abre("causas"))}
        {tarjeta6("n", "tienda", "Ganar-Ganar", "Emprendimientos, alianzas y patrocinios", "linear-gradient(135deg,#0B6E66,#2BB3A3)", abre("negocios"))}
        {tarjeta6("s", "compartir", "¿QUÉ COMPARTIMOS / RECIBIMOS?", "Lo que hay, se recomienda y se recibe", "linear-gradient(135deg,#F2A900,#FFD24D)", compartir, true)}
        {tarjeta6("t", "brujula", "TODO LO QUE HAY", "Índice general por áreas", "linear-gradient(135deg,#B71C1C,#E53935)", todoHay)}
      </section>
      <button type="button" className="v6-hoy" onClick={() => { registrar("v2_tarjeta", { k: "hoy" }); abrirVentanaEntrada("hoy"); }}>
        <Ico n="sol" c="#B67A00" s={32} /><span><b>Hoy en DCUATES</b><small>Mira qué pasa hoy en tu comunidad</small></span><Ico n="flecha" c="#B67A00" s={22} />
      </button>
      <section className="v3-reg" aria-label="Registra aquí tu información">
        <div className="v2-reg-t"><span className="v2-reg-i" style={{ background: "#5B3FC0" }}><Ico n="mas" c="#fff" s={22} /></span><b>Registra aquí tu información</b></div>
        <div className="v2-reg-g">
          {[["OFREZCO", "regalo", "#0B6E66", reg3[0][5]], ["NECESITO", "ayuda", "#E8553F", reg3[1][5]], ["REGISTROS", "agenda", "#5B3FC0", reg3[2][5]]].map(([t, ic, col, f]) => (
            <button key={t} type="button" className="v3-rt" style={{ background: col }} onClick={f}><Ico n={ic} c="#fff" s={46} /><b>{t}</b></button>
          ))}
        </div>
      </section>
    </>
  );
  // v4 «Ruta»: recorrido guiado en cuatro pasos.
  const ruta = (
    <>
      <section className="v4-ruta" aria-label="Tu ruta en DCUATES">
        <h2>Tu ruta en DCUATES</h2>
        {[
          ["?", "¿Qué es DCUATES?", "Descubre quiénes somos", "naranja", "ayuda", queEs],
          ["1", "Conoce", "Quiénes somos y qué hay", "amarillo", "carita", abre("conocer")],
          ["2", "Participa", "Cómo puedes empezar hoy", "azul", "alzada", abre("participar")],
          ["3", "Apoya", "Causas y beneficios", "naranja", "corazon", abre("causas")],
          ["4", "Ganar-Ganar", "Emprendimientos, alianzas y patrocinios", "verde", "tienda", abre("negocios")]
        ].map(([n, t, sub, fam, ic, f]) => (
          <button key={n} type="button" className="v4-p" onClick={f}>
            <span className="v4-n" style={{ background: C[fam].i }}>{n}</span>
            <span className="v4-c" style={{ background: C[fam].f, borderColor: C[fam].b, boxShadow: "0 4px 0 " + C[fam].b }}>
              <Ico n={ic} c={C[fam].i} s={54} />
              <span className="v2-bt"><b>{t}</b><small style={{ color: C[fam].t }}>{sub}</small></span>
              <span className="v2-fl" style={{ background: C[fam].i }}><Ico n="flecha" c="#fff" s={20} /></span>
            </span>
          </button>
        ))}
      </section>
      <Ancho n="compartir" fam="verde" t="¿QUÉ COMPARTIMOS / RECIBIMOS?" sub="Lo que hay, se recomienda y se recibe" f={compartir} />
      <Ancho n="brujula" fam="rojo" t="TODO LO QUE HAY" sub="Índice general por áreas" f={todoHay} />
      {registra}
    </>
  );
  return (
    <div className="vi-root v2-root" onClickCapture={medirToque}>
      <style>{CSS_VI}</style>
      <style>{CSS}</style>
      {/* e91: menú de secciones (el mismo de las demás pantallas, en pequeño) + portada reducida + lema */}
      <nav className="v2-menu" aria-label="Secciones de DCUATES" data-testid="inicio-menu">
        <span className="v2-mn v2-mn-on" aria-current="page"><i style={{ background: "#17472d" }} aria-hidden="true">🏠</i><b>Inicio</b></span>
        {TABS.map((t) => (
          <button key={t.id} type="button" className="v2-mn" onClick={() => { registrar("menu_inicio", { id: t.id }); onIr(t.id); }} data-testid={"inicio-menu-" + t.id}>
            <i style={{ background: t.color }} aria-hidden="true">{t.emoji}</i><b>{t.label}</b>
          </button>
        ))}
      </nav>
      <HeroFade fotos={fotosHero} />
      <p className="v2-lema" data-testid="inicio-lema"><span className="v2-co" aria-hidden="true">💛</span><span>{texto("inicio_lema", "Apoyos y Beneficios Mutuos y Comunitarios que nos hacen MEJORES !!!")}</span><span className="v2-co" aria-hidden="true">💛</span></p>
      {variante === "7" ? (
        <>
          <CuatroBotones Ico={Ico} onAbre={(k) => setVen(k)} />
          <ProyectosInsignia onAbrirProyecto={entrada.onAbrirProyecto} todoHay={todoHay} />
        </>
      ) : variante === "3" ? solido : variante === "4" ? ruta : variante === "5" ? bento : variante === "6" ? vitrina : base}
      {variante !== "7" && <div style={{ padding: "0 12px" }}><BotonInstalar desde="inicio" /></div>}
      {variante !== "7" && <Atajos />}
      {variante !== "7" && <div id="vi-resultados" />}
      {variante === "2" && registra}
      <Actividades agenda={entrada.agenda} filasZona={entrada.filasZona} anuncios={anuncios} v7={variante === "7"} onAbrirProyecto={entrada.onAbrirProyecto} />
      <VidaDcuates v7={variante === "7"} onAbrirProyecto={entrada.onAbrirProyecto} />
      <GacetaBoton />
      <section className="v2-pg" aria-label="Tu página gratis" data-testid="inicio-tu-pagina">
        <button type="button" className="v2-pg-b" onClick={va(() => setVen("pagina"), "tu_pagina")}>
          <span className="v2-pg-e" aria-hidden="true">🏪</span>
          <span className="v2-pg-t"><b>TU PÁGINA GRATIS</b><small>Tu emprendimiento con página propia, WhatsApp, promos y Pase</small></span>
          <span aria-hidden="true">›</span>
        </button>
      </section>
      {variante === "7" && <><Atajos /><div id="vi-resultados" /></>}
      <section className="v2-club" aria-label="Club DCUATES">
        <style>{CSS_PASEEJ + CSS_PASECOMPLETO}</style>
        <span className="v2-sp s1" aria-hidden="true">✦</span><span className="v2-sp s2" aria-hidden="true">✦</span><span className="v2-sp s3" aria-hidden="true">✧</span><span className="v2-sp s4" aria-hidden="true">✦</span><span className="v2-sp s5" aria-hidden="true">✧</span>
        <div className="v2-club-g">
          <div className="v2-club-l">
            <div className="v2-club-t">
              <h2>CLUB DCUATES</h2>
              <em>Tu pase DCUATES te da BENEFICIOS ESPECIALES !</em>
            </div>
            <MisPuntos onPase={() => ev("dcuates:tarjeta")} onUnirse={abre("club")} />
            <div className="v2-fichas">
              <button type="button" onClick={abre("club-puntos")}><Ico n="estrella" c="#E06A12" s={26} /><span>Puntos</span><i>›</i></button>
              <button type="button" onClick={abre("club-premios")}><Ico n="premio" c="#2C8A2E" s={26} /><span>Premios</span><i>›</i></button>
              <button type="button" onClick={abre("club-benef")}><Ico n="llave" c="#2B5BD7" s={26} /><span>Beneficios especiales</span><i>›</i></button>
            </div>
          </div>
          <button type="button" className="v2-club-r" onClick={abre("club")} aria-label="Mira cómo es tu Pase DCUATES">
            <PaseCompleto id="vecino" quien="mujer" foto="/images/pase-ejemplo-mujer.jpg" nombre="Ana Pérez" num="VEC100A" pts={100} inclinar={-2} />
            <PaseCompleto id="voluntario" quien="hombre" foto="/images/pase-ejemplo-hombre.jpg" nombre="Luis Ramírez" num="VOL250B" pts={250} inclinar={2} />
          </button>
        </div>
        <button type="button" className="v2-unete" onClick={abre("club")}><span>ÚNETE AL CLUB !!!</span><i aria-hidden="true"><Ico n="flecha" c="#0A5A2C" s={34} /></i></button>
        <FraseClub />
      </section>

      <BloqueLado
        img="/images/inicio-llama.jpg"
        titulo="Conoce DCUATES y las oportunidades para SUMAR"
        texto="Somos una comunidad que teje confianza, suma voluntades y cosecha logros. Descubre qué es DCUATES, lo que te brinda y cómo puedes sumarte."
        botones={[["Qué es DCUATES", () => onIr("nosotros")], ["Lo que te brindamos", () => onIr("beneficios")], ["Nuestras causas", () => onIr("causas")], ["Apoyos para tu emprendimiento", () => onIr("negocios")], ["Cómo sumarte", () => onIr("cierre")]]}
      />

      <div className="vi-logros bc-root" style={{ "--tc": "#08743B" }}>
        <BandaImpacto logros={logros} cargando={cargando} tab={{ ...tabNosotros, banda: { titulo: "LO QUE HEMOS LOGRADO JUNTOS" } }} />
      </div>

      {variante === "7" && (
        <>
          {registra}
          {banda("t", "brujula", "TODO LO QUE HAY", "Índice general por áreas", "linear-gradient(120deg,#B71C1C,#E53935)", todoHay)}
        </>
      )}

      <section className="v2-bv" aria-label="Bienvenida y ayuda" data-testid="v2-bienvenida">
        <h2>👋 ¡BIENVENIDO(A) A DCUATES!</h2>
        <p>¿Quieres recordar cómo moverte por la página o tienes cualquier duda? Aquí estamos.</p>
        <button type="button" className="v2-bv-a" onClick={() => { registrar("v2_bienvenida"); abrirTour(); }} data-testid="v2-bv-tour">🧭 Ver la bienvenida otra vez</button>
        <button type="button" className="v2-bv-b" onClick={() => { registrar("v2_bv_necesitas"); window.dispatchEvent(new CustomEvent("dcuates:abrir-necesitas")); }}>❓ ¿Qué necesitas hoy?</button>
        <div className="v2-bv-d"><button type="button" onClick={() => { registrar("v2_bv_faq"); window.dispatchEvent(new CustomEvent("dcuates:abrir-legal", { detail: "faq" })); }} data-testid="v2-bv-faq">❓ Preguntas frecuentes</button><button type="button" onClick={() => { registrar("v2_bv_folio"); window.dispatchEvent(new CustomEvent("dcuates:consulta-folio")); }} data-testid="v2-bv-folio">🔎 Consulta tu folio</button></div>
        <a className="v2-bv-c" href={enlaceWhatsApp("¡Hola DCUATES! Tengo una duda…")} target="_blank" rel="noopener noreferrer" onClick={() => registrar("v2_bv_whatsapp")} data-testid="v2-bv-wa">💬 ¿Dudas? Escríbenos por WhatsApp</a>
              {variante === "7" && <div style={{ marginTop: 8 }}><BotonInstalar desde="inicio-pie" /></div>}
      </section>

      <Pie onSugerencias={onSugerencias} />

      {/* Anfitrión oculto: atiende las ventanas HOY y EXPLORA con los mismos datos de siempre. */}
      <div style={{ display: "none" }}><EntradaDcuates {...entrada} anfitrion /></div>

      {ven && ven.indexOf("v7-") === 0 && (
        <VentanaCamino ven={ven} setVen={(k) => { origen.current = String(k).indexOf("v7-") === 0 ? null : ven; setVen(k); }} onCerrar={cierra} onAbrirProyecto={entrada.onAbrirProyecto}
          acciones={{ queEs, beneficios: () => { cierra(); onIr("beneficios"); }, logros: () => { cierra(); abrirLogros(); }, nosotros: () => { cierra(); onIr("nosotros"); } }} />
      )}

      <Hoja abierta={ven === "participar"} onCerrar={cierra} titulo="¿Cómo puedo participar?" compartir={{ hash: "como-participar", texto: "Empieza aquí: es fácil y gratis" }}>
        <p className="v2-p">Elige por dónde empezar. Todo es gratis y puedes volver cuando quieras.</p>
        <Fila pal={PAL} n="ayuda" t="Cómo funciona" s="Te lo explicamos con ejemplos" fam="participar" f={() => { registrar("como_funciona"); setVen("como"); }} />
        <Fila pal={PAL} n="puerta" t="Elegir mi camino" s="Solicitar · Sumar · Compartir" fam="participar" f={va(elegirPuerta, "puertas")} />
        <Fila pal={PAL} n="brujula" t="Bienvenida y guía rápida" s="Recuerda cómo moverte por la página" fam="participar" f={va(abrirTour, "tour")} />
      </Hoja>

      <Hoja abierta={ven === "como"} onCerrar={volverDe} titulo="Cómo funciona DCUATES">
        <ComoFunciona onCerrar={volverDe} />
      </Hoja>

      <Hoja abierta={ven === "conocer"} onCerrar={cierra} titulo="Quiero conocer DCUATES" compartir={{ hash: "quiero-conocer", texto: "Todos ganamos" }}>
        <p className="v2-p">Todos ganamos: conoce la comunidad y entra a lo que más te interese.</p>
        <Fila pal={PAL} n="gente" t="Nosotros" s="Quiénes somos" fam="conocer" f={va(() => onIr("nosotros"), "nosotros")} />
        <Fila pal={PAL} n="brujula" t="Explora" s="Proyectos, juegos, servicios y más" fam="conocer" f={va(() => abrirVentanaEntrada("explora"), "explora")} />
        <Fila pal={PAL} n="agenda" t="Agenda" s="Eventos, avisos y convocatorias" fam="conocer" f={va(() => abrirPlus(), "agenda")} extra={{ n: "sol", t: "HOY", f: va(() => abrirVentanaEntrada("hoy"), "hoy") }} />
        <Fila pal={PAL} n="cohete" t="Súmate" s="Tu parte hace la diferencia" fam="conocer" f={va(() => onIr("cierre"), "sumate")} />
      </Hoja>

      <Hoja abierta={ven === "causas"} onCerrar={cierra} titulo="Causas y Beneficios" compartir={{ hash: "causas-y-beneficios", texto: "Apoya y gana" }}>
        <p className="v2-p">Apoya una causa y gana beneficios para ti y tu comunidad.</p>
        <Fila pal={PAL} n="corazon" t="Causas" s="Lo que nos une" fam="causas" f={va(() => onIr("causas"), "causas")} />
        <Fila pal={PAL} n="regalo" t="Beneficios" s="Lo que puedes obtener" fam="causas" f={va(() => onIr("beneficios"), "beneficios")} />
        <Fila pal={PAL} n="video" t="Ejemplo: Chuy" s="Mira una causa que sí se logró" fam="causas" f={va(() => irASeccion("chuy-video"), "chuy")} />
        <Fila pal={PAL} n="dar" t="Cómo apoyar causas" s="Dona o participa" fam="causas" f={va(() => irASeccion("donaciones"), "apoyar")} />
        <Fila pal={PAL} n="compartir" t="LO QUE COMPARTIMOS" s="Lo que hay y se recomienda" fam="causas" f={va(() => abrirTablon(""), "causas_compartimos")} />
        <Fila pal={PAL} n="regalo" t="LO QUE RECIBIMOS" s="Lo que puedes sumar a DCUATES" fam="causas" f={va(() => abrirRegistroPrevio("recibimos"), "causas_recibimos")} />
        <PaginaCuateCTA compacto />
        <PieSeccion desde="causas" onClub={() => setVen("club")} onInicio={irInicio} />
      </Hoja>

      <Hoja abierta={ven === "pagina"} onCerrar={cierra} titulo="Tu página gratis" compartir={{ hash: "tu-pagina", texto: "Tu página CUATE para tu emprendimiento" }}>
        <p className="v2-p">Una página con tu enlace propio (dcuates.com/n/tu-negocio), tu WhatsApp, tus promociones y tu Pase para los Cuates.</p>
        <PaginaCuateCTA abierto />
        <p className="v2-p"><b>Mira cómo se ve:</b></p>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("ejemplo-salud"), "pg_ej_salud")}>🩺 Ejemplo de Salud</button>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("ejemplo-alimentos-panaderia"), "pg_ej_alim")}>🍞 Ejemplo de Alimentos</button>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("ejemplo-tecnologia"), "pg_ej_tec")}>💻 Ejemplo de Tecnología</button>
        <button type="button" className="v2-ej-b v2-ej-b2" onClick={va(() => abrirDirectorio(), "pg_directorio")}>🔎 Ver todos los emprendimientos CUATE</button>
        <p className="v2-p"><b>Más puertas Ganar-Ganar:</b></p>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("dcuates-vendedores"), "pg_vendedores")}>💼 Vende por comisión</button>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("dcuates-ventas"), "pg_ventas")}>🛒 Ventas DCUATES</button>
        <button type="button" className="v2-ej-b" onClick={va(() => abrirNegocio("dcuates-express"), "pg_express")}>⚡ DCUATES Express</button>
      </Hoja>

      <Hoja abierta={ven === "negocios"} onCerrar={cierra} titulo="Emprendimientos, alianzas y patrocinios" compartir={{ hash: "ganar-ganar", texto: "Ganar-Ganar" }}>
        <p className="v2-p">Todos ganamos cuando los emprendimientos, aliados y patrocinadores suman.</p>
        <Fila pal={PAL} n="tienda" t="Emprendimientos CUATE" s="Directorio de Páginas CUATE" fam="negocios" f={va(() => abrirDirectorio(), "directorio")} />
        <Fila pal={PAL} n="estrella" t="TU ANUNCIO CUATE GRATIS (EXPRESS)" s="Rápido: título, texto y listo" fam="negocios" f={va(() => abrirRegistroPrevio("anuncio"), "gg_anuncio_express")} />
        <Fila pal={PAL} n="tienda" t="TU ANUNCIO GRATIS (DETALLADO)" s="Publicidad y mapa de negocios" fam="negocios" f={va(() => irASeccion("publicidad"), "gg_anuncio_detallado")} />
        <PaginaCuateCTA />
        <Fila pal={PAL} n="alianza" t="Vende por comisión" s="Página de vendedores DCUATES" fam="negocios" f={va(() => abrirNegocio("dcuates-vendedores"), "vendedores")} />
        <Fila pal={PAL} n="tienda" t="Ventas DCUATES" s="Lo que hay a la venta" fam="negocios" f={va(() => abrirNegocio("dcuates-ventas"), "ventas_dc")} />
        <Fila pal={PAL} n="estrella" t="DCUATES Express" s="Todo DCUATES en una sola página" fam="negocios" f={va(() => abrirNegocio("dcuates-express"), "express")} />
        <Fila pal={PAL} n="tienda" t="Emprendimientos" s="Que multiplican valor" fam="negocios" f={va(() => onIr("negocios"), "negocios")} />
        <Fila pal={PAL} n="estrella" t="Gratitud" s="Gracias, reconocimientos y muro" fam="negocios" f={va(() => onIr("gratitud"), "gratitud")} />
        <Fila pal={PAL} n="alianza" t="Alianzas" s="Zona de aliados" fam="negocios" f={va(() => ejecutar({ aliados: 1 }), "alianzas")} />
        <Fila pal={PAL} n="libro" t="Patrocinios" s="Cómo patrocinar" fam="negocios" f={va(() => irASeccion("patrocinadores"), "patrocinios")} />
        <PieSeccion desde="ganar-ganar" onClub={() => setVen("club")} onInicio={irInicio} />
      </Hoja>

      <Hoja abierta={ven === "club-puntos"} onCerrar={cierra} titulo="Puntos DCUATES" compartir={{ hash: "club-puntos", texto: "Suma puntos y cámbialos por premios" }}>
        <p className="v2-p">Cada vez que participas suma puntos, y los puntos se cambian por premios. <em>Ejemplos (los puntos reales los define la Tabla de puntos):</em></p>
        {PUNTOS_EJEMPLOS.map((x) => <div key={x.t} className="v2-ej"><span className="v2-ej-i">{x.ic}</span><span className="v2-ej-t"><b>{x.t}</b><small>{x.d}</small></span><span className="v2-ej-p">+{x.p}</span></div>)}
        <button type="button" className="v2-ej-b" onClick={va(() => ev("dcuates:tarjeta"), "ver_pase")}>💳 Ver mi Pase</button>
        <button type="button" className="v2-ej-b v2-ej-b2" onClick={() => setVen("club")}>Quiero unirme al Club</button>
      </Hoja>

      <Hoja abierta={ven === "club-premios"} onCerrar={cierra} titulo="Premios del Club" compartir={{ hash: "club-premios", texto: "Cambia tus puntos por premios" }}>
        <p className="v2-p">Con tus puntos eliges un premio. <em>Ejemplos de lo que puede haber (según disponibilidad):</em></p>
        {PREMIOS_EJEMPLOS.map((x) => <div key={x.t} className="v2-ej"><span className="v2-ej-i">{x.ic}</span><span className="v2-ej-t"><b>{x.t}</b><small>{x.d}</small></span><span className="v2-ej-p v2-ej-p2">{x.p} pts</span></div>)}
        <button type="button" className="v2-ej-b" onClick={va(() => ev("dcuates:tarjeta"), "canjear")}>🎁 Canjear con mi Pase</button>
        <button type="button" className="v2-ej-b v2-ej-b2" onClick={() => setVen("club")}>Quiero unirme al Club</button>
      </Hoja>

      <Hoja abierta={ven === "club-benef"} onCerrar={cierra} titulo="Beneficios especiales" compartir={{ hash: "club-beneficios", texto: "Beneficios especiales para Cuates" }}>
        <p className="v2-p">Tu Pase DCUATES te da acceso a esto y más. <em>Lo que puede incluir según tu modalidad:</em></p>
        {BENEFICIOS_EJEMPLOS.map((x) => <div key={x.t} className="v2-ej"><span className="v2-ej-i">{x.ic}</span><span className="v2-ej-t"><b>{x.t}</b><small>{x.d}</small></span></div>)}
        <button type="button" className="v2-ej-b" onClick={va(() => ev("dcuates:tarjeta"), "ver_pase")}>💳 Ver mi Pase</button>
        <button type="button" className="v2-ej-b v2-ej-b2" onClick={() => setVen("club")}>Quiero unirme al Club</button>
      </Hoja>

      <Hoja abierta={ven === "club"} onCerrar={() => { const o = origen.current; origen.current = null; if (o) setVen(o); else cierra(); }} titulo="Club DCUATES" compartir={{ hash: "club-dcuates", texto: "Tu pase DCUATES te da beneficios especiales" }}>
        <ClubTarjeta ejemplos />
        <RetoVisitas />
        <PaginaCuateCTA compacto />
      </Hoja>
    </div>
  );
}

const CSS = `
.v2-root{background:#FFFBEA;padding:8px 10px 10px;display:flex;flex-direction:column;gap:12px;border-radius:0}
.v2-root button{font-family:inherit}
.v2-i{flex:none;display:block}
.v2-menu{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 6px;margin:0 0 6px;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}
.v2-menu::-webkit-scrollbar{display:none}
.v2-mn{all:unset;box-sizing:border-box;flex:0 0 auto;display:flex;align-items:center;gap:5px;min-height:40px;padding:3px 10px 3px 4px;border-radius:999px;background:#f1f4f2;border:1.5px solid rgba(15,45,30,.1);cursor:pointer;font-family:inherit}
.v2-mn i{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:15px;color:#fff}
.v2-mn b{font-size:13px;font-weight:800;color:#14352a;white-space:nowrap}
.v2-mn-on{background:#17472d;border-color:#17472d}.v2-mn-on b{color:#fff}.v2-mn-on i{background:#fff!important}
.v2-mn:focus-visible{outline:3px solid #FFD54F;outline-offset:1px}
.v2-lema{margin:10px 4px 10px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;font-size:20px;line-height:1.22;font-weight:900;color:#0B6E78;letter-spacing:.1px}
.v2-lema>span:not(.v2-co){flex:1;min-width:0}
.v2-co{flex:none;font-size:26px;line-height:1;display:inline-block}
.v2-co{animation:v2lat 1.1s ease-in-out infinite}.v2-co:last-child{animation-delay:.55s}@keyframes v2lat{0%,100%{transform:scale(1)}45%{transform:scale(1.35)}}
.v2-hero{position:relative;height:124px;border-radius:20px;overflow:hidden;background:#14532d;flex:none}
.v2-hero-i{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%;transition:opacity 1.4s ease}
.v2-bigb{display:flex;align-items:center;gap:10px;width:100%;min-height:84px;padding:8px 10px;background:#fff;border:2px solid #d7e8bd;border-radius:18px;text-align:left;cursor:pointer;color:#0f3b22}
.v2-bigb:active,.v2-card:active,.v2-rb:active,.v2-club:active{transform:scale(.97)}
.v2-bi{flex:none;width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.v2-bt{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.1}
.v2-bt b{font-size:19px;font-weight:900;letter-spacing:.3px}
.v2-bt small{font-size:12.5px;font-weight:700;color:#6a4310;margin-top:2px}
.v2-fl{flex:none;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.v2-fl-c{position:absolute;top:6px;right:6px;width:28px;height:28px}
.v2-card{position:relative}
.v2-ci{display:flex;margin-top:6px}
.v2-fichas{display:flex;flex-direction:column;gap:6px}
.v2-fichas button{display:flex;align-items:center;gap:6px;min-height:44px;width:100%;background:#fff;border:2px solid #efe6c8;border-radius:12px;padding:4px 8px;font-size:12px;font-weight:900;color:#0A5C2E;text-align:left;cursor:pointer;box-shadow:0 2px 0 #d9b24a}
.v2-fichas button span{flex:1;min-width:0;line-height:1.1}.v2-fichas button i{font-style:normal;font-size:18px;color:#0A7A3C}
.v2-club-r{display:flex;flex-direction:column;border:0;background:transparent;padding:0;cursor:pointer;text-align:left}
.v2-ej{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #efe6c8;border-radius:14px;padding:8px 10px;margin-bottom:8px}
.v2-ej-i{flex:none;width:44px;height:44px;border-radius:50%;background:#FFF0A8;display:flex;align-items:center;justify-content:center;font-size:24px}
.v2-ej-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}.v2-ej-t b{font-size:15px;font-weight:900;color:#0A5C2E}.v2-ej-t small{font-size:12.5px;font-weight:700;color:#3b4f43}
.v2-ej-p{flex:none;background:#08743B;color:#fff;font-weight:900;font-size:14px;border-radius:14px;padding:4px 10px}.v2-ej-p2{background:#E06A12}
.v2-ej-b{display:block;width:100%;min-height:50px;border:0;border-radius:16px;background:#08743B;color:#fff;font-size:16px;font-weight:900;margin-top:6px;cursor:pointer}.v2-ej-b2{background:#FFD24D;color:#3b2a00}
.v2-aviso{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #cfe5b0;border-radius:18px;padding:10px}
.v2-aviso-i{flex:none;width:52px;height:52px;border-radius:50%;background:#E9F6D5;display:flex;align-items:center;justify-content:center}
.v2-aviso-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}.v2-aviso-t b{font-size:16px;font-weight:900}.v2-aviso-t small{font-size:12px;font-weight:700;color:#2f4d3f}
.v3-sol{display:flex;flex-direction:column;gap:7px}
.v3-b{position:relative;display:flex;align-items:center;gap:9px;width:100%;min-height:66px;padding:6px 10px;border:0;border-radius:18px;color:#fff;text-align:left;cursor:pointer;box-shadow:0 6px 14px rgba(18,53,91,.22);overflow:hidden}
.v3-b::after{content:"";position:absolute;right:-24px;top:-24px;width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,.14)}
.v3-b:active{transform:scale(.98)}
.v3-b-i{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center}
.v3-b-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.1;z-index:1}
.v3-b-t b{font-size:15.5px;font-weight:900;letter-spacing:.2px;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.v3-b-t small{font-size:11.5px;font-weight:700;margin-top:2px;opacity:.95}
.v3-b-f{flex:none;z-index:1;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center}
.v3-osc{color:#3b2a00}.v3-osc .v3-b-t b{text-shadow:none}.v3-osc .v3-b-i{background:rgba(255,255,255,.55)}.v3-osc .v3-b-i svg{stroke:#8a5a00}
.v3-reg{background:#fff;border:2px solid #dfe3ee;border-radius:20px;padding:10px 8px 12px}
.v3-rt{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:104px;justify-content:center;border:0;border-radius:18px;color:#fff;font-size:13.5px;font-weight:900;cursor:pointer;box-shadow:0 5px 10px rgba(0,0,0,.18)}
.v5-wrap{background:linear-gradient(160deg,#0F2547,#1D3F73);border-radius:26px;padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 8px 18px rgba(15,37,71,.35)}
.v5-wrap h2{margin:0 2px;font-size:19px;font-weight:900;color:#FFD24D;letter-spacing:.02em}
.v5-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.v5-t{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:4px;border:0;border-radius:20px;padding:12px;color:#fff;text-align:left;cursor:pointer;overflow:hidden;min-width:0}
.v5-t::after{content:"";position:absolute;right:-24px;top:-24px;width:90px;height:90px;border-radius:50%;background:rgba(255,255,255,.15)}
.v5-t svg{margin-bottom:auto}
.v5-t b{font-size:15px;font-weight:900;line-height:1.1;z-index:1;overflow-wrap:anywhere}.v5-t small{font-size:12px;font-weight:700;opacity:.95;line-height:1.2;z-index:1}
.v5-t:active{transform:scale(.97)}
.v5-big{grid-row:span 2;min-height:222px}.v5-big b{font-size:18px;overflow-wrap:normal}.v5-big small{font-size:13px}
.v5-s{min-height:106px}.v5-m{min-height:132px}
.v5-cta{margin-top:6px;background:#fff;color:#B13A22;font-weight:900;font-size:13px;border-radius:20px;padding:8px 14px;z-index:1}
.v5-osc{color:#3b2a00}
.v5-hoy{grid-column:span 2;display:flex;align-items:center;gap:10px;border:2px solid rgba(255,210,77,.55);background:rgba(255,255,255,.08);border-radius:18px;padding:10px 12px;color:#fff;text-align:left;cursor:pointer}
.v5-hoy span{flex:1;display:flex;flex-direction:column;line-height:1.15}.v5-hoy b{font-size:16px;font-weight:900}.v5-hoy small{font-size:12.5px;font-weight:700;opacity:.9}
.v5-reg{display:flex;flex-direction:column;gap:8px}.v5-reg>b{font-size:15px;font-weight:900;color:#fff}
.v6-st{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 6px;scrollbar-width:none}.v6-st::-webkit-scrollbar{display:none}
.v6-st button{flex:none;width:74px;display:flex;flex-direction:column;align-items:center;gap:4px;background:transparent;border:0;cursor:pointer;padding:0}
.v6-ring{width:68px;height:68px;border-radius:50%;padding:3px;display:flex;box-shadow:0 4px 10px rgba(0,0,0,.18)}.v6-in{flex:1;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center}
.v6-st small{font-size:12px;font-weight:900;color:#0f2d1e;line-height:1.1;text-align:center}
.v6-feat{display:flex;flex-direction:column;gap:10px;width:100%;border:0;border-radius:24px;padding:14px;background:linear-gradient(135deg,#E8553F,#FF9A6F 70%,#FFC38A);color:#fff;text-align:left;cursor:pointer;box-shadow:0 8px 18px rgba(232,85,63,.35);position:relative;overflow:hidden}
.v6-feat::after{content:"";position:absolute;right:-40px;bottom:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.16)}
.v6-feat-h{display:flex;align-items:center;gap:12px}.v6-feat-h span{display:flex;flex-direction:column;line-height:1.1}.v6-feat-h b{font-size:20px;font-weight:900}.v6-feat-h small{font-size:13.5px;font-weight:700;margin-top:3px}
.v6-pasos{display:flex;gap:6px;z-index:1}.v6-pasos span{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;background:rgba(255,255,255,.22);border-radius:14px;padding:6px 4px;font-size:12px;font-weight:900;text-align:center;line-height:1.1}
.v6-pasos i{font-style:normal;width:24px;height:24px;border-radius:50%;background:#fff;color:#C2402A;display:flex;align-items:center;justify-content:center;font-size:14px}
.v6-feat-b{align-self:flex-start;background:#fff;color:#B13A22;border-radius:22px;padding:9px 18px;font-weight:900;font-size:14px;z-index:1}
.v6-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.v6-c{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:164px;padding:12px;border:2px solid rgba(255,255,255,.9);border-radius:22px;background:linear-gradient(160deg,#fff,#f4f1e6);box-shadow:0 8px 16px rgba(0,0,0,.12);text-align:left;cursor:pointer;color:#0f2d1e;min-width:0}
.v6-c-i{width:62px;height:62px;border-radius:20px;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 10px rgba(0,0,0,.2);margin-bottom:4px}
.v6-c b{font-size:16px;font-weight:900;line-height:1.1;overflow-wrap:anywhere}.v6-c small{font-size:12.5px;font-weight:700;color:#3b4f43;line-height:1.2}
.v6-c-f{position:absolute;right:10px;bottom:10px;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.v6-c:active{transform:scale(.97)}
.v6-hoy{display:flex;align-items:center;gap:10px;width:100%;border:2px solid #F2D26B;background:#FFF7D6;border-radius:18px;padding:10px 12px;text-align:left;cursor:pointer;color:#3b2a00}
.v6-hoy span{flex:1;display:flex;flex-direction:column;line-height:1.15}.v6-hoy b{font-size:16px;font-weight:900}.v6-hoy small{font-size:12.5px;font-weight:700}
.v4-ruta{display:flex;flex-direction:column;gap:10px;position:relative}
.v4-ruta h2{margin:0 2px;font-size:20px;font-weight:900;color:#08743B}
.v4-p{display:flex;align-items:center;gap:8px;width:100%;padding:0;border:0;background:transparent;text-align:left;cursor:pointer;position:relative}
.v4-n{flex:none;width:34px;height:34px;border-radius:50%;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.35);font-size:18px;font-weight:900;display:flex;align-items:center;justify-content:center;z-index:1}
.v4-p:not(:last-child)::before{content:"";position:absolute;left:16px;top:34px;bottom:-14px;width:3px;background:#d7e8bd}
.v4-c{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:76px;padding:8px 10px;border:2px solid;border-radius:18px;color:#0f3b22}
.v2-ver{flex:none;background:#08743B;color:#fff;font-weight:900;font-size:13.5px;border-radius:22px;min-height:44px;padding:0 12px;display:flex;align-items:center}
.v2-tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.v2-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;min-height:172px;padding:10px 6px;border:2px solid;border-radius:18px;cursor:pointer;color:#0f3b22;min-width:0}
.v2-card b{font-size:14.5px;font-weight:900;line-height:1.1;overflow-wrap:anywhere}
.v2-card small{font-size:12px;font-weight:800;line-height:1.2}
.v2-go{margin-top:auto;width:30px;height:30px;border-radius:50%;background:#08743B;display:flex;align-items:center;justify-content:center}
.v2-reg{background:#fff;border:2px solid #efe6c8;border-radius:18px;padding:8px 8px 10px}
.v2-reg-t{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.v2-reg-t b{font-size:16.5px;font-weight:900}
.v2-reg-i{width:36px;height:36px;border-radius:50%;background:#08743B;display:flex;align-items:center;justify-content:center;flex:none}
.v2-reg-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.v2-rb{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-height:116px;padding:10px 6px;border:2px solid;border-radius:16px;cursor:pointer;color:#0f3b22;min-width:0}
.v2-rb b{font-size:14px;font-weight:900;letter-spacing:.3px}
.v2-rb small{font-size:11.5px;font-weight:700;line-height:1.15}
.v2-pg{margin:10px 0 0}.v2-pg-b{display:flex;align-items:center;gap:10px;width:100%;min-height:64px;padding:10px 14px;border:0;border-radius:20px;background:linear-gradient(135deg,#D9600C,#E8800F);color:#fff;font:inherit;text-align:left;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.18)}
.v2-pg-e{font-size:30px}.v2-pg-t{flex:1;display:flex;flex-direction:column;gap:2px}.v2-pg-t b{font-size:18px;font-weight:900;letter-spacing:.02em}.v2-pg-t small{font-size:12.5px;font-weight:700;line-height:1.3}
.v2-club{position:relative;display:block;width:100%;padding:12px;border-radius:22px;background:linear-gradient(135deg,#FFD24D 0%,#F7B500 55%,#E89B00 100%);border:2px solid #C98200;text-align:left;flex:none;color:#0B3D2E;box-shadow:0 5px 0 #B87400}
.v2-club-g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:8px;align-items:center}
.v2-club-l{display:flex;flex-direction:column;gap:10px;min-width:0}

.v2-club-r .pc+.pc{margin-top:-18px;margin-left:12px;width:calc(100% - 12px)}
.v2-club-r .pc:first-child{width:calc(100% - 12px)}
.v2-club-t{display:flex;flex-direction:column;gap:3px}
.v2-pases2{display:flex;flex-direction:column;gap:8px}
.v2-fichas2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.v2-fichas2 span{display:flex;align-items:center;justify-content:center;gap:4px;background:#fff;border:2px solid #efe6c8;border-radius:12px;padding:5px 2px;font-size:11.5px;font-weight:900;color:#0f3b22}
.v2-club-m{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.5fr);gap:8px;align-items:center}
.v2-pases{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.v2-club-t h2{margin:0;font-size:22px;font-weight:900;line-height:1;color:#0A7A3C;text-shadow:0 1px 0 rgba(255,255,255,.55)}
.v2-club-t em{font-style:normal;display:block;margin-top:5px;font-size:14px;font-weight:900;color:#12355B;line-height:1.2}
/* e78 — Club: movimiento, MIS PUNTOS y botón ÚNETE; palpitar en secuencia en la v3 */
.v2-club{overflow:hidden}
.v2-club-l,.v2-club-r{position:relative;z-index:1}
.v2-sp{position:absolute;z-index:0;color:#fff;font-size:20px;opacity:0;pointer-events:none;text-shadow:0 0 8px rgba(255,255,255,.9);animation:v2tw 4.5s ease-in-out infinite}
.v2-sp.s1{left:6%;top:10%;animation-delay:0s}.v2-sp.s2{right:8%;top:6%;animation-delay:1.1s;font-size:26px}.v2-sp.s3{left:44%;top:42%;animation-delay:2.2s}.v2-sp.s4{right:6%;bottom:22%;animation-delay:3.1s;font-size:16px}.v2-sp.s5{left:4%;bottom:26%;animation-delay:1.7s;font-size:24px}
@keyframes v2tw{0%,100%{opacity:0;transform:scale(.5) rotate(0)}45%{opacity:.95;transform:scale(1.15) rotate(20deg)}70%{opacity:0;transform:scale(.7) rotate(40deg)}}
.v2-club-r .pc:first-child{animation:v2fl 4.2s ease-in-out infinite}
.v2-club-r .pc+.pc{animation:v2fl 4.2s ease-in-out infinite;animation-delay:-2.1s}
@keyframes v2fl{0%,100%{translate:0 0}50%{translate:0 -6px}}
.v2-mp{display:grid;grid-template-columns:auto 1fr;grid-template-areas:"e t" "f f";gap:2px 8px;align-items:center;width:100%;padding:7px 9px;border:2px solid #fff;border-radius:14px;background:rgba(255,255,255,.92);text-align:left;cursor:pointer;color:#0f2d1e;font:inherit;box-shadow:0 3px 0 #C98200}
.v2-mp:active{transform:translateY(2px);box-shadow:none}
.v2-mp-e{grid-area:e;font-size:26px;line-height:1;color:#E89B00;animation:v2tw2 2.6s ease-in-out infinite}
@keyframes v2tw2{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.2) rotate(12deg)}}
.v2-mp-t{grid-area:t;display:flex;align-items:baseline;justify-content:space-between;gap:6px;min-width:0}
.v2-mp-t small{font-size:11px;font-weight:900;letter-spacing:.3px;color:#12355B;white-space:nowrap}
.v2-mp-t{flex-wrap:wrap}.v2-mp-n3{font-size:21px!important}.v2-mp-n4{font-size:17px!important}.v2-mp-t b{max-width:100%;font-variant-numeric:tabular-nums;font-size:26px;font-weight:900;line-height:1;color:#0A7A3C}
.v2-mp-f{grid-area:f;font-size:12.5px;font-weight:800;line-height:1.2;color:#7a3b00}
.v2-unete{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:62px;margin:12px 0 0;padding:6px 14px;border:2px solid #fff;border-radius:18px;background:linear-gradient(120deg,#0A7A3C,#12A057);color:#fff;font:inherit;cursor:pointer;box-shadow:0 5px 0 #06592B;z-index:1}
.v2-unete span{font-size:22px;font-weight:900;letter-spacing:.4px;text-shadow:0 2px 2px rgba(0,0,0,.3)}
.v2-unete i{flex:none;width:46px;height:46px;border-radius:50%;background:#FFD24D;display:flex;align-items:center;justify-content:center;animation:v2nudge 1.6s ease-in-out infinite}
.v2-unete:active{transform:translateY(3px);box-shadow:0 2px 0 #06592B}
.v2-unete::after{content:"";position:absolute;top:0;bottom:0;width:38%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);animation:v2sh 3.8s ease-in-out infinite}
@keyframes v2sh{0%,55%{left:-60%}100%{left:130%}}
@keyframes v2nudge{0%,100%{translate:0 0}50%{translate:5px 0}}
.v2-frase{position:relative;z-index:1;margin:9px 4px 2px;text-align:center;font-size:15px;font-weight:900;line-height:1.25;color:#12355B;animation:v2fr .6s ease-out}
@keyframes v2fr{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.v3-b-i,.v3-rt svg{animation:v3p 10.8s ease-in-out infinite}
.v3-sol .v3-b:nth-child(1) .v3-b-i{animation-delay:0s}.v3-sol .v3-b:nth-child(2) .v3-b-i{animation-delay:1.2s}.v3-sol .v3-b:nth-child(3) .v3-b-i{animation-delay:2.4s}.v3-sol .v3-b:nth-child(4) .v3-b-i{animation-delay:3.6s}.v3-sol .v3-b:nth-child(5) .v3-b-i{animation-delay:4.8s}.v3-sol .v3-b:nth-child(6) .v3-b-i{animation-delay:6s}
.v2-reg-g .v3-rt:nth-child(1) svg{animation-delay:7.2s}.v2-reg-g .v3-rt:nth-child(2) svg{animation-delay:8.4s}.v2-reg-g .v3-rt:nth-child(3) svg{animation-delay:9.6s}
@keyframes v3p{0%{scale:1}5%{scale:1.18}10%{scale:1}100%{scale:1}}
.v2-club-b{align-self:flex-start}
.v2-act{background:#fff;border:2px solid #efe6c8;border-radius:18px;padding:10px 6px}
.v2-act-h{display:flex;align-items:center;gap:8px;margin:0 2px 8px}
.v2-act-h h2{flex:1;min-width:0;margin:0;font-size:20px;font-weight:900;line-height:1.05;color:#08743B}
.v2-tabs7{display:flex!important;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.v2-tabs7::-webkit-scrollbar{display:none}.v2-tabs7 .v2-tab{flex:none;padding:0 13px;font-size:12px}
.v2-tabs{display:grid;grid-template-columns:1fr 1fr 1fr 1.45fr;gap:5px;margin-bottom:8px}
.v2-tab{min-height:40px;border:0;border-radius:20px;color:#0f3b22;font-size:11px;font-weight:900;cursor:pointer;padding:0 1px;white-space:nowrap}
.v2-tab.on{background:#08743B;color:#fff}
.v2-bus{margin:0 0 8px}.v2-bus-q{width:100%;box-sizing:border-box;min-height:46px;border:2px solid #08743B;border-radius:12px;padding:6px 12px;font:inherit;font-size:16px;font-weight:700;margin:0 0 6px;background:#fff}.v2-bus-t{display:inline-block;width:fit-content;font-size:11.5px;font-weight:900;color:#fff;background:#08743B;border-radius:10px;padding:2px 8px}
.v2-guard{margin:0 0 8px}.v2-guard ul{list-style:none;margin:6px 0 0;padding:0}.v2-guard li{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;margin:0 0 6px;border:2px solid #cfe5d6;border-radius:12px;background:#fff;font-size:14px;font-weight:700;color:#0f2d1e}.v2-guard-n{display:block!important;font-size:12.5px;font-weight:700;color:#5b6b62;border:0!important;background:transparent!important}.v2-cal[aria-pressed="true"]{background:#dff3e6;border-color:#0e7c4f}
.v2-calw{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px 50px}.v2-cal{display:block;min-height:44px;padding:0 12px;border:2px solid #cfe5d6;border-radius:12px;background:#f1faf4;color:#0f2d1e;font:inherit;font-size:13px;font-weight:900;cursor:pointer}
.v2-it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;background:#fff;border:0;border-top:1.5px solid #efe6c8;padding:8px 2px;cursor:pointer;color:#0f3b22}
.v2-it-i{flex:none;width:92px;height:76px;border-radius:12px;background:#E9F6D5;display:flex;align-items:center;justify-content:center;overflow:hidden}
.v2-it-i{position:relative}.v2-it-i img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.v2-it-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.v2-it-t b{font-size:15.5px;font-weight:900;line-height:1.15}
.v2-it-t em{font-style:normal;font-size:11px;font-weight:700;color:#6b7c70}
.v2-it-t span{font-size:12.5px;font-weight:700;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.v2-bv{background:#E9F6D5;border:2px solid #08743B;border-radius:18px;padding:14px 12px;margin:14px 0 10px;text-align:center}.v2-bv h2{margin:0 0 4px;font-size:19px;font-weight:900;color:#0A5A2C}.v2-bv p{margin:0 0 10px;font-size:14.5px;font-weight:700;color:#1f2a37}.v2-bv button,.v2-bv a{display:block;width:100%;box-sizing:border-box;min-height:48px;line-height:48px;border:0;border-radius:14px;margin-top:8px;font:inherit;font-size:15.5px;font-weight:900;text-decoration:none;cursor:pointer;padding:0 8px}.v2-bv-a{background:#08743B;color:#fff}.v2-bv-b{background:#facc15;color:#0f2d1e}.v2-bv-c{background:#1B7F3B;color:#fff}.v2-bv-d{display:flex;gap:8px}.v2-bv-d button{background:#fff;color:#0A5A2C;border:2px solid #08743B;font-size:14px;line-height:1.15;padding:6px 4px}.v2-pie{background:#E9F6D5;border-radius:18px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;margin-bottom:0}
.v2-pie-l{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px 10px}.v2-pie-l img{border-radius:50%}
.v2-pie-l b{font-size:16px;font-weight:900;color:#08743B}
.v2-pie-n{display:flex;flex-wrap:wrap;gap:2px 14px;justify-content:center}
.v2-pie-n button{min-height:44px;border:0;background:transparent;font-size:14.5px;font-weight:900;color:#0a2a18;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer;padding:0 2px}
.v2-pie p{margin:0;font-size:14px;font-weight:900;color:#0a2a18}
.v2-p{margin:2px 2px 10px;font-size:14.5px;font-weight:700;color:#2f4d3f;line-height:1.35}
.v2-fila{display:flex;gap:8px;align-items:stretch;margin-bottom:8px}
.v2-fb{flex:1;min-width:0;display:flex;align-items:center;gap:10px;min-height:64px;padding:8px 12px;border:2px solid;border-radius:16px;text-align:left;cursor:pointer;color:#0f3b22}
.v2-fi{flex:none;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.v2-ft{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}
.v2-ft b{font-size:16.5px;font-weight:900}
.v2-ft small{font-size:13px;font-weight:700}
.v2-fx{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:64px;border:2px solid;border-radius:16px;font-size:13px;font-weight:900;cursor:pointer}
.v2-root .vi-logros{margin:0}
.v2-act-cat{display:flex;gap:8px;margin-top:10px}.v2-act-cat button{flex:1;min-height:52px;border:0;border-radius:14px;color:#fff;font:inherit;font-size:14px;font-weight:900;cursor:pointer}.v2-ac1{background:#5b4bb5}.v2-ac2{background:#0B6E66}
.v2-sello{margin:10px 0 0;text-align:center;font-size:12px;font-weight:800;color:#0a2a18}
@media (prefers-reduced-motion:reduce){.v2-hero-i{transition:none}}
`;

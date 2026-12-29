import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { BotonCerrar } from "./legal.jsx";
import BotonCompartir from "../BotonCompartir.jsx";
import { IframeVideo } from "./media.jsx";
import { MOSTRAR_EJEMPLOS } from "../datos/config.js";
import { LOGROS_ITEMS, LOGROS_FIJOS, TICKER_ETIQUETAS, TICKER_FRASES } from "../datos/cintas.js";
import { cargarCintillo } from "../utilidades/hojaPublica.js";
import { detectarVideo, enlaceWhatsApp, esPDF, paresBaserow, urlDesdeCeldaBaserow, useCarruselAutomatico, useFilasEnlaces } from "../utilidades/baserow.js";

const TICKER_EJEMPLO = [
  { tipo: "negocio", nombre: "Taquería El Sol — 20% en tu primera visita", img: "/images/ticker-negocio-1.png", enlace: enlaceWhatsApp("¡Hola! Vi la promoción de Taquería El Sol en DCUATES.") },
  { tipo: "mascota", nombre: "Firulais — en búsqueda por la colonia centro", img: "/images/ticker-mascota-1.png", enlace: "#ecatepets" },
  { tipo: "aviso", texto: "🎉 Bazar comunitario este sábado en la plaza principal, 10am–4pm" },
  { tipo: "momento", nombre: "Entrega de libros de la Bibliobici, agosto 2026", img: "/images/ticker-momento-1.png", enlace: "#libros" },
  { tipo: "negocio", nombre: "Estética Lupita — corte + peinado con descuento", img: "/images/ticker-negocio-2.png", enlace: enlaceWhatsApp("¡Hola! Vi la promoción de Estética Lupita en DCUATES.") },
  { tipo: "mascota", nombre: "Michi — en adopción, ya vacunada y esterilizada", img: "/images/ticker-mascota-2.png", enlace: "#ecatepets" },
  { tipo: "aviso", texto: "📚 Nueva alianza con la papelería de la comunidad: 10% para vecinos DCUATES" },
  { tipo: "momento", nombre: "Taller de bienestar comunitario, julio 2026", img: "/images/ticker-momento-2.png", enlace: "#bienestar" }
];
export const TICKER_ITEMS = MOSTRAR_EJEMPLOS ? TICKER_EJEMPLO : [];

// =========================================================================
// 5. SUBCOMPONENTE: BARRA TICKER INFERIOR (negocios / mascotas / avisos / momentos)
// =========================================================================
// Una sola fila del ticker — recibe el arreglo de items a mostrar y su
// propio índice (así el mismo componente sirve tanto para el ticker
// superior de frases, como para el/los ticker(s) inferior(es) de negocios).
export function FilaTicker({ items, index, onClose, mostrarCerrar }) {
  const item = items[index];
  const etiqueta = TICKER_ETIQUETAS[item.tipo];
  const esExterno = item.enlace && item.enlace.startsWith("http");

  return (
    <div className="mx-auto max-w-6xl flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-1.5">

      <span className="hidden sm:flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-300 shrink-0 border-r border-emerald-700/50 pr-3">
        <span>{etiqueta.emoji}</span> {etiqueta.label}
      </span>

      <a
        key={index}
        href={item.enlace || "#"}
        target={esExterno ? "_blank" : undefined}
        rel={esExterno ? "noopener noreferrer" : undefined}
        className="flex-1 flex items-center gap-3 text-white overflow-hidden min-w-0"
      >
        <span className="sm:hidden text-lg shrink-0">{etiqueta.emoji}</span>
        {item.img && (
          <img
            src={item.img}
            alt=""
            loading="lazy"
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg object-cover shrink-0 border border-white/20"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        )}
        <span className="text-xs sm:text-sm font-bold truncate">
          {item.texto || item.nombre}
        </span>
      </a>

      <div className="hidden sm:flex items-center gap-1 shrink-0">
        {items.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${i === index ? "bg-emerald-300" : "bg-emerald-700/60"}`}
          />
        ))}
      </div>

      {mostrarCerrar && (
        <button
          onClick={onClose}
          className="text-white/50 hover:text-white text-xl leading-none shrink-0 pl-1"
          title="Cerrar barra"
        >
          ×
        </button>
      )}
    </div>
  );
}

// BARRA DE NOVEDADES (e66): fusiona los LOGROS (antes debajo del encabezado) con los ANUNCIOS (antes en el cintillo inferior).
// Va ARRIBA de todo, a dos renglones y con letra pequeña. Se alternan: logro, anuncio, logro, anuncio…
// Los textos siguen saliendo de lo mismo: Baserow (NOMBRE LOGROS / NOMBRE TICKER) o src/datos/cintas.js.
export function BarraNovedades({ fija = false }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const filasEnlaces = useFilasEnlaces();
  // e130: la hoja de Google (pestaña «Cintillo») manda; si está vacía, se usa Baserow y, si tampoco, los ejemplos.
  const [hoja, setHoja] = useState([]);
  useEffect(() => { let vivo = true; cargarCintillo().then((x) => { if (vivo && Array.isArray(x)) setHoja(x); }).catch(() => {}); return () => { vivo = false; }; }, []);
  // e145: la barra general muestra las filas sin «Dónde» o con «Todas»/«Inicio»; las que son solo de una ventana (Negocios, Registros…) no salen aquí
  const hojaG = hoja.filter((x) => !Array.isArray(x.d) || x.d.length === 0 || x.d.includes("todas") || x.d.includes("inicio") || x.d.includes("general"));
  const hojaLogros = hojaG.filter((x) => x.tipo === "logro");
  const hojaAnuncios = hojaG.filter((x) => x.tipo !== "logro");
  const logrosBaserow = paresBaserow(filasEnlaces, "NOMBRE LOGROS", "ENLACE LOGROS", 20);
  const logrosBase = hojaLogros.length > 0 ? hojaLogros : logrosBaserow.length > 0 ? logrosBaserow : LOGROS_ITEMS;
  const logros = [...logrosBase, ...LOGROS_FIJOS].map((l) => ({ ico: l.emoji || "🏆", texto: l.texto || l.nombre, enlace: l.enlace }));
  const tickerBaserow = paresBaserow(filasEnlaces, "NOMBRE TICKER", "ENLACE TICKER", 20).map((t) => ({ tipo: "aviso", texto: t.nombre, enlace: t.enlace }));
  const anunciosBase = hojaAnuncios.length > 0 ? hojaAnuncios.map((x) => ({ tipo: "aviso", emoji: x.emoji, texto: x.texto, enlace: x.enlace })) : tickerBaserow.length > 0 ? tickerBaserow : TICKER_ITEMS;
  const anuncios = anunciosBase.map((t) => ({ ico: t.emoji || (TICKER_ETIQUETAS[t.tipo] || TICKER_ETIQUETAS.aviso || {}).emoji || "📣", texto: t.texto || t.nombre, enlace: t.enlace }));
  const items = [];
  for (let i = 0; i < Math.max(logros.length, anuncios.length); i++) { if (logros[i]) items.push(logros[i]); if (anuncios[i]) items.push(anuncios[i]); }
  const item = items[index % Math.max(1, items.length)] || { ico: "", texto: "" };
  const largo = String(item.texto || "").length;
  // e130: cuando va fija (arriba del menú inferior) publica su alto real (--alto-ticker) para que los botones flotantes queden encima.
  const barraRef = useRef(null);
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    if (!fija) return undefined;
    if (!barraRef.current || !items.length) { raiz.style.setProperty("--alto-ticker", "0px"); return undefined; }
    const medir = () => raiz.style.setProperty("--alto-ticker", `${Math.round(barraRef.current.getBoundingClientRect().height)}px`);
    medir();
    let ro; if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(medir); ro.observe(barraRef.current); }
    window.addEventListener("resize", medir);
    return () => { ro?.disconnect(); window.removeEventListener("resize", medir); };
  }, [fija, items.length]);
  useEffect(() => {
    if (!items.length) return undefined;
    const t = Math.max(4200, largo * 70);
    const entra = setTimeout(() => setVisible(true), 60);
    const sale = setTimeout(() => setVisible(false), 60 + t);
    const sig = setTimeout(() => setIndex((i) => (i + 1) % items.length), 60 + t + 600);
    return () => { clearTimeout(entra); clearTimeout(sale); clearTimeout(sig); };
  }, [index, largo, items.length]);
  if (!items.length) return null;
  const esExterno = item.enlace && item.enlace.startsWith("http");
  return (
    <div ref={barraRef} className={fija ? "fixed inset-x-0 z-40 bg-[#0f2d1e] border-t-2 border-emerald-700/50 shadow-[0_-4px_12px_rgba(0,0,0,0.25)]" : "bg-[#0f2d1e] border-b-2 border-emerald-700/50"} style={fija ? { bottom: "var(--alto-nav, 0px)" } : undefined} data-testid="barra-novedades">
      <a
        href={item.enlace || "#"}
        target={esExterno ? "_blank" : undefined}
        rel={esExterno ? "noopener noreferrer" : undefined}
        className="mx-auto max-w-6xl flex items-center gap-2 px-3 sm:px-4 py-1.5"
      >
        <span aria-hidden="true" style={{ fontSize: 17, flex: "none" }}>{item.ico}</span>
        <span
          className="flex-1 min-w-0 font-bold text-white text-[12.5px] sm:text-[15px]"
          style={{ minHeight: "2.4em", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", opacity: visible ? 1 : 0, transition: "opacity .55s ease", lineHeight: 1.2 }}
        >
          {item.texto}
        </span>
      </a>
    </div>
  );
}

// Barra de Logros y Resultados — se coloca en el encabezado, debajo de la
// barra de frases motivacionales (TickerFrases). Casi el doble de alta que
// un renglón normal de ticker, para que los resultados/impacto de los
// proyectos (transparencia y utilidad del programa) resalten más. Antes
// esta información vivía como la "segunda fila" de la barra inferior fija
// (BarraTicker) — se movió aquí y se le cambió el contenido a logros.
export function BarraLogros() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);   // false = invisible (aparece con fundido)

  const filasEnlaces = useFilasEnlaces();
  const logrosBaserow = paresBaserow(filasEnlaces, "NOMBRE LOGROS", "ENLACE LOGROS", 20);
  const itemsLogros = [...(logrosBaserow.length > 0 ? logrosBaserow : LOGROS_ITEMS), ...LOGROS_FIJOS];

  // Cada mensaje APARECE con un fundido, se queda el tiempo que lleva leerlo y DESAPARECE;
  // luego entra el siguiente. (Con temporizadores: funciona igual con "reducir animaciones".)
  const item = itemsLogros[index % itemsLogros.length];
  const largo = String(item.texto || item.nombre || "").length;
  useEffect(() => {
    const entra = setTimeout(() => setVisible(true), 60);
    const sale = setTimeout(() => setVisible(false), 60 + Math.max(4200, largo * 70));
    const sig = setTimeout(() => setIndex((i) => (i + 1) % itemsLogros.length), 60 + Math.max(4200, largo * 70) + 600);
    return () => { clearTimeout(entra); clearTimeout(sale); clearTimeout(sig); };
  }, [index, largo, itemsLogros.length]);

  const esExterno = item.enlace && item.enlace.startsWith("http");

  return (
    <div className="bg-[#0f2d1e] border-b-2 border-emerald-700/50">
      <a
        href={item.enlace || "#"}
        target={esExterno ? "_blank" : undefined}
        rel={esExterno ? "noopener noreferrer" : undefined}
        className="mx-auto max-w-6xl flex items-center gap-3 sm:gap-4 px-3 sm:px-4 py-3 sm:py-4"
      >
        <span className="hidden sm:flex items-center gap-1.5 text-sm font-black uppercase tracking-wider text-amber-300 shrink-0 border-r border-emerald-700/50 pr-4">
          🏆 Logros DCUATES
        </span>
        <span
          className="text-[15px] sm:text-xl font-bold text-white flex-1 min-w-0 flex items-center"
          style={{ minHeight: "2.5em", opacity: visible ? 1 : 0, transition: "opacity .55s ease", lineHeight: 1.25 }}
        >
          {item.texto || item.nombre}
        </span>
        <div className="hidden sm:flex items-center gap-1 shrink-0">
          {itemsLogros.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-colors ${i === index ? "bg-amber-300" : "bg-emerald-700/60"}`}
            />
          ))}
        </div>
      </a>
    </div>
  );
}

// Ticker SUPERIOR — frases de solidaridad y llamados a sumarse. No es fijo
// (queda fijo junto con el encabezado, dentro del mismo contenedor "sticky"
// en el render principal): vive pegado debajo de él, visible siempre.
export function TickerFrases() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Frases desde Baserow (sin tocar código): crea en la tabla ENLACES 2
  // columnas de texto — "FRASE TICKER" y "ENLACE FRASE TICKER" — una fila
  // por frase. En cuanto haya al menos una fila con esas 2 columnas
  // llenas, sustituyen a las frases de ejemplo de abajo.
  const filasEnlaces = useFilasEnlaces();
  const frasesBaserow = paresBaserow(filasEnlaces, "FRASE TICKER", "ENLACE FRASE TICKER", 20).map((f) => ({
    tipo: "frase",
    texto: f.nombre,
    enlace: f.enlace
  }));
  const itemsFrases = frasesBaserow.length > 0 ? frasesBaserow : TICKER_FRASES;

  const cajaRef = useRef(null);
  const textoRef = useRef(null);
  const [m, setM] = useState({ cw: 0, tw: 0 });
  const VEL = 28; // px por segundo: lento (más lento que el ticker de anuncios de abajo)
  const siguiente = () => setIndex((i) => (i + 1) % itemsFrases.length);

  useLayoutEffect(() => {
    const c = cajaRef.current, t = textoRef.current;
    if (c && t) setM({ cw: c.clientWidth, tw: t.scrollWidth });
  }, [index, itemsFrases.length, visible]);

  const dur = m.cw ? (m.cw + m.tw) / VEL : 6;
  // La frase entra por la izquierda y avanza hacia la derecha; al salir pasa la siguiente.
  // El temporizador es el respaldo si el teléfono tiene las animaciones reducidas.
  useEffect(() => {
    if (!visible) return undefined;
    const id = setTimeout(siguiente, Math.max(6, dur) * 1000 + 400);
    return () => clearTimeout(id);
  }, [visible, index, dur, itemsFrases.length]);

  if (!visible) return null;

  const item = itemsFrases[index % itemsFrases.length];
  const esExterno = item.enlace && item.enlace.startsWith("http");
  const quieto = typeof document !== "undefined" && document.body.classList.contains("dc-quieto");

  return (
    <div className="bg-[#0f2d1e] border-b-2 border-emerald-700/50">
      <div className="mx-auto max-w-6xl flex items-center gap-2 sm:gap-4 px-3 sm:px-4 py-1.5">
        <span className="hidden sm:flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-300 shrink-0 border-r border-emerald-700/50 pr-3">
          <span>{TICKER_ETIQUETAS.frase.emoji}</span> {TICKER_ETIQUETAS.frase.label}
        </span>
        <span ref={cajaRef} className="flex-1 min-w-0 overflow-hidden whitespace-nowrap">
          <a
            ref={textoRef}
            key={index}
            href={item.enlace || "#"}
            target={esExterno ? "_blank" : undefined}
            rel={esExterno ? "noopener noreferrer" : undefined}
            className="inline-block text-xs sm:text-sm font-bold text-white"
            style={quieto ? undefined : { animation: `tf-der ${dur}s linear 1 forwards`, "--cw": m.cw + "px" }}
            onAnimationEnd={siguiente}
          >
            <span className="sm:hidden">{TICKER_ETIQUETAS.frase.emoji} </span>{item.texto || item.nombre}
          </a>
          <style>{"@keyframes tf-der{from{transform:translateX(-100%)}to{transform:translateX(var(--cw))}}"}</style>
        </span>
        <button onClick={() => setVisible(false)} className="text-white/50 hover:text-white text-xl leading-none shrink-0 pl-1" title="Cerrar barra">×</button>
      </div>
    </div>
  );
}

// Ticker INFERIOR fijo — anuncios de negocios, productos y servicios,
// mascotas y avisos comunitarios. Dos filas simultáneas que rotan de forma
// independiente (desfasadas a la mitad del arreglo) para mostrar el doble
// de contenido sin esperar tanto tiempo entre anuncios.
// Barra de patrocinadores/aliados — una tira ancha y deslizable de
// imágenes reducidas; al tocar una se amplía en una ventana flotante
// (mismo patrón que la barra de videos). Se alimenta de 3 columnas en la
// tabla ENLACES de Baserow: "PATROCINADORES" (Archivo/Adjunto — la
// imagen), "NOMBRE PATROCINADORES" (texto) y "ENLACE PATROCINADORES"
// (texto, opcional). Si "ENLACE PATROCINADORES" es una liga de YouTube, al
// tocar la miniatura se abre el video en grande (igual que en la barra de
// videos); si es cualquier otra liga (una web, un PDF, un documento), se
// abre en una pestaña nueva; si no hay ninguna liga, solo se amplía la
// imagen. No aparece nada en la página si todavía no hay ninguna fila con
// imagen en "PATROCINADORES".
export function BarraPatrocinadores() {
  const filasEnlaces = useFilasEnlaces();
  const [imagenEnGrande, setImagenEnGrande] = useState(null);
  const [videoEnGrande, setVideoEnGrande] = useState(null);
  const [pdfEnGrande, setPdfEnGrande] = useState(null);

  const items = filasEnlaces
    .map((f) => ({
      img: f && urlDesdeCeldaBaserow(f["PATROCINADORES"]),
      nombre: (f && f["NOMBRE PATROCINADORES"]) || "",
      enlace: (f && f["ENLACE PATROCINADORES"]) || ""
    }))
    .filter((it) => it.img)
    .slice(0, 20);

  const { scrollRef, onPointerDown } = useCarruselAutomatico(items.length);

  if (items.length === 0) return null;

  const alTocar = (item) => {
    const video = item.enlace ? detectarVideo(item.enlace) : null;
    if (video) {
      setVideoEnGrande(video);
    } else if (item.enlace && esPDF(item.enlace)) {
      setPdfEnGrande(item.enlace);
    } else if (item.enlace && item.enlace.startsWith("http")) {
      window.open(item.enlace, "_blank", "noopener,noreferrer");
    } else {
      setImagenEnGrande(item.img);
    }
  };

  return (
    <div className="bg-[#17472d] py-5 px-4 border-t-4 border-b-4 border-[#0f2d1e]">
      <div className="mx-auto max-w-6xl">
        <div className="relative">
          <p className="text-emerald-300 font-black uppercase text-lg sm:text-2xl tracking-wide text-center mb-3 px-12 leading-snug">
            Muchas gracias a nuestros Patrocinadores y Amigos por su valiosa confianza y apoyo ⭐⭐⭐⭐⭐
          </p>
          <span className="absolute top-0 right-0"><BotonCompartir hash="patrocinadores" titulo="Gracias a nuestros Patrocinadores y Amigos" texto="Muchas gracias a quienes confían y apoyan a DCUATES" variante="claro" /></span>
        </div>
        <div
          ref={scrollRef}
          onPointerDown={onPointerDown}
          className="flex items-center gap-3 overflow-x-auto pb-2 px-1 snap-x snap-mandatory"
        >
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => alTocar(item)}
              className="shrink-0 snap-start w-32 sm:w-40 group"
              title={item.nombre || "Ver más grande"}
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-[#e65100] transition-colors bg-black/20">
                <img
                  src={item.img}
                  alt={item.nombre}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
              {item.nombre && (
                <p className="text-white text-[10px] font-bold text-center mt-1 truncate">{item.nombre}</p>
              )}
            </button>
          ))}
        </div>
      </div>

      {imagenEnGrande && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setImagenEnGrande(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={imagenEnGrande} alt="" className="w-full h-auto rounded-2xl border-4 border-white/20 shadow-2xl" />
          
            <div className="mt-3 flex justify-end">
              <BotonCerrar claro onClick={() => setImagenEnGrande(null)} label="Cerrar imagen" />
            </div>
</div>
        </div>
      )}

      {videoEnGrande && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setVideoEnGrande(null)}
        >
          <div className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl aspect-video bg-black">
              <IframeVideo video={videoEnGrande} className="w-full h-full" />
            </div>
          
            <div className="mt-3 flex justify-end">
              <BotonCerrar claro onClick={() => setVideoEnGrande(null)} label="Cerrar video" />
            </div>
</div>
        </div>
      )}

      {pdfEnGrande && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setPdfEnGrande(null)}
        >
          <div className="relative w-full max-w-3xl h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex-1 min-h-0 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl bg-white">
              <iframe src={pdfEnGrande} title="Documento PDF" className="w-full h-full" />
            </div>
            <a
              href={pdfEnGrande}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-8 left-0 text-white text-xs font-bold underline underline-offset-2 hover:text-[#e65100]"
            >
              Abrir en pestaña nueva
            </a>
          
            <div className="mt-3 flex justify-end">
              <BotonCerrar claro onClick={() => setPdfEnGrande(null)} label="Cerrar documento" />
            </div>
</div>
        </div>
      )}
    </div>
  );
}

export function BarraTicker() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Anuncios desde Baserow (sin tocar código): crea en la tabla ENLACES 2
  // columnas de texto — "NOMBRE TICKER" y "ENLACE TICKER" — una fila por
  // anuncio. En cuanto haya al menos una fila con esas 2 columnas llenas,
  // sustituyen automáticamente a los anuncios de ejemplo de abajo.
  const filasEnlaces = useFilasEnlaces();
  const tickerBaserow = paresBaserow(filasEnlaces, "NOMBRE TICKER", "ENLACE TICKER", 20).map((t) => ({
    tipo: "aviso",
    texto: t.nombre,
    enlace: t.enlace
  }));
  const itemsTicker = tickerBaserow.length > 0 ? tickerBaserow : TICKER_ITEMS;

  useEffect(() => {
    if (!visible) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % Math.max(1, itemsTicker.length));
    }, 4500);
    return () => clearInterval(id);
  }, [visible, itemsTicker.length]);

  // Publica el alto real de esta barra (--alto-ticker) para que los botones
  // flotantes queden justo encima, sin importar el dispositivo.
  const barraRef = useRef(null);
  useLayoutEffect(() => {
    const raiz = document.documentElement;
    if (!visible || !barraRef.current) { raiz.style.setProperty("--alto-ticker", "0px"); return; }
    const medir = () => raiz.style.setProperty("--alto-ticker", `${Math.round(barraRef.current.getBoundingClientRect().height)}px`);
    medir();
    let ro;
    if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(medir); ro.observe(barraRef.current); }
    window.addEventListener("resize", medir);
    return () => { ro?.disconnect(); window.removeEventListener("resize", medir); };
  }, [visible, itemsTicker.length]);

  if (!visible || itemsTicker.length === 0) return null;

  return (
    <div ref={barraRef} style={{ bottom: "var(--alto-nav, 0px)" }} className="fixed inset-x-0 z-40 bg-[#17472d] border-t-2 border-emerald-700/50 shadow-[0_-4px_12px_rgba(0,0,0,0.25)]">
      <FilaTicker items={itemsTicker} index={index} onClose={() => setVisible(false)} mostrarCerrar={true} />
    </div>
  );
}

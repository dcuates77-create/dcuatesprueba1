// =========================================================================
// INICIO v7 (e135) — «4 puertas»: Conoce · Solicitar · Compartir · Sumar.
// Se prueba con ?v=7 (la portada por defecto NO cambia). ?v=3 regresa a la anterior.
// Piezas: CuatroBotones, TiraGaceta, ProyectosInsignia y VentanaCamino (las 4 ventanas, mismo formato).
// =========================================================================
import React, { useEffect, useRef, useState } from "react";
import { Hoja } from "./InicioNuevo.jsx";
import { abrirPuerta } from "./PuertasDcuates.jsx";
import { PUERTAS_BASE, PUERTAS_MAS, puertaPorId } from "./datos/puertas.js";
import { BOTONES_PORTADA } from "./datos/proyectos.js";
import { abrirRegistroPrevio } from "./RegistroPrevio.jsx";
import { registrar } from "./analitica.js";
import { useProyectosHoja } from "./utilidades/proyectosHoja.js";
import { useTextos, tx, lineas } from "./utilidades/seccionesHoja.js"; // e138: textos fijos editables desde «Textos INICIO»

const quieto = () => { try { return document.hidden || document.body.classList.contains("dc-quieto"); } catch (e) { return false; } };

// ---- Los 4 botones iguales ------------------------------------------------
export const CAMINOS = [
  { k: "v7-conoce", n: 1, t: "CONOCE DCUATES", s: "Qué es, cómo funciona y quiénes somos", verbo: "CONOCER", c: "#B85A00", ic: "carita" },
  { k: "v7-solicitar", n: 2, t: "¿QUÉ NECESITAS?", s: "¿Cómo te podríamos apoyar?", verbo: "SOLICITAR", c: "#C73E2A", ic: "ayuda" },
  { k: "v7-compartir", n: 3, t: "¿CÓMO TE GUSTARÍA COMPARTIR?", s: "¿Cómo podrías apoyar a quien lo necesite?", verbo: "COMPARTIR", c: "#0B6E66", ic: "regalo" },
  { k: "v7-sumar", n: 4, t: "¿CÓMO PODEMOS SUMAR?", s: "Multiplicamos talentos para generar apoyos y beneficios mutuos y comunitarios", verbo: "SUMAR", c: "#5B3FC0", ic: "alzada" }
];

export function CuatroBotones({ Ico, onAbre }) {
  useTextos();
  const btn = (c) => (
    <button key={c.k} type="button" className="n7-btn" style={{ background: c.c }} onClick={() => { registrar("v7_boton", { k: c.k }); onAbre(c.k); }}>
      <Ico n={c.ic} c="#fff" s={38} />
      <span className="n7-bt"><b>{tx(c.k + "_titulo", c.t)}</b><small>{tx(c.k + "_sub", c.s)}</small><i>{tx(c.k + "_verbo", c.verbo)}</i></span>
      <Ico n="flecha" c="#fff" s={22} />
    </button>
  );
  return (
    <section className="n7-cuatro" aria-label="Bienvenida y caminos" data-testid="v7-cuatro">
      <style>{CSS7}</style>
      <div className="n7-bienv">
        <h2>{lineas(tx("bienvenida_titulo", "BIENVENID@ A NUESTRA RED\nDCUATES"))}</h2>
        <p>{lineas(tx("bienvenida_texto", "Aquí encuentras lo que necesitas, lo que puedes dar\ny lo que podemos lograr juntos."))}</p>
      </div>
      {btn(CAMINOS[0])}
      <div className="n7-enc">
        <h2>{lineas(tx("participar_titulo", "DESCUBRE CÓMO PARTICIPAR"))}</h2>
        <p>{lineas(tx("participar_texto", "Descubre nuevas oportunidades de apoyo y desarrollo mutuo."))}</p>
      </div>
      {CAMINOS.slice(1).map(btn)}
    </section>
  );
}

// ---- Proyectos insignia: carrusel con formato Gaceta ----------------------
const imgDe = (modal) => { const b = BOTONES_PORTADA.find((x) => x.modal === modal); return b && b.img ? b.img : ""; };
const INSIGNIA = [
  { id: "libros", t: "LA BIBLIOBICI Y AMIGOS", s: "Libros que van y vienen por la comunidad: pide, dona o sé voluntario/a.", img: "/images/proy/libros.jpg", c: "#1B6F8A", accion: (f) => f.abrirProyecto("libros") },
  { id: "ecatepets", t: "ECATEPETS", s: "Bienestar animal: adopta, hogar temporal y casos de mascotas extraviadas.", img: "/images/proy/ecatepets.jpg", c: "#B4531A", accion: (f) => f.abrirProyecto("ecatepets") },
  { id: "anuncio", t: "TU ANUNCIO GRATIS", s: "Tu promoción, negocio o causa, sin costo y con condiciones claras.", img: "/images/og/anuncio.jpg", c: "#8A5A00", accion: (f) => f.abrirProyecto("anuncio") },
  { id: "asesorias", t: "ASESORÍAS GRATUITAS", s: "Orientación legal, de negocio, educativa y personal. Pide una o sé asesor/a.", img: "/images/proy/asesorias.jpg", c: "#1B6F8A", accion: (f) => f.abrirProyecto("asesorias") },
  { id: "bienestar", t: "CURSOS Y TALLERES", s: "Talleres, salud, deporte, cultura y recreación para la comunidad.", img: "/images/proy/cursos.jpg", c: "#0B6E66", accion: (f) => f.abrirProyecto("bienestar") },
  { id: "mas", t: "Y MÁS…", s: "Alianzas, bienestar, publicidad y todo lo demás.", img: "/images/proy/mas.jpg", c: "#12355B", accion: (f) => f.todoHay() }
];

export function ProyectosInsignia({ onAbrirProyecto, todoHay }) {
  const ref = useRef(null);
  const pausa = useRef(0);
  const [pos, setPos] = useState(0);
  const f = { abrirProyecto: (id) => onAbrirProyecto && onAbrirProyecto(id), todoHay };
  useTextos();
  const hojaP = useProyectosHoja(); // e136: título, subtítulo y portada se pueden cambiar desde la hoja («Proyectos DCUATES»)
  const LISTA = INSIGNIA.map((p0) => { const o = hojaP[p0.id]; return o ? { ...p0, t: o.titulo || p0.t, s: o.subtitulo || p0.s, img: o.imagen || p0.img } : p0; });
  const ancho = () => { const el = ref.current; const h = el && el.firstChild; return h ? h.offsetWidth + 10 : 272; };
  useEffect(() => {
    let ult = Date.now(); // e141: segundos entre tarjetas desde «Textos INICIO» (insignia_segundos, 2 a 30; de fábrica 5)
    const t = setInterval(() => {
      const n = Number(String(tx("insignia_segundos", "")).replace(",", ".")), ms = n >= 2 && n <= 30 ? n * 1000 : 5000;
      if (Date.now() - ult < ms) return;
      ult = Date.now();
      const el = ref.current;
      if (!el || quieto() || el.offsetParent === null || Date.now() < pausa.current) return;
      const w = ancho();
      const sig = Math.round(el.scrollLeft / w) + 1;
      el.scrollTo({ left: sig >= LISTA.length ? 0 : sig * w, behavior: "smooth" });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const parar = () => { pausa.current = Date.now() + 9000; };
  const alScroll = () => { const el = ref.current; if (el) setPos(Math.min(LISTA.length - 1, Math.round(el.scrollLeft / ancho()))); };
  return (
    <section className="n7-ins" aria-label="Proyectos insignia" data-testid="v7-insignia">
      <div className="n7-cab"><h3>{tx("insignia_titulo", "PROYECTOS INSIGNIA")}</h3></div>
      <div className="n7-carr" ref={ref} onTouchStart={parar} onPointerDown={parar} onWheel={parar} onScroll={alScroll}>
        {LISTA.map((p) => (
          <button key={p.id} type="button" className="n7-card" onClick={() => { registrar("v7_insignia", { id: p.id }); p.accion(f); }}>
            <span className="n7-img" style={{ background: p.img ? `center/cover url(${p.img}), ${p.c}` : p.c }}>{!p.img && <b>+</b>}</span>
            <span className="n7-tx"><b>{p.t}</b><small>{p.s}</small><em style={{ color: p.c }}>Entrar ›</em></span>
          </button>
        ))}
      </div>
      <div className="n7-pts" aria-hidden="true">{LISTA.map((p, k) => <i key={p.id} className={k === pos ? "on" : ""} />)}</div>
    </section>
  );
}

// ---- Las 4 ventanas (mismo formato) ---------------------------------------
const CORTO = { vecino: "Vecino/a", cliente: "Cliente", negocio: "Tengo un negocio", organizacion: "Organización solidaria", patrocinador: "Patrocinador o aliado", voluntario: "Voluntario o donador", discapacidad: "Discapacidad o cuidador/a", animales: "Amo a los animales", dificil: "Situación difícil o apoyar a quien la vive", joven: "Joven o estudiante", familia: "Familia", mayor: "Adulto mayor o cuidador/a", talento: "Talento o proyecto" };
const COMUNES = ["familia", "vecino", "joven", "mayor", "negocio", "voluntario", "talento"];
const TODOS = [...PUERTAS_BASE, "dificil", ...PUERTAS_MAS].filter((id, k, a) => a.indexOf(id) === k && puertaPorId(id));

const LINEA = {
  libros: "Préstamo gratuito de libros: pide uno o dona los que ya leíste.",
  asesorias: "Asesorías gratuitas: de negocio, legales, educativas y personales.",
  bienestar: "Talleres, salud, deporte, cultura y recreación para la comunidad.",
  ecatepets: "Adopta, hogar temporal y casos de mascotas extraviadas.",
  donaciones: "Apoyo voluntario: tu tiempo, tus recursos o tu talento.",
  "recomienda-evalua-gana": "Recomienda, evalúa y gana.",
  noticias: "Agenda y noticias de la comunidad.",
  "circulo-confianza": "Una red vecina que se cuida.",
  "alianzas-tarjeta": "Alianzas solidarias entre personas, colectivos y negocios.",
  bazares: "Bazares y mercados de la comunidad.",
  "ventas-con-causa": "Compra y vende apoyando una causa."
};

const VENT = {
  "v7-conoce": {
    t: "¿QUÉ ES DCUATES?", sub: "Conoce nuestra visión, qué nos une, cómo funciona este ecosistema y todo lo que podemos construir juntos.", verbo: "CONOCE · COMPRENDE · DESCUBRE", c: "#B85A00", hash: "conoce-dcuates",
    camino: "Elige qué quieres conocer", cards: [], tarjetas: "Lo esencial",
    reg: { titulo: "Da tu primer paso", d: "Elige cómo quieres empezar.", gran: "EMPEZAR", granAcc: "club", chips: [["Quiero mi Pase DCUATES", "club"], ["Recibir información de valor", "interes"], ["Instalar la app", "instalar"], ["Solo quiero conocer", "cerrar"]] },
    cruce: ["v7-solicitar", "v7-compartir", "v7-sumar"]
  },
  "v7-solicitar": {
    t: "¿QUÉ NECESITAS?", sub: "Cuéntanos qué buscas. Podemos ayudarte a encontrar apoyo, orientación, productos, servicios y nuevas oportunidades.", verbo: "BUSCAR · SOLICITAR · ENCONTRAR APOYO", c: "#C73E2A", hash: "que-necesitas",
    camino: "Elige tu camino", tarjetas: "Lo que hay para ti", cards: ["libros", "asesorias", "bienestar", "ecatepets"],
    reg: { titulo: "¿No encuentras lo que buscas?", d: "Elige qué necesitas. Tu petición se muestra solo con alias o folio, nunca con tus datos personales.", gran: "SOLICITAR APOYO", granAcc: "necesito",
      chips: [["Pedir un libro o material", "libros"], ["Asesoría", "asesorias"], ["Adopción u hogar temporal", "ecatepets"], ["Reportar mascota extraviada", "extraviado"], ["Recomendación o conexión", "conexion"], ["Apoyo o donación", "necesito"], ["Otro", "necesito"],
        ["Espacio o local", "necesito"], ["Transporte o traslado", "necesito"], ["Colaboración", "necesito"], ["Difusión", "necesito"]] },
    cruce: ["v7-conoce", "v7-compartir", "v7-sumar"]
  },
  "v7-compartir": {
    t: "¿CÓMO TE GUSTARÍA COMPARTIR?", sub: "Comparte lo que sabes, tienes, haces o puedes ofrecer. Todo puede abrir nuevas posibilidades para alguien más.", verbo: "OFRECER · COMPARTIR · APOYAR", c: "#0B6E66", hash: "como-compartir",
    camino: "Elige tu camino", tarjetas: "Lo que puedes dar", cards: ["donaciones", "recomienda-evalua-gana", "noticias", "ecatepets"],
    reg: { titulo: "Quiero compartir algo", d: "Elige cómo quieres compartir.", gran: "REGISTRAR LO QUE OFREZCO", granAcc: "ofrezco",
      chips: [["Donar libros", "libros"], ["Donación", "aportacion"], ["Alianza", "alianza"], ["Recomendación o conexión", "conexion"], ["Ya difundí DCUATES", "difusion"], ["Hogar temporal o adopción", "ecatepets"], ["Asesoría o capacitación", "asesor"],
        ["Patrocinio", "alianza"], ["Colaboración", "ofrezco"], ["Espacio o local", "ofrezco"], ["Transporte o traslado", "ofrezco"], ["Noticia o escrito para la Gaceta", "escrito"], ["Otro", "ofrezco"]] },
    extra: { titulo: "Y si ya recibiste algo, cuéntalo", d: "Registrar lo recibido ayuda a agradecer y a mostrar lo que funciona.", boton: "REGISTRAR LO QUE RECIBÍ", acc: "recibimos" },
    cruce: ["v7-conoce", "v7-solicitar", "v7-sumar"]
  },
  "v7-sumar": {
    t: "¿CÓMO PODEMOS SUMAR?", sub: "Conectemos talentos, experiencias y voluntades para impulsar proyectos, generar beneficios y fortalecer nuestra comunidad.", verbo: "CONECTAR · COLABORAR · MULTIPLICAR", c: "#5B3FC0", hash: "como-sumar",
    camino: "Elige tu camino", tarjetas: "Talentos y proyectos que suman", cards: ["circulo-confianza", "alianzas-tarjeta", "bazares", "ventas-con-causa"],
    reg: { titulo: "Quiero sumarme o proponer", d: "Elige cómo quieres sumar.", gran: "SUMARME O PROPONER", granAcc: "iniciativa",
      chips: [["Voluntariado", "voluntario"], ["Iniciativa o proyecto propio", "iniciativa"], ["Colaboración", "ofrezco"], ["Alianza", "alianza"], ["Círculo de Confianza", "circulo"], ["Sumar una actividad a la agenda", "noticias"], ["Ser asesor/a voluntario/a", "asesor"],
        ["Bazar o mercado", "bazar"], ["Bienestar y recreación", "bienestar"], ["Propón un reto", "reto"], ["Propón un regalo", "regalo"], ["Deja un gracias", "gratitud"], ["Otro", "ofrezco"]] },
    nota: "El lado de negocio (patrocinio, publicidad, emprendimientos) está en Ganar-Ganar.",
    cruce: ["v7-conoce", "v7-solicitar", "v7-compartir"]
  }
};
const CRUCE_T = { "v7-conoce": ["Conocer", "Qué es DCUATES", "#B85A00"], "v7-solicitar": ["Solicitar", "Pedir apoyo", "#C73E2A"], "v7-compartir": ["Compartir", "Lo que puedes dar", "#0B6E66"], "v7-sumar": ["Sumar", "Talentos y proyectos", "#5B3FC0"] };
const VISTAS_MAX = 7;

export function VentanaCamino({ ven, setVen, onCerrar, onAbrirProyecto, acciones = {} }) {
  const conf = VENT[ven];
  const [todosP, setTodosP] = useState(false);
  const [todasO, setTodasO] = useState(false);
  useEffect(() => { setTodosP(false); setTodasO(false); }, [ven]);
  if (!conf) return null;
  const perfiles = todosP ? TODOS : COMUNES;
  const chips = conf.reg.chips;
  const verChips = todasO ? chips : chips.slice(0, VISTAS_MAX);
  const proy = (id) => BOTONES_PORTADA.find((b) => b.modal === id);
  const hacer = (acc) => {
    registrar("v7_registro", { v: ven, a: acc });
    if (acc === "cerrar") return onCerrar();
    if (acc === "club") return setVen("club");
    if (acc === "instalar") { onCerrar(); setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:instalar")), 300); return undefined; }
    return abrirRegistroPrevio(acc, {});
  };
  // Tarjetas de «Lo esencial» (solo en Conoce): usan las acciones que pasa InicioV2.
  const esenciales = [
    ["¿Qué es DCUATES?", "Una guía rápida para entender qué es y cómo te ayuda.", acciones.queEs],
    ["Cómo funciona", "Los pasos para empezar, con enlace a cada camino.", () => setVen("como")],
    ["Lo que te brindamos", "Beneficios, apoyos y oportunidades de la red.", acciones.beneficios]
  ];
  const tarjetas = ven === "v7-conoce"
    ? esenciales.map(([t, s, f], k) => <button key={k} type="button" className="n7-tar" onClick={f}><b>{t}</b><span>{s}</span><em>Ver más ›</em></button>)
    : conf.cards.map((id) => {
        const p = proy(id);
        return (
          <button key={id} type="button" className="n7-tar n7-tar-i" onClick={() => { registrar("v7_tarjeta", { id }); onCerrar(); setTimeout(() => onAbrirProyecto && onAbrirProyecto(id), 150); }}>
            {p && p.img && <span className="n7-tar-img" style={{ backgroundImage: `url(${p.img})` }} />}
            <span className="n7-tar-t"><b>{p ? p.t : id}</b><span>{LINEA[id] || ""}</span><em>Ver más ›</em></span>
          </button>
        );
      });
  return (
    <Hoja abierta onCerrar={onCerrar} titulo="Descubre cómo participar" compartir={{ hash: conf.hash, texto: conf.sub }}>
      <style>{CSS7}</style>
      <div className="n7-vent" style={{ "--c7": conf.c }}>
        <div className="n7-vcab"><h2>{conf.t}</h2><p>{conf.sub}</p><i>{conf.verbo}</i></div>

        <section className="n7-paso">
          <h3><i>1</i>{conf.camino}</h3>
          {ven === "v7-conoce" ? (
            <div className="n7-chips">
              <button type="button" className="n7-c" onClick={acciones.queEs}>¿Qué es DCUATES?</button>
              <button type="button" className="n7-c" onClick={() => setVen("como")}>Cómo funciona</button>
              <button type="button" className="n7-c" onClick={acciones.logros}>Lo que hemos logrado</button>
              <button type="button" className="n7-c" onClick={() => setVen("club")}>Club y beneficios</button>
            </div>
          ) : (
            <>
              <div className="n7-chips">
                {perfiles.map((id) => <button key={id} type="button" className="n7-c" onClick={() => { registrar("v7_perfil", { id }); abrirPuerta(id); }}>{CORTO[id] || puertaPorId(id).t}</button>)}
                <button type="button" className="n7-c n7-mas" onClick={() => setTodosP((v) => !v)}>{todosP ? "Ver menos" : "Ver todos ›"}</button>
              </div>
            </>
          )}
        </section>

        <section className="n7-paso">
          <h3><i>2</i>{conf.tarjetas}</h3>
          <div className="n7-tars">{tarjetas}</div>
        </section>

        <section className="n7-reg">
          <h3>3 · {conf.reg.titulo}</h3>
          <p>{conf.reg.d}</p>
          <div className="n7-chips">
            {verChips.map(([t, acc], k) => <button key={t + k} type="button" className="n7-c" onClick={() => hacer(acc)}>{t}</button>)}
            {chips.length > VISTAS_MAX && <button type="button" className="n7-c n7-mas" onClick={() => setTodasO((v) => !v)}>{todasO ? "Ver menos" : "Ver todas ›"}</button>}
          </div>
          <button type="button" className="n7-gran" onClick={() => hacer(conf.reg.granAcc)}>{conf.reg.gran}</button>
        </section>

        {conf.extra && (
          <section className="n7-reg n7-reg2">
            <h3>{conf.extra.titulo}</h3>
            <p>{conf.extra.d}</p>
            <button type="button" className="n7-gran n7-alt" onClick={() => hacer(conf.extra.acc)}>{conf.extra.boton}</button>
          </section>
        )}
        {conf.nota && <p className="n7-nota">{conf.nota}</p>}

        <section className="n7-cruce">
          <h3>4 · {ven === "v7-conoce" ? "¿Y ahora qué quieres hacer?" : "¿Y si también quieres…?"}</h3>
          <div className="n7-cr-f">
            {conf.cruce.map((k) => (
              <button key={k} type="button" className="n7-cr" style={{ background: CRUCE_T[k][2] }} onClick={() => { registrar("v7_cruce", { de: ven, a: k }); setVen(k); }}>{CRUCE_T[k][0]}<small>{CRUCE_T[k][1]}</small></button>
            ))}
          </div>
        </section>

        {ven === "v7-conoce" && (
          <button type="button" className="n7-nos" onClick={acciones.nosotros}>
            <span><b>NOSOTROS</b><small>Conoce a quienes hacemos DCUATES y complementa lo que viste aquí</small></span><i aria-hidden="true">›</i>
          </button>
        )}
      </div>
    </Hoja>
  );
}

export const CSS7 = `
.n7-cuatro{margin:12px 12px 0;display:flex;flex-direction:column;gap:10px}
.n7-enc{margin-top:6px}
.n7-enc h2{margin:0;font-size:18px;line-height:1.15;font-weight:900;color:#08743B;letter-spacing:.4px}
.n7-enc p{margin:3px 0 4px;font-size:13px;line-height:1.3;color:#3a4654}
.n7-btn{display:flex;align-items:center;gap:10px;padding:0 14px;border:0;border-radius:16px;color:#fff;min-height:96px;text-align:left;cursor:pointer;font-family:inherit;box-shadow:0 3px 0 rgba(0,0,0,.18)}
.n7-bienv h2{margin:0;font-size:21px;line-height:1.12;font-weight:900;color:#08743B;letter-spacing:.3px}
.n7-bienv p{margin:6px 0 2px;font-size:14px;line-height:1.35;color:#3a4654}
.n7-bt{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.n7-bt b{font-size:15px;line-height:1.15;font-weight:900;letter-spacing:.2px}
.n7-bt small{font-size:12.5px;line-height:1.25}
.n7-bt i{font-style:normal;align-self:flex-start;margin-top:3px;font-size:10.5px;font-weight:900;letter-spacing:1px;border:1.5px solid rgba(255,255,255,.85);border-radius:20px;padding:0 8px}
.n7-tira{margin:12px 12px 0;width:calc(100% - 24px);display:flex;align-items:center;gap:10px;background:#F2A900;color:#1B2430;border:0;border-radius:14px;min-height:56px;padding:0 12px;cursor:pointer;font-family:inherit;text-align:left}
.n7-tira i{font-style:normal;background:#1B2430;color:#F2A900;font-weight:900;font-size:11px;letter-spacing:.8px;border-radius:8px;padding:4px 8px;flex:none}
.n7-tira span{flex:1;font-size:13px;font-weight:800;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;animation:n7-in .5s ease}
.n7-tira b{font-size:22px}
@keyframes n7-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.n7-ins{margin:14px 12px 0}
.n7-cab h3{margin:0 0 8px;font-size:14px;letter-spacing:.8px;font-weight:900;color:#12355B}
.n7-carr{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.n7-carr::-webkit-scrollbar{display:none}
.n7-card{flex:none;width:262px;scroll-snap-align:start;border:2px solid #d9d4c6;background:#fff;border-radius:18px;overflow:hidden;padding:0;text-align:left;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;color:#1B2430}
.n7-img{height:138px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:44px;font-weight:900}
.n7-tx{padding:8px 12px 12px;display:flex;flex-direction:column;gap:3px;min-height:112px}
.n7-tx b{font-size:15px;line-height:1.15;font-weight:900}
.n7-tx small{font-size:12.5px;line-height:1.3;color:#3a4654}
.n7-tx em{font-style:normal;font-size:13px;font-weight:900;margin-top:auto}
.n7-pts{display:flex;gap:6px;justify-content:center;margin-top:8px}
.n7-pts i{width:8px;height:8px;border-radius:50%;background:rgba(18,53,91,.3)}
.n7-pts i.on{background:#12355B;width:22px;border-radius:6px}
.n7-vent{display:flex;flex-direction:column;gap:14px;padding-bottom:16px;color:#1B2430}
.n7-vcab{background:var(--c7);color:#fff;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:5px}
.n7-vcab h2{margin:0;font-size:21px;line-height:1.12;font-weight:900}
.n7-vcab p{margin:0;font-size:14.5px;line-height:1.3}
.n7-vcab i{font-style:normal;align-self:flex-start;font-size:11px;font-weight:900;letter-spacing:1px;border:1.5px solid rgba(255,255,255,.85);border-radius:20px;padding:1px 9px}
.n7-paso h3,.n7-reg h3,.n7-cruce h3{margin:0 0 8px;font-size:15px;font-weight:900;color:#12355B;display:flex;align-items:center;gap:8px}
.n7-paso h3 i{font-style:normal;width:24px;height:24px;border-radius:50%;background:#12355B;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex:none}
.n7-chips{display:flex;flex-wrap:wrap;gap:7px}
.n7-c{border-radius:22px;padding:0 13px;background:#fff;border:2px solid var(--c7);font-weight:800;font-size:13px;line-height:1.1;min-height:44px;color:#1B2430;cursor:pointer;font-family:inherit}
.n7-c.n7-mas{background:#12355B;border-color:#12355B;color:#fff}
.n7-tars{display:flex;flex-direction:column;gap:10px}
.n7-tar{background:#fff;border:0;border-left:6px solid var(--c7);border-radius:16px;padding:12px 14px;text-align:left;display:flex;flex-direction:column;gap:3px;cursor:pointer;font-family:inherit;color:#1B2430}
.n7-tar b{font-size:15px;line-height:1.2}
.n7-tar span{font-size:13px;line-height:1.3;color:#3a4654}
.n7-tar em{font-style:normal;font-size:13px;font-weight:900;color:var(--c7)}
.n7-tar-i{flex-direction:row;gap:10px;padding:8px 12px 8px 8px;align-items:center}
.n7-tar-img{flex:none;width:76px;height:76px;border-radius:12px;background-size:cover;background-position:center;background-color:#e6e1d3}
.n7-tar-t{display:flex;flex-direction:column;gap:3px}
.n7-reg{background:#fff;border:2px solid var(--c7);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}
.n7-reg p{margin:0;font-size:13px;line-height:1.3;color:#3a4654}
.n7-gran{background:var(--c7);color:#fff;border:0;border-radius:14px;min-height:56px;font-weight:900;font-size:16px;letter-spacing:.4px;cursor:pointer;font-family:inherit}
.n7-gran.n7-alt{background:#fff;color:var(--c7);border:2px solid var(--c7)}
.n7-nota{margin:0;border:2px dashed #7a8794;border-radius:14px;padding:10px 12px;font-size:12.5px;line-height:1.35;color:#3a4654}
.n7-cr-f{display:flex;gap:8px}
.n7-cr{flex:1;border:0;border-radius:14px;color:#fff;min-height:64px;padding:8px 10px;display:flex;flex-direction:column;justify-content:center;text-align:left;font-weight:900;font-size:13px;line-height:1.15;cursor:pointer;font-family:inherit}
.n7-cr small{font-weight:400;font-size:12px;margin-top:2px}
.n7-nos{display:flex;align-items:center;justify-content:space-between;gap:10px;border:0;border-radius:16px;background:#08743B;color:#fff;min-height:72px;padding:10px 16px;text-align:left;cursor:pointer;font-family:inherit}
.n7-nos b{font-size:16px;display:block;letter-spacing:.4px}
.n7-nos small{font-size:12.5px;line-height:1.3;display:block}
.n7-nos i{font-style:normal;font-size:26px;font-weight:900}
`;

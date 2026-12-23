// GACETA DCUATES (e128 → e129): bitácora y noticias de la comunidad, en tonos café madera claro.
// Datos (hoja de Google): «Gaceta DCUATES» (artículos, doGet ?a=gaceta), «Gaceta reel» (?a=gacetareel) y «Gaceta frases» (?a=gacetafrases).
// Si la hoja no responde o está vacía se muestran los ejemplos de datos/loNuevo.js.
// Entrada: <GacetaBoton /> (debajo de «Vida en DCUATES»). Ventana: evento dcuates:abrir-gaceta (detail = id del artículo, opcional).
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { registrar } from "./analitica.js";
import BotonCompartir from "./BotonCompartir.jsx";
import BotonTodo from "./BotonTodo.jsx";
import { LogoDcuates } from "./componentes/LogoDcuates.jsx";
import { cargarGaceta, cargarGacetaReel, cargarGacetaFrases } from "./utilidades/hojaPublica.js";
import { EJEMPLOS_GACETA, EJEMPLOS_REEL, EJEMPLOS_FRASES, fraseDelDia, idYouTube, contarUso, destinoDeEnlace, lanzarDestino } from "./datos/loNuevo.js";

export const abrirGaceta = (id) => window.dispatchEvent(new CustomEvent("dcuates:abrir-gaceta", { detail: id || "" }));

const memo = {};
function useLista(clave, cargar, ejemplos) {
  const [items, setItems] = useState(memo[clave] || ejemplos);
  useEffect(() => {
    let vivo = true;
    cargar().then((x) => { if (!vivo) return; memo[clave] = Array.isArray(x) && x.length ? x : null; setItems(memo[clave] || ejemplos); }).catch(() => {});
    return () => { vivo = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return items;
}
const useGaceta = () => [...useLista("art", cargarGaceta, EJEMPLOS_GACETA)].filter((x) => x && x.titulo).sort((a, b) => (String(a.fecha) < String(b.fecha) ? 1 : -1));
const fechaLarga = (iso) => { try { const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return iso; } };
const ICONO = { foto: "🖼️", video: "🎬", pdf: "📄", enlace: "🔗" };
const tipoDe = (t) => { const k = String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return ICONO[k] ? k : "enlace"; };

export function GacetaBoton() {
  return (
    <section className="gz-sec" aria-label="Gaceta DCUATES" data-testid="gaceta-boton">
      <style>{CSS_BTN}</style>
      <button type="button" className="gz-b" onClick={() => { registrar("gaceta_boton"); abrirGaceta(); }}>
        <span className="gz-e" aria-hidden="true">📰</span>
        <span className="gz-t"><b>GACETA DCUATES</b><small>Noticias, bitácora de proyectos e información de valor</small></span>
        <span className="gz-g" aria-hidden="true">›</span>
      </button>
    </section>
  );
}

export default function GacetaHost() {
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState("");
  const [visor, setVisor] = useState(null);
  const arts = useGaceta();
  const reel = useLista("reel", cargarGacetaReel, EJEMPLOS_REEL);
  const frases = useLista("fra", cargarGacetaFrases, EJEMPLOS_FRASES);
  const cerrar = () => { setAbierto(false); setSel(""); setVisor(null); };
  const oculta = useAtras(abierto, () => { if (visor) setVisor(null); else if (sel) setSel(""); else cerrar(); }, { hub: true }); // e130: hub = se oculta al abrir otra ventana encima y reaparece al cerrarla
  useEffect(() => { const f = (e) => { setSel(e.detail || ""); setAbierto(true); registrar("gaceta_abierta"); contarUso("gaceta:abrir"); }; window.addEventListener("dcuates:abrir-gaceta", f); return () => window.removeEventListener("dcuates:abrir-gaceta", f); }, []);
  useEffect(() => { const d = destinoDeEnlace(); if (d && d.que === "gaceta") { const t = setTimeout(() => { setSel(d.id || ""); setAbierto(true); }, 1200); return () => clearTimeout(t); } return undefined; }, []);
  if (!abierto) return null;
  const art = sel ? arts.find((x) => String(x.id) === String(sel)) : null;
  const abreArt = (id, de) => { registrar("gaceta_item", { id: String(id).slice(0, 30), de }); contarUso((de || "gaceta") + ":" + id); setSel(String(id)); };
  const toca = (r) => {
    registrar("gaceta_reel", { id: String(r.id).slice(0, 30) }); contarUso("reel:" + r.id);
    const t = tipoDe(r.tipo), yt = t === "video" ? idYouTube(r.enlace) : "";
    if (t === "foto" && r.imagen) setVisor(r);
    else if (yt) setVisor({ ...r, yt });
    else if (r.enlace) window.open(r.enlace, "_blank", "noopener");
    else if (r.articulo) abreArt(r.articulo, "reel");
    else if (r.imagen) setVisor(r);
  };
  const masNuevo = () => { setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:abrir-lonuevo")), 60); };
  const escribir = () => { registrar("gaceta_escrito"); contarUso("gaceta:escrito"); setTimeout(() => lanzarDestino("registro:escrito"), 60); };
  const frase = fraseDelDia(frases);
  const titulares = arts.slice(0, 8);
  return createPortal(
    <div className="gz-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Gaceta DCUATES" onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}>
      <style>{CSS}</style>
      <div className="gz-caja">
        <div className="gz-top">
          <div className="gz-cint" aria-label="Últimas noticias" data-testid="gaceta-cintillo">
            <div className="gz-pista" style={{ "--n": titulares.length }}>
              {[0, 1].map((c) => titulares.map((x) => <button key={c + "-" + x.id} type="button" className={"gz-cn" + (c ? " gz-dup" : "")} tabIndex={c ? -1 : 0} aria-hidden={c ? "true" : undefined} onClick={() => abreArt(x.id, "cintillo")}>📰 {x.titulo}</button>))}
            </div>
          </div>
          <BotonCompartir hash={art ? "gaceta-" + art.id : "gaceta"} titulo={art ? art.titulo : "GACETA DCUATES"} texto="Noticias e información de valor de DCUATES" variante="circulo" />
          <button type="button" className="gz-x" onClick={cerrar} aria-label="Cerrar">✕</button>
        </div>

        <div className="gz-marca">
          <LogoDcuates alto={44} />
          <h2><span aria-hidden="true">📰</span> GACETA DCUATES <span aria-hidden="true">📝</span></h2>
          {!art && <p>La bitácora de lo que pasa en DCUATES: noticias, avances de los proyectos e información de valor.</p>}
        </div>

        {art ? (
          <article className="gz-art">
            <button type="button" className="gz-volver" onClick={() => setSel("")}>‹ Volver a la Gaceta</button>
            <small>{art.categoria ? art.categoria + " · " : ""}{fechaLarga(art.fecha)}</small>
            <h3>{art.titulo}</h3>
            {art.imagen && /^(https?:\/\/|\/)/i.test(art.imagen) && <img src={art.imagen} alt="" loading="lazy" />}
            {String(art.cuerpo || art.resumen || "").split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
            {art.enlace && /^https?:\/\//i.test(art.enlace) && <a className="gz-lk" href={art.enlace} target="_blank" rel="noopener noreferrer">Ver más ›</a>}
          </article>
        ) : (
          <>
            <h3 className="gz-sub">📎 FOTOS, VIDEOS Y PDFs</h3>
            <div className="gz-reel" data-testid="gaceta-reel">
              {reel.map((r) => {
                const t = tipoDe(r.tipo);
                return (
                  <button key={r.id} type="button" className="gz-rc" onClick={() => toca(r)} aria-label={`${r.tipo || "Enlace"}: ${r.titulo}`}>
                    <span className="gz-ri" style={r.imagen ? { backgroundImage: `url("${r.imagen}")` } : undefined}><i aria-hidden="true">{ICONO[t]}</i></span>
                    <b>{r.titulo}</b>
                  </button>
                );
              })}
            </div>
            <h3 className="gz-sub">📰 ÚLTIMAS NOTICIAS</h3>
            {arts.length === 0 && <p className="gz-v">Aún no hay artículos. ¡Vuelve pronto!</p>}
            {arts.map((x) => (
              <button key={x.id} type="button" className="gz-it" data-testid="gaceta-item" onClick={() => abreArt(x.id, "gaceta")}>
                <small>{x.categoria ? x.categoria + " · " : ""}{fechaLarga(x.fecha)}</small>
                <b>{x.titulo}</b>{x.resumen && <span>{x.resumen}</span>}
              </button>
            ))}
          </>
        )}

        <div className="gz-bot">
          <button type="button" className="gz-nuevo" onClick={masNuevo}><span aria-hidden="true">⭐</span><span><b>LO + NUEVO</b><small>Las novedades de cada área</small></span></button>
          <BotonTodo />
        </div>

        <section className="gz-colofon" aria-label="Frase y participa">
          {frase && <blockquote>“{frase.frase}”{frase.autor && <cite>— {frase.autor}</cite>}</blockquote>}
          <p>¿Tienes una noticia o algo que escribiste? <b>Tu voz también suma.</b> Compártelo con tu nombre, con un seudónimo o de forma anónima.</p>
          <button type="button" className="gz-esc" data-testid="gaceta-escrito" onClick={escribir}>✍️ COMPARTE TAMBIÉN TUS NOTICIAS O ESCRITOS</button>
        </section>
      </div>

      {visor && (
        <div className="gz-vis" role="dialog" aria-modal="true" aria-label={visor.titulo} onClick={(e) => { if (e.target === e.currentTarget) setVisor(null); }}>
          <div className="gz-vc">
            <button type="button" className="gz-x gz-vx" onClick={() => setVisor(null)} aria-label="Cerrar">✕</button>
            {visor.yt
              ? <iframe title={visor.titulo} src={`https://www.youtube-nocookie.com/embed/${visor.yt}`} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
              : <img src={visor.imagen} alt={visor.titulo} />}
            <p>{visor.titulo}</p>
            {visor.enlace && !visor.yt && <a className="gz-lk" href={visor.enlace} target="_blank" rel="noopener noreferrer">Abrir ›</a>}
            {visor.articulo && <button type="button" className="gz-lk" onClick={() => { setVisor(null); abreArt(visor.articulo, "reel"); }}>Leer la noticia ›</button>}
          </div>
        </div>
      )}
    </div>, document.body);
}

const CSS_BTN = `
.gz-sec{margin:0 12px 12px}
.gz-b{width:100%;display:flex;align-items:center;gap:12px;min-height:68px;padding:8px 14px;border:2px solid #fff;border-bottom-width:6px;border-radius:18px;background:#9A6B3F;color:#fff;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 12px rgba(0,0,0,.2)}
.gz-e{width:42px;height:42px;flex:none;display:grid;place-items:center;border-radius:14px;background:#F3E6D3;font-size:24px}
.gz-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gz-t b{font-size:16px;font-weight:900}.gz-t small{font-size:12.5px;font-weight:700;color:#f6e9d6}
.gz-g{font-size:26px;font-weight:900}
`;
const CSS = `
.gz-fondo{position:fixed;inset:0;z-index:97;background:rgba(40,25,10,.7);display:flex;align-items:flex-end;justify-content:center;font-family:Nunito,system-ui,sans-serif}
.gz-caja{width:100%;max-width:760px;height:96vh;overflow-y:auto;background:#F3E6D3;border-radius:22px 22px 0 0;padding:0 14px 26px;border-top:6px solid #9A6B3F;color:#3d2813}
@media(min-width:760px){.gz-fondo{align-items:center}.gz-caja{height:92vh;border-radius:22px}}
.gz-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;margin:0 -14px;padding:8px 14px;background:#E6D2B5;border-bottom:2px solid #C9A27A}
.gz-cint{flex:1;min-width:0;overflow:hidden;border-radius:999px;background:#fff8ec;border:2px solid #C9A27A;height:40px;display:flex;align-items:center}
.gz-pista{display:flex;width:max-content;animation:gzmarq calc(var(--n,3) * 9s) linear infinite}
.gz-cint:hover .gz-pista,.gz-cint:active .gz-pista,.gz-cint:focus-within .gz-pista{animation-play-state:paused}
@keyframes gzmarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.gz-cint{overflow-x:auto}.gz-pista{animation:none}.gz-dup{display:none}}
.gz-cn{flex:none;margin:0 18px 0 0;padding:0 6px;border:0;background:none;font:900 13.5px Nunito,system-ui,sans-serif;color:#6b4423;white-space:nowrap;cursor:pointer;height:36px}
.gz-x{flex:none;width:40px;height:40px;border-radius:999px;border:2px solid #6b4423;background:#fff;color:#3d2813;font-size:18px;font-weight:900;cursor:pointer}
.gz-marca{display:flex;flex-direction:column;align-items:center;text-align:center;padding:14px 0 4px}
.gz-marca h2{margin:8px 0 2px;font-size:25px;font-weight:900;letter-spacing:.06em;color:#6b4423}
.gz-marca p{margin:0;max-width:480px;font-size:14px;font-weight:700;color:#5a3d22;line-height:1.35}
.gz-sub{margin:16px 0 8px;font-size:14px;font-weight:900;letter-spacing:.05em;color:#6b4423}
.gz-reel{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 10px;scroll-snap-type:x proximity}
.gz-rc{flex:none;width:132px;display:flex;flex-direction:column;gap:6px;padding:0;border:0;background:none;text-align:left;font-family:inherit;color:#3d2813;cursor:pointer;scroll-snap-align:start}
.gz-ri{position:relative;display:block;width:132px;height:100px;border-radius:14px;background:#C9A27A center/cover no-repeat;border:2px solid #9A6B3F}
.gz-ri i{position:absolute;right:6px;bottom:6px;width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-size:16px;box-shadow:0 2px 5px rgba(0,0,0,.3)}
.gz-rc b{font-size:12.5px;font-weight:900;line-height:1.2}
.gz-v{padding:18px;text-align:center;font-weight:800;color:#5a3d22}
.gz-it{width:100%;display:flex;flex-direction:column;gap:3px;margin:0 0 8px;padding:11px 13px;border:2px solid #C9A27A;border-radius:14px;background:#fffaf1;text-align:left;font-family:inherit;color:#3d2813;cursor:pointer}
.gz-it small,.gz-art small{font-size:11.5px;font-weight:800;color:#9A6B3F;text-transform:uppercase;letter-spacing:.03em}
.gz-it b{font-size:16px;font-weight:900;line-height:1.2}.gz-it span{font-size:13.5px;font-weight:700;color:#5a3d22}
.gz-art{padding-top:6px}
.gz-volver{margin:0 0 8px;min-height:40px;padding:0 14px;border:2px solid #9A6B3F;border-radius:999px;background:#fff8ec;font:900 14px Nunito,system-ui,sans-serif;color:#6b4423;cursor:pointer}
.gz-art h3{margin:4px 0 10px;font-size:23px;font-weight:900;line-height:1.2;color:#3d2813}
.gz-art img{width:100%;border-radius:14px;margin:0 0 10px}
.gz-art p{margin:0 0 10px;font-size:16px;line-height:1.5;color:#2f1f0f}
.gz-lk{display:inline-block;margin-top:4px;padding:9px 18px;border:0;border-radius:999px;background:#9A6B3F;color:#fff;font:900 14px Nunito,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.gz-bot{margin-top:18px}
.gz-nuevo{width:100%;display:flex;align-items:center;gap:12px;min-height:68px;padding:8px 14px;border:3px solid #000;border-radius:18px;background:linear-gradient(135deg,#FFE08A,#FFB000);color:#000;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 12px rgba(0,0,0,.2)}
.gz-nuevo>span:first-child{font-size:30px}.gz-nuevo b{display:block;font-size:16px;font-weight:900}.gz-nuevo small{display:block;font-size:12.5px;font-weight:700}
.gz-colofon{margin-top:18px;padding:14px;border-radius:18px;background:#E6D2B5;border:2px dashed #9A6B3F;text-align:center}
.gz-colofon blockquote{margin:0 0 10px;font-size:17px;font-weight:800;font-style:italic;line-height:1.35;color:#4a2f17}
.gz-colofon cite{display:block;margin-top:4px;font-size:13px;font-style:normal;font-weight:900;color:#9A6B3F}
.gz-colofon p{margin:0 0 10px;font-size:14.5px;font-weight:700;color:#3d2813;line-height:1.4}
.gz-esc{width:100%;min-height:52px;padding:8px 12px;border:2px solid #fff;border-bottom-width:5px;border-radius:16px;background:#9A6B3F;color:#fff;font:900 14.5px Nunito,system-ui,sans-serif;cursor:pointer}
.gz-vis{position:fixed;inset:0;z-index:98;background:rgba(20,12,4,.88);display:flex;align-items:center;justify-content:center;padding:14px}
.gz-vc{position:relative;width:100%;max-width:640px;max-height:92vh;overflow:auto;text-align:center;color:#fff}
.gz-vc img{max-width:100%;max-height:68vh;border-radius:12px}
.gz-vc iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:12px}
.gz-vc p{margin:8px 0;font-weight:800}
.gz-vx{position:absolute;top:-4px;right:-4px;z-index:2}
`;

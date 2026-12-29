// LO + NUEVO (e128): botón flotante (estrella naranja dorado, semitransparente, margen negro) y su ventana.
// Datos: hoja de Google, pestaña «Lo más nuevo» (doGet ?a=lonuevo). Si la hoja no responde o está vacía se muestran los ejemplos de datos/loNuevo.js.
// Se abre con abrirLoNuevo() o el evento dcuates:abrir-lonuevo.
import CintilloContextual from "./CintilloContextual.jsx"; // e145
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { registrar } from "./analitica.js";
import BotonCompartir from "./BotonCompartir.jsx";
import BotonTodo from "./BotonTodo.jsx";
import { cargarLoNuevo } from "./utilidades/hojaPublica.js";
import { LogoDcuates } from "./componentes/LogoDcuates.jsx";
import { EJEMPLOS_NUEVO, prepararNuevo, leerVisto, guardarVisto, esNuevo, fechaMasReciente, lanzarDestino, esNavegacion, contarUso, destinoDeEnlace } from "./datos/loNuevo.js";

export const abrirLoNuevo = () => window.dispatchEvent(new CustomEvent("dcuates:abrir-lonuevo"));

let memo = null;
function useNuevo() {
  const [items, setItems] = useState(memo || EJEMPLOS_NUEVO);
  useEffect(() => {
    let vivo = true;
    cargarLoNuevo().then((x) => { if (!vivo) return; memo = Array.isArray(x) && x.length ? x : null; setItems(memo || EJEMPLOS_NUEVO); }).catch(() => {});
    return () => { vivo = false; };
  }, []);
  return prepararNuevo(items);
}
function useVisto() {
  const [v, setV] = useState(leerVisto());
  useEffect(() => { const f = () => setV(leerVisto()); window.addEventListener("dcuates:lonuevo-visto", f); return () => window.removeEventListener("dcuates:lonuevo-visto", f); }, []);
  return v;
}

const fechaCorta = (iso) => { try { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-MX", { day: "numeric", month: "short" }); } catch (e) { return iso; } };

function Fila({ x, visto, ir }) {
  const nuevo = esNuevo(x, visto);
  return (
    <button type="button" className="ln-it" data-testid="ln-item" onClick={() => ir(x)}>
      <span className="ln-em" aria-hidden="true">{x.emoji || "✨"}</span>
      <span className="ln-tx"><b>{x.titulo}{nuevo && <i className="ln-nv">NUEVO</i>}</b>{x.texto && <small>{x.texto}</small>}<em>{fechaCorta(x.fecha)}</em></span>
      <span className="ln-go" aria-hidden="true">›</span>
    </button>
  );
}

function Ventana({ onCerrar }) {
  const { destacadas, porArea } = useNuevo();
  const visto = useVisto();
  const [vistoAlAbrir] = useState(visto);
  const [mas, setMas] = useState({});
  const oculta = useAtras(true, onCerrar, { hub: true }); // e130: al abrir un destino, esta ventana se oculta y reaparece al cerrarlo
  const todas = [...destacadas, ...porArea.flatMap((a) => a.items)];
  const ref = useRef(todas); ref.current = todas;
  useEffect(() => { registrar("lonuevo_abierto"); return () => { const m = fechaMasReciente(ref.current); if (m) guardarVisto(m); }; }, []);
  const ir = (x) => { registrar("lonuevo_item", { id: String(x.id).slice(0, 30), a: x.area }); contarUso("lonuevo:" + x.id); const m = fechaMasReciente(ref.current); if (m) guardarVisto(m); if (esNavegacion(x.destino)) { onCerrar(); setTimeout(() => lanzarDestino(x.destino), 140); } else setTimeout(() => lanzarDestino(x.destino), 60); };
  const sinVer = todas.filter((x) => esNuevo(x, vistoAlAbrir)).length;
  return createPortal(
    <div className="ln-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Lo más nuevo" onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}>
      <style>{CSS}</style>
      <div className="ln-caja">
        <div className="ln-cab">
          <span className="ln-lg"><LogoDcuates alto={30} /></span>
          <BotonCompartir hash="lo-nuevo" titulo="DCUATES — Lo + nuevo" texto="Las novedades de DCUATES" variante="circulo" />
          <button type="button" className="ln-x" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>
        <CintilloContextual donde="lonuevo" />
        <h2 className="ln-h"><span className="ln-s2" aria-hidden="true"><Estrella /></span> LO + NUEVO <span className="ln-s2 ln-s3" aria-hidden="true"><Estrella /></span></h2>
        <p className="ln-i">Las novedades de cada área, en un solo lugar. Toca una para ir directo.</p>
        {todas.length > 0 && sinVer === 0 && <p className="ln-al" data-testid="ln-al-dia">✅ Estás al día: hoy no hay novedades sin ver. Mira lo anterior o entra a TODO LO QUE HAY.</p>}
        {todas.length === 0 && <p className="ln-vacio">Aún no hay novedades. ¡Vuelve pronto!</p>}
        {destacadas.map((x) => (
          <button key={x.id} type="button" className="ln-dest" data-testid="ln-destacada" onClick={() => ir(x)}>
            <small>🌟 NOVEDAD DESTACADA{esNuevo(x, vistoAlAbrir) ? " · NUEVO" : ""}</small>
            <span className="ln-dt"><span className="ln-em2" aria-hidden="true">{x.emoji || "⭐"}</span><span><b>{x.titulo}</b>{x.texto && <em>{x.texto}</em>}</span></span>
            <span className="ln-ver">Ver ›</span>
          </button>
        ))}
        {porArea.map((a) => {
          const abierto = !!mas[a.id]; const lista = abierto ? a.items : a.items.slice(0, 3);
          const nuevas = a.items.filter((x) => esNuevo(x, vistoAlAbrir)).length;
          return (
            <section key={a.id} className="ln-ar" aria-label={a.t}>
              <h3><span aria-hidden="true">{a.e}</span> {a.t}{nuevas > 0 && <i className="ln-n">{nuevas}</i>}</h3>
              {lista.map((x) => <Fila key={x.id} x={x} visto={vistoAlAbrir} ir={ir} />)}
              {a.items.length > 3 && <button type="button" className="ln-mas" onClick={() => setMas({ ...mas, [a.id]: !abierto })}>{abierto ? "Ver menos ▴" : `Ver ${a.items.length - 3} más ▾`}</button>}
            </section>
          );
        })}
        <BotonTodo />
      </div>
    </div>, document.body);
}

const Estrella = () => (<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false" style={{ display: "block", overflow: "visible" }}><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20.2l1.2-6.5L2.5 9.1l6.6-.9z" fill="#1D4ED8" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>);
export default function LoNuevoHost({ bottom }) {
  const [abierto, setAbierto] = useState(false);
  const { vivos } = useNuevo();
  const visto = useVisto();
  const nuevas = vivos.filter((x) => esNuevo(x, visto)).length;
  useEffect(() => { const f = () => setAbierto(true); window.addEventListener("dcuates:abrir-lonuevo", f); return () => window.removeEventListener("dcuates:abrir-lonuevo", f); }, []);
  useEffect(() => { const d = destinoDeEnlace(); if (d && d.que === "nuevo") { const t = setTimeout(() => setAbierto(true), 1200); return () => clearTimeout(t); } return undefined; }, []);
  if (!vivos.length && !abierto) return null;
  return (
    <>
      <style>{CSS_BTN}</style>
      <button type="button" className={"ln-star" + (nuevas > 0 ? " ln-pulso" : "")} style={{ bottom }} onClick={() => { contarUso("lonuevo:estrella"); setAbierto(true); }} aria-label={nuevas > 0 ? `Lo más nuevo: ${nuevas} novedades` : "Lo más nuevo"} data-testid="boton-lo-nuevo">
        <span className="ln-t">LO + NUEVO</span><span className="ln-s" aria-hidden="true"><Estrella /></span>
        {nuevas > 0 && <i className="ln-b" aria-hidden="true">{nuevas > 9 ? "9+" : nuevas}</i>}
      </button>
      {abierto && <Ventana onCerrar={() => setAbierto(false)} />}
    </>
  );
}

const CSS_BTN = `
.ln-star{position:fixed;right:8px;z-index:50;display:flex;align-items:center;gap:6px;min-height:48px;padding:6px 8px 6px 14px;border:3px solid #000;border-radius:999px;background:rgba(255,176,0,.84);color:#000;font:900 13px/1 Nunito,system-ui,sans-serif;letter-spacing:.02em;box-shadow:0 4px 12px rgba(0,0,0,.35);cursor:pointer;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}
.ln-star:active{transform:translateY(2px)}
.ln-s{font-size:26px;line-height:1;display:inline-flex}.ln-s2{font-size:24px;vertical-align:middle;display:inline-flex}.ln-s svg,.ln-s2 svg{filter:drop-shadow(0 0 3px rgba(255,214,0,.9))}
.ln-b{position:absolute;top:-10px;left:-6px;min-width:22px;height:22px;padding:0 5px;border-radius:999px;background:#d00;color:#fff;border:2px solid #fff;font-style:normal;font-size:12px;font-weight:900;display:grid;place-items:center}
@media(min-width:640px){.ln-star{right:20px}}
.ln-pulso{animation:lnglow 2s ease-in-out infinite}
.ln-star .ln-s{display:inline-block;animation:lnstar 1.6s ease-in-out infinite}
.ln-s2{animation:lnstar 1.6s ease-in-out infinite}.ln-s3{animation-delay:.8s}
@keyframes lnglow{0%,100%{box-shadow:0 4px 12px rgba(0,0,0,.35),0 0 0 0 rgba(255,200,40,0);filter:brightness(1)}50%{box-shadow:0 4px 12px rgba(0,0,0,.35),0 0 16px 6px rgba(255,205,60,.95);filter:brightness(1.15)}}
@keyframes lnstar{0%,100%{transform:scale(1) rotate(0);opacity:1}50%{transform:scale(1.35) rotate(18deg);opacity:.6}}
`;
const CSS = `
.ln-fondo{position:fixed;inset:0;z-index:97;background:rgba(15,25,20,.65);display:flex;align-items:flex-end;justify-content:center;font-family:Nunito,system-ui,sans-serif}
.ln-caja{width:100%;max-width:520px;max-height:92vh;overflow-y:auto;background:#fffaf0;border-radius:22px 22px 0 0;padding:12px 14px 22px;border-top:6px solid #FFB000}
@media(min-width:640px){.ln-fondo{align-items:center}.ln-caja{border-radius:22px}}
.ln-cab{display:flex;align-items:center;gap:8px;position:sticky;top:-12px;background:#fffaf0;padding:8px 0;z-index:2}
.ln-lg{flex:1;display:flex;align-items:center;min-width:0}
.ln-h{margin:0 0 2px;font-size:22px;font-weight:900;color:#0f2d1e;text-align:center}
.ln-al{margin:0 0 10px;padding:8px 10px;border-radius:12px;background:#E8F5EC;border:2px solid #bfe3c9;font-size:13.5px;font-weight:800;color:#0f4c2a}
.ln-x{width:40px;height:40px;border-radius:999px;border:2px solid #0f2d1e;background:#fff;font-size:18px;font-weight:900;cursor:pointer}
.ln-i{margin:2px 0 10px;font-size:13.5px;font-weight:700;color:#475569}
.ln-vacio{padding:18px;text-align:center;font-weight:800;color:#475569}
.ln-dest{width:100%;display:block;text-align:left;margin:0 0 12px;padding:12px;border:3px solid #000;border-radius:18px;background:linear-gradient(135deg,#FFE08A,#FFB000);color:#000;font-family:inherit;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.2)}
.ln-dest>small{font-size:11.5px;font-weight:900;letter-spacing:.04em}
.ln-dt{display:flex;gap:10px;align-items:center;margin:6px 0}
.ln-em2{font-size:34px;flex:none}
.ln-dt b{display:block;font-size:17px;font-weight:900;line-height:1.2}
.ln-dt em{display:block;font-style:normal;font-size:13.5px;font-weight:700;margin-top:2px}
.ln-ver{display:inline-block;padding:4px 12px;border-radius:999px;background:#000;color:#fff;font-size:13px;font-weight:900}
.ln-ar{margin:0 0 12px}
.ln-ar h3{margin:0 0 6px;font-size:14px;font-weight:900;text-transform:uppercase;letter-spacing:.04em;color:#0f2d1e;display:flex;align-items:center;gap:6px}
.ln-n{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#d00;color:#fff;font-size:11.5px;display:grid;place-items:center}
.ln-it{width:100%;display:flex;align-items:center;gap:10px;margin:0 0 6px;padding:8px 10px;min-height:56px;border:2px solid #f0dcae;border-radius:14px;background:#fff;text-align:left;font-family:inherit;color:#0f2d1e;cursor:pointer}
.ln-em{font-size:26px;flex:none;width:36px;text-align:center}
.ln-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.ln-tx b{font-size:14.5px;font-weight:900;line-height:1.2}
.ln-tx small{font-size:12.5px;font-weight:700;color:#475569;line-height:1.25}
.ln-tx em{font-style:normal;font-size:11.5px;font-weight:800;color:#8a5a0c}
.ln-nv{margin-left:6px;padding:1px 6px;border-radius:999px;background:#d00;color:#fff;font-style:normal;font-size:10px;font-weight:900;vertical-align:middle}
.ln-go{font-size:24px;font-weight:900;color:#8a5a0c}
.ln-mas{width:100%;min-height:40px;border:2px dashed #d9b45b;border-radius:12px;background:transparent;font:900 13px inherit;font-family:inherit;color:#8a5a0c;cursor:pointer}
`;

// TABLERO — ventana con introducción y botones grandes (toca en cualquier parte del botón para abrir su contenido).
// Lo abre cada botón de CAMINO DCUATES. Incluye siempre el botón REGÍSTRATE Y PARTICIPA.
import React from "react";
import { MarcaVentana } from "./componentes/LogoDcuates.jsx";
import { createPortal } from "react-dom";
import BotonCompartir from "./BotonCompartir.jsx";
import { abrirServicios } from "./Extras.jsx";

export const abrirAcceso = (tipo) => window.dispatchEvent(new CustomEvent("dcuates:abrir-acceso", { detail: tipo }));
export const abrirTablero = (id) => window.dispatchEvent(new CustomEvent("dcuates:abrir-tablero", { detail: id }));
export const IDS_TABLERO = ["conoce", "participa", "colabora", "crece"];

export default function Tablero({ paso, emoji, titulo, intro, color = "#1B6F8A", sub = null, tarjetas = [], hash, onCerrar, onRegistros, onTodo, oculta = false, lista = false, lleno = false }) {
  return createPortal(
    <div className="zj-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label={titulo} onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}>
      <div className="zj-caja tb-caja">
        <MarcaVentana /><div className="zj-cab" style={{ borderBottom: `4px solid ${color}`, paddingBottom: 6 }}>
          <b>{emoji} {titulo}</b>
          {hash && <BotonCompartir hash={hash} titulo={titulo} texto={intro} variante="circulo" />}
          <button type="button" className="zj-x" onClick={onCerrar} aria-label="Cerrar">✕</button>
        </div>
        {paso && <p className="tb-paso" style={{ color }}>{paso}</p>}
        <p className="tb-intro">{intro}</p>
        {sub}
        <div className={"tb-grid" + (lista ? " tb-lista" : "") + (lleno ? " tb-lleno" : "")}>
          {tarjetas.map((c) => (
            <button type="button" key={c.id} className={"tb-card" + (c.bloq ? " tb-bloq" : "")} style={{ "--c": c.color || color }} onClick={c.onClick}>
              <span className="tb-e" aria-hidden="true">{c.bloq ? "🔒" : (typeof c.emoji === "string" && c.emoji.startsWith("/") ? <img src={c.emoji} alt="" style={{ width: "1.2em", height: "1.2em", verticalAlign: "-0.2em" }} /> : c.emoji)}</span>
              <span className="tb-t"><b>{c.t}</b><small>{c.d}</small></span>
              {lista && <span className="tb-go" aria-hidden="true">›</span>}
            </button>
          ))}
          <button type="button" className="tb-card" style={{ "--c": "#7a5ad8" }} onClick={() => { onCerrar(); setTimeout(abrirServicios, 90); }}>
            <span className="tb-e" aria-hidden="true">💼</span>
            <span className="tb-t"><b>SERVICIOS Y PROMOCIONES ESPECIALES</b><small>Coaching, consultoría, asesoría y promociones para la comunidad</small></span>
            {lista && <span className="tb-go" aria-hidden="true">›</span>}
          </button>
          <button type="button" className="tb-card tb-reg" style={{ "--c": "#2E9E5B" }} onClick={onRegistros}>
            <span className="tb-e" aria-hidden="true">📝</span>
            <span className="tb-t"><b>REGÍSTRATE Y PARTICIPA</b>
            <small>Libros, asesorías, mascotas, negocio, alianzas, voluntariado, ideas y más. Recibes tu folio.</small></span>
          </button>
          {onTodo && (
            <button type="button" className="tb-card tb-reg tb-todo" style={{ "--c": "#D32F2F" }} data-testid="tablero-todo" onClick={onTodo}>
              <span className="tb-e" aria-hidden="true">🧭</span>
              <span className="tb-t"><b>TODO LO QUE HAY</b><small>Índice general por áreas</small></span>
            </button>
          )}
        </div>
      </div>
      <style>{`
.tb-caja{max-width:520px}
.tb-paso{margin:2px 0 0;font-size:11px;font-weight:900;letter-spacing:.12em;text-align:center}
.tb-intro{margin:6px 2px 10px;font-size:14.5px;font-weight:700;line-height:1.35;color:#3a4654;text-align:center}
.tb-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}
.tb-card{display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:112px;padding:10px;border:2px solid var(--c);border-bottom-width:6px;border-radius:16px;background:#fff;font-family:inherit;color:#1f2a37;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}
.tb-card:active{transform:translateY(3px);background:#f4f6f5}
.tb-e{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--c);font-size:22px}
.tb-card b{font-size:13.5px;font-weight:900;line-height:1.15}
.tb-card small{font-size:11.5px;font-weight:700;line-height:1.25;color:#5b6675}
.tb-t{display:flex;flex-direction:column;gap:3px;min-width:0}
.tb-lista{grid-template-columns:1fr}
.tb-lista .tb-card{flex-direction:row;align-items:center;gap:12px;min-height:76px;border-bottom-width:2px;border-left-width:8px}
.tb-lista .tb-e{width:44px;height:44px;border-radius:50%;flex:none}
.tb-lista .tb-t{flex:1}
.tb-go{font-size:26px;font-weight:900;color:#64748b;line-height:1}
.tb-lista .tb-reg{flex-direction:row;align-items:center;border-bottom-width:6px;background:var(--dc-verde,#1F7A46);color:#fff}
.tb-lista .tb-todo{background:#D32F2F}.tb-lista .tb-reg small{color:#e3f6ea}
.tb-lista .tb-reg .tb-e{background:#fff}
.tb-lleno .tb-card{background:var(--c);color:#fff;border-color:rgba(255,255,255,.75);border-left-color:rgba(0,0,0,.28)}.tb-lleno .tb-card:active{background:var(--c);filter:brightness(.92)}.tb-lleno .tb-card small,.tb-lleno .tb-go{color:#fff}.tb-lleno .tb-card .tb-e{background:#fff}.tb-lleno .tb-reg{background:var(--dc-verde,#1F7A46)}
.tb-bloq{opacity:.85}
.tb-reg{grid-column:1/-1;min-height:84px;background:#eafaf0}
`}</style>
    </div>,
    document.body
  );
}

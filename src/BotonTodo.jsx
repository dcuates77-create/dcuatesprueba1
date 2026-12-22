// BOTÓN «TODO LO QUE HAY» (e127) — acceso al índice general por áreas desde cualquier sección.
// Sin dependencias: solo lanza el evento que escucha TodoLoQueHay.jsx (montado en RegistroPrevio).
import React from "react";

export const lanzarTodo = () => window.dispatchEvent(new CustomEvent("dcuates:abrir-todo"));

export default function BotonTodo({ onAntes }) {
  return (
    <div className="bt-wrap">
      <button type="button" className="bt-b" data-testid="btn-todo-lo-que-hay" onClick={() => { if (onAntes) onAntes(); lanzarTodo(); }}>
        <span className="bt-e" aria-hidden="true">🧭</span>
        <span className="bt-t"><b>TODO LO QUE HAY</b><small>Índice general por áreas</small></span>
        <span className="bt-g" aria-hidden="true">›</span>
      </button>
      <style>{`
.bt-wrap{margin:12px 0}
.bt-b{width:100%;display:flex;align-items:center;gap:12px;min-height:68px;padding:8px 14px;border:2px solid #fff;border-bottom-width:6px;border-radius:18px;background:#0F766E;color:#fff;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 12px rgba(0,0,0,.2)}
.bt-b:active{transform:translateY(2px)}
.bt-e{width:42px;height:42px;flex:none;display:grid;place-items:center;border-radius:14px;background:#fff;font-size:24px}
.bt-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.bt-t b{font-size:16px;font-weight:900;letter-spacing:.02em}
.bt-t small{font-size:12.5px;font-weight:700;color:#d6f5f0}
.bt-g{font-size:26px;font-weight:900}
`}</style>
    </div>
  );
}

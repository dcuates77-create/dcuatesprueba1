// TODO LO QUE HAY (e126) — ventana con todas las opciones de registro e información, por áreas y en extenso (con su descripción).
// Se abre con abrirTodo() o el evento dcuates:abrir-todo. Se monta UNA vez (dentro de RegistroPrevio).
import CintilloContextual from "./CintilloContextual.jsx"; // e145
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { GRUPOS_TODO, lanzarOpcion } from "./datos/todoLoQueHay.js";
import { registrar } from "./analitica.js";
import BotonCompartir from "./BotonCompartir.jsx";
import { LogoDcuates } from "./componentes/LogoDcuates.jsx";

export const abrirTodo = () => window.dispatchEvent(new CustomEvent("dcuates:abrir-todo"));

export default function TodoLoQueHay() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);
  const oculta = useAtras(abierto, cerrar, { hub: true }); // e130: se oculta al abrir una opción y reaparece al cerrarla
  useEffect(() => {
    const f = () => { registrar("todo_lo_que_hay_abierto"); setAbierto(true); };
    window.addEventListener("dcuates:abrir-todo", f);
    return () => window.removeEventListener("dcuates:abrir-todo", f);
  }, []);
  if (!abierto) return null;
  const elegir = (it) => { registrar("todo_lo_que_hay_opcion", { t: String(it.t).slice(0, 40) }); if (it.seccion) setAbierto(false); setTimeout(() => lanzarOpcion(it), it.seccion ? 120 : 60); };
  return createPortal(
    <div className="tq-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Todo lo que hay" onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}>
      <style>{CSS}</style>
      <div className="tq-caja">
        <div className="tq-cab">
          <b><LogoDcuates alto={28} /></b>
          <BotonCompartir hash="todo-lo-que-hay" titulo="DCUATES — Todo lo que hay" texto="Registros y opciones de DCUATES" variante="circulo" />
          <button type="button" className="tq-x" onClick={cerrar} aria-label="Cerrar">✕</button>
        </div>
        <CintilloContextual donde="todo" />
        <h2 className="tq-h">🧭 TODO LO QUE HAY</h2>
        <p className="tq-i">Todos los registros y secciones de información, agrupados por área. Elige el que necesites.</p>
        {GRUPOS_TODO.map((g) => (
          <section key={g.t} className="tq-g">
            <h3>{g.t}</h3>
            {g.items.map((it) => (
              <button key={g.t + it.t} type="button" className="tq-b" onClick={() => elegir(it)}>
                <span aria-hidden="true">{it.emoji}</span>
                <span><b>{it.t}</b>{it.d ? <small>{it.d}</small> : null}</span>
              </button>
            ))}
          </section>
        ))}
      </div>
    </div>,
    document.body
  );
}
const CSS = `
.tq-fondo{position:fixed;inset:0;z-index:96;background:rgba(15,25,20,.65);display:flex;align-items:flex-end;justify-content:center;font-family:Nunito,system-ui,sans-serif}
.tq-caja{background:var(--dc-fondo,#FBF7EC);width:100%;max-width:560px;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:24px 24px 0 0;padding:0 12px 22px;color:#0f2d1e}
.tq-cab{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;background:var(--dc-fondo,#FBF7EC);padding:12px 2px 8px;border-bottom:1px solid rgba(15,45,30,.15)}
.tq-cab>b{flex:1;font-size:18px;font-weight:900;display:flex;align-items:center}
.tq-h{margin:8px 0 2px;text-align:center;font-size:22px;font-weight:900;color:#0f2d1e}
.tq-x{width:40px;height:40px;border:0;border-radius:50%;background:#0f2d1e;color:#fff;font-size:17px;cursor:pointer}
.tq-i{margin:8px 2px;font-size:14px;font-weight:700}
.tq-g{margin-top:12px}.tq-g h3{margin:0 0 6px;font-size:13px;font-weight:900;text-transform:uppercase;color:#7a4a00}
.tq-b{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin-bottom:6px;padding:8px 12px;border:2px solid #cbd8cf;border-radius:14px;background:#fff;color:#0f2d1e;font:inherit;text-align:left;cursor:pointer}
.tq-b>span:first-child{font-size:24px}.tq-b>span:last-child{display:flex;flex-direction:column}.tq-b b{font-size:15px;font-weight:900}.tq-b small{font-size:12.5px;font-weight:700;color:#3d5a49}
`;

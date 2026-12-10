// Selector de ámbito (e105b): Local · Nacional · Internacional (y «Todos» donde solo se mira). Controlado: quien lo usa guarda lo elegido.
import React from "react";
import { AMBITOS, TODOS } from "./utilidades/ambito.js";

const CSS = `.am-s{display:flex;gap:6px;flex-wrap:wrap}
.am-s button{flex:1 1 88px;min-height:46px;padding:4px 8px;border:2px solid #cfd8cf;border-radius:14px;background:#fff;color:#0f2d1e;font:inherit;font-size:13.5px;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;line-height:1.1}
.am-s button.on{color:#fff}.am-s button:focus-visible{outline:3px solid #0f2d1e;outline-offset:2px}`;
export default function AmbitoSelector({ valor = "", onChange, conTodos = false, etiqueta = "Ámbito", prefijo = "ambito" }) {
  const lista = conTodos ? [...AMBITOS, TODOS] : AMBITOS;
  return (
    <div className="am-s" role="radiogroup" aria-label={etiqueta} data-testid="ambito-selector">
      <style>{CSS}</style>
      {lista.map((a) => (
        <button key={a.k} type="button" role="radio" aria-checked={valor === a.k} className={valor === a.k ? "on" : ""} style={valor === a.k ? { background: a.c, borderColor: a.c } : { borderColor: a.c + "88" }} data-testid={prefijo + "-" + a.k}
          onClick={() => onChange && onChange(a.k)}>
          <span aria-hidden="true">{a.e}</span>{a.k === "Todos" ? "Todos" : a.k}
        </button>
      ))}
    </div>
  );
}

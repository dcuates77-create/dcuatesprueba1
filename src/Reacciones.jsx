// Botones de reacción (e104a): 👍 Me gusta · ❤️ Me encanta · ⭐ Útil. Ver utilidades/reacciones.js.
import React, { useEffect } from "react";
import { TIPOS_REACCION, useReaccion, alternarReaccion } from "./utilidades/reacciones.js";

const CSS = `.rx-f{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px;align-items:center}
.rx-b{display:inline-flex;align-items:center;gap:5px;min-height:40px;padding:5px 11px;border:1.5px solid #cfd8cf;border-radius:999px;background:#fff;color:#0f2d1e;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;line-height:1}
.rx-b span[aria-hidden]{font-size:17px;line-height:1}.rx-b small{font-size:12px;font-weight:800;color:#4a5b52}.rx-b b{font-weight:900;min-width:1ch}
.rx-b.on{background:#E8F5EC;border-color:#1F7A46;color:#0f2d1e}.rx-b.on small{color:#0f2d1e}.rx-b:focus-visible{outline:3px solid #0f2d1e;outline-offset:2px}
.rx-c .rx-b{min-height:36px;padding:3px 9px;font-size:13px}.rx-c .rx-b small{display:none}`;
let puesto = false;
function usarEstilo() {
  useEffect(() => { if (puesto || typeof document === "undefined") return; puesto = true; const s = document.createElement("style"); s.setAttribute("data-rx", "1"); s.textContent = CSS; document.head.appendChild(s); }, []);
}
export default function Reacciones({ clave, tipos = "meu", compacto = false, etiqueta = "Reacciona" }) {
  usarEstilo();
  const { cuentas, mias } = useReaccion(clave);
  if (!clave) return null;
  return (
    <div className={"rx-f" + (compacto ? " rx-c" : "")} role="group" aria-label={etiqueta} data-testid="reacciones" data-clave={clave}>
      {TIPOS_REACCION.filter(([r]) => tipos.includes(r)).map(([r, e, t], i) => {
        const on = mias.includes(r), n = cuentas[{ m: 0, e: 1, u: 2 }[r]] || 0;
        return (
          <button key={r} type="button" className={"rx-b" + (on ? " on" : "")} aria-pressed={on} aria-label={`${t}${n ? ` (${n})` : ""}`} data-testid={"rx-" + r}
            onClick={(ev) => { ev.stopPropagation(); alternarReaccion(clave, r); }}>
            <span aria-hidden="true">{e}</span><small>{t}</small>{n > 0 && <b data-testid={"rx-n-" + r}>{n}</b>}
          </button>
        );
      })}
    </div>
  );
}

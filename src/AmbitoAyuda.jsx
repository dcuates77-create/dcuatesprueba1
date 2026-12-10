// Ventana «¿Qué significa cada ámbito?» (e106a). Un enlace + una ventana corta con el sentido de Local, Nacional e Internacional.
// Se usa en los formularios y, en la e106b, dentro de ¿Qué es DCUATES?
import React, { useEffect, useState } from "react";
import { AMBITOS, NOTA_COBERTURA } from "./utilidades/ambito.js";

const CSS = `.aa-b{background:none;border:0;padding:4px 0;color:#0B6E78;font:inherit;font-size:13px;font-weight:900;text-decoration:underline;cursor:pointer;text-align:left;min-height:32px}
.aa-f{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
.aa-v{background:#fff;width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:14px 14px 18px;box-sizing:border-box;font-family:Nunito,system-ui,sans-serif;color:#0f2d1e}
.aa-v h3{margin:0 0 4px;font-size:18px;font-weight:900}.aa-v>p{margin:0 0 10px;font-size:13.5px;font-weight:700;line-height:1.35}
.aa-t{border:2px solid;border-radius:14px;padding:9px 11px;margin:0 0 8px}.aa-t b{display:block;font-size:14.5px;font-weight:900}.aa-t i{display:block;font-style:normal;font-size:12px;font-weight:900;opacity:.85;margin:1px 0 3px}.aa-t span{font-size:13.5px;font-weight:700;line-height:1.35}
.aa-n{font-size:12.5px;font-weight:700;color:#4a5b52;line-height:1.35;margin:4px 0 10px}
.aa-x{width:100%;min-height:48px;border:0;border-radius:999px;background:#0B6E78;color:#fff;font:inherit;font-weight:900;font-size:15px;cursor:pointer}`;
const PARA = {
  Local: "Para lo cercano: personas, negocios y proyectos de Ecatepec, sus alrededores y la CDMX. Puede haber actividades presenciales, según la capacidad y la ubicación.",
  Nacional: "Para quien escribe desde otra ciudad o estado de México. Te damos orientación y vinculación con otras localidades, sobre todo de forma digital.",
  Internacional: "Para quien escribe desde otro país. Intercambiamos conocimientos, experiencias y proyectos, y te orientamos y vinculamos en línea."
};
export default function AmbitoAyuda({ etiqueta = "¿Qué significa cada ámbito?" }) {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    if (!abierto) return undefined;
    const t = (e) => { if (e.key === "Escape") setAbierto(false); };
    window.addEventListener("keydown", t); return () => window.removeEventListener("keydown", t);
  }, [abierto]);
  return (
    <>
      <style>{CSS}</style>
      <button type="button" className="aa-b" onClick={() => setAbierto(true)} data-testid="ambito-ayuda">ⓘ {etiqueta}</button>
      {abierto && (
        <div className="aa-f" onClick={() => setAbierto(false)} data-testid="ambito-ayuda-ventana">
          <div className="aa-v" role="dialog" aria-modal="true" aria-label="Qué significa cada ámbito" onClick={(e) => e.stopPropagation()}>
            <h3>¿Qué significa cada ámbito?</h3>
            <p>Nos ayuda a saber desde dónde escribes y a darte la mejor orientación. Es una guía, no un límite: puedes sumar desde cualquier lugar.</p>
            {AMBITOS.map((a) => (
              <div key={a.k} className="aa-t" style={{ borderColor: a.c, background: a.f }} data-testid={"aa-" + a.k}>
                <b style={{ color: a.c }}>{a.e} {a.t}</b><i>{a.h}</i><span>{PARA[a.k]} {a.d}</span>
              </div>
            ))}
            <p className="aa-n">{NOTA_COBERTURA}</p>
            <button type="button" className="aa-x" onClick={() => setAbierto(false)}>Entendido</button>
          </div>
        </div>
      )}
    </>
  );
}

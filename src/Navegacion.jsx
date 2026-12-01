// CONFIGURACIÓN DE NAVEGACIÓN (e107): ventana con tamaño de letra, alto contraste, menos movimiento y lectura en voz alta.
// Reutiliza OpcionesLeer (lo que ya existía); se recuerda en el teléfono. Dos botones: uno grande con texto y un icono «A a A» para los formularios.
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { OpcionesLeer } from "./accesibilidad.jsx";

const CSS = `.nv-f{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}
.nv-v{background:#fff;width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:14px 14px 18px;box-sizing:border-box;font-family:Nunito,system-ui,sans-serif;color:#0f2d1e}
.nv-v h3{margin:0 0 4px;font-size:18px;font-weight:900}.nv-v p{margin:0 0 10px;font-size:13.5px;font-weight:700;line-height:1.35}
.nv-x{width:100%;min-height:48px;margin-top:12px;border:0;border-radius:999px;background:#0B6E78;color:#fff;font:inherit;font-weight:900;font-size:15px;cursor:pointer}
.nv-g{display:flex;align-items:center;gap:10px;width:calc(100% - 0px);box-sizing:border-box;margin:8px 0;padding:10px 12px;border:2px solid #0B6E78;border-radius:14px;background:#E3F4F5;color:#0B4F57;font:inherit;text-align:left;cursor:pointer}
.nv-g .nv-a{flex:none}.nv-g b{display:block;font-size:14px;font-weight:900;letter-spacing:.02em}.nv-g small{display:block;font-size:12.5px;font-weight:700;line-height:1.3}
.nv-i{display:inline-flex;align-items:flex-end;gap:1px;min-width:44px;min-height:36px;padding:3px 8px;border:2px solid #0B6E78;border-radius:10px;background:#fff;color:#0B6E78;font-family:Nunito,system-ui,sans-serif;font-weight:900;line-height:1;cursor:pointer;justify-content:center}
.nv-a{display:inline-flex;align-items:flex-end;gap:1px;font-weight:900;line-height:1;color:#0B6E78}`;
const Letras = ({ c }) => (
  <span className={c} aria-hidden="true"><span style={{ fontSize: 11 }}>A</span><span style={{ fontSize: 15 }}>A</span><span style={{ fontSize: 21 }}>A</span></span>
);
function Ventana({ onCerrar }) {
  useEffect(() => { const t = (e) => { if (e.key === "Escape") onCerrar(); }; window.addEventListener("keydown", t); return () => window.removeEventListener("keydown", t); }, [onCerrar]);
  return createPortal(
    <div className="nv-f" onClick={onCerrar} data-testid="nv-ventana">
      <style>{CSS}</style>
      <div className="nv-v" role="dialog" aria-modal="true" aria-label="Configuración de navegación" onClick={(e) => e.stopPropagation()}>
        <h3>Configuración de navegación</h3>
        <p>Si no alcanzas a ver bien los textos, botones o imágenes de la página, elige aquí el tamaño de letra y otras características para una mejor experiencia al navegar, leer y escribir en DCUATES. Se recuerda en este teléfono.</p>
        <OpcionesLeer />
        <button type="button" className="nv-x" onClick={onCerrar}>Listo</button>
      </div>
    </div>, document.body);
}
// Botón grande con texto (¿Qué es DCUATES?).
export function BotonConfigNavegacion() {
  const [ab, setAb] = useState(false);
  return (
    <>
      <style>{CSS}</style>
      <button type="button" className="nv-g" onClick={() => setAb(true)} data-testid="nv-config">
        <Letras c="nv-a" />
        <span><b>CONFIGURACIÓN DE NAVEGACIÓN</b><small>¿No alcanzas a ver bien los textos, botones o imágenes? Elige el tamaño de letra y otras características para navegar mejor.</small></span>
      </button>
      {ab && <Ventana onCerrar={() => setAb(false)} />}
    </>
  );
}
// Icono pequeño «A a A» para formularios y hojas de registro.
export default function BotonNavegacion({ className = "" }) {
  const [ab, setAb] = useState(false);
  return (
    <>
      <style>{CSS}</style>
      <button type="button" className={"nv-i " + className} onClick={() => setAb(true)} aria-label="Tamaño y contraste de letra, y leer en voz alta" title="Tamaño y contraste de letra, y leer en voz alta" data-testid="nv-icono">
        <span style={{ fontSize: 10 }}>A</span><span style={{ fontSize: 14 }}>A</span><span style={{ fontSize: 19 }}>A</span>
      </button>
      {ab && <Ventana onCerrar={() => setAb(false)} />}
    </>
  );
}

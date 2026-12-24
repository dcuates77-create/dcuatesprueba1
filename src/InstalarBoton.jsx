// Botón «📲 Pon DCUATES como app en tu celular» (Bienvenida, Inicio y «¿Qué necesitas?») + ventana con los pasos.
// BotonInstalar: dispara el evento dcuates:instalar. GuiaInstalarHost (montado una vez en App): Android/PC usan el aviso del navegador; iPhone y otros ven los pasos.
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { esIOS, instalarApp, puedeInstalar, suscribirPWA, yaInstalada } from "./pwa.js";
import { useAtras } from "./atras.js";
import { registrar } from "./analitica.js";

export const abrirInstalar = (desde) => { try { registrar("instalar_boton", { desde: desde || "" }); } catch (e) {} window.dispatchEvent(new CustomEvent("dcuates:instalar")); };

export function BotonInstalar({ desde, estilo, className }) {
  const [, forzar] = useState(0);
  useEffect(() => suscribirPWA(() => forzar((n) => n + 1)), []);
  if (yaInstalada()) return null;
  return (
    <button type="button" className={"ib-b " + (className || "")} style={estilo} onClick={() => abrirInstalar(desde)} data-testid="boton-instalar">
      <span aria-hidden="true">📲</span>
      <span><b>Pon DCUATES como app en tu celular</b><small>Un ícono en tu pantalla, sin barra del navegador</small></span>
      <style>{`.ib-b{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;margin:8px 0;padding:8px 12px;border:2px solid #0f2d1e;border-radius:16px;background:#facc15;color:#0f2d1e;font:inherit;text-align:left;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.25)}
.ib-b>span:first-child{font-size:28px;line-height:1}.ib-b b{display:block;font-size:15.5px;font-weight:900;line-height:1.2}.ib-b small{display:block;font-size:12.5px;font-weight:700;opacity:.85}`}</style>
    </button>
  );
}

export default function GuiaInstalarHost() {
  const [abierta, setAbierta] = useState(false);
  const cerrar = () => setAbierta(false);
  const oculta = useAtras(abierta, cerrar, { hub: true });
  useEffect(() => {
    const f = async () => {
      if (puedeInstalar()) { try { await instalarApp(); } catch (e) {} return; }
      setAbierta(true);
    };
    window.addEventListener("dcuates:instalar", f);
    return () => window.removeEventListener("dcuates:instalar", f);
  }, []);
  if (!abierta) return null;
  const ios = esIOS();
  return createPortal(
    <div className="ib-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Instalar DCUATES como app" onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}>
      <div className="ib-caja">
        <div className="ib-cab"><b>📲 Instala DCUATES como app</b><button type="button" onClick={cerrar} aria-label="Cerrar">✕</button></div>
        <p>Tendrás el ícono en tu pantalla de inicio y se abrirá como una app, sin barra del navegador. No ocupa casi espacio y no cuesta nada.</p>
        {ios ? (
          <ol><li>Abre esta página en <b>Safari</b>.</li><li>Toca el botón <b>Compartir</b> (cuadro con flecha hacia arriba).</li><li>Elige <b>«Agregar a inicio»</b> y confirma.</li></ol>
        ) : (
          <ol><li><b>Android (Chrome):</b> toca los tres puntos ⋮ y elige <b>«Instalar app»</b> o <b>«Agregar a la pantalla principal»</b>.</li><li><b>PC (Chrome o Edge):</b> en la barra de direcciones toca el ícono de instalar ⊕ y confirma.</li><li><b>iPhone:</b> en Safari, Compartir → <b>«Agregar a inicio»</b>.</li></ol>
        )}
        <button type="button" className="ib-ok" onClick={cerrar}>Entendido</button>
      </div>
      <style>{`.ib-fondo{position:fixed;inset:0;z-index:210;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px}
.ib-caja{width:100%;max-width:460px;max-height:88vh;overflow:auto;background:#fff;color:#1f2a37;border-radius:18px;padding:14px;border:3px solid #facc15}
.ib-cab{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:17px}.ib-cab button{width:40px;height:40px;border:0;border-radius:50%;background:#eee;font-size:18px;cursor:pointer}
.ib-caja p{font-size:15px;font-weight:600;line-height:1.4}.ib-caja ol{margin:8px 0;padding-left:20px;font-size:15px;font-weight:700;line-height:1.4;display:flex;flex-direction:column;gap:8px}
.ib-ok{width:100%;min-height:48px;border:0;border-radius:14px;background:#1F7A44;color:#fff;font:inherit;font-weight:900;font-size:16px;cursor:pointer}
@media(min-width:640px){.ib-fondo{align-items:center}}`}</style>
    </div>, document.body);
}

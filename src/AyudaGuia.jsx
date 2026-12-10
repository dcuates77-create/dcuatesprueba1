// e103 · Botón «❓ Cómo funciona» que abre una guía corta paso a paso.
// El texto base vive en datos/guias.js; la pestaña «Guias» de la hoja puede cambiarlo sin tocar código.
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { registrar } from "./analitica.js";
import { GOOGLE_SHEETS_URL, WHATSAPP_NUMERO } from "./datos/config.js";
import { GUIAS_BASE } from "./datos/guias.js";

const LLAVE = "dc_guias1", VIDA = 6 * 3600 * 1000;
let pendiente = null, remotas = null;
const leerCache = () => { try { const o = JSON.parse(localStorage.getItem(LLAVE) || "null"); return o && Date.now() - o.t < VIDA && o.g ? o.g : null; } catch (e) { return null; } };
// Una sola consulta por visita; si falla se usa el texto base.
export function cargarGuias() {
  if (remotas) return Promise.resolve(remotas);
  const c = leerCache(); if (c) { remotas = c; return Promise.resolve(c); }
  if (pendiente) return pendiente;
  pendiente = (async () => {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const j = await (await fetch(`${GOOGLE_SHEETS_URL}?a=guias`, { signal: ctl.signal })).json();
      const m = {}; if (j && j.ok && Array.isArray(j.g)) j.g.forEach((x) => { if (x && x.k && x.t && Array.isArray(x.p) && x.p.length) m[x.k] = x; });
      remotas = m; try { localStorage.setItem(LLAVE, JSON.stringify({ t: Date.now(), g: m })); } catch (e) { /* sin almacenamiento */ }
    } catch (e) { remotas = {}; } finally { clearTimeout(t); pendiente = null; }
    return remotas;
  })();
  return pendiente;
}
const ROLES = { Negocio: "Para dueños de negocio", Vendedor: "Para vendedores", Comprador: "Para quien compra", Vecino: "Para vecinos y Cuates" };

function Guia({ clave, onCerrar }) {
  useAtras(true, onCerrar);
  const base = GUIAS_BASE[clave];
  const [g, setG] = useState(base ? { t: base.t, p: base.p, r: base.rol } : null);
  useEffect(() => {
    let vivo = true;
    cargarGuias().then((m) => { const x = m && m[clave]; if (vivo && x) setG({ t: x.t, p: x.p, r: x.r || (base && base.rol) || "" }); });
    return () => { vivo = false; };
  }, [clave]); // eslint-disable-line
  if (!g) return null;
  return createPortal(
    <div className="ay-fondo" role="dialog" aria-modal="true" aria-label={g.t} onClick={onCerrar} data-testid="ayuda-guia">
      <style>{CSS}</style>
      <div className="ay-caja" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ay-x" onClick={onCerrar} aria-label="Cerrar">✕</button>
        {ROLES[g.r] && <small className="ay-rol">{ROLES[g.r]}</small>}
        <h3 data-testid="ayuda-titulo">{g.t}</h3>
        <ol>{g.p.map((x, i) => <li key={i}>{x}</li>)}</ol>
        <a className="ay-wa" href={`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent("Hola DCUATES, tengo una duda: " + g.t)}`} target="_blank" rel="noopener noreferrer" onClick={() => registrar("ayuda_whatsapp", { k: clave })}>💬 ¿Sigues con dudas? Escríbenos</a>
        <button type="button" className="ay-ok" onClick={onCerrar}>Entendido</button>
      </div>
    </div>,
    document.body
  );
}

export default function BotonAyuda({ clave, texto = "❓ ¿Cómo funciona?", className = "" }) {
  const [abierta, setAbierta] = useState(false);
  if (!GUIAS_BASE[clave]) return null;
  return (
    <>
      <style>{CSS_BOTON}</style>
      <button type="button" className={"ay-b " + className} data-testid={"ayuda-" + clave} onClick={() => { registrar("ayuda_abrir", { k: clave }); setAbierta(true); }}>{texto}</button>
      {abierta && <Guia clave={clave} onCerrar={() => setAbierta(false)} />}
    </>
  );
}

const CSS_BOTON = `.ay-b{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border-radius:999px;border:2px solid #3B82C4;background:#F1F7FD;color:#1D5A91;font:900 13.5px Nunito,system-ui,sans-serif;cursor:pointer;align-self:flex-start}.ay-b:active{transform:scale(.97)}.ay-b:focus-visible{outline:3px solid #FFD54F;outline-offset:2px}`;
const CSS = `
.ay-fondo{position:fixed;inset:0;z-index:99;background:rgba(15,25,20,.7);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;font-family:Nunito,system-ui,sans-serif}
.ay-caja{position:relative;width:100%;max-width:400px;max-height:90vh;overflow-y:auto;background:#fff;color:#1b2b22;border-radius:20px;padding:16px 16px 14px;box-sizing:border-box}
.ay-caja h3{margin:2px 34px 8px 0;font-size:18px;font-weight:900;color:#0B6E78;line-height:1.2}
.ay-rol{display:inline-block;margin-bottom:4px;padding:1px 10px;border-radius:999px;background:#E3F4E8;color:#0A6A32;font-weight:900;font-size:11.5px}
.ay-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;border:0;background:#eceff1;font-size:16px;cursor:pointer}
.ay-caja ol{margin:0 0 10px;padding:0 0 0 20px;display:flex;flex-direction:column;gap:8px}.ay-caja li{font-size:14.5px;line-height:1.4;font-weight:700;padding-left:2px}.ay-caja li::marker{font-weight:900;color:#E8731A}
.ay-wa{display:flex;align-items:center;justify-content:center;min-height:46px;margin:6px 0;border-radius:14px;background:#128c4a;color:#fff;font-weight:900;font-size:14px;text-decoration:none;text-align:center;padding:0 10px}
.ay-ok{all:unset;box-sizing:border-box;width:100%;min-height:46px;border-radius:14px;border:2px solid #0B6E78;color:#0B6E78;font-weight:900;text-align:center;cursor:pointer;display:flex;align-items:center;justify-content:center}
`;

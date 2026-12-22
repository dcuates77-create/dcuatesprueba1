// GACETA DCUATES (e128, versión provisional): bitácora y noticias. Datos: hoja de Google, pestaña «Gaceta DCUATES» (doGet ?a=gaceta).
// Si la hoja no responde o está vacía se muestran los ejemplos de datos/loNuevo.js. La estructura final se define después.
// Botón de entrada: <GacetaBoton /> (debajo de «Vida en DCUATES»). Ventana: evento dcuates:abrir-gaceta (detail = id del artículo, opcional).
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { registrar } from "./analitica.js";
import BotonCompartir from "./BotonCompartir.jsx";
import { cargarGaceta } from "./utilidades/hojaPublica.js";
import { EJEMPLOS_GACETA } from "./datos/loNuevo.js";

export const abrirGaceta = (id) => window.dispatchEvent(new CustomEvent("dcuates:abrir-gaceta", { detail: id || "" }));

let memo = null;
function useGaceta() {
  const [items, setItems] = useState(memo || EJEMPLOS_GACETA);
  useEffect(() => {
    let vivo = true;
    cargarGaceta().then((x) => { if (!vivo) return; memo = Array.isArray(x) && x.length ? x : null; setItems(memo || EJEMPLOS_GACETA); }).catch(() => {});
    return () => { vivo = false; };
  }, []);
  return [...items].filter((x) => x && x.titulo).sort((a, b) => (String(a.fecha) < String(b.fecha) ? 1 : -1));
}
const fechaLarga = (iso) => { try { const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return iso; } };

export function GacetaBoton() {
  return (
    <section className="gz-sec" aria-label="Gaceta DCUATES" data-testid="gaceta-boton">
      <style>{CSS_BTN}</style>
      <button type="button" className="gz-b" onClick={() => { registrar("gaceta_boton"); abrirGaceta(); }}>
        <span className="gz-e" aria-hidden="true">📰</span>
        <span className="gz-t"><b>GACETA DCUATES</b><small>Noticias, bitácora de proyectos e información de valor</small></span>
        <span className="gz-g" aria-hidden="true">›</span>
      </button>
    </section>
  );
}

export default function GacetaHost() {
  const [abierto, setAbierto] = useState(false);
  const [sel, setSel] = useState("");
  const items = useGaceta();
  const cerrar = () => { setAbierto(false); setSel(""); };
  const oculta = useAtras(abierto, cerrar);
  useEffect(() => { const f = (e) => { setSel(e.detail || ""); setAbierto(true); registrar("gaceta_abierta"); }; window.addEventListener("dcuates:abrir-gaceta", f); return () => window.removeEventListener("dcuates:abrir-gaceta", f); }, []);
  if (!abierto) return null;
  const art = sel ? items.find((x) => String(x.id) === String(sel)) : null;
  return createPortal(
    <div className="gz-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Gaceta DCUATES" onClick={(e) => { if (e.target === e.currentTarget) cerrar(); }}>
      <style>{CSS}</style>
      <div className="gz-caja">
        <div className="gz-cab">
          {art && <button type="button" className="gz-atras" onClick={() => setSel("")} aria-label="Volver a la lista">‹</button>}
          <b>📰 GACETA DCUATES</b>
          <BotonCompartir hash="" titulo="GACETA DCUATES" texto="Noticias e información de valor de DCUATES" variante="circulo" />
          <button type="button" className="gz-x" onClick={cerrar} aria-label="Cerrar">✕</button>
        </div>
        {!art && <p className="gz-i">La bitácora de lo que pasa en DCUATES: noticias, avances de los proyectos e información de valor.</p>}
        {!art && items.length === 0 && <p className="gz-v">Aún no hay artículos. ¡Vuelve pronto!</p>}
        {!art && items.map((x) => (
          <button key={x.id} type="button" className="gz-it" data-testid="gaceta-item" onClick={() => { registrar("gaceta_item", { id: String(x.id).slice(0, 30) }); setSel(String(x.id)); }}>
            <small>{x.categoria ? x.categoria + " · " : ""}{fechaLarga(x.fecha)}</small>
            <b>{x.titulo}</b>{x.resumen && <span>{x.resumen}</span>}
          </button>
        ))}
        {art && (
          <article className="gz-art">
            <small>{art.categoria ? art.categoria + " · " : ""}{fechaLarga(art.fecha)}</small>
            <h2>{art.titulo}</h2>
            {art.imagen && /^https?:\/\//i.test(art.imagen) && <img src={art.imagen} alt="" loading="lazy" />}
            {String(art.cuerpo || art.resumen || "").split(/\n+/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
            {art.enlace && /^https?:\/\//i.test(art.enlace) && <a className="gz-lk" href={art.enlace} target="_blank" rel="noopener noreferrer">Ver más ›</a>}
          </article>
        )}
      </div>
    </div>, document.body);
}

const CSS_BTN = `
.gz-sec{margin:0 12px 12px}
.gz-b{width:100%;display:flex;align-items:center;gap:12px;min-height:68px;padding:8px 14px;border:2px solid #fff;border-bottom-width:6px;border-radius:18px;background:#7a5ad8;color:#fff;font-family:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 12px rgba(0,0,0,.2)}
.gz-e{width:42px;height:42px;flex:none;display:grid;place-items:center;border-radius:14px;background:#fff;font-size:24px}
.gz-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.gz-t b{font-size:16px;font-weight:900}.gz-t small{font-size:12.5px;font-weight:700;color:#ece6ff}
.gz-g{font-size:26px;font-weight:900}
`;
const CSS = `
.gz-fondo{position:fixed;inset:0;z-index:97;background:rgba(15,25,20,.65);display:flex;align-items:flex-end;justify-content:center;font-family:Nunito,system-ui,sans-serif}
.gz-caja{width:100%;max-width:520px;max-height:92vh;overflow-y:auto;background:#faf7ff;border-radius:22px 22px 0 0;padding:12px 14px 22px;border-top:6px solid #7a5ad8}
@media(min-width:640px){.gz-fondo{align-items:center}.gz-caja{border-radius:22px}}
.gz-cab{display:flex;align-items:center;gap:8px;position:sticky;top:-12px;background:#faf7ff;padding:8px 0;z-index:2}
.gz-cab b{flex:1;font-size:19px;font-weight:900;color:#2b1d5a}
.gz-x,.gz-atras{width:40px;height:40px;border-radius:999px;border:2px solid #2b1d5a;background:#fff;font-size:20px;font-weight:900;cursor:pointer}
.gz-i{margin:2px 0 10px;font-size:13.5px;font-weight:700;color:#475569}
.gz-v{padding:18px;text-align:center;font-weight:800;color:#475569}
.gz-it{width:100%;display:flex;flex-direction:column;gap:3px;margin:0 0 8px;padding:10px 12px;border:2px solid #d9cff7;border-radius:14px;background:#fff;text-align:left;font-family:inherit;color:#2b1d5a;cursor:pointer}
.gz-it small,.gz-art small{font-size:11.5px;font-weight:800;color:#7a5ad8;text-transform:uppercase;letter-spacing:.03em}
.gz-it b{font-size:15.5px;font-weight:900;line-height:1.2}.gz-it span{font-size:13px;font-weight:700;color:#475569}
.gz-art h2{margin:4px 0 10px;font-size:21px;font-weight:900;line-height:1.2;color:#2b1d5a}
.gz-art img{width:100%;border-radius:14px;margin:0 0 10px}
.gz-art p{margin:0 0 10px;font-size:15px;line-height:1.45;color:#1f2937}
.gz-lk{display:inline-block;margin-top:4px;padding:8px 16px;border-radius:999px;background:#7a5ad8;color:#fff;font-weight:900;text-decoration:none}
`;

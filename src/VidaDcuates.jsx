// «VIDA EN DCUATES» (e104b): contador de la comunidad, emprendimiento de la semana, lo más querido y novedades. Datos: doGet ?a=comunidad.
// Si la hoja no responde, está apagado (AjustesNegocios) o no hay nada que mostrar, no se dibuja nada.
import React, { useEffect, useState } from "react";
import { pedir, categoriaDe } from "./datos/negocios.js";
import { abrirNegocio } from "./NegocioCuate.jsx";
import { registrar } from "./analitica.js";
import Reacciones from "./Reacciones.jsx";
import { ImagenSegura } from "./componentes/MediaInteligente.jsx";

let memo = null, prom = null;
const cargar = () => prom || (prom = pedir("a=comunidad").then((j) => { memo = j && j.ok && j.on ? j : { off: true }; return memo; }).catch(() => { prom = null; return { off: true }; }));
const num = (n) => Number(n || 0).toLocaleString("es-MX");

function Chip({ x, extra, tag }) {
  const c = categoriaDe(x.c);
  return (
    <button type="button" className="vd-chip" data-testid="vida-chip" onClick={() => { registrar("vida_abrir", { t: tag, s: x.s }); abrirNegocio(x.s); }}>
      <span className="vd-lg">{x.l ? <ImagenSegura src={x.l} alt="" icono={c.e} /> : <span aria-hidden="true">{c.e}</span>}</span>
      <b>{x.n}</b>{extra && <small>{extra}</small>}
    </button>
  );
}
export default function VidaDcuates() {
  const [d, setD] = useState(memo);
  useEffect(() => { let vivo = true; cargar().then((j) => { if (vivo) setD(j); }); return () => { vivo = false; }; }, []);
  if (!d || d.off || !d.ok) return null;
  const q = d.q || [], nu = d.nu || [], dest = d.d;
  const cifras = [["👥", d.cu, "Cuates"], ["🏪", d.ne, "emprendimientos"], ["❤️", d.re, "reacciones"]].filter((c) => c[1] > 0);
  if (!cifras.length && !q.length && !nu.length && !dest) return null;
  const cd = dest ? categoriaDe(dest.c) : null;
  return (
    <section className="vd" aria-label="Vida en DCUATES" data-testid="vida-dcuates">
      <style>{CSS}</style>
      <h2>💛 VIDA EN DCUATES</h2>
      {cifras.length > 0 && <p className="vd-cif" data-testid="vida-contador">{cifras.map(([e, n, t]) => <span key={t}><span aria-hidden="true">{e}</span> <b>{num(n)}</b> {t}</span>)}</p>}
      {dest && (
        <div className="vd-dest" data-testid="vida-destacado">
          <small>🌟 EMPRENDIMIENTO DE LA SEMANA</small>
          <button type="button" className="vd-dbtn" onClick={() => { registrar("vida_abrir", { t: "destacado", s: dest.s }); abrirNegocio(dest.s); }}>
            <span className="vd-lg vd-lg2">{dest.l ? <ImagenSegura src={dest.l} alt="" icono={cd.e} /> : <span aria-hidden="true">{cd.e}</span>}</span>
            <span><b>{dest.n}</b>{dest.e && <em>{dest.e}</em>}<i>{cd.e} {cd.nombre}</i></span>
            <span aria-hidden="true">›</span>
          </button>
          <Reacciones clave={"n:" + dest.s} compacto etiqueta="Reacciona al emprendimiento de la semana" />
        </div>
      )}
      {q.length > 0 && (
        <div data-testid="vida-queridos"><p className="vd-sub">❤️ Lo más querido</p>
          <div className="vd-fila">{q.map((x) => <Chip key={x.s} x={x} tag="querido" extra={x.t > 0 ? `❤️ ${x.t}` : ""} />)}</div></div>
      )}
      {nu.length > 0 && (
        <div data-testid="vida-nuevos"><p className="vd-sub">✨ Nuevos emprendimientos</p>
          <div className="vd-fila">{nu.map((x) => <Chip key={x.s} x={x} tag="nuevo" extra="¡Nuevo!" />)}</div></div>
      )}
    </section>
  );
}
const CSS = `.vd{margin:12px 12px;padding:12px;border:2px solid #f1c9d4;border-radius:18px;background:linear-gradient(180deg,#fff7f9,#fffdf5)}
.vd h2{margin:0 0 6px;font-size:16px;font-weight:900;color:#a3123f;letter-spacing:.2px}
.vd-cif{display:flex;flex-wrap:wrap;gap:6px 12px;margin:0 0 8px;font-size:13.5px;font-weight:700;color:#0f2d1e}.vd-cif b{font-size:16px;font-weight:900}
.vd-dest{margin:6px 0 10px;padding:8px 10px;border-radius:14px;background:#fff;border:1.5px solid #f3d9a6}.vd-dest>small{font-size:11.5px;font-weight:900;color:#8a5a0c;letter-spacing:.3px}
.vd-dbtn{display:flex;align-items:center;gap:10px;width:100%;margin-top:6px;padding:4px 0;border:0;background:none;text-align:left;font:inherit;color:#0f2d1e;cursor:pointer;min-height:48px}
.vd-dbtn>span:nth-child(2){flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.vd-dbtn b{font-size:16px;font-weight:900;line-height:1.15}.vd-dbtn em{font-style:normal;font-size:13px;font-weight:700;color:#4a5b52}.vd-dbtn i{font-style:normal;font-size:12px;font-weight:800;color:#1F7A46}
.vd-lg{flex:none;width:40px;height:40px;border-radius:12px;background:#E8F5EC;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:20px}.vd-lg img{width:100%;height:100%;object-fit:cover}.vd-lg2{width:52px;height:52px;font-size:26px}
.vd-sub{margin:8px 0 4px;font-size:13px;font-weight:900;color:#0f2d1e}
.vd-fila{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.vd-chip{flex:none;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:3px;width:104px;padding:8px 6px;border:1.5px solid #e0d8c4;border-radius:14px;background:#fff;font:inherit;color:#0f2d1e;cursor:pointer;text-align:center}
.vd-chip b{font-size:12.5px;font-weight:900;line-height:1.15;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.vd-chip small{font-size:11.5px;font-weight:800;color:#a3123f}
.vd button:focus-visible{outline:3px solid #0f2d1e;outline-offset:2px}`;

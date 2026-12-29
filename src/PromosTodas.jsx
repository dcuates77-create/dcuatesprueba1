// e143 — «TODAS LAS PROMOCIONES»: una sola pantalla con lo que hay en tres lugares, cada uno con su etiqueta de origen:
//   🏪 Páginas CUATE  (la oferta vigente de cada negocio, hoja «NegociosCUATE»)
//   📣 Anuncios gratis (TU ANUNCIO GRATIS publicados y vigentes: folio ANU-… en «Registros»)
//   🎟️ Actividades   (filas de «Actividades DCUATES» con Sección = Promos)
// Se abre con abrirPromosTodas() o abrirPromosTodas("anuncio"|"cuate"|"actividad").
import CintilloContextual from "./CintilloContextual.jsx"; // e145
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { MarcaVentana } from "./componentes/LogoDcuates.jsx";
import BotonNavegacion from "./Navegacion.jsx";
import BotonCompartir from "./BotonCompartir.jsx";
import { cargarDirectorio, promosVigentes, diasHasta, textoCuenta, categoriaDe, cargarOferta, promosExtra } from "./datos/negocios.js";
import { cargarPublicados, cargarActividadesHoja } from "./utilidades/hojaPublica.js";
import { buscarEn } from "./utilidades/buscarLista.js";
import { abrirNegocio } from "./NegocioCuate.jsx";
import { abrirRegistroPrevio } from "./RegistroPrevio.jsx";
import { lanzarDestino } from "./datos/loNuevo.js";
import { registrar } from "./analitica.js";

export const abrirPromosTodas = (filtro = "", q = "") => window.dispatchEvent(new CustomEvent("dcuates:abrir-promos", { detail: { filtro, q } }));
const ORIGEN = { cuate: { t: "🏪 Página CUATE", c: "#0B6E66" }, anuncio: { t: "📣 Anuncio gratis", c: "#B45309" }, actividad: { t: "🎟️ Actividad", c: "#5b4bb5" } };
const FILTROS = [["", "Todas"], ["cuate", "🏪 Páginas CUATE"], ["anuncio", "📣 Anuncios gratis"], ["actividad", "🎟️ Actividades"]];
// «dd/MM/aaaa» o «aaaa-mm-dd» → aaaa-mm-dd
const aIso = (v) => { const s = String(v || "").trim(); const a = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s); if (a) return a[3] + "-" + a[2] + "-" + a[1]; return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : ""; };

// Reparte de a uno por origen (trato parejo: ningún origen tapa a los demás cuando no hay filtro ni búsqueda).
export function intercalar(grupos) {
  const out = []; const max = Math.max(0, ...grupos.map((g) => g.length));
  for (let i = 0; i < max; i++) grupos.forEach((g) => { if (g[i]) out.push(g[i]); });
  return out;
}
// Normaliza las tres fuentes a una misma forma de tarjeta.
export function armarPromos({ directorio = [], publicados = [], actividades = [], oferta = [] }) {
  const cuate = promosVigentes(directorio).map((x) => { const n = x.ov ? diasHasta(x.ov) : null; return { k: "c-" + x.s, origen: "cuate", t: x.n, d: x.ot, cat: categoriaDe(x.c).nombre, vence: n != null && n >= 0 ? textoCuenta(n) : "", s: x.s, ejemplo: /^ejemplo-/.test(String(x.s)) }; });
  const extra = promosExtra(oferta).map((x) => ({ k: x.k, origen: "cuate", t: x.neg + ": " + x.t, d: x.d, cat: x.cat, vence: x.vence, s: x.s, ejemplo: x.ejemplo })); // e144: «Promociones» extra de cada página
  cuate.push(...extra);
  const anuncio = (publicados || []).filter((x) => /^ANU-/i.test(String(x.id || ""))).filter((x) => { const i = aIso(x.vence); if (!i) return true; const n = diasHasta(i); return n == null || n >= 0; })
    .map((x) => { const n = diasHasta(aIso(x.vence)); return { k: "a-" + x.id, origen: "anuncio", t: x.t, d: x.d, img: x.img, vence: n != null && n >= 0 ? textoCuenta(n) : "", id: x.id }; });
  const act = (actividades || []).filter((x) => x.seccion === "promos").map((x, i) => ({ k: "x-" + i, origen: "actividad", t: x.titulo, d: x.texto, lugar: x.lugar, img: x.imagen, destino: x.destino, vence: "" }));
  return { cuate, anuncio, actividad: act };
}

export default function PromosTodas({ onAbrirProyecto }) {
  const [abierto, setAbierto] = useState(false);
  const [filtro, setFiltro] = useState("");
  const [q, setQ] = useState("");
  const [src, setSrc] = useState(null);
  const cerrar = () => setAbierto(false);
  const oculta = useAtras(abierto, cerrar, { hub: true });
  useEffect(() => {
    const abre = (e) => { const d = (e && e.detail) || {}; setFiltro(d.filtro || ""); setQ(d.q || ""); setAbierto(true); registrar("promos_todas_abierta", { f: d.filtro || "todas" }); };
    window.addEventListener("dcuates:abrir-promos", abre);
    const hash = () => { try { if (decodeURIComponent(window.location.hash || "") === "#promociones") setTimeout(() => abre({ detail: {} }), 500); } catch (x) { /* sin hash */ } };
    hash(); window.addEventListener("hashchange", hash);
    return () => { window.removeEventListener("dcuates:abrir-promos", abre); window.removeEventListener("hashchange", hash); };
  }, []);
  useEffect(() => {
    if (!abierto || src) return undefined; let vivo = true;
    Promise.all([cargarDirectorio().catch(() => ({ items: [] })), cargarPublicados().catch(() => []), cargarActividadesHoja().catch(() => []), cargarOferta().catch(() => [])])
      .then(([d, p, a, o]) => { if (vivo) setSrc(armarPromos({ directorio: (d && d.items) || [], publicados: Array.isArray(p) ? p : [], actividades: Array.isArray(a) ? a : [], oferta: o || [] })); });
    return () => { vivo = false; };
  }, [abierto, src]);
  const lista = useMemo(() => {
    if (!src) return [];
    const base = filtro ? src[filtro] || [] : intercalar([src.cuate, src.anuncio, src.actividad]);
    return buscarEn(base, q, (x) => x.t + " " + (x.d || "") + " " + (x.cat || "") + " " + (x.lugar || ""));
  }, [src, filtro, q]);
  if (!abierto) return null;
  const cuenta = (k) => (src ? (src[k] || []).length : 0);
  const accion = (x) => {
    registrar("promos_todas_item", { o: x.origen });
    if (x.origen === "cuate") { cerrar(); setTimeout(() => abrirNegocio(x.s), 150); return; }
    if (x.origen === "anuncio") { abrirRegistroPrevio("interesa", { valores: { ref: (x.id + " · " + x.t).slice(0, 160) } }); return; }
    const d = x.destino || "proyecto:cupones-promos";
    if (/^proyecto:/.test(d)) { cerrar(); if (onAbrirProyecto) setTimeout(() => onAbrirProyecto(d.slice(9)), 150); return; }
    cerrar(); setTimeout(() => lanzarDestino(d), 150);
  };
  const txtBtn = (x) => (x.origen === "cuate" ? "🏪 Ver su página" : x.origen === "anuncio" ? "🙋 Me interesa" : "👉 Ver más");
  return createPortal(
    <div className="pt-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Todas las promociones">
      <style>{CSS}</style>
      <div className="pt-caja">
        <div style={{ background: "#fff", padding: "8px 14px 4px" }}><MarcaVentana /></div>
        <div className="pt-cab">
          <b>🎟️ Todas las promociones</b>
          <BotonNavegacion />
          <BotonCompartir hash="promociones" titulo="Todas las promociones — DCUATES" texto="Promociones de negocios CUATE, anuncios gratis y actividades" variante="circulo" />
          <button type="button" className="pt-x" onClick={cerrar} aria-label="Cerrar">✕</button>
        </div>
        <CintilloContextual donde="promos" />
        <p className="pt-i">Promociones de las páginas CUATE, anuncios gratis de la comunidad y promos de las actividades. Cada una dice de dónde viene.</p>
        <input className="pt-q" type="search" data-testid="promos-q" placeholder="Buscar: pan, descuento, taller, mascotas…" aria-label="Buscar promociones" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="pt-fil" role="tablist" aria-label="Origen">
          {FILTROS.map(([k, t]) => <button key={k} type="button" role="tab" aria-selected={filtro === k} className={filtro === k ? "on" : ""} onClick={() => setFiltro(k)}>{t}{src ? " (" + (k ? cuenta(k) : cuenta("cuate") + cuenta("anuncio") + cuenta("actividad")) + ")" : ""}</button>)}
        </div>
        {!src && <p className="pt-v">Cargando…</p>}
        {src && lista.length === 0 && <p className="pt-v">{q.trim() ? "No encontramos promociones con esa búsqueda." : "Por ahora no hay promociones en esta lista."} {q.trim() && <button type="button" className="pt-lim" onClick={() => { setQ(""); setFiltro(""); }}>Quitar búsqueda y filtros</button>}</p>}
        {lista.map((x) => (
          <article key={x.k} className="pt-t" data-testid="promo-item" style={{ borderLeftColor: ORIGEN[x.origen].c }}>
            {x.img ? <img src={x.img} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} /> : null}
            <p className="pt-et"><span style={{ background: ORIGEN[x.origen].c }}>{ORIGEN[x.origen].t}</span>{x.cat ? <em>{x.cat}</em> : null}{x.ejemplo ? <em>(ejemplo)</em> : null}</p>
            <h4>{x.t}</h4>
            {x.d ? <p className="pt-d">{x.d}</p> : null}
            {x.lugar ? <p className="pt-d">📍 {x.lugar}</p> : null}
            {x.vence ? <p className="pt-vc">⏳ {x.vence}</p> : null}
            <button type="button" className="pt-b" onClick={() => accion(x)}>{txtBtn(x)}</button>
          </article>
        ))}
        <p className="pt-pie">¿Quieres aparecer aquí? <button type="button" className="pt-lim" onClick={() => abrirRegistroPrevio("anuncio")}>Publica tu anuncio gratis</button></p>
        <p className="pt-pie"><button type="button" className="pt-lim" data-testid="promos-a-oferta" onClick={() => { cerrar(); setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:abrir-oferta", { detail: { q } })), 150); }}>🛍️ Ver toda la oferta de los emprendimientos</button></p>
      </div>
    </div>,
    document.body
  );
}
export const CSS = `.pt-fondo{position:fixed;inset:0;z-index:94;background:rgba(15,25,20,.65);display:flex;align-items:flex-end;justify-content:center;font-family:Nunito,system-ui,sans-serif}
.pt-caja{background:var(--dc-fondo,#FBF7EC);width:100%;max-width:560px;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:24px 24px 0 0;padding:0 12px 22px;color:#0f2d1e}
@media(min-width:640px){.pt-fondo{align-items:center}.pt-caja{border-radius:22px;max-height:86dvh}}
.pt-cab{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;background:#B45309;color:#fff;margin:0 -12px 10px;padding:12px;border-radius:24px 24px 0 0}
.pt-cab b{flex:1;font-size:18px;font-weight:900}
.pt-x{width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#B45309;font-size:20px;font-weight:900;cursor:pointer}
.pt-i{margin:0 0 8px;font-size:14px;font-weight:700;line-height:1.35}
.pt-q{width:100%;box-sizing:border-box;min-height:46px;border:2px solid #cfc8b0;border-radius:12px;padding:6px 12px;font:inherit;font-size:16px;font-weight:700;margin:0 0 8px;background:#fff}
.pt-fil{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px}
.pt-fil button{flex:none;min-height:44px;padding:0 12px;border:2px solid #0f2d1e;border-radius:22px;background:#fff;font:inherit;font-weight:800;font-size:13px;color:#0f2d1e;cursor:pointer}
.pt-fil button.on{background:#0f2d1e;color:#fff}
.pt-v{text-align:center;font-weight:800;font-size:14px;padding:18px 8px;border:2px dashed var(--dc-verde,#1F7A46);border-radius:14px;background:#eef7f0}
.pt-t{background:#fff;border:1px solid #d8d2bd;border-left:6px solid #0B6E66;border-radius:12px;padding:10px;margin:0 0 10px}
.pt-t img{width:100%;max-height:170px;object-fit:cover;border-radius:8px;margin-bottom:6px}
.pt-et{margin:0 0 4px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.pt-et span{color:#fff;font-size:11.5px;font-weight:900;padding:3px 9px;border-radius:10px}
.pt-et em{font-size:12px;font-weight:800;font-style:normal;color:#4a5b52}
.pt-t h4{margin:0 0 4px;font-size:16px;font-weight:900}
.pt-d{margin:0 0 6px;font-size:14px;font-weight:600;line-height:1.35}
.pt-vc{margin:0 0 6px;font-size:12.5px;font-weight:800;color:#8a5a00}
.pt-b{min-height:46px;border:2px solid var(--dc-verde,#1F7A46);border-radius:10px;background:#fff;color:var(--dc-verde,#1F7A46);font:inherit;font-weight:900;padding:0 14px;cursor:pointer}
.pt-pr{color:#0B6E66;font-weight:900}
.pt-pie{text-align:center;font-weight:700;font-size:14px;margin:10px 0 0}
.pt-lim{min-height:44px;border:0;background:none;color:var(--dc-verde,#1F7A46);font:inherit;font-weight:900;text-decoration:underline;cursor:pointer}
`;

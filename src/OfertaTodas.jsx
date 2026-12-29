// e144 — «TODA LA OFERTA CUATE»: el catálogo (productos y servicios) de TODAS las páginas CUATE en una sola pantalla,
// con buscador y filtro por giro. Los datos salen de la hoja («NegociosCUATE», campo Catálogo) vía ?a=oferta; se piden solo al abrir.
// Se abre con abrirOfertaTodas() / abrirOfertaTodas("palabra"), con el evento dcuates:abrir-oferta o con el enlace #oferta.
import CintilloContextual from "./CintilloContextual.jsx"; // e145
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { MarcaVentana } from "./componentes/LogoDcuates.jsx";
import BotonNavegacion from "./Navegacion.jsx";
import BotonCompartir from "./BotonCompartir.jsx";
import { cargarOferta, ofertaPlana, categoriaDe } from "./datos/negocios.js";
import { buscarEn } from "./utilidades/buscarLista.js";
import { abrirNegocio } from "./NegocioCuate.jsx";
import { abrirPromosTodas, CSS } from "./PromosTodas.jsx";
import { abrirRegistroPrevio } from "./RegistroPrevio.jsx";
import { registrar } from "./analitica.js";

export const abrirOfertaTodas = (q = "") => window.dispatchEvent(new CustomEvent("dcuates:abrir-oferta", { detail: { q } }));
// Reparte de a uno por negocio (trato parejo: un negocio con muchos productos no tapa a los demás).
export function repartirPorNegocio(lista) {
  const g = {}; const ord = [];
  lista.forEach((x) => { if (!g[x.s]) { g[x.s] = []; ord.push(x.s); } g[x.s].push(x); });
  const dia = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const o = ord.length ? [...ord.slice(dia % ord.length), ...ord.slice(0, dia % ord.length)] : [];
  const out = []; const max = Math.max(0, ...o.map((s) => g[s].length));
  for (let i = 0; i < max; i++) o.forEach((s) => { if (g[s][i]) out.push(g[s][i]); });
  return out;
}

export default function OfertaTodas() {
  const [abierto, setAbierto] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [lista, setLista] = useState(null);
  const cerrar = () => setAbierto(false);
  const oculta = useAtras(abierto, cerrar, { hub: true });
  useEffect(() => {
    const abre = (e) => { const d = (e && e.detail) || {}; setQ(d.q || ""); setCat(""); setAbierto(true); registrar("oferta_todas_abierta", {}); };
    window.addEventListener("dcuates:abrir-oferta", abre);
    const hash = () => { try { if (decodeURIComponent(window.location.hash || "") === "#oferta") setTimeout(() => abre({ detail: {} }), 500); } catch (x) { /* sin hash */ } };
    hash(); window.addEventListener("hashchange", hash);
    return () => { window.removeEventListener("dcuates:abrir-oferta", abre); window.removeEventListener("hashchange", hash); };
  }, []);
  useEffect(() => {
    if (!abierto || lista) return undefined; let vivo = true;
    cargarOferta().then((it) => { if (vivo) setLista(repartirPorNegocio(ofertaPlana(it))); }).catch(() => { if (vivo) setLista([]); });
    return () => { vivo = false; };
  }, [abierto, lista]);
  const cats = useMemo(() => [...new Set((lista || []).map((x) => x.cat))], [lista]);
  const ver = useMemo(() => buscarEn((lista || []).filter((x) => !cat || x.cat === cat), q, (x) => x.n + " " + x.d + " " + x.neg + " " + x.cat), [lista, q, cat]);
  if (!abierto) return null;
  return createPortal(
    <div className="pt-fondo" style={oculta ? { display: "none" } : undefined} role="dialog" aria-modal="true" aria-label="Toda la oferta de los emprendimientos CUATE">
      <style>{CSS}</style>
      <div className="pt-caja">
        <div style={{ background: "#fff", padding: "8px 14px 4px" }}><MarcaVentana /></div>
        <div className="pt-cab" style={{ background: "#0B6E66" }}>
          <b>🛍️ Toda la oferta CUATE</b>
          <BotonNavegacion />
          <BotonCompartir hash="oferta" titulo="Toda la oferta CUATE — DCUATES" texto="Productos y servicios de los emprendimientos de la comunidad" variante="circulo" />
          <button type="button" className="pt-x" style={{ color: "#0B6E66" }} onClick={cerrar} aria-label="Cerrar">✕</button>
        </div>
        <CintilloContextual donde="oferta" />
        <p className="pt-i">Productos y servicios del catálogo de cada emprendimiento CUATE. Toca uno para ver su página y pedirlo.</p>
        <input className="pt-q" type="search" data-testid="oferta-q" placeholder="Buscar: resina, pan, curso, reparación…" aria-label="Buscar en la oferta" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="pt-fil" role="tablist" aria-label="Giro">
          <button type="button" role="tab" aria-selected={!cat} className={!cat ? "on" : ""} onClick={() => setCat("")}>Todo{lista ? " (" + lista.length + ")" : ""}</button>
          {cats.map((c) => <button key={c} type="button" role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        {!lista && <p className="pt-v">Cargando…</p>}
        {lista && ver.length === 0 && <p className="pt-v">{q.trim() || cat ? "No encontramos oferta con esa búsqueda." : "Por ahora ningún emprendimiento tiene catálogo publicado."} {(q.trim() || cat) && <button type="button" className="pt-lim" onClick={() => { setQ(""); setCat(""); }}>Quitar búsqueda y filtros</button>}</p>}
        {ver.map((x) => (
          <article key={x.k} className="pt-t" data-testid="oferta-item" style={{ borderLeftColor: "#0B6E66" }}>
            <p className="pt-et"><span style={{ background: "#0B6E66" }}>🏪 {x.neg}</span><em>{x.cat}</em>{x.ejemplo ? <em>(ejemplo)</em> : null}</p>
            <h4>{x.n}{x.p ? <span className="pt-pr"> · {x.p}</span> : null}</h4>
            {x.d ? <p className="pt-d">{x.d}</p> : null}
            <button type="button" className="pt-b" onClick={() => { registrar("oferta_todas_item", { s: x.s }); cerrar(); setTimeout(() => abrirNegocio(x.s), 150); }}>🏪 Ver su página y pedir</button>
          </article>
        ))}
        {lista && <p className="pt-pie"><button type="button" className="pt-lim" onClick={() => abrirPromosTodas()}>🎟️ Ver todas las promociones</button></p>}
        <p className="pt-pie">¿Tienes un emprendimiento? <button type="button" className="pt-lim" onClick={() => abrirRegistroPrevio("pagina")}>Crea tu página CUATE gratis</button></p>
      </div>
    </div>,
    document.body
  );
}

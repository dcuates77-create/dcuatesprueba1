// e145 — CINTILLO CONTEXTUAL: una línea con avisos cortos que rotan, dentro de una ventana (páginas CUATE, registros, promos, oferta,
// todo lo que hay, lo + nuevo, tablón, directorio, club). Mezcla:
//   · lo PROPIO de la ventana (en una página CUATE: su oferta, promociones, evento y horario; sale solo de su fila),
//   · lo GENERAL que tú escribes en la pestaña «Cintillo» (columna «Dónde»: vacío o Todas = barra general y todas las ventanas;
//     o Negocios, Registros, Promos, Oferta, Todo, LoNuevo, Tablon, Directorio, Club, separadas por coma).
// Se puede pausar (⏸), respeta «Reducir movimiento» del sitio y rota cada «cintillo_segundos» (Textos INICIO; normal 5).
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cargarCintillo } from "./utilidades/hojaPublica.js";
import { tx } from "./utilidades/seccionesHoja.js";

const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
// Filas de la hoja que le tocan a esta ventana (puro: se prueba aparte).
export function filasPara(hoja, donde) {
  const d = norm(donde);
  return (Array.isArray(hoja) ? hoja : []).filter((x) => Array.isArray(x.d) && x.d.length && (x.d.includes("todas") || x.d.includes(d))).map((x) => ({ ico: x.emoji || (x.tipo === "logro" ? "🏆" : "📣"), texto: x.texto, enlace: x.enlace }));
}
// Intercala lo propio con lo general (de a uno).
export function mezclar(propios, generales) {
  const out = []; const n = Math.max(propios.length, generales.length);
  for (let i = 0; i < n; i++) { if (propios[i]) out.push(propios[i]); if (generales[i]) out.push(generales[i]); }
  return out;
}
const quieto = () => { try { return document.body.classList.contains("dc-quieto"); } catch (e) { return false; } };

export default function CintilloContextual({ donde, extra = [], fijo = true }) {
  const [hoja, setHoja] = useState([]);
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const ref = useRef(null);
  useEffect(() => { let vivo = true; cargarCintillo().then((x) => { if (vivo && Array.isArray(x)) setHoja(x); }).catch(() => {}); return () => { vivo = false; }; }, []);
  const items = mezclar(extra, filasPara(hoja, donde)).slice(0, 12);
  const seg = Math.min(30, Math.max(2, parseFloat(tx("cintillo_segundos", "5")) || 5));
  useEffect(() => {
    if (pausa || items.length < 2 || quieto()) return undefined;
    const t = setInterval(() => setI((v) => v + 1), seg * 1000);
    return () => clearInterval(t);
  }, [pausa, items.length, seg]);
  // Se queda fijo justo debajo del encabezado de la ventana (solo si ese encabezado también es fijo).
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const prev = el.previousElementSibling; let top = 0;
    try { if (fijo && prev) { const p = getComputedStyle(prev).position; if (p === "sticky" || p === "fixed") top = Math.round(prev.getBoundingClientRect().height); else el.style.position = "static"; } } catch (e) { /* sin medir */ }
    if (el.style.position !== "static") el.style.top = top + "px";
  });
  if (!items.length) return null;
  const it = items[i % items.length];
  const abre = () => { const e = String(it.enlace || ""); if (/^https?:\/\//.test(e)) window.open(e, "_blank", "noopener"); else if (/^#/.test(e)) { try { window.location.hash = e; } catch (x) { /* sin hash */ } } };
  return (
    <div ref={ref} className="cx-b" role="region" aria-label="Avisos" data-testid="cintillo-ctx" style={{ position: "sticky", zIndex: 1 }}>
      <style>{CSS}</style>
      {it.enlace ? <button type="button" className="cx-t" onClick={abre}><span aria-hidden="true">{it.ico}</span> {it.texto}</button> : <span className="cx-t" aria-live="off"><span aria-hidden="true">{it.ico}</span> {it.texto}</span>}
      {items.length > 1 && <button type="button" className="cx-p" onClick={() => setPausa((p) => !p)} aria-pressed={pausa} aria-label={pausa ? "Seguir cambiando avisos" : "Pausar avisos"}>{pausa ? "▶" : "⏸"}</button>}
    </div>
  );
}
const CSS = `.cx-b{display:flex;align-items:center;gap:6px;background:#FFF7DD;border-bottom:1px solid #E9D48A;color:#4a3300;margin:0 -12px 8px;padding:0 4px 0 12px;font-family:Nunito,system-ui,sans-serif}
.cx-t{flex:1;min-height:44px;display:flex;align-items:center;gap:6px;border:0;background:none;text-align:left;font:inherit;font-size:13px;font-weight:800;line-height:1.25;color:inherit;padding:2px 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
button.cx-t{cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.cx-p{flex:none;width:44px;height:44px;border:0;background:none;font-size:15px;color:#4a3300;cursor:pointer}`;

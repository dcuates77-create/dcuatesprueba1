// e147: color desde la hoja (columna «Color» por aviso o cintillo_fondo / cintillo_texto en «Textos INICIO»); el texto se ajusta solo para que siempre se lea.
// e146: «Segundos» y «Prioridad» por aviso (hoja), tope de avisos (cintillo_max) y tiempo por ventana (cintillo_segundos_<ventana>); ver propiosNegocio.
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
export function filasPara(hoja, donde, tambien = []) {
  const d = norm(donde), ts = [d, ...(tambien || []).map(norm).filter(Boolean)];
  return (Array.isArray(hoja) ? hoja : []).filter((x) => Array.isArray(x.d) && x.d.length && (x.d.includes("todas") || ts.some((t) => x.d.includes(t)))).map((x, k) => ({ ico: x.emoji || (x.tipo === "logro" ? "🏆" : "📣"), texto: x.texto, enlace: x.enlace, seg: Number(x.s) || 0, col: x.c || "", pri: Number(x.p) || 0, k })).sort((a, b) => b.pri - a.pri || a.k - b.k);
}
// e146 — avisos propios de una página CUATE, según la hoja (Textos INICIO: cintillo_negocio_avisos = oferta,promos,evento,horario; cintillo_negocio_promos = cuántas promos).
export function propiosNegocio(n, quePide, maxPromos) {
  if (!n) return [];
  const q = String(quePide || "oferta,promos,evento,horario").split(/[,;\s]+/).map(norm).filter(Boolean);
  const mp = Math.min(6, Math.max(0, parseInt(maxPromos, 10) >= 0 ? parseInt(maxPromos, 10) : 2));
  const out = [];
  if (q.includes("oferta") && n.ofT) out.push({ ico: "🎁", texto: "Oferta para cuates: " + n.ofT });
  if (q.includes("promos")) (n.pr || []).slice(0, mp).forEach((p) => out.push({ ico: "🎟️", texto: p.t + (p.d ? " — " + String(p.d).slice(0, 60) : "") }));
  if (q.includes("evento") && n.ev && n.ev.t) out.push({ ico: "📅", texto: n.ev.t });
  if (q.includes("horario") && n.h) out.push({ ico: "🕒", texto: "Horario: " + String(n.h).slice(0, 70) });
  return out;
}
// Intercala lo propio con lo general (de a uno).
export function mezclar(propios, generales) {
  const out = []; const n = Math.max(propios.length, generales.length);
  for (let i = 0; i < n; i++) { if (propios[i]) out.push(propios[i]); if (generales[i]) out.push(generales[i]); }
  return out;
}
// e147 — colores: solo #RGB o #RRGGBB; el texto se elige para tener contraste mínimo 4.5 (WCAG). Si algo no es válido, se queda el crema de siempre.
const hexRgb = (h) => { const m = String(h || "").trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i); if (!m) return null; let x = m[1]; if (x.length === 3) x = x.split("").map((c) => c + c).join(""); return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)); };
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
export const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const aHex = (c) => "#" + c.map((v) => ("0" + Math.round(v).toString(16)).slice(-2)).join("");
export function coloresCintillo(fondo, texto) {
  const f = hexRgb(fondo); if (!f) return null;
  let t = hexRgb(texto);
  if (!t || contraste(f, t) < 4.5) { const osc = [26, 26, 26], cla = [255, 255, 255]; t = contraste(f, osc) >= contraste(f, cla) ? osc : cla; }
  return { fondo: aHex(f), texto: aHex(t), borde: aHex(f.map((v) => v * 0.82)) };
}
const quieto = () => { try { return document.body.classList.contains("dc-quieto"); } catch (e) { return false; } };

export default function CintilloContextual({ donde, extra = [], fijo = true, tambien = [] }) {
  const [hoja, setHoja] = useState([]);
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const ref = useRef(null);
  useEffect(() => { let vivo = true; cargarCintillo().then((x) => { if (vivo && Array.isArray(x)) setHoja(x); }).catch(() => {}); return () => { vivo = false; }; }, []);
  const dk = norm(donde);
  const maxN = Math.min(30, Math.max(1, parseInt(tx("cintillo_max_" + dk, tx("cintillo_max", "12")), 10) || 12));
  const items = mezclar(extra, filasPara(hoja, donde, tambien)).slice(0, maxN);
  const segV = Math.min(30, Math.max(2, parseFloat(tx("cintillo_segundos_" + dk, tx("cintillo_segundos", "5"))) || 5));
  const act = items.length ? items[i % items.length] : null;
  const seg = act && act.seg ? Math.min(30, Math.max(2, act.seg)) : segV;
  useEffect(() => {
    if (pausa || items.length < 2 || quieto()) return undefined;
    const t = setTimeout(() => setI((v) => v + 1), seg * 1000);
    return () => clearTimeout(t);
  }, [pausa, items.length, seg, i]);
  // Se queda fijo justo debajo del encabezado de la ventana (solo si ese encabezado también es fijo).
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const prev = el.previousElementSibling; let top = 0;
    try { if (fijo && prev) { const p = getComputedStyle(prev).position; if (p === "sticky" || p === "fixed") top = Math.round(prev.getBoundingClientRect().height); else el.style.position = "static"; } } catch (e) { /* sin medir */ }
    if (el.style.position !== "static") el.style.top = top + "px";
  });
  if (!items.length) return null;
  const it = items[i % items.length];
  const cc = coloresCintillo(it.col || tx("cintillo_fondo", ""), tx("cintillo_texto", ""));
  const abre = () => { const e = String(it.enlace || ""); if (/^https?:\/\//.test(e)) window.open(e, "_blank", "noopener"); else if (/^#/.test(e)) { try { window.location.hash = e; } catch (x) { /* sin hash */ } } };
  return (
    <div ref={ref} className="cx-b" role="region" aria-label="Avisos" data-testid="cintillo-ctx" style={{ position: "sticky", zIndex: 1, ...(cc ? { background: cc.fondo, borderBottom: "1px solid " + cc.borde, color: cc.texto } : {}) }}>
      <style>{CSS}</style>
      {it.enlace ? <button type="button" className="cx-t" onClick={abre}><span aria-hidden="true">{it.ico}</span> {it.texto}</button> : <span className="cx-t" aria-live="off"><span aria-hidden="true">{it.ico}</span> {it.texto}</span>}
      {items.length > 1 && <button type="button" className="cx-p" onClick={() => setPausa((p) => !p)} aria-pressed={pausa} aria-label={pausa ? "Seguir cambiando avisos" : "Pausar avisos"}>{pausa ? "▶" : "⏸"}</button>}
    </div>
  );
}
const CSS = `.cx-b{display:flex;align-items:center;gap:6px;background:#FFF7DD;border-bottom:1px solid #E9D48A;color:#4a3300;margin:0 -12px 8px;padding:0 4px 0 12px;font-family:Nunito,system-ui,sans-serif}
.cx-t{flex:1;min-height:44px;display:flex;align-items:center;gap:6px;border:0;background:none;text-align:left;font:inherit;font-size:13px;font-weight:800;line-height:1.25;color:inherit;padding:2px 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
button.cx-t{cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.cx-p{flex:none;width:44px;height:44px;border:0;background:none;font-size:15px;color:inherit;cursor:pointer}`;

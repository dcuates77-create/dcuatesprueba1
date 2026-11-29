// REACCIONES (e104a): 👍 Me gusta · ❤️ Me encanta · ⭐ Útil.
// Los conteos viven en la hoja «Reacciones». Cada dispositivo puede dar UNA de cada una por elemento (y quitarla); se recuerda en el celular.
// No pide registro. Si hay Pase guardado, se manda para el punto diario del Club (lo decide la hoja). Nunca rompe la página.
import { useEffect, useState } from "react";
import { pedir } from "../datos/negocios.js";
import { enviar, paseGuardado } from "./pedidos.js";
import { registrar } from "../analitica.js";

export const TIPOS_REACCION = [["m", "👍", "Me gusta"], ["e", "❤️", "Me encanta"], ["u", "⭐", "Útil"]];
const K = "dc_reac", KD = "dc_reac_d";
const memo = {}; // clave -> [m, e, u]
const oyentes = new Set();
const avisar = () => oyentes.forEach((f) => { try { f(); } catch (e) { /* un oyente roto no afecta a los demás */ } });
const leer = () => { try { const o = JSON.parse(localStorage.getItem(K) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
const guardar = (o) => { try { const ks = Object.keys(o); if (ks.length > 600) ks.slice(0, ks.length - 600).forEach((k) => delete o[k]); localStorage.setItem(K, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ } };
export const misReacciones = (clave) => String(leer()[clave] || "");
export const claveSegura = (t, n = 40) => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, n).replace(/-+$/, "") || "x";
const dispositivo = () => { try { let d = localStorage.getItem(KD); if (!d) { d = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); localStorage.setItem(KD, d); } return d; } catch (e) { return ""; } };
const esEjemplo = (clave) => /^[a-z]:ejemplo-/.test(clave);

// Lectura por lotes: varios componentes piden a la vez y sale UNA sola petición.
let cola = new Set(), temporizador = null;
function volcar() {
  temporizador = null;
  const todas = [...cola]; cola = new Set();
  for (let i = 0; i < todas.length; i += 60) {
    const lote = todas.slice(i, i + 60);
    pedir("a=reacciones&c=" + encodeURIComponent(lote.join(",")))
      .then((j) => { if (j && j.ok && j.r) { lote.forEach((k) => { if (Array.isArray(j.r[k])) memo[k] = j.r[k].map((n) => Math.max(0, Number(n) || 0)); else if (!memo[k]) memo[k] = [0, 0, 0]; }); avisar(); } })
      .catch(() => { lote.forEach((k) => { if (!memo[k]) memo[k] = [0, 0, 0]; }); avisar(); });
  }
}
export function pedirReaccion(clave) {
  if (!clave || memo[clave] || esEjemplo(clave)) { if (esEjemplo(clave) && !memo[clave]) memo[clave] = [0, 0, 0]; return; }
  cola.add(clave);
  if (!temporizador) temporizador = setTimeout(volcar, 40);
}
export function useReaccion(clave) {
  const [, f] = useState(0);
  useEffect(() => { const o = () => f((n) => n + 1); oyentes.add(o); pedirReaccion(clave); return () => { oyentes.delete(o); }; }, [clave]);
  return { cuentas: memo[clave] || [0, 0, 0], mias: misReacciones(clave) };
}
export function alternarReaccion(clave, r) {
  const i = { m: 0, e: 1, u: 2 }[r]; if (i == null || !clave) return;
  const o = leer(), tiene = String(o[clave] || "").includes(r);
  o[clave] = tiene ? String(o[clave]).replace(r, "") : String(o[clave] || "") + r;
  if (!o[clave]) delete o[clave];
  guardar(o);
  const c = (memo[clave] || [0, 0, 0]).slice(); c[i] = Math.max(0, c[i] + (tiene ? -1 : 1)); memo[clave] = c;
  avisar();
  if (!esEjemplo(clave)) enviar({ Tipo: "Reaccion", Clave: clave, R: r, Q: tiene ? "1" : "0", D: dispositivo(), Pase: tiene ? "" : paseGuardado() });
  registrar("reaccion", { k: clave.split(":")[0], r, q: tiene ? 1 : 0 });
  return !tiene;
}
// Todas las páginas CUATE de golpe (Directorio: contador y orden «Más queridos»). Devuelve { "n:slug": [m,e,u] }.
let todasN = null;
export async function cargarReaccionesPaginas() {
  if (todasN) return todasN;
  try { const j = await pedir("a=reacciones&t=n"); if (j && j.ok && j.r) { todasN = j.r; Object.keys(j.r).forEach((k) => { memo[k] = j.r[k]; }); return todasN; } } catch (e) { /* sin conteos */ }
  return {};
}
export const totalReacciones = (a) => (Array.isArray(a) ? a.reduce((s, n) => s + (Number(n) || 0), 0) : 0);

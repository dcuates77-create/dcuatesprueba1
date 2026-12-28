// e138 — SECCIONES y TEXTOS desde la hoja (sin tocar código).
// «Secciones»: qué bloques hay en ACTIVIDADES y VIDA (nombre, emoji, orden, límite, rotar, ¿Publicar?). Las secciones de fábrica
// se pueden renombrar, reordenar u ocultar; las que tú agregues crean pestaña/bloque nuevo. Si la hoja no responde, todo queda como estaba.
// «Textos INICIO»: cambia textos fijos de la portada (claves en la guía). Si no hay texto para una clave, se usa el de fábrica.
import React, { useEffect, useState } from "react";
import { cargarSeccionesHoja, cargarTextosHoja } from "./hojaPublica.js";

export const useSecciones = () => {
  const [f, setF] = useState([]);
  useEffect(() => { let vivo = true; cargarSeccionesHoja().then((x) => { if (vivo) setF(Array.isArray(x) ? x : []); }).catch(() => {}); return () => { vivo = false; }; }, []);
  return f;
};

const FAMS = ["verde", "naranja", "azul", "amarillo", "rojo"];
// base: [{ k, nombre, fam?, emoji?, tipo?, limite? }] · filas: lo que devuelve la hoja · donde: "actividades" | "vida"
export const mezclarSecciones = (base, filas, donde) => {
  const f = (filas || []).filter((x) => x && x.donde === donde && x.clave);
  const porK = {}; f.forEach((x) => { porK[x.clave] = x; });
  const out = base.map((b, i) => {
    const r = porK[b.k];
    return { ...b, nombre: (r && r.nombre) || b.nombre, emoji: (r && r.emoji) || b.emoji || "", orden: r && r.orden != null ? r.orden : (b.orden != null ? b.orden : i + 1), limite: (r && r.limite) || b.limite || 0, rotar: r ? r.rotar || "" : "", visible: r ? r.visible !== false : true, propia: false, tipo: b.tipo === "auto" ? "auto" : (r && r.tipo) || b.tipo || "lista" };
  });
  let n = 0;
  f.filter((x) => !base.some((b) => b.k === x.clave)).forEach((x) => {
    out.push({ k: x.clave, nombre: x.nombre || x.clave, emoji: x.emoji || "", fam: FAMS[(n++) % FAMS.length], orden: x.orden != null ? x.orden : 50 + n, limite: x.limite || (donde === "vida" ? 2 : 4), rotar: x.rotar || "", visible: x.visible !== false, propia: true, tipo: x.tipo || "lista" });
  });
  return out.filter((x) => x.visible).sort((a, b) => a.orden - b.orden);
};

// Si hay más elementos que el límite: sin rotar se ven los primeros; con «Rotar» cambian según el modo:
// "dia" = cada día · "hora" = cada hora · "visita" = distintos en cada visita a la página.
const SEMILLA = Math.floor(Math.random() * 1e6);
export const limitar = (lista, limite, rotar) => {
  if (!limite || lista.length <= limite) return lista;
  if (!rotar) return lista.slice(0, limite);
  const t = rotar === "visita" ? SEMILLA : rotar === "hora" ? Math.floor(Date.now() / 3600000) : Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const ini = (t * limite) % lista.length;
  return [...lista.slice(ini), ...lista.slice(0, ini)].slice(0, limite);
};

// Textos fijos de INICIO editables desde «Textos INICIO».
let textos = {};
export const tx = (clave, defecto) => (textos[clave] ? textos[clave] : defecto);
export const useTextos = () => {
  const [, f] = useState(0);
  useEffect(() => {
    let vivo = true;
    cargarTextosHoja().then((items) => {
      if (!vivo) return;
      const o = {}; (Array.isArray(items) ? items : []).forEach((x) => { if (x && x.clave && x.texto) o[x.clave] = String(x.texto); });
      if (JSON.stringify(o) !== JSON.stringify(textos)) { textos = o; f((n) => n + 1); }
    }).catch(() => {});
    return () => { vivo = false; };
  }, []);
};
// «\n» en un texto = salto de línea. Devuelve nodos para pintar dentro de un h2/p.
export const lineas = (t) => String(t).split(/\\n|\n/).flatMap((x, i) => (i ? [React.createElement("br", { key: "b" + i }), x] : [x]));

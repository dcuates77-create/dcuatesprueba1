// FONDO DE TEMPORADA: emojis muy tenues SOLO sobre el color de fondo de cada sección (no en ventanas, tarjetas ni textos).
// e141: las temporadas se pueden editar en la hoja (pestaña «Temporadas»). Sin hoja o sin respuesta, se usan las de datos/temporada.js.
import React, { useEffect, useState } from "react";
import { temporadaActual, patronSvg } from "./datos/temporada.js";
import { cargarTemporadasHoja } from "./utilidades/hojaPublica.js";

// Devuelve la temporada a usar: null = sin motivo; si no, { em: [4 emojis] }.
export const elegirTemporada = (filas, fecha = new Date()) => {
  const lista = Array.isArray(filas) ? filas : [];
  const fija = lista.find((x) => x && x.modo === "siempre");
  if (fija) return fija.em && fija.em.length ? fija : null;
  const md = String(fecha.getMonth() + 1).padStart(2, "0") + "-" + String(fecha.getDate()).padStart(2, "0");
  const hoy = lista.find((x) => x && x.modo === "fechas" && x.em && x.em.length === 4 && (x.d <= x.h ? md >= x.d && md <= x.h : md >= x.d || md <= x.h));
  return hoy || temporadaActual(fecha);
};

export default function Temporada() {
  const [filas, setFilas] = useState([]);
  useEffect(() => { let vivo = true; cargarTemporadasHoja().then((x) => { if (vivo && Array.isArray(x)) setFilas(x); }).catch(() => {}); return () => { vivo = false; }; }, []);
  const t = elegirTemporada(filas);
  if (!t) return null;
  return <style>{`.bc-panel,#inicio,footer,.vi-root{background-image:${patronSvg(t)}!important;background-size:220px 220px}`}</style>;
}

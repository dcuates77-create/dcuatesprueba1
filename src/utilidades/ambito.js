// ÁMBITO (e105): Local · Nacional · Internacional. Es un FILTRO suave, no una puerta: se recuerda en el teléfono, se puede cambiar siempre
// y, si nadie lo toca, todo funciona como Local. Se manda con los registros (columnas «Ámbito», «Localidad» y «Modalidad» de la hoja «Registros»).
import { useEffect, useState } from "react";
import { registrar } from "../analitica.js";

export const AMBITOS = [
  { k: "Local", n: "01", e: "📍", t: "LOCAL", h: "Ecatepec, alrededores y CDMX", d: "Conecta con personas, negocios, proyectos y oportunidades cercanas.", tag: "CONEXIONES CERCANAS", c: "#1F7A46", f: "#E3F4E8" },
  { k: "Nacional", n: "02", e: "🗺️", t: "NACIONAL", h: "Conectamos en México", d: "Comparte, encuentra oportunidades y colabora con personas de otras localidades.", tag: "RED NACIONAL", c: "#1F65A8", f: "#E3EFFA" },
  { k: "Internacional", n: "03", e: "🌎", t: "INTERNACIONAL", h: "Conectamos sin fronteras", d: "Intercambia conocimientos, experiencias y proyectos con personas de otros países.", tag: "RED INTERNACIONAL", c: "#6A3FB5", f: "#EFE6FA" }
];
export const MODALIDADES = ["Presencial", "En línea", "Cualquiera"];
export const SUGERENCIAS_LOCALIDAD = ["Ecatepec", "Coacalco", "Tecámac", "Tlalnepantla", "Nezahualcóyotl", "CDMX", "Estado de México"];
export const NOTA_COBERTURA = "El ámbito no es una promesa de cobertura: LOCAL puede incluir actividades presenciales según capacidad y ubicación; NACIONAL e INTERNACIONAL ofrecen orientación, vinculación y colaboración digital, según la naturaleza de cada propuesta.";
export const ambitoPorClave = (k) => AMBITOS.find((a) => a.k === k) || AMBITOS[0];

// «Qué puedes hacer aquí» por ámbito. Las dos primeras posibilidades van en la puerta «Quiero buscar / solicitar»; las seis restantes, en «Quiero sumar / multiplicar».
export const POSIBILIDADES = [
  { p: 1, t: "Solicitar orientación y apoyo", Local: "Sí, orientación y apoyo cercano", Nacional: "Sí, orientación y vinculación", Internacional: "Sí, orientación y vinculación" },
  { p: 1, t: "Buscar productos y servicios", Local: "Directorio y oferta local", Nacional: "Contactos y ofertas de otras localidades", Internacional: "Conexiones y ofertas según disponibilidad" },
  { p: 2, t: "Ofrecer productos y servicios", Local: "Micropáginas y promoción", Nacional: "Micropáginas y difusión digital", Internacional: "Micropáginas y difusión digital" },
  { p: 2, t: "Colaborar en proyectos", Local: "Presencial y digital", Nacional: "Principalmente digital", Internacional: "Principalmente digital" },
  { p: 2, t: "Compartir conocimientos", Local: "Talleres y actividades", Nacional: "Cursos y colaboración en línea", Internacional: "Intercambio internacional" },
  { p: 2, t: "Apoyar causas", Local: "Presencial y a distancia", Nacional: "Difusión y apoyo digital", Internacional: "Difusión y colaboración posible" },
  { p: 2, t: "Crear comunidades", Local: "Comunidades locales", Nacional: "Redes entre localidades", Internacional: "Redes internacionales" },
  { p: 2, t: "Impulsar DCUATES", Local: "Nuevos grupos y actividades", Nacional: "Promotores y comunidades piloto", Internacional: "Alianzas y conexiones" }
];

const K = "dc_ambito", KL = "dc_localidad", KV = "dc_ambito_visto", EV = "dcuates:ambito";
const leer = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
const poner = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } };
export const ambitoGuardado = () => { const a = leer(K); return AMBITOS.some((x) => x.k === a) ? a : ""; };
export const ambitoActual = () => ambitoGuardado() || "Local";
export const localidadGuardada = () => leer(KL).slice(0, 80);
export const yaVioAmbito = () => !!ambitoGuardado() || leer(KV) === "1";
export const omitirAmbito = () => poner(KV, "1");
export function elegirAmbito(k, origen = "") {
  if (!AMBITOS.some((x) => x.k === k)) return;
  poner(K, k); poner(KV, "1");
  try { window.dispatchEvent(new CustomEvent(EV, { detail: k })); } catch (e) { /* sin eventos */ }
  registrar("ambito_elegido", { a: k, o: origen });
}
export function guardarLocalidad(t) { poner(KL, String(t || "").trim().slice(0, 80)); }
export function useAmbito() {
  const [a, setA] = useState(ambitoActual);
  useEffect(() => { const f = () => setA(ambitoActual()); window.addEventListener(EV, f); return () => window.removeEventListener(EV, f); }, []);
  return a;
}

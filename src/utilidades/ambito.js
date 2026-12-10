// ÁMBITO (e105b): Local · Nacional · Internacional (+ «Todos los ámbitos» para VER). Es un filtro suave: vive DENTRO de cada puerta de «¿Qué es DCUATES?»,
// se recuerda por puerta (puedes buscar cerca y ofrecer a todo el país) y nunca bloquea nada. En los REGISTROS solo valen los tres ámbitos concretos
// (o «sin indicar»): «Todos» es solo para mirar. Columnas de la hoja «Registros»: «Ámbito», «Localidad» y «Modalidad».
import { useEffect, useState } from "react";
import { registrar } from "../analitica.js";

export const AMBITOS = [
  { k: "Local", n: "01", e: "📍", t: "LOCAL", h: "Ecatepec, alrededores y CDMX", d: "Conecta con personas, negocios, proyectos y oportunidades cercanas.", tag: "CONEXIONES CERCANAS", c: "#1F7A46", f: "#E3F4E8" },
  { k: "Nacional", n: "02", e: "🗺️", t: "NACIONAL", h: "Conectamos en México", d: "Comparte, encuentra oportunidades y colabora con personas de otras localidades.", tag: "RED NACIONAL", c: "#1F65A8", f: "#E3EFFA" },
  { k: "Internacional", n: "03", e: "🌎", t: "INTERNACIONAL", h: "Conectamos sin fronteras", d: "Intercambia conocimientos, experiencias y proyectos con personas de otros países.", tag: "RED INTERNACIONAL", c: "#6A3FB5", f: "#EFE6FA" }
];
export const TODOS = { k: "Todos", n: "", e: "🌐", t: "TODOS LOS ÁMBITOS", h: "Local, nacional e internacional", d: "Mira lo que se puede hacer en cada ámbito, lado a lado.", tag: "TODOS", c: "#0f2d1e", f: "#F3F0E4" };
export const MODALIDADES = ["Presencial", "En línea", "Cualquiera"];
export const SUGERENCIAS_LOCALIDAD = ["Ecatepec", "Coacalco", "Tecámac", "Tlalnepantla", "Nezahualcóyotl", "CDMX", "Estado de México"];
export const NOTA_COBERTURA = "El ámbito no es una promesa de cobertura: LOCAL puede incluir actividades presenciales según capacidad y ubicación; NACIONAL e INTERNACIONAL ofrecen orientación, vinculación y colaboración digital, según la naturaleza de cada propuesta.";
export const ambitoPorClave = (k) => AMBITOS.find((a) => a.k === k) || TODOS;
// Atajos que solo tienen sentido en la zona (urgencias y 911, extraviados): se ocultan en Nacional e Internacional.
export const SOLO_LOCAL = ["urgencia", "extraviados"];

// «Qué puedes hacer aquí». p=1 → puerta «Quiero buscar / solicitar» (2 posibilidades); p=2 → «Quiero sumar / multiplicar» (6).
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

const EV = "dcuates:ambito";
const leer = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
const poner = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } };
const valido = (a) => AMBITOS.some((x) => x.k === a);
// Último ámbito CONCRETO que la persona eligió (en una puerta o en un registro): es lo que viene marcado en los formularios.
export const ambitoGuardado = () => { const a = leer("dc_ambito"); return valido(a) ? a : ""; };
export const localidadGuardada = () => leer("dc_localidad").slice(0, 80);
export function guardarLocalidad(t) { poner("dc_localidad", String(t || "").trim().slice(0, 80)); }
export function guardarAmbitoForm(k) { poner("dc_ambito", valido(k) ? k : ""); }
// Ámbito de cada puerta (1 = buscar/solicitar, 2 = sumar/multiplicar). Por defecto «Todos».
export const ambitoPuerta = (p) => { const a = leer("dc_ambito_p" + p); return valido(a) ? a : "Todos"; };
export function elegirAmbitoPuerta(p, k, origen = "puerta") {
  if (k !== "Todos" && !valido(k)) return;
  poner("dc_ambito_p" + p, k === "Todos" ? "" : k);
  if (k !== "Todos") poner("dc_ambito", k);
  try { window.dispatchEvent(new CustomEvent(EV, { detail: { p, k } })); } catch (e) { /* sin eventos */ }
  registrar("ambito_elegido", { a: k, p, o: origen });
}
export function useAmbitoPuerta(p) {
  const [a, setA] = useState(() => ambitoPuerta(p));
  useEffect(() => { const f = () => setA(ambitoPuerta(p)); window.addEventListener(EV, f); return () => window.removeEventListener(EV, f); }, [p]);
  return a;
}

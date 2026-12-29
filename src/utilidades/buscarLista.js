// e143 — búsqueda sencilla y tolerante para listas ya cargadas (sin pedir nada a la hoja).
// Sin acentos ni mayúsculas, con singular/plural y con los sinónimos del sitio (los de código + los de tu pestaña «Sinónimos»).
import { expandirBusqueda } from "../datos/sinonimos.js";
export const norm = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// Cada palabra escrita debe aparecer (ella, su singular o un sinónimo) en alguno de los campos de la fila.
export function coincide(textoFila, consulta) {
  const palabras = norm(consulta).split(/[^a-z0-9ñ]+/).filter((w) => w.length >= 2);
  if (!palabras.length) return true;
  const h = norm(textoFila);
  return expandirBusqueda(palabras).every((alts) => alts.some((a) => h.includes(norm(a))));
}
export const buscarEn = (lista, consulta, campos) => (String(consulta || "").trim() ? lista.filter((x) => coincide(campos(x), consulta)) : lista);

// e126 — «TODO LO QUE HAY»: todas las opciones de registro e información de la página, agrupadas por áreas.
// Lo usan «¿Quieres también…?» (RegistroPrevio) y el botón «TODO LO QUE HAY» del Tablón. Solo eventos: no importa ventanas (evita ciclos).
import { ACCESOS_REGISTROS } from "./accesos.js";
import { irASeccion } from "../utilidades/baserow.js";

// e145: lo de NEGOCIOS Y EMPRENDIMIENTOS en un solo grupo (promos y oferta vienen de las pantallas nuevas de e143/e144).
const NEGOCIOS = { t: "🏪 NEGOCIOS Y EMPRENDIMIENTOS", items: [
  { emoji: "🎟️", t: "Todas las promociones", d: "De páginas CUATE, anuncios gratis y actividades", ev: "dcuates:abrir-promos" },
  { emoji: "🛍️", t: "Toda la oferta CUATE", d: "Catálogo de productos y servicios de los emprendimientos", ev: "dcuates:abrir-oferta" },
  { emoji: "🏪", t: "Directorio de páginas CUATE", d: "Busca por giro, colonia o nombre", ev: "dcuates:directorio" },
  { emoji: "🌐", t: "Crea tu página CUATE gratis", d: "Tu emprendimiento con página propia", reg: "pagina" },
  { emoji: "📢", t: "Tu anuncio gratis", d: "Publica lo que ofreces o necesitas", reg: "anuncio" },
  { emoji: "🔄", t: "Renovar mi anuncio", d: "Mantén vigente tu anuncio", reg: "renovar" },
  { emoji: "💛", t: "Ventas con causa", d: "Compra o vende apoyando a la comunidad", reg: "ventas" },
] };

const INFORMACION = { t: "ℹ️ INFORMACIÓN DE LA PÁGINA", items: [
  { emoji: "🏠", t: "¿Qué es DCUATES?", d: "Quiénes somos y cómo sumar", ev: "dcuates:que-es" },
  { emoji: "❓", t: "Cómo funciona", d: "Paso a paso de la página", ev: "dcuates:como-funciona" },
  { emoji: "🙋", t: "Preguntas frecuentes", d: "Respuestas rápidas", legal: "faq" },
  { emoji: "🔒", t: "Avisos y privacidad", d: "Cómo cuidamos tus datos", ev: "dcuates:abrir-avisos" },
  { emoji: "🪪", t: "Pase CUATE (Club)", d: "Cómo funciona y qué beneficios da", ev: "dcuates:club-info" },
  { emoji: "🏪", t: "Directorio de emprendimientos CUATE", d: "Páginas de negocios de la comunidad", ev: "dcuates:directorio" },
  { emoji: "🧺", t: "Tablón: lo que compartimos y recibimos", d: "Ofertas, necesidades, adopciones, libros…", reg: "tablon" },
  { emoji: "📰", t: "GACETA DCUATES", d: "Noticias, bitácora de proyectos e información de valor", ev: "dcuates:abrir-gaceta" },
  { emoji: "⭐", t: "LO + NUEVO", d: "Las novedades más recientes", ev: "dcuates:abrir-lonuevo" },
  { emoji: "📲", t: "Pon DCUATES como app en tu celular", d: "Ícono en tu pantalla de inicio", ev: "dcuates:instalar" },
  { emoji: "🗺️", t: "Mapa de la página", d: "Todo en un solo lugar", acc: "mapa" },
] };

export const GRUPOS_TODO = (() => {
  const g = [];
  ACCESOS_REGISTROS.forEach((it) => {
    if (it.grupo) g.push({ t: it.grupo, items: [] });
    else if (g.length && (it.reg || it.micro || it.ev || it.seccion)) g[g.length - 1].items.push(it);
  });
  g.push(NEGOCIOS);
  g.push(INFORMACION);
  return g.filter((x) => x.items.length);
})();

// Abre una opción (ya con la ventana actual cerrada). Solo eventos y la función de secciones.
export function lanzarOpcion(it) {
  const ev = (n, d) => window.dispatchEvent(new CustomEvent(n, d !== undefined ? { detail: d } : undefined));
  if (it.reg === "tablon") ev("dcuates:abrir-tablon", "");
  else if (it.reg) ev("dcuates:registro-previo", { id: it.reg });
  else if (it.micro) ev("dcuates:abrir-micro", it.micro);
  else if (it.legal) ev("dcuates:abrir-legal", it.legal);
  else if (it.acc) ev("dcuates:abrir-acceso", it.acc);
  else if (it.seccion) irASeccion(it.seccion);
  else if (it.ev) ev(it.ev);
}

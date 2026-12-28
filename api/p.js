// Enlaces cortos con vista previa para compartir (WhatsApp, Facebook, etc.).
//
//   dcuates.com/libros  ->  muestra título + descripción + imagen del proyecto
//                           al pegarlo en WhatsApp/Facebook, y al abrirlo lleva
//                           directo a esa ventana de la página.
//
// Por qué hace falta: WhatsApp y Facebook NO ejecutan la página, solo leen las
// etiquetas del HTML inicial. Esta función entrega esas etiquetas ya listas y
// después redirige a la página real (#proyecto-<id>, #<pestaña>...).
//
// Para agregar un enlace nuevo: suma una línea en ENLACES y el mismo nombre en
// vercel.json (lista "alias"). Después de editar, haz commit.

const SITIO = "dcuates.com";
// Vista previa 1200×630 (JPG ligero: WhatsApp y Facebook descartan imágenes muy pesadas). Se generan en public/images/og/.
const IMAGEN_BASE = "/images/og/logo.jpg";

const ENLACES = {
  // Proyectos (abren su ventana: #proyecto-<id>)
  libros: { hash: "proyecto-libros", titulo: "Préstamo gratuito de libros", texto: "Pide prestado un libro sin costo o dona los que ya leíste. Hagamos una comunidad que lee.", img: "/images/og/libros.jpg" },
  bienestar: { hash: "proyecto-bienestar", titulo: "Bienestar y recreación", texto: "Talleres, cursos y actividades para cuidar tu cuerpo y tu mente, en tu colonia.", img: "/images/og/bienestar.jpg" },
  asesorias: { hash: "proyecto-asesorias", titulo: "Asesorías gratuitas", texto: "Orientación educativa, laboral y de negocio sin costo, con voluntarios de tu comunidad.", img: "/images/og/asesorias.jpg" },
  ecatepets: { hash: "proyecto-ecatepets", titulo: "Ecatepets: mascotas que buscan hogar", texto: "Adopta, reporta una mascota extraviada o ayuda a un peludito. Cada patita cuenta.", img: "/images/og/ecatepets.jpg" },
  mascotas: { alias: "ecatepets" },
  circulo: { hash: "proyecto-circulo-confianza", titulo: "Círculo de Confianza", texto: "Una red vecinal de apoyos y recomendaciones de personas y servicios en los que sí se puede confiar.", img: "/images/og/circulo.jpg" },
  publicidad: { hash: "proyecto-publicidad-tarjeta", titulo: "Publicidad gratuita para tu negocio", texto: "Registra tu negocio y que más vecinos te conozcan. Sin costo.", img: "/images/og/publicidad.jpg" },
  recomienda: { hash: "proyecto-recomienda-evalua-gana", titulo: "Recomienda, evalúa y gana", texto: "Comparte tu experiencia con negocios y servicios locales, y ayuda a otros a elegir mejor.", img: "/images/og/recomienda.jpg" },
  alianzas: { hash: "proyecto-alianzas-tarjeta", titulo: "Alianzas solidarias", texto: "Alianzas ganar-ganar entre negocios y comunidad. Descubre cómo sumarte.", img: "/images/og/alianzas.jpg" },
  bazar: { hash: "proyecto-bazares", titulo: "Bazar y comercio local", texto: "Compra, vende o intercambia de forma segura entre vecinos.", img: "/images/og/bazar.jpg" },
  ventas: { hash: "proyecto-ventas-con-causa", titulo: "Ventas con causa", texto: "Compra productos y servicios locales que además apoyan una causa.", img: "/images/og/ventas.jpg" },
  apoyo: { hash: "proyecto-donaciones", titulo: "Apoyo voluntario", texto: "Tu tiempo, tu talento o tus recursos pueden cambiar vidas. Conoce cómo sumarte.", img: "/images/og/apoyo.jpg" },
  donar: { alias: "apoyo" },
  noticias: { hash: "proyecto-noticias", titulo: "Noticias de la comunidad", texto: "Lo que pasa en tu colonia: eventos, convocatorias y buenas noticias.", img: "/images/og/noticias.jpg" },
  // Pestañas
  nosotros: { hash: "nosotros", titulo: "Nosotros · DCUATES", texto: "Juntos hacemos una mejor comunidad. Conoce quiénes somos y cómo puedes sumar.", img: "/images/og/nosotros.jpg" },
  beneficios: { hash: "beneficios", titulo: "Beneficios para tu comunidad", texto: "Libros, asesorías, bienestar y apoyo para tus mascotas, todo gratis.", img: "/images/og/beneficios.jpg" },
  causas: { hash: "causas", titulo: "Causas que cambian vidas", texto: "Cada proyecto es una forma concreta de apoyar a alguien de tu comunidad.", img: "/images/og/causas.jpg" },
  emprendimientos: { hash: "negocios-cuate", titulo: "Emprendimientos CUATE", texto: "Emprendimientos de tu comunidad con beneficios para los Cuates. Descubre, compara y apoya lo local.", img: "/images/og/emprendimientos.jpg" },
  negocios: { hash: "negocios", titulo: "Negocios locales aliados", texto: "Compra local, crece en comunidad. Encuentra negocios aliados o registra el tuyo gratis.", img: "/images/og/negocios.jpg" },
  valores: { hash: "valores", titulo: "Los valores que nos unen", texto: "Confianza, alianzas y buenas noticias de la comunidad.", img: "/images/og/valores.jpg" },
  regalos: { hash: "regalos", titulo: "Retos y regalos DCUATES", texto: "Retos que nos hacen mejores y regalos para quienes participan.", img: "/images/og/regalos.jpg" },
  gratitud: { hash: "gratitud", titulo: "Gratitud", texto: "Reconocemos a quienes hacen el bien en nuestra comunidad.", img: "/images/og/gratitud.jpg" },
  // e134: enlaces cortos nuevos (cada uno con su imagen en public/images/og/; vercel.json debe tener el mismo nombre).
  escrito: { hash: "registro-escrito", titulo: "Comparte tu noticia o escrito", texto: "Para la GACETA DCUATES: firma con tu nombre, seudónimo o anónimo.", img: "/images/og/escrito.jpg" },
  gaceta: { hash: "gaceta", titulo: "GACETA DCUATES", texto: "Noticias, bitácora de proyectos e información de valor de tu comunidad.", img: "/images/og/gaceta.jpg" },
  nuevo: { hash: "lo-nuevo", titulo: "LO + NUEVO en DCUATES", texto: "Las novedades más recientes de tu comunidad.", img: "/images/og/nuevo.jpg" },
  todo: { hash: "todo", titulo: "TODO LO QUE HAY en DCUATES", texto: "Índice general por áreas: registros, proyectos e información.", img: "/images/og/todo.jpg" },
  app: { hash: "app", titulo: "Pon DCUATES como app en tu celular", texto: "Un ícono en tu pantalla de inicio, sin barra del navegador.", img: "/images/og/app.jpg" },
  agenda: { hash: "plus", titulo: "Agenda de la comunidad", texto: "Eventos, clima, mapas y recordatorios de tu comunidad.", img: "/images/og/agenda.jpg" },
  club: { hash: "registro-club", titulo: "Únete al Club DCUATES", texto: "Sé NUESTRO CUATE: Pase, puntos y beneficios.", img: "/images/og/club.jpg" },
  anuncio: { hash: "registro-anuncio", titulo: "Tu anuncio gratis", texto: "Título, texto y listo. Sin costo para tu comunidad.", img: "/images/og/anuncio.jpg" },
  pagina: { hash: "registro-pagina", titulo: "Tu Página CUATE gratis", texto: "Tu página con beneficios para ti y tus clientes.", img: "/images/og/pagina.jpg" },
  ofrezco: { hash: "registro-ofrezco", titulo: "OFREZCO · Lo que puedes sumar", texto: "Producto, servicio, colaboración, donación, alianza y más.", img: "/images/og/ofrezco.jpg" },
  necesito: { hash: "registro-necesito", titulo: "NECESITO · Pide apoyo o servicios", texto: "Cuéntanos qué necesitas; tu comunidad te ayuda.", img: "/images/og/necesito.jpg" },
  // e140: las 4 puertas de la portada nueva (abren su ventana: #conoce-dcuates, #que-necesitas, #como-compartir, #como-sumar)
  conoce: { hash: "conoce-dcuates", titulo: "Conoce DCUATES", texto: "Qué es, cómo funciona y quiénes somos: una red de comunidad que suma.", img: "/images/og/conoce.jpg" },
  necesitas: { hash: "que-necesitas", titulo: "¿Qué necesitas?", texto: "Cuéntanos qué buscas: apoyo, orientación, productos o servicios de tu comunidad.", img: "/images/og/necesitas.jpg" },
  compartir: { hash: "como-compartir", titulo: "¿Cómo te gustaría compartir?", texto: "Ofrece lo que sabes, tienes o haces. Puede abrir posibilidades para alguien más.", img: "/images/og/compartir.jpg" },
  sumar: { hash: "como-sumar", titulo: "¿Cómo podemos sumar?", texto: "Conectemos talentos y voluntades para generar apoyos y beneficios comunitarios.", img: "/images/og/sumar.jpg" },
  // Otras secciones
  solicitud: { hash: "solicitudes", titulo: "Registra tu solicitud", texto: "Cuéntanos qué necesitas y te contactamos por WhatsApp.", img: "/images/og/solicitud.jpg" },
  mapa: { hash: "mapa-negocios", titulo: "Mapa de negocios locales", texto: "Encuentra comercios aliados cerca de ti en Jardines de Morelos.", img: "/images/og/mapa.jpg" },
  historias: { hash: "historias-reflexiones", titulo: "Historias que inspiran", texto: "Videos y reflexiones de nuestra comunidad.", img: "/images/og/historias.jpg" }
};

const REG_OG = {
 "libros": [
  "Préstamo gratuito de libros",
  "libros"
 ],
 "ecatepets": [
  "Ecatepets · bienestar animal",
  "ecatepets"
 ],
 "asesorias": [
  "Asesoría gratuita",
  "asesorias"
 ],
 "asesor": [
  "Ser asesor voluntario",
  "asesor"
 ],
 "alianza": [
  "Alianza ganar-ganar",
  "alianzas"
 ],
 "pagina": [
  "Tu Página CUATE",
  "pagina"
 ],
 "anuncio": [
  "Tu anuncio gratis",
  "anuncio"
 ],
 "renovar": [
  "Renueva tu anuncio",
  "anuncio"
 ],
 "conexion": [
  "Conexión de valor",
  "conexion"
 ],
 "recibimos": [
  "Lo que recibimos",
  "recibimos"
 ],
 "escrito": [
  "Comparte tu noticia o escrito",
  "escrito"
 ],
 "circulo": [
  "Círculo de Confianza",
  "circulo"
 ],
 "bazar": [
  "Bazares y mercados",
  "bazar"
 ],
 "bienestar": [
  "Bienestar y recreación",
  "bienestar"
 ],
 "noticias": [
  "Agenda y noticias de la comunidad",
  "noticias"
 ],
 "retovisitas": [
  "Reto del mes: visita emprendimientos CUATE",
  "retos"
 ],
 "reto": [
  "Propón un reto",
  "retos"
 ],
 "regalo": [
  "Propón un regalo",
  "regalos"
 ],
 "gratitud": [
  "Deja un gracias o propón un reconocimiento",
  "gracias"
 ],
 "extraviado": [
  "Reportar un caso",
  "extraviado"
 ],
 "aportacion": [
  "Aportación para causas",
  "aportacion"
 ],
 "clave": [
  "Solicitar clave de la Zona de aliados",
  "negocios"
 ],
 "horario": [
  "Publicar horario de mi negocio",
  "negocios"
 ],
 "interes": [
  "Recibir información de valor",
  "nuevo"
 ],
 "otro-perfil": [
  "Otro perfil",
  "logo"
 ],
 "iniciativa": [
  "Tu iniciativa puede ser un beneficio",
  "iniciativa"
 ],
 "ofrezco": [
  "Ofrezco",
  "ofrezco"
 ],
 "necesito": [
  "Necesito",
  "necesito"
 ],
 "interesa": [
  "Me interesa",
  "logo"
 ],
 "solicitud": [
  "Registra tu solicitud",
  "solicitud"
 ],
 "voluntario": [
  "Quiero ser voluntario(a)",
  "voluntario"
 ],
 "ventas": [
  "Ventas con causa",
  "ventas"
 ],
 "invitar": [
  "Invita a tu comunidad",
  "invitar"
 ],
 "difusion": [
  "Ya difundí DCUATES",
  "invitar"
 ],
 "recomendar": [
  "Recomienda a alguien",
  "recomendar"
 ],
 "club": [
  "Únete al Club DCUATES",
  "club"
 ],
 "puerta-participar": [
  "Quiero participar o proponer algo",
  "logo"
 ]
};

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export default function handler(req, res) {
  let id = String((req.query && req.query.id) || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  let e = ENLACES[id];
  if (e && e.alias) { id = e.alias; e = ENLACES[id]; }
  // e134: dcuates.com/registro-<id> abre ese registro con su imagen (REG_OG: título e imagen de public/images/og/).
  if (!e && id.startsWith("registro-") && REG_OG[id.slice(9)]) {
    const [t, im] = REG_OG[id.slice(9)];
    e = { hash: id, titulo: t, texto: "Regístrate y recibe tu folio: es sencillo y sin costo. Suma con DCUATES.", img: im === "logo" ? undefined : "/images/og/" + im + ".jpg" };
  }

  // Si el enlace no existe, manda a la portada.
  if (!e) {
    res.statusCode = 302;
    res.setHeader("Location", "/");
    return res.end();
  }

  const host = (req.headers["x-forwarded-host"] || req.headers.host || SITIO).split(",")[0];
  const origen = `https://${host}`;
  const titulo = `${e.titulo} | DCUATES`;
  const imagen = origen + (e.img || IMAGEN_BASE);
  const destino = `/?origen=enlace-${id}#${e.hash}`;
  const canonica = `${origen}/${id}`;

  const html = `<!doctype html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(e.texto)}">
<link rel="canonical" href="${esc(canonica)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DCUATES">
<meta property="og:locale" content="es_MX">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(e.texto)}">
<meta property="og:url" content="${esc(canonica)}">
<meta property="og:image" content="${esc(imagen)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(titulo)}">
<meta name="twitter:description" content="${esc(e.texto)}">
<meta name="twitter:image" content="${esc(imagen)}">
<meta http-equiv="refresh" content="0;url=${esc(destino)}">
<script>location.replace(${JSON.stringify(destino)});</script>
</head>
<body style="font-family:sans-serif;text-align:center;padding:2rem">
<p>Abriendo <b>${esc(e.titulo)}</b>…</p>
<p><a href="${esc(destino)}">Toca aquí si no se abre solo</a></p>
</body>
</html>`;

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(html);
}

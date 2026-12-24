// =========================================================================
// src/datos/registros.js — REGISTROS PREVIOS (e56)
// Cada proyecto o sección clave que antes mandaba directo a WhatsApp ahora pide primero un registro corto:
//   1) se guarda en tu hoja de Google (pestañas «Mensajes» y «Registros») con un FOLIO,
//   2) te llega un correo de aviso (lo manda el Apps Script),
//   3) la persona ve su folio y puede avisar también por WhatsApp (botón secundario).
// Para AGREGAR un registro nuevo: copia un bloque, cambia la clave (id), el prefijo del folio y los campos.
//   tipo     → columna «Tipo» de «Mensajes» (si es «Alianza» también se llena la pestaña «Alianzas»; «Registro de red» → «Red»)
//   folio    → letras del folio (ej. ECA → ECA-1030-K7Q)
//   campos   → { k, etiqueta, tipo: texto|area|opciones|fecha|hora, opciones, req, ph, max }
//   Nombre y WhatsApp se agregan solos (WhatsApp de 10 dígitos obligatorio).
// =========================================================================
import { MODALIDADES } from "./club.js";
import { EJEMPLOS_GRACIAS, EJEMPLOS_RECONOCIMIENTOS, SECCION_MURO, TIPOS_RECONOCIMIENTO } from "./gratitud.js";

const NOMBRE = { k: "nombre", etiqueta: "Tu nombre", campo: "Nombre", req: true, max: 80, ph: "Ej. Ana López" };
const WHATS = { k: "wa", etiqueta: "Tu WhatsApp", campo: "Contacto", req: true, max: 20, ph: "10 dígitos. Ej. 5512345678" };
const ZONA = { k: "zona", etiqueta: "Tu colonia o zona", max: 80, ph: "Ej. Jardines de Morelos" };

const PERM = { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que publiquemos esto en «Lo que compartimos», sin tu nombre ni tu teléfono?", tipo: "opciones", opciones: ["Sí, publíquenlo", "No, solo contáctenme"], req: true };

const R = (id, e, titulo, folio, tipo, proyecto, intro, campos, extra = {}) => ({
  id, e, titulo, folio, tipo, proyecto, intro, campos: [NOMBRE, WHATS, ...campos], ...extra,
});

export const REGISTROS = {
  libros: R("libros", "📚", "Préstamo gratuito de libros", "BIB", "Solicitud libros", "La Bibliobici · Libros",
    "Cuéntanos qué libro o material necesitas, o cuál quieres donar o compartir. Te contactamos por WhatsApp.",
    [
      { k: "q", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Pedir un libro o material", "Donar libros", "Ser voluntario(a)"], req: true },
      { k: "t", pub: "Titulo", etiqueta: "Título, tema o cantidad", ph: "Ej. Libros de primaria / 10 novelas", max: 140, req: true },
      { k: "cuando", etiqueta: "¿Cuándo te queda bien? (día y horario)", max: 100 },
      ZONA,
      { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que publiquemos esto en «Lo que compartimos», sin tu nombre ni tu teléfono?", tipo: "opciones", opciones: ["Sí, publíquenlo", "No, solo contáctenme"], req: true },
    ], { seccion: "Libros", wa: "¡Hola DCUATES! Acabo de registrar mi solicitud en La Bibliobici (préstamo de libros)." }),
  ecatepets: R("ecatepets", "🐾", "Ecatepets · bienestar animal", "ECA", "Solicitud Ecatepets", "Ecatepets",
    "Cuéntanos cómo quieres sumarte o qué necesitas para un peludito. Te contactamos por WhatsApp.",
    [
      { k: "q", pub: "Titulo", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Adoptar", "Dar en adopción", "Hogar temporal", "Donar alimento o insumos", "Ser voluntario(a)", "Otra forma de ayudar"], req: true },
      { k: "d", pub: "Texto", etiqueta: "Cuéntanos más", tipo: "area", max: 400, ph: "Ej. Busco un perro mediano, vivo en casa con patio", req: true },
      ZONA,
      { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que publiquemos esto en «Lo que compartimos», sin tu nombre ni tu teléfono?", tipo: "opciones", opciones: ["Sí, publíquenlo", "No, solo contáctenme"], req: true },
    ], { seccion: "Adopciones", atajo: { reg: "extraviado", e: "🔎", t: "REPORTAR UN CASO: mascota extraviada o encontrada" }, wa: "¡Hola DCUATES! Acabo de registrarme en Ecatepets para el bienestar animal." }),
  asesorias: R("asesorias", "🎓", "Asesoría gratuita", "ASE", "Solicitud asesoría", "Asesorías",
    "Dinos qué tipo de orientación necesitas. Es gratuita y te contactamos por WhatsApp.",
    [
      { k: "tipo", etiqueta: "¿Qué tipo de asesoría?", tipo: "opciones", opciones: ["De negocio", "Legal", "Educativa", "Personal", "Otra"], req: true },
      { k: "tema", etiqueta: "¿Sobre qué tema?", tipo: "area", max: 400, req: true },
      { k: "disp", etiqueta: "¿Cuándo te queda bien?", max: 100, ph: "Ej. Sábados por la mañana" },
    ], { wa: "¡Hola DCUATES! Acabo de registrar mi solicitud de asesoría." }),
  asesor: R("asesor", "🎓", "Ser asesor voluntario", "ASV", "Asesor voluntario", "Asesorías · voluntarios",
    "Gracias por querer compartir tus conocimientos. Cuéntanos en qué puedes orientar.",
    [
      { k: "area", etiqueta: "¿En qué área puedes orientar?", max: 140, req: true, ph: "Ej. Contabilidad, derecho familiar, psicología" },
      { k: "disp", etiqueta: "¿Cuándo tienes tiempo?", max: 100 },
    ], { wa: "¡Hola DCUATES! Acabo de registrarme como asesor(a) voluntario(a)." }),
  alianza: R("alianza", "🤝", "Alianza ganar-ganar", "ALI", "Alianza", "Alianzas y negocios",
    "Platiquemos cómo sumar y generar beneficios y apoyos mutuos. Te contactamos por WhatsApp.",
    [
      { k: "neg", etiqueta: "Negocio u organización", max: 100, req: true },
      { k: "of", etiqueta: "¿Qué puedes ofrecer?", tipo: "area", max: 300, req: true },
      { k: "bus", etiqueta: "¿Qué buscas o necesitas?", tipo: "area", max: 300 },
    ], { wa: "¡Hola DCUATES! Acabo de registrar mi interés en una alianza." }),
  pagina: R("pagina", "🏪", "Tu Página CUATE", "PAG", "Página CUATE", "Páginas CUATE · negocios",
    "Cuéntanos de tu negocio para armar tu Página CUATE. Queda como borrador y la revisamos juntos por WhatsApp. Es gratuita si ofreces promociones o beneficios a los Cuates; si no, es de aportación voluntaria y la acordamos contigo.",
    [
      { k: "neg", etiqueta: "Nombre de tu negocio", max: 100, req: true },
      { k: "cat", etiqueta: "¿A qué se dedica?", tipo: "opciones", opciones: ["Salud", "Alimentos", "Educación", "Servicios comunitarios", "Productos varios", "Servicios varios", "Mercados y tianguis", "Tecnología", "Belleza y bienestar", "Hogar y construcción", "Mascotas", "Transporte y reparto", "Ocio y cultura", "Altruismo", "Especialidades"], req: true },
      { k: "mod", etiqueta: "¿Cómo quieres tu Página CUATE?", tipo: "opciones", opciones: ["Gratuita", "Aportación voluntaria"], req: true },
      { k: "of", etiqueta: "¿Qué ofreces?", tipo: "area", max: 300, req: true, ph: "Ej. Tamales y atole, pedidos para eventos" },
      { k: "promo", etiqueta: "Promoción o beneficio para los Cuates (si tienes)", tipo: "area", max: 300, ph: "Ej. 10% de descuento al mostrar su Pase CUATE" },
      ZONA,
      { k: "web", etiqueta: "Tu Facebook, Instagram o sitio (opcional)", max: 200 },
    ], { wa: "¡Hola DCUATES! Acabo de registrar mi Página CUATE. Quiero platicar los detalles (y mi aportación voluntaria, si aplica) y enviarles mi logo y fotos." }),
  // e118 — Registros EXPRESS «gratis»: anuncio, conexión de valor y lo que DCUATES puede recibir. Las condiciones van en la intro; la elegida queda en el mensaje (columna «Mensaje» de «Registros»).
  anuncio: R("anuncio", "📣", "Tu anuncio gratis", "ANU", "Anuncio gratis", "Publicidad gratuita",
    "Es GRATIS si: A) tienes una promoción o beneficio que compartir con DCUATES, B) ya apoyas causas o haces labor social-comunitaria, o deseas sumar, o C) quieres alianzas ganar-ganar para impulsar tu emprendimiento y el de los CUATES. Tu anuncio dura 30 días y se puede renovar. Se permite 1 activo por persona; más de uno a la vez solo con aportación voluntaria, trueque o alianza acordada. Lo revisamos y, si lo autorizas, lo publicamos sin tu nombre ni tu teléfono.",
    [
      { k: "cond", etiqueta: "¿Con cuál condición cumples?", tipo: "opciones", opciones: ["A) Comparto una promoción o beneficio", "B) Apoyo o quiero apoyar causas", "C) Quiero una alianza ganar-ganar"], req: true },
      { k: "act", etiqueta: "Tu anuncio es", tipo: "opciones", opciones: ["Mi único anuncio activo", "Ya tengo uno activo: propongo aportación voluntaria o trueque", "Ya tengo uno activo: es parte de una alianza que acordamos"], req: true },
      { k: "cat", pub: "Categoria", etiqueta: "¿Qué anuncias?", tipo: "opciones", opciones: ["Producto", "Servicio", "Negocio o emprendimiento", "Organización o causa", "Otro"], req: true },
      { k: "tit", pub: "Titulo", etiqueta: "Título del anuncio", max: 80, req: true, ph: "Ej. Panadería Doña Rosa: 10% a los Cuates" },
      { k: "d", pub: "Texto", etiqueta: "Texto del anuncio", tipo: "area", max: 300, req: true, ph: "Qué ofreces, promoción o beneficio, horarios, dónde encontrarte…" },
      { k: "web", etiqueta: "Tu Facebook, Instagram o sitio (opcional)", max: 200 },
      ZONA,
      PERM,
    ], { seccion: "Emprendimientos", wa: "¡Hola DCUATES! Acabo de registrar mi anuncio gratis. Lo que puedas sumar es IMPORTANTE, pero más la intención con la que se COMPARTE ♥" }),
  renovar: R("renovar", "🔁", "Renueva tu anuncio", "REN", "Renovar anuncio", "Publicidad gratuita",
    "Tu anuncio dura 30 días y se puede renovar gratis mientras sigas cumpliendo tu condición. Escribe el folio de tu anuncio (el que recibiste al registrarlo, ej. ANU-1221-A7K) y, si quieres, qué cambia. Lo renovamos desde la hoja y te avisamos.",
    [
      { k: "f", etiqueta: "Folio de tu anuncio anterior", max: 20, req: true, ph: "ANU-MMDD-XXX" },
      { k: "q", etiqueta: "¿Qué quieres?", tipo: "opciones", opciones: ["Renovarlo igual", "Renovarlo con cambios (te escribimos para acordarlos)", "Ya no lo necesito"], req: true },
      { k: "d", etiqueta: "Cuéntanos si cambia algo (opcional)", tipo: "area", max: 300 },
    ], { wa: "¡Hola DCUATES! Quiero renovar mi anuncio gratis." }),
  conexion: R("conexion", "🔗", "Conexión de valor", "CNX", "Conexión de valor", "Conexiones de valor",
    "¿Conoces a alguien (persona, negocio u organización) que pueda sumar o ayudar a una causa de DCUATES, o necesitas que te conectemos con alguien? Cuéntanos. Primero la platicamos contigo y la solicitud queda pendiente. No escribas teléfonos ni datos personales de otras personas.",
    [
      { k: "q", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Ofrezco una conexión o recomendación", "Necesito que me conecten con alguien"], req: true },
      { k: "d", etiqueta: "Cuéntanos más", tipo: "area", max: 400, req: true, ph: "Con quién o con qué tipo de persona/organización, y para qué" },
      { k: "cond", etiqueta: "¿Con cuál condición cumples?", tipo: "opciones", opciones: ["Primera vez", "Ya sumo con DCUATES", "Soy colaborador(a) o quiero serlo"], req: true },
    ], { wa: "¡Hola DCUATES! Acabo de registrar una conexión de valor. TODO SUMA Y TODOS SUMAMOS MÁS." }),
  recibimos: R("recibimos", "🎀", "Lo que recibimos", "REC", "Lo que recibimos", "Lo que recibimos",
    "Lo que puedas sumar es IMPORTANTE, pero más la intención con la que se COMPARTE. Cuéntanos qué quieres sumar a DCUATES y cómo; te contactamos para coordinar. ¡TODO SUMA Y TODOS SUMAMOS MÁS!",
    [
      { k: "q", etiqueta: "¿Qué quieres sumar?", tipo: "opciones", opciones: ["Libros o materiales", "Apoyo con difusión", "Conexiones o recomendaciones", "Donativo (económico o en especie)", "Colaboración o tiempo", "Otra forma"], req: true },
      { k: "d", etiqueta: "Cuéntanos más", tipo: "area", max: 400, req: true, ph: "Qué, cuánto, cuándo puedes entregarlo o apoyar…" },
    ], { wa: "¡Hola DCUATES! Acabo de registrar lo que quiero sumar. TODO SUMA Y TODOS SUMAMOS MÁS." }),
  escrito: R("escrito", "✍️", "Comparte tu noticia o escrito", "ESC", "Escrito Gaceta", "Gaceta DCUATES · Noticias y escritos",
    "¿Tienes una noticia de la comunidad, un texto, una reflexión, un poema o una foto, video o PDF que quieras compartir? Lo revisamos y, si procede, lo publicamos en la GACETA DCUATES con la firma que elijas. ¡TODO SUMA Y TODOS SUMAMOS MÁS!",
    [
      { k: "q", etiqueta: "¿Qué quieres compartir?", tipo: "opciones", opciones: ["Una noticia de la comunidad", "Un escrito (texto, reflexión, poema)", "Una foto, video o PDF", "Otra cosa"], req: true },
      { k: "tit", etiqueta: "Título", max: 100, req: true, ph: "Ej. Jornada de limpieza en mi calle" },
      { k: "d", etiqueta: "Tu noticia o escrito", tipo: "area", max: 1500, req: true, ph: "Escríbelo aquí. Si es una foto, video o PDF, cuéntanos de qué trata." },
      { k: "enl", etiqueta: "Enlace de tu foto, video o PDF (opcional)", max: 300, ph: "Pega un enlace (Drive, YouTube, Facebook…)" },
      { k: "firma", etiqueta: "¿Cómo quieres firmarlo?", tipo: "opciones", opciones: ["Con mi nombre", "Con un seudónimo", "De forma anónima"], req: true },
      { k: "seud", etiqueta: "Seudónimo (solo si elegiste esa opción)", max: 60, ph: "Ej. Una vecina de Jardines" },
      { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que DCUATES lo revise y, si procede, lo publique en la GACETA con la firma que elegiste (sin tu teléfono)?", tipo: "opciones", opciones: ["Sí, autorizo", "No, solo quiero contactarlos"], req: true },
    ], { wa: "¡Hola DCUATES! Acabo de compartir una noticia o escrito para la GACETA. TODO SUMA Y TODOS SUMAMOS MÁS." }),
  circulo: R("circulo", "🤝", "Círculo de Confianza", "CIR", "Registro de red", "Círculo de Confianza",
    "Súmate a los apoyos y beneficios mutuos. Cuéntanos qué aportas y qué necesitas.",
    [
      { k: "of", etiqueta: "¿Qué puedes aportar?", tipo: "area", max: 300, req: true },
      { k: "bus", etiqueta: "¿Qué te hace falta?", tipo: "area", max: 300 },
    ], { perfil: "Círculo de Confianza", wa: "¡Hola DCUATES! Acabo de registrarme en el Círculo de Confianza." }),
  bazar: R("bazar", "🛍️", "Bazares y mercados", "BAZ", "Solicitud bazar", "Bazares y mercados",
    "Cuéntanos qué ofreces para incluirte en los próximos bazares.",
    [
      { k: "of", etiqueta: "¿Qué vendes u ofreces?", max: 160, req: true },
      { k: "fecha", etiqueta: "¿Para qué fecha te interesa?", tipo: "fecha" },
      { k: "mesa", etiqueta: "¿Necesitas mesa o espacio?", tipo: "opciones", opciones: ["Sí", "No"] },
    ], { wa: "¡Hola DCUATES! Acabo de registrarme para participar en un bazar." }),
  bienestar: R("bienestar", "🌿", "Bienestar y recreación", "BIE", "Interés bienestar", "Bienestar y recreación",
    "Dinos qué te interesa y te avisamos de talleres y actividades.",
    [
      { k: "int", etiqueta: "¿Qué te interesa?", tipo: "opciones", opciones: ["Talleres", "Salud", "Deporte", "Cultura", "Recreación"], req: true },
      { k: "quien", etiqueta: "¿Para quién?", tipo: "opciones", opciones: ["Niñez", "Juventud", "Personas adultas", "Personas mayores", "Familia"] },
      { k: "hor", etiqueta: "¿Qué horario te queda mejor?", max: 100 },
    ], { wa: "¡Hola DCUATES! Acabo de registrar mi interés en bienestar y recreación." }),
  noticias: R("noticias", "📰", "Agenda y noticias de la comunidad", "NOT", "Interés agenda", "Agenda y noticias",
    "Dinos qué actividades quieres sumar o qué temas te interesa recibir.",
    [
      { k: "q", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Sumar una actividad", "Recibir información"], req: true },
      { k: "d", etiqueta: "Cuéntanos más", tipo: "area", max: 400 },
    ], { wa: "¡Hola DCUATES! Acabo de registrar mi interés en la agenda y noticias de la comunidad." }),
  // e84b — reclamo del reto del mes «Visita 3 emprendimientos CUATE». Llega a «Registros» con folio RVI-…; tú acreditas los puntos en el Pase.
  retovisitas: R("retovisitas", "🧭", "Reto del mes: visita emprendimientos CUATE", "RVI", "Reto visitas", "Retos",
    "¡Gracias por conocer emprendimientos de tu comunidad! Confirma tus datos y revisamos tu reto para darte tus puntos.",
    [
      { k: "pase", etiqueta: "Tu número de Pase (si ya lo tienes)", max: 14, ph: "Ej. CTE-1234-ABC" },
      { k: "vis", etiqueta: "Emprendimientos que visitaste", tipo: "area", max: 300, req: true },
    ], { wa: "¡Hola DCUATES! Acabo de enviar mi reto del mes: visité emprendimientos CUATE." }),
  reto: R("reto", "⭐", "Propón un reto", "RET", "Propuesta", "Retos",
    "Un reto que nos haga mejores. Cuéntanos tu idea.",
    [{ k: "d", etiqueta: "Tu propuesta de reto", tipo: "area", max: 400, req: true }], { perfil: "Reto", wa: "¡Hola DCUATES! Acabo de enviar una propuesta de reto." }),
  regalo: R("regalo", "🎁", "Propón un regalo", "REG", "Propuesta", "Regalos",
    "Un regalo que motive a la comunidad. Cuéntanos qué podrías aportar.",
    [{ k: "d", etiqueta: "Tu propuesta de regalo", tipo: "area", max: 400, req: true }], { perfil: "Regalo", wa: "¡Hola DCUATES! Acabo de enviar una propuesta de regalo." }),
  // e68 — «Gracias y reconocimientos» (fusionados): un solo registro con folio GRA-…. Si la persona autoriza, el mensaje queda en «Registros»
  //        con Título, Texto y Firma públicos ya llenos; tú das el visto bueno poniendo «Sí» en «¿Publicar?» y sale en el Muro de gratitud.
  gratitud: R("gratitud", "💛", "Deja un gracias o propón un reconocimiento", "GRA", "Gratitud", SECCION_MURO,
    "Cuéntanos a quién quieres agradecer o reconocer y por qué. Lo revisamos y, si nos autorizas, lo publicamos en el Muro de gratitud.",
    [
      { k: "q", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Dar las gracias a alguien", "Proponer un reconocimiento"], req: true },
      { k: "a", pub: "Titulo", etiqueta: "¿A quién?", ph: "Nombre de la persona, negocio u organización", max: 90, req: true },
      { k: "p", pub: "Texto", etiqueta: "¿Por qué?", tipo: "area", ph: "Cuéntanos qué hizo y cómo ayudó", max: 400, req: true },
      { k: "t", pub: "Categoria", etiqueta: "Tipo de reconocimiento (si aplica)", tipo: "opciones", opciones: TIPOS_RECONOCIMIENTO },
      { k: "firma", pub: "Firma", etiqueta: "Si lo publicamos, ¿cómo lo firmamos?", tipo: "opciones", opciones: ["Con mi nombre", "Como «Alguien de la comunidad»"] },
      { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que publiquemos este mensaje en el Muro de gratitud, sin tu teléfono?", tipo: "opciones", opciones: ["Sí, publíquenlo", "No, solo para DCUATES"], req: true },
      { k: "sabe", etiqueta: "¿Esa persona sabe que la mencionas?", tipo: "opciones", opciones: ["Sí", "No", "No sé"] },
    ], { perfil: "Gratitud", seccion: SECCION_MURO, sinTablon: true, relacionados: ["reto", "regalo", "invitar"],
      ejemplos: { boton: "👀 Ver ejemplos", titulo: "Ejemplos de reconocimientos", items: EJEMPLOS_RECONOCIMIENTOS, titulo2: "Ejemplos de «gracias»", items2: EJEMPLOS_GRACIAS },
      wa: "¡Hola DCUATES! Quiero dejar un gracias o proponer un reconocimiento." }),
  extraviado: R("extraviado", "🐾", "Reportar un caso", "EXT", "Caso extraviado", "Extraviados",
    "Búsquedas y encontrados: mascotas, personas y cosas. 🚨 Si es una PERSONA, llama primero al 911 o a la Fiscalía; aquí solo ayudamos a difundir. Solo publicamos fichas que DCUATES verifica, nunca con tu nombre ni tu teléfono, y sin datos de menores si no hay autorización de su familia. Las fotos se mandan por WhatsApp.",
    [
      { k: "situ", pub: "Categoria", etiqueta: "¿Se busca o se encontró?", tipo: "opciones", opciones: ["Se busca", "Se encontró"], req: true },
      { k: "tipo", etiqueta: "¿Qué es?", tipo: "opciones", opciones: ["Mascota", "Persona", "Cosa"], req: true },
      { k: "t", pub: "Titulo", etiqueta: "Título corto", max: 100, req: true, ph: "Ej. Perrito café con collar rojo" },
      { k: "d", pub: "Texto", etiqueta: "Descripción (señas, nombre, color…)", tipo: "area", max: 400, req: true },
      { k: "donde", etiqueta: "¿Dónde y cuándo fue la última vez?", max: 160, req: true },
      { k: "fam", etiqueta: "Si es un menor de edad: ¿tienes autorización de su familia para difundirlo?", tipo: "opciones", opciones: ["No aplica", "Sí, soy familiar o tengo autorización", "Aún no"] },
      { k: "perm", pub: "Permiso", etiqueta: "¿Autorizas que DCUATES publique una ficha SIN tu nombre ni tu teléfono, solo después de verificarla?", tipo: "opciones", opciones: ["Sí, publíquenla tras verificar", "No, solo contáctenme"], req: true },
    ], { seccion: "Extraviados", wa: "¡Hola DCUATES! Acabo de reportar un caso extraviado (urgente). Te envío la foto por aquí.", urgente: true }),
  aportacion: R("aportacion", "💛", "Aportación para causas", "APO", "Aportación", "Causas · aportaciones",
    "Gracias por querer aportar. Te contactamos por WhatsApp para ver cómo hacerlo de forma segura.",
    [
      { k: "tipo", etiqueta: "¿Cómo quieres aportar?", tipo: "opciones", opciones: ["Económica", "En especie", "Trueque solidario", "Labor voluntaria"], req: true },
      { k: "d", etiqueta: "Cuéntanos qué puedes aportar", tipo: "area", max: 400 },
    ], { wa: "¡Hola DCUATES! Acabo de registrar una aportación." }),
  clave: R("clave", "🌟", "Solicitar clave de la Zona de aliados", "CLV", "Solicitud de clave", "Zona de aliados",
    "La clave se entrega solo a quienes ya forman parte de la red. Cuéntanos quién eres.",
    [
      { k: "perfil", etiqueta: "¿Con qué perfil quieres entrar?", tipo: "opciones", opciones: ["Aliado", "Patrocinador", "Voluntario", "Amigo"], req: true },
      { k: "org", etiqueta: "Negocio, organización o a qué te dedicas", max: 120 },
    ], { wa: "¡Hola DCUATES! Acabo de pedir mi clave de la Zona de aliados." }),
  horario: R("horario", "🕒", "Publicar horario de mi negocio", "HOR", "Horario de negocio", "Agenda · horarios",
    "Dinos el horario para publicarlo en la Agenda.",
    [
      { k: "neg", etiqueta: "Nombre del negocio", max: 100, req: true },
      { k: "hor", etiqueta: "Días y horario", max: 160, req: true, ph: "Ej. Lunes a sábado de 9 a 18 h" },
    ], { wa: "¡Hola DCUATES! Acabo de enviar el horario de mi negocio." }),
  interes: R("interes", "💌", "Recibir información de valor", "INT", "Interés", "Información de valor",
    "Elige los temas y te enviamos información útil por WhatsApp.",
    [{ k: "temas", etiqueta: "Temas que te interesan", tipo: "area", max: 300, req: true }], { wa: "¡Hola DCUATES! Acabo de pedir información de valor." }),
  "otro-perfil": R("otro-perfil", "🧩", "Otro perfil", "OTR", "Otro perfil", "Otro perfil",
    "¿No te ves en ninguna puerta? Descríbenos tu perfil y qué solicitas. Así creamos el camino que te toca.",
    [
      { k: "perfil", etiqueta: "Describe tu perfil", tipo: "area", max: 300, req: true, ph: "Ej. Soy repartidor y conozco todas las calles de la colonia" },
      { k: "sol", etiqueta: "¿Qué solicitas o qué puedes ofrecer?", tipo: "area", max: 400, req: true },
    ], { wa: "¡Hola DCUATES! Acabo de registrar un perfil que no estaba en las puertas." }),
  iniciativa: R("iniciativa", "💡", "Tu iniciativa puede ser un beneficio", "INI", "Iniciativa", "Iniciativas",
    "¿Tienes una idea, proyecto o servicio que pueda beneficiar a la comunidad? Cuéntanosla y vemos cómo sumarla.",
    [
      { k: "ini", etiqueta: "Tu iniciativa", tipo: "area", max: 500, req: true, ph: "Ej. Clases gratis de regularización los sábados" },
      { k: "quien", etiqueta: "¿A quién beneficiaría?", max: 160 },
      { k: "nec", etiqueta: "¿Qué necesitas para lograrla?", tipo: "area", max: 300 },
    ], { wa: "¡Hola DCUATES! Acabo de enviar una iniciativa que puede ser un beneficio." }),
  // e57 — TABLÓN «Lo que compartimos»: OFREZCO / NECESITO (se publican desde la hoja, con permiso) y «Me interesa» (contacto a través de DCUATES)
  ofrezco: R("ofrezco", "🎁", "Ofrezco", "OFR", "Ofrezco", "Tablón · Ofrezco",
    "Algo que puedes dar, prestar, vender con causa o hacer por alguien. Lo revisamos y, si lo autorizas, lo publicamos sin tu nombre ni tu teléfono.",
    [
      { k: "cat", pub: "Categoria", etiqueta: "¿Qué ofreces?", tipo: "opciones", opciones: ["Producto", "Servicio", "Colaboración", "Donación", "Alianza", "Patrocinio", "Recomendación", "Hogar temporal", "Adopción", "Difusión", "Ayuda o voluntariado", "Asesoría o capacitación", "Espacio o local", "Transporte o traslado", "Libros", "Mascota", "Otro"], req: true },
      { k: "tit", pub: "Titulo", etiqueta: "Título corto", max: 80, req: true, ph: "Ej. Regalo cuna en buen estado" },
      { k: "d", pub: "Texto", etiqueta: "Cuéntanos más", tipo: "area", max: 300, req: true, ph: "Estado, cantidad, horarios, condiciones…" },
      ZONA,
      PERM,
    ], { seccion: "Ofrezco", wa: "¡Hola DCUATES! Acabo de registrar algo que ofrezco." }),
  necesito: R("necesito", "🙏", "Necesito", "NEC", "Necesito", "Tablón · Necesito",
    "Algo que te hace falta: una cosa, un servicio, una recomendación o una mano. Lo revisamos y, si lo autorizas, lo publicamos sin tu nombre ni tu teléfono.",
    [
      { k: "cat", pub: "Categoria", etiqueta: "¿Qué necesitas?", tipo: "opciones", opciones: ["Producto", "Servicio", "Colaboración", "Donación", "Alianza", "Patrocinio", "Recomendación", "Hogar temporal", "Adopción", "Difusión", "Ayuda o voluntariado", "Asesoría o capacitación", "Espacio o local", "Transporte o traslado", "Libros", "Mascota", "Otro"], req: true },
      { k: "tit", pub: "Titulo", etiqueta: "Título corto", max: 80, req: true, ph: "Ej. Busco silla de ruedas prestada" },
      { k: "d", pub: "Texto", etiqueta: "Cuéntanos más", tipo: "area", max: 300, req: true, ph: "Qué necesitas, para cuándo, en qué zona…" },
      ZONA,
      PERM,
    ], { seccion: "Necesito", wa: "¡Hola DCUATES! Acabo de registrar algo que necesito." }),
  interesa: R("interesa", "🙋", "Me interesa", "MEI", "Me interesa", "Tablón · Me interesa",
    "DCUATES te pone en contacto: avisamos a quien publicó y, si está de acuerdo, le compartimos tu WhatsApp. Tu teléfono no se publica.",
    [
      { k: "ref", etiqueta: "Publicación", max: 160, req: true },
      { k: "msg", etiqueta: "Mensaje (opcional)", tipo: "area", max: 300, ph: "Ej. Me interesa, puedo pasar el sábado" },
    ], { wa: "¡Hola DCUATES! Me interesa una publicación de «Lo que compartimos»." }),
  // e58 — registros que antes eran formularios sueltos o mensajes directos, ahora con folio y en la bandeja «Registros»
  solicitud: R("solicitud", "📝", "Registra tu solicitud", "SOL", "Solicitud de apoyo", "Solicitudes de apoyo",
    "Cuéntanos qué apoyo necesitas. Te respondemos por WhatsApp. Si es una urgencia, usa el botón rosa «¿Necesitas apoyo o tienes una urgencia?».",
    [
      { k: "tipo", etiqueta: "¿Qué tipo de apoyo necesitas?", tipo: "opciones", opciones: ["Alimentos o despensa", "Ropa o útiles", "Salud o bienestar", "Asesoría", "Libros", "Mascotas", "Otro"], req: true },
      { k: "d", etiqueta: "Cuéntanos con calma qué necesitas", tipo: "area", max: 500, req: true },
      ZONA,
    ], { wa: "¡Hola DCUATES! Acabo de registrar una solicitud de apoyo." }),
  voluntario: R("voluntario", "🙋", "Quiero ser voluntario(a)", "VOL", "Voluntario", "Voluntariado",
    "Gracias por querer sumar tu tiempo. Cuéntanos en qué te gustaría ayudar.",
    [
      { k: "en", etiqueta: "¿En qué te gustaría ayudar?", tipo: "opciones", opciones: ["Acompañar personas", "Leer o enseñar", "Mascotas", "Eventos y logística", "Difusión", "Donar o juntar apoyos", "Otro"], req: true },
      { k: "hab", etiqueta: "¿Qué sabes hacer o qué te gustaría aportar?", tipo: "area", max: 300 },
      { k: "disp", etiqueta: "¿Cuándo tienes tiempo?", max: 100, ph: "Ej. Sábados por la tarde" },
      ZONA,
    ], { wa: "¡Hola DCUATES! Acabo de registrarme como voluntario(a)." }),
  ventas: R("ventas", "🛍️", "Ventas con causa", "VEN", "Ventas con causa", "Ventas con causa",
    "Cuéntanos qué quieres ofrecer o qué estás buscando. Parte de lo que se vende apoya una causa.",
    [
      { k: "q", etiqueta: "¿Qué quieres hacer?", tipo: "opciones", opciones: ["Ofrecer un producto o servicio", "Buscar algo para comprar"], req: true },
      { k: "d", etiqueta: "¿Qué ofreces o buscas?", tipo: "area", max: 300, req: true },
      ZONA,
    ], { wa: "¡Hola DCUATES! Acabo de registrar algo para Ventas con causa." }),
  invitar: R("invitar", "💚", "Invita a tu comunidad", "INV", "Invitación", "Invitaciones",
    "Invita a un vecino, amigo o familiar. Te damos un enlace con tu código para que lo compartas por WhatsApp: cuando alguien se registre con él, sabremos que vino de ti y podrás recibir un reconocimiento. No pedimos los datos de quien invitas: cada persona se registra por sí misma.",
    [
      { k: "quien", etiqueta: "¿A quién piensas invitar?", tipo: "opciones", opciones: ["Vecino o vecina", "Amigo o amiga", "Familiar", "Compañero o compañera", "Varias personas"], req: true },
      ZONA,
    ], { acuse: "invitar", wa: "¡Hola DCUATES! Acabo de registrar que invité a alguien de mi comunidad." }),
  difusion: R("difusion", "📣", "Ya difundí DCUATES", "DIF", "Difusión", "Difusión",
    "Cuéntanos dónde compartes DCUATES (WhatsApp, redes u otro lugar). Te damos un enlace con tu código para que sepamos cuántas personas llegan por ti. También puedes mandarnos una captura por WhatsApp.",
    [
      { k: "donde", etiqueta: "¿Dónde compartes?", tipo: "opciones", opciones: ["WhatsApp", "Facebook", "Instagram", "TikTok", "Otro"], req: true },
      { k: "lnk", pub: "Evidencia", etiqueta: "Enlace de tu publicación (si ya la hiciste)", max: 300, ph: "https://… (o manda una captura por WhatsApp al terminar)" },
    ], { acuse: "difundir", evidencia: true, wa: "¡Hola DCUATES! Acabo de registrar que difundí DCUATES." }),
  // e59 — Recomendaciones: PÚBLICAS (se publican en «Lo que compartimos», sin nombre ni teléfono de quien recomienda) o PRIVADAS (solo para el círculo de confianza: no se publican)
  recomendar: R("recomendar", "⭐", "Recomienda a alguien", "RCM", "Recomendación", "Recomendaciones",
    "Cuéntanos a quién recomiendas y por qué. Tú decides: pública (la ve todo mundo, sin tu nombre ni tu teléfono) o privada (no se publica; solo la compartimos con tu círculo de confianza si nos lo pides). No escribas teléfonos ni datos personales de otras personas.",
    [
      { k: "vis", pub: "Permiso", etiqueta: "¿Cómo quieres compartirla?", tipo: "opciones", opciones: ["Sí, pública: para todo mundo", "No, privada: solo mi círculo de confianza"], req: true },
      { k: "cat", pub: "Categoria", etiqueta: "¿Qué es?", tipo: "opciones", opciones: ["Negocio", "Organización", "Persona", "Servicio"], req: true },
      { k: "quien", pub: "Titulo", etiqueta: "¿A quién recomiendas?", ph: "Nombre del negocio, organización o persona", max: 90, req: true },
      { k: "porque", pub: "Texto", etiqueta: "¿Por qué la recomiendas?", tipo: "area", ph: "Cuéntanos tu buena experiencia", max: 300, req: true },
      { k: "donde", etiqueta: "Redes o referencias para encontrarla", max: 140 },
    ], { seccion: "Recomendaciones", wa: "¡Hola DCUATES! Acabo de registrar una recomendación." }),
  // e61 — CLUB DCUATES «Sé NUESTRO CUATE». Queda «En revisión» en «Registros» hasta que escribas «Cuate» en Estado. Sin cobro: solo compromiso.
  club: R("club", "🧡", "Únete al Club DCUATES", "CLB", "Club DCUATES", "Club DCUATES",
    "Sé NUESTRO CUATE. Elige tu modalidad y cuéntanos con qué te comprometes. No hay cuotas y esta página nunca cobra. Tu registro queda «En revisión»; cuando DCUATES lo apruebe, lo verás en «Consulta tu folio».",
    [
      { k: "mod", perfilDe: true, etiqueta: "¿Cómo quieres ser Cuate?", tipo: "opciones", opciones: MODALIDADES.map((m) => m.nombre), req: true },
      { k: "org", etiqueta: "Nombre de tu negocio, organización o grupo (si aplica)", max: 100 },
      { k: "como", etiqueta: "¿Con qué te comprometes?", tipo: "opciones", opciones: ["Mi tiempo", "Mis conocimientos o servicios", "Productos o apoyo en especie", "Difundir DCUATES", "Un espacio o recursos", "Otra forma"], req: true },
      { k: "d", etiqueta: "Cuéntanos más", tipo: "area", max: 400, ph: "Ej. Puedo dar clases de dibujo los sábados / Tengo una panadería y quiero dar un cupón" },
      ZONA,
      { k: "ent", etiqueta: "¿Entiendes que es un compromiso comunitario, sin cuotas y sin ser socio(a) ni empleado(a)?", tipo: "opciones", opciones: ["Sí, lo entiendo"], req: true },
    ], { wa: "¡Hola DCUATES! Acabo de registrarme para unirme al Club DCUATES (Sé NUESTRO CUATE)." }),
  "puerta-participar": R("puerta-participar", "🙌", "Quiero participar o proponer algo", "PUE", "Propuesta de puerta", "Puertas",
    "Cuéntanos qué te gustaría hacer o proponer.",
    [{ k: "d", etiqueta: "¿Qué te gustaría hacer o proponer?", tipo: "area", max: 400, req: true }], { wa: "¡Hola DCUATES! Acabo de enviar una propuesta desde una puerta." }),
};
// Nombre de la clave y lista para el REGÍSTRATE Y PARTICIPA
export const idsRegistro = Object.keys(REGISTROS);

// Convierte el título de una opción de aportación («Aportación en Especie») a la opción del formulario («En especie»).
export const opcionAportacion = (t) => {
  const x = String(t || "").toLowerCase();
  if (x.includes("especie")) return "En especie";
  if (x.includes("econ")) return "Económica";
  if (x.includes("trueque")) return "Trueque solidario";
  if (x.includes("labor") || x.includes("volunt")) return "Labor voluntaria";
  return "";
};

// =========================================================================
// e58 — ajustes comunes a TODOS los registros (se aplican aquí para no repetir en cada bloque)
// =========================================================================
// Campo opcional de evidencia: se guarda en la columna «Evidencia (enlace)» de «Registros». Las fotos también pueden mandarse por WhatsApp con el folio.
const EVID = { k: "evid", pub: "Evidencia", etiqueta: "Enlace de fotos o evidencia", max: 300, ph: "Pega un enlace (Drive, Facebook…) o mándalas por WhatsApp al terminar" };
const CON_EVIDENCIA = ["extraviado", "aportacion", "reto", "regalo", "ecatepets", "ofrezco", "necesito", "ventas", "bazar", "iniciativa", "libros", "anuncio"];
// Lado de la dinámica OFREZCO / NECESITO (columna «Lado» de «Registros»). Vacío = mixto.
const LADOS = {
  ofrezco: "Ofrezco", necesito: "Necesito", solicitud: "Necesito", asesorias: "Necesito", bienestar: "Necesito", interes: "Necesito", extraviado: "Necesito", interesa: "Necesito",
  asesor: "Ofrezco", alianza: "Ofrezco", pagina: "Ofrezco", anuncio: "Ofrezco", conexion: "", renovar: "", recibimos: "Ofrezco", escrito: "Ofrezco", bazar: "Ofrezco", regalo: "Ofrezco", aportacion: "Ofrezco", horario: "Ofrezco", iniciativa: "Ofrezco", voluntario: "Ofrezco", ventas: "", invitar: "Ofrezco", difusion: "Ofrezco", recomendar: "Ofrezco", club: ""
};
// Registros relacionados: aparecen como botones «¿Quieres también…?» dentro de la ventana y en el acuse.
const RELACIONADOS = {
  ecatepets: ["extraviado", "aportacion", "voluntario", "ofrezco"],
  extraviado: ["ecatepets", "difusion", "voluntario"],
  libros: ["aportacion", "voluntario", "asesor", "ofrezco"],
  asesorias: ["solicitud", "libros", "asesor"],
  asesor: ["voluntario", "libros", "asesorias"],
  alianza: ["ventas", "horario", "circulo", "invitar"],
  pagina: ["alianza", "ventas", "invitar"],
  anuncio: ["renovar", "pagina", "alianza", "ventas", "invitar"],
  renovar: ["anuncio", "pagina", "alianza"],
  conexion: ["ofrezco", "necesito", "alianza", "invitar"],
  recibimos: ["libros", "aportacion", "voluntario", "difusion"],
  escrito: ["difusion", "recomendar", "iniciativa", "recibimos"],
  circulo: ["alianza", "pagina", "invitar", "ofrezco"],
  bazar: ["ventas", "alianza", "pagina", "ofrezco"],
  ventas: ["bazar", "alianza", "pagina", "ofrezco"],
  bienestar: ["noticias", "voluntario", "asesorias"],
  noticias: ["bienestar", "horario", "voluntario"],
  aportacion: ["voluntario", "libros", "pagina", "ofrezco"],
  voluntario: ["aportacion", "ecatepets", "libros", "asesor"],
  solicitud: ["necesito", "libros", "asesorias", "ecatepets"],
  ofrezco: ["necesito", "voluntario", "pagina", "invitar"],
  necesito: ["ofrezco", "solicitud", "asesorias"],
  interesa: ["ofrezco", "necesito"],
  iniciativa: ["alianza", "pagina", "voluntario", "invitar"],
  reto: ["regalo", "gratitud", "invitar"],
  regalo: ["reto", "gratitud", "aportacion"],
  gratitud: ["reto", "regalo", "invitar"],
  horario: ["alianza", "ventas", "noticias"],
  invitar: ["difusion", "pagina", { reg: "voluntario", e: "🤝", t: "QUIERO APOYAR" }, { reg: "necesito", e: "🙏", t: "NECESITO ALGO" }, { acc: "beneficios", e: "🎁", t: "VER BENEFICIOS" }, "recomendar"],
  difusion: ["invitar", { reg: "voluntario", e: "🤝", t: "QUIERO APOYAR" }, { acc: "beneficios", e: "🎁", t: "VER BENEFICIOS" }, "reto"],
  recomendar: ["ofrezco", "necesito", "invitar"],
  club: [{ ev: "dcuates:club-info", e: "🧡", t: "Ver qué incluye el Club" }, "pagina", "ofrezco", "necesito", "invitar"]
};
// e105 — ÁMBITO (Local · Nacional · Internacional): todos los registros con folio lo piden, salvo los que no tienen sentido fuera de la zona o son solo de difusión.
const SIN_AMBITO = ["escrito", "gratitud", "horario", "clave", "reto", "regalo", "retovisitas", "renovar"]; // e106a: ahora SÍ llevan ámbito invitar, difusión y recomendar
// MODALIDAD (Presencial / En línea / Cualquiera): solo donde la persona pide o ofrece algo concreto.
const CON_MODALIDAD = ["ofrezco", "necesito", "solicitud", "interesa", "voluntario", "asesorias", "asesor", "iniciativa", "alianza", "aportacion", "puerta-participar", "libros", "conexion", "recibimos"];

// e120 — Condiciones de gratuidad de la Bibliobici y demás proyectos + texto que motiva a sumar.
const COND = { k: "cond", etiqueta: "¿Con cuál condición cumples?", tipo: "opciones", opciones: ["Es mi primera solicitud", "Ya sumo con DCUATES (tengo registro y Pase)", "Soy colaborador(a) o quiero serlo (solicitud previa)"], req: true };
const CON_CONDICION = ["libros", "asesorias", "ecatepets", "bienestar", "solicitud"];
const TXT_CONDICION = " Es GRATIS: tu primera solicitud es incondicional; si ya sumas con DCUATES (registro y Pase) puedes pedir más veces, según lo que hayas sumado; y si eres colaborador(a) en algún proyecto, o quieres serlo, envía tu solicitud previamente.";
const TXT_SUMA = " Lo que puedas sumar es IMPORTANTE, pero más la intención con la que se COMPARTE ♥ ¡TODO SUMA Y TODOS SUMAMOS MÁS!";
const CON_TXT_SUMA = ["voluntario", "difusion", "aportacion", "asesor", "libros"];
Object.keys(REGISTROS).forEach((id) => {
  const r = REGISTROS[id];
  if (CON_CONDICION.includes(id) && !r.campos.some((c) => c.k === "cond")) { r.campos.splice(2, 0, COND); r.intro += TXT_CONDICION; }
  if (CON_TXT_SUMA.includes(id)) r.intro += TXT_SUMA;
  r.ambito = !SIN_AMBITO.includes(id);
  if (r.ambito) r.campos = r.campos.filter((c) => c.k !== "zona"); // e106a: la colonia/localidad se pide una sola vez, junto al ámbito
  if (id === "recomendar") r.ambitoDe = "lo que recomiendas";
  if (id === "recomendar") r.terceros = true; // e108: casilla de datos de terceros
  r.modalidad = CON_MODALIDAD.includes(id);
  if (CON_EVIDENCIA.includes(id) && !r.campos.some((c) => c.k === "evid")) {
    const i = r.campos.findIndex((c) => c.k === "perm");
    if (i >= 0) r.campos.splice(i, 0, EVID); else r.campos.push(EVID);
    r.evidencia = true;
  }
  r.lado = LADOS[id] || "";
  r.relacionados = (RELACIONADOS[id] || []).filter((x) => typeof x !== "string" || REGISTROS[x]);
});

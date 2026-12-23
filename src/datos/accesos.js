// =========================================================================
// src/datos/accesos.js — Botones de acceso rápido (Beneficios · Registros)
// Aquí se editan las listas de las ventanas de los 3 botones que están
// debajo del carrusel de cada pestaña. Cada elemento puede llevar:
//   modal:   abre la ventana de un proyecto (ids de BOTONES_PORTADA)
//   seccion: baja hasta una sección de la página (abre su pestaña sola)
//   accion:  "comparte" o "sugerencias" (abren su formulario)
//   blanco:  true -> el emoji se ve en blanco (silueta)
//   abre:    "ventas" o "extraviados": además despliega ese registro
// "logo" es opcional: si no se pone, se usa el emoji.
// =========================================================================

export const ACCESOS_BENEFICIOS = [
  { emoji: "📚", t: "Préstamo gratuito de libros", d: "Pide o dona libros y materiales", modal: "libros" },
  { emoji: "🎓", t: "Asesorías gratuitas", d: "Orientación legal, de negocio y personal", modal: "asesorias" },
  { emoji: "🌿", t: "Bienestar y recreación", d: "Actividades para tu salud y convivencia", modal: "bienestar" },
  { emoji: "🐾", t: "Ecatepets", d: "Adopciones y apoyo a mascotas", modal: "ecatepets" },
  { emoji: "🤝", t: "Círculo de Confianza", d: "Apoyos y beneficios mutuos", modal: "circulo-confianza" },
  { emoji: "📣", t: "Publicidad gratuita", d: "Da a conocer tu emprendimiento", modal: "publicidad-tarjeta" },
  { emoji: "🏷️", t: "Cupones y promociones", d: "Descuentos en emprendimientos locales", modal: "cupones-promos" },
  { emoji: "⭐", t: "Recomienda, evalúa y gana", d: "Comparte tu experiencia y suma", modal: "recomienda-evalua-gana" }
];

// REGÍSTRATE Y PARTICIPA (e56): todas las formas de registro, en grupos. Un elemento con «grupo» es solo un título.
//   reg: "id"   abre un registro previo con folio (src/datos/registros.js)
//   micro: "id" abre una micro-acción (recomienda, dos, evento, espacio, usar)
export const ACCESOS_REGISTROS = [
  { grupo: "🤝 LO QUE COMPARTIMOS / RECIBIMOS" },
  { emoji: "🧺", t: "COMPARTIMOS", d: "Ver lo que hay: ofertas, necesidades, adopciones y libros", reg: "tablon" },
  { emoji: "🎀", t: "RECIBIMOS", d: "Lo que puedes sumar: libros, difusión, conexiones, donativos", reg: "recibimos" },
  { grupo: "🏪 REGISTRA TU EMPRENDIMIENTO GRATIS" },
  { emoji: "📣", t: "Tu anuncio gratis (express)", d: "Rápido: título, texto y listo", reg: "anuncio" },
  { emoji: "🏪", t: "Tu Página CUATE gratis", d: "Tu página con beneficios para ti y tus clientes", reg: "pagina" },
  { emoji: "🗺️", t: "TU ANUNCIO GRATIS (DETALLADO)", d: "Publicidad y mapa de negocios (más completo)", seccion: "publicidad" },
  { emoji: "🔁", t: "Renueva tu anuncio", d: "Otros 30 días, gratis", reg: "renovar" },
  { emoji: "🖼️", t: "EJEMPLOS DE ANUNCIOS Y PÁGINAS", d: "Mira cómo se ven antes de registrarte", ejemplos: true },
  { grupo: "🙏 NECESITO · Pide apoyo o servicios" },
  { emoji: "🙏", t: "NECESITO algo", d: "Una cosa, servicio, recomendación o ayuda", reg: "necesito" },
  { emoji: "📝", t: "Registra tu solicitud", d: "Cuéntanos qué apoyo necesitas", reg: "solicitud" },
  { emoji: "📚", t: "Préstamo de libros", d: "Pide o dona libros y materiales", reg: "libros" },
  { emoji: "🎓", t: "Asesoría gratuita", d: "Legal, de negocio o personal", reg: "asesorias" },
  { emoji: "🐾", t: "Ecatepets", d: "Adopta, ayuda o sé hogar temporal", reg: "ecatepets" },
  { emoji: "🌿", t: "Bienestar y recreación", d: "Talleres y actividades", reg: "bienestar" },
  { emoji: "🐾👣", blanco: true, t: "Reporta un caso", d: "Mascotas, personas o cosas extraviadas", reg: "extraviado" },
  { emoji: "🎤", t: "Espacio para tu actividad", d: "Pide prestado un espacio", micro: "usar" },
  { grupo: "🎁 OFREZCO · Lo que puedes sumar" },
  { emoji: "🎁", t: "OFREZCO algo", d: "Una cosa, servicio o ayuda para alguien", reg: "ofrezco" },
  { emoji: "🤝", t: "Alianza ganar-ganar", d: "Emprendimientos y organizaciones", reg: "alianza" },
  { emoji: "🛍️", t: "Ventas con causa", d: "Ofrece o busca producto o servicio", reg: "ventas" },
  { emoji: "🧺", t: "Bazares y mercados", d: "Participa con lo que ofreces", reg: "bazar" },
  { emoji: "🔒", t: "Círculo de Confianza", d: "Apoyos y beneficios mutuos", reg: "circulo" },
  { emoji: "💚", t: "Quiero ser voluntario", d: "Aporta tiempo, talento o recursos", reg: "voluntario" },
  { emoji: "🎓", t: "Ser asesor voluntario", d: "Comparte tus conocimientos", reg: "asesor" },
  { emoji: "💛", t: "Aportación para causas", d: "Económica, en especie o trueque", reg: "aportacion" },
  { emoji: "🏡", t: "Presta un espacio", d: "Para actividades de la red", micro: "espacio" },
  { emoji: "🔗", t: "Conexión de valor", d: "Conecta o pide que te conecten", reg: "conexion" },
  { grupo: "🧡 ÚNETE AL CLUB · Sé NUESTRO CUATE" },
  { emoji: "🧡", t: "Únete al Club DCUATES", d: "Vecino, voluntario, padrino, aliad@, patrocinador u organización", reg: "club" },
  { emoji: "🎁", t: "Qué incluye ser Cuate", d: "Lo que el Club puede ofrecerte", ev: "dcuates:club-info" },
  { emoji: "💳", t: "Mi Pase Cuate", d: "Ya soy Cuate: mis puntos, mi Pase y la Zona CUATES", ev: "dcuates:tarjeta" },
  { grupo: "💡 Propón y recomienda" },
  { emoji: "✍️", t: "Comparte tu noticia o escrito", d: "Para la GACETA DCUATES: firma con tu nombre, seudónimo o anónimo", reg: "escrito" },
  { emoji: "⭐", t: "Recomienda a alguien", d: "Pública para todos o privada para tu círculo", reg: "recomendar" },
  { emoji: "✌️", t: "Reto: pide dos recomendaciones", d: "Por cada una que das, pide dos", micro: "dos" },
  { emoji: "📅", t: "Propón un evento", d: "Súmalo a la Agenda", micro: "evento" },
  { emoji: "💚", t: "Invita a un vecino, amigo o familiar", d: "Comparte tu enlace con código y sigue tu reconocimiento", reg: "invitar" },
  { emoji: "📣", t: "Ya difundí DCUATES", d: "Redes o WhatsApp: tu código y reconocimiento", reg: "difusion" },
  { emoji: "💡", t: "Tu iniciativa", d: "Una idea que beneficie a todos", reg: "iniciativa" },
  { emoji: "🧩", t: "Otro perfil", d: "Describe tu perfil y tu solicitud", reg: "otro-perfil" },
  { emoji: "🌟", t: "Pedir mi clave de aliados", d: "Zona de aliados y patrocinadores", reg: "clave" },
  { grupo: "💬 Cuéntanos" },
  { emoji: "🌟", t: "Conocer y compartir más", d: "Invita a tus contactos", accion: "comparte" },
  { emoji: "💬", t: "Sugerencias y quejas", d: "Ayúdanos a mejorar", accion: "sugerencias" },
  { grupo: "🔎 Tu registro" },
  { emoji: "🔎", t: "Consulta tu folio", d: "Mira en qué va tu registro", ev: "dcuates:consulta-folio" }
];

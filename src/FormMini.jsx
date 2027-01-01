// FORMULARIO MINI (e53) — un formulario corto y reutilizable. Guarda en tu hoja de Google (pestaña «Mensajes») y ofrece
// además enviar lo mismo por WhatsApp. Se usa en la ventana de Micro-acciones y en las menciones del Muro de gratitud.
//
// e56: si cfg trae «folio» (letras, ej. "ECA") es un REGISTRO PREVIO: valida WhatsApp de 10 dígitos, genera un folio (ECA-1030-K7Q),
//      lo guarda en «Mensajes» y «Registros», el script avisa por correo y la persona puede avisar también por WhatsApp (botón secundario).
//      cfg.proyecto = nombre del proyecto para la pestaña «Registros». Prop «valores» = respuestas iniciales (ej. { tipo: "Económica" }).
// cfg = { tipo, perfil, boton, gracias, campos: [{ k, etiqueta, ph, max, req, tipo: "texto"|"area"|"opciones"|"fecha"|"hora", opciones: [], campo: "Nombre"|"Contacto" }], wa }
//  - Los campos con «campo» van a la columna Nombre o Contacto; los demás se juntan en la columna Mensaje («Etiqueta: valor»).
//  - Nunca bloquea: si no hay internet, el mensaje se puede mandar por WhatsApp.
import VideoEspacio from "./VideoEspacio.jsx"; // e109
import React, { useState } from "react";
import { guardarEnHoja, registrar, contarAccion } from "./analitica.js";
import { WHATSAPP_NUMERO, MENSAJE_INVITACION, URL_SITIO, VERSION_AVISO } from "./datos/config.js";
import { abrirLegal } from "./componentes/legal.jsx";
import AmbitoSelector from "./AmbitoSelector.jsx"; // e105
import AmbitoAyuda from "./AmbitoAyuda.jsx"; // e106a
import BotonNavegacion from "./Navegacion.jsx"; // e107
import { ambitoGuardado, guardarAmbitoForm, localidadGuardada, guardarLocalidad, MODALIDADES, SUGERENCIAS_LOCALIDAD } from "./utilidades/ambito.js";

const LETRAS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const nuevoFolio = (pref) => {
  const d = new Date(); const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0");
  let r = ""; for (let i = 0; i < 3; i++) r += LETRAS[Math.floor(Math.random() * LETRAS.length)];
  return `${pref}-${mm}${dd}-${r}`;
};
// e58 — código de quien invitó (llega en el enlace ?inv=CODIGO y RegistroPrevio lo guarda 60 días). Se envía con cada registro nuevo.
const codigoInvitacion = () => { try { const c = JSON.parse(localStorage.getItem("dc_inv") || "null"); return c && c.c && Date.now() - c.t < 60 * 86400000 ? c.c : ""; } catch (e) { return ""; } };
const digitos = (t) => String(t || "").replace(/\D/g, "");

export default function FormMini({ cfg, onListo, clave = "form", valores = null }) {
  const [v, setV] = useState(() => ({ ...Object.fromEntries(cfg.campos.map((c) => [c.k, ""])), ...(valores || {}) }));
  const [err, setErr] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [folio, setFolio] = useState("");
  const [trampa, setTrampa] = useState("");
  const [ambito, setAmbito] = useState(ambitoGuardado); // e105b: ámbito (Local/Nacional/Internacional o «» = sin indicar), localidad y modalidad (solo registros con cfg.ambito)
  const [localidad, setLocalidad] = useState(localidadGuardada);
  const [modalidad, setModalidad] = useState("");
  const [aceptoTer, setAceptoTer] = useState(false); // e108: Recomiendo — confirma que no incluye datos privados de terceros
  const [acepto, setAcepto] = useState(false); // e59: casilla del Aviso de Privacidad (solo registros con folio)
  const cambia = (k, val) => { contarAccion("reg:" + (cfg.id || cfg.folio || "x") + ":ini"); setV((x) => ({ ...x, [k]: val })); setErr(""); }; // e151: «ini» = empezó a llenar
  const armar = () => {
    let nombre = "", contacto = "";
    const partes = [], extras = {};
    cfg.campos.forEach((c) => {
      const val = String(v[c.k] || "").trim();
      if (!val) return;
      if (c.pub) extras[c.pub] = val; // e57: datos para el tablón público (Titulo, Texto, Categoria, Permiso)
      if (c.campo === "Nombre") nombre = val;
      else if (c.campo === "Contacto") contacto = val;
      else partes.push(`${c.etiqueta.replace(/[¿?:]/g, "").trim()}: ${val}`);
    });
    if (cfg.ambito && (ambito || localidad.trim() || (cfg.modalidad && modalidad))) partes.push(`Ámbito: ${ambito || "sin indicar"}${localidad.trim() ? " · " + localidad.trim() : ""}${cfg.modalidad && modalidad ? " · " + modalidad : ""}`);
    return { nombre, contacto, extras, mensaje: partes.join(" | ") };
  };
  // e106a: ámbito y localidad son OBLIGATORIOS en los registros que lo piden (para ubicar de dónde viene lo que se registra).
  const sujeto = cfg.ambitoDe ? "su" : "tu";
  const etiquetaLoc = ambito === "Local" ? (sujeto === "su" ? "Su colonia y municipio" : "Tu colonia y municipio") : ambito === "Nacional" ? (sujeto === "su" ? "Su ciudad y estado" : "Tu ciudad y estado") : ambito === "Internacional" ? (sujeto === "su" ? "Su ciudad y país" : "Tu ciudad y país") : (sujeto === "su" ? "Su localidad" : "Tu localidad");
  const faltaAmbito = () => {
    if (!cfg.ambito) return "";
    if (!ambito) return cfg.ambitoDe ? "Elige el ámbito: Local, Nacional o Internacional." : "Elige el ámbito: desde dónde nos escribes (Local, Nacional o Internacional).";
    if (!localidad.trim()) return "Falta: " + etiquetaLoc.toLowerCase() + ".";
    return "";
  };
  const perfilElegido = () => { const c = cfg.campos.find((x) => x.perfilDe); return c ? String(v[c.k] || "").trim() : ""; }; // e61: la modalidad del Club va a la columna «Perfil»
  const enviar = (e) => {
    e.preventDefault();
    const falta = cfg.campos.find((c) => c.req && !String(v[c.k] || "").trim());
    if (falta) { setErr(`Falta: ${falta.etiqueta.replace(/[¿?]/g, "").trim()}`); return; }
    const fa = faltaAmbito(); if (fa) { setErr(fa); return; }
    const { nombre, contacto, mensaje, extras } = armar();
    if (cfg.folio && digitos(contacto).length < 10) { setErr("Escribe tu WhatsApp con 10 dígitos para poder contactarte."); return; }
    if (cfg.terceros && !aceptoTer) { setErr("Marca la casilla sobre la persona o negocio que recomiendas (sin teléfonos ni domicilios privados)."); return; }
    if (cfg.folio && !acepto) { setErr("Marca la casilla del Aviso de Privacidad para registrarte. Si prefieres, mándalo directo por WhatsApp."); return; }
    // Anti-spam: campo oculto (los robots lo llenan) y un mismo registro no se envía dos veces en 20 segundos.
    if (trampa) { setFolio(cfg.folio ? nuevoFolio(cfg.folio) : ""); setEnviado(true); return; }
    const llaveT = "dc_ult_" + (cfg.tipo || "x");
    try { const ult = parseInt(localStorage.getItem(llaveT) || "0", 10); if (Date.now() - ult < 20000) { setErr("Ya recibimos tu registro hace un momento. Espera unos segundos."); return; } localStorage.setItem(llaveT, String(Date.now())); } catch (e2) { /* sin almacenamiento */ }
    const f = cfg.folio ? nuevoFolio(cfg.folio) : "";
    setFolio(f);
    if (cfg.ambito) guardarLocalidad(localidad);
    guardarEnHoja({ ...(cfg.ambito ? { Ambito: ambito, Localidad: localidad.trim().slice(0, 80), Modalidad: cfg.modalidad ? modalidad : "" } : {}), Tipo: cfg.tipo, Perfil: perfilElegido() || cfg.perfil || "", Nombre: nombre, Contacto: contacto, Mensaje: mensaje.slice(0, 1200), ...(f ? { Aviso: "Sí · " + VERSION_AVISO, Folio: f, Proyecto: cfg.proyecto || cfg.tipo, Urgente: cfg.urgente ? "Sí" : "", ...(cfg.seccion ? { Seccion: cfg.seccion } : {}), ...(cfg.lado ? { Lado: cfg.lado } : {}), ...(codigoInvitacion() && !cfg.acuse ? { InvitadoPor: codigoInvitacion() } : {}), ...extras } : {}) });
    registrar("form_mini_enviado", { tipo: cfg.tipo }); contarAccion("reg:" + (cfg.id || cfg.folio || "x") + ":env");
    setEnviado(true);
    onListo && onListo();
  };
  const porWhatsApp = (foto) => {
    const { nombre, contacto, mensaje } = armar();
    const t = `${cfg.wa || "¡Hola DCUATES!"}${folio ? "\nMi folio: " + folio : ""}${foto ? "\nTe mando mis fotos o evidencia." : ""}\n\n${mensaje.replace(/ \| /g, "\n")}${nombre ? "\nMi nombre: " + nombre : ""}${contacto ? "\nContacto: " + contacto : ""}`;
    // e58 — se anota en la hoja que la persona avisó por WhatsApp (columna «Avisó por WhatsApp»), para atender primero a quien avisó.
    if (folio) { try { guardarEnHoja({ Tipo: "Aviso WhatsApp", Folio: folio, Foto: foto ? "Sí" : "" }); } catch (e2) { /* solo es una marca */ } }
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  };
  // e59 — enviar directo por WhatsApp, sin guardar nada en la hoja: la persona manda lo que escribió desde su propio WhatsApp.
  const directoWA = () => {
    const falta = cfg.campos.find((c) => c.req && c.campo !== "Contacto" && c.campo !== "Nombre" && !String(v[c.k] || "").trim());
    if (falta) { setErr(`Falta: ${falta.etiqueta.replace(/[¿?]/g, "").trim()}`); return; }
    const fa = faltaAmbito(); if (fa) { setErr(fa); return; }
    const { nombre, mensaje } = armar();
    registrar("registro_wa_directo", { tipo: cfg.tipo }); contarAccion("reg:" + (cfg.id || cfg.folio || "x") + ":wa");
    const t = `${cfg.wa || "¡Hola DCUATES!"}\n\n${mensaje.replace(/ \| /g, "\n")}${nombre ? "\nMi nombre: " + nombre : ""}`;
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(t)}`, "_blank", "noopener");
  };
  // e58 — enlace personal con el código del folio: quien llega por él queda ligado a quien invitó o difundió.
  const enviarCodigo = (otras) => {
    const url = `${URL_SITIO}/?inv=${encodeURIComponent(folio)}`;
    registrar("compartir_con_codigo", { tipo: cfg.tipo });
    if (cfg.acuse === "difundir" && otras && navigator.share) { navigator.share({ title: "DCUATES", text: MENSAJE_INVITACION, url }).catch(() => {}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(`${MENSAJE_INVITACION} ${url}`), "_blank", "noopener");
  };
  if (enviado) {
    return (
      <div className="fm-ok" role="status">
        <style>{CSS}</style>
        <b>{cfg.gracias || "¡Gracias! Lo recibimos. 💚"}</b>
        {folio && <span className="fm-fol" aria-label={"Tu folio es " + folio}>Tu folio: <strong>{folio}</strong></span>}
        {folio ? (
          <>
            <div className="fm-sig" data-testid="fm-que-sigue">
              <b>¿Qué sigue?</b>
              <ol>
                <li><b>Recibimos tu registro.</b> Guarda tu folio: con él damos seguimiento.</li>
                <li><b>En las próximas 24 horas</b> lo revisamos y, en la primera oportunidad, te escribimos por WhatsApp.</li>
                <li><b>Mientras tanto,</b> consulta cómo va con tu folio (Recibido → En revisión → Publicado) o sigue explorando la página.</li>
              </ol>
              <small>¡MUCHAS GRACIAS POR TU CONFIANZA Y POR SUMAR CON DCUATES!</small>
              <button type="button" className="fm-s fm-fo" onClick={() => window.dispatchEvent(new CustomEvent("dcuates:consulta-folio"))} data-testid="fm-ver-folio">🔎 Consultar mi folio</button>
            </div>
          </>
        ) : <small>Lo revisamos antes de publicar cualquier cosa. Si quieres que lo veamos más rápido, también puedes mandarlo por WhatsApp.</small>}
        {cfg.urgente && <small><b>Si es una urgencia o una persona en peligro, llama al 911.</b></small>}
        {folio && cfg.acuse && <div className="fm-b"><button type="button" className="fm-s" onClick={() => enviarCodigo(false)}>{cfg.acuse === "invitar" ? "💚 Enviar mi invitación por WhatsApp con mi código" : "📲 Compartir por WhatsApp con mi código"}</button>{cfg.acuse === "difundir" && typeof navigator !== "undefined" && navigator.share && <button type="button" className="fm-w fm-f" onClick={() => enviarCodigo(true)}>📣 Compartir en redes u otras apps</button>}</div>}
        <div className="fm-b"><button type="button" className="fm-w" onClick={() => porWhatsApp(false)}>{folio ? "Avisar también por WhatsApp" : "Mandar también por WhatsApp"}</button></div>
        {folio && cfg.evidencia && <div className="fm-b"><button type="button" className="fm-w fm-f" onClick={() => porWhatsApp(true)}>📷 Enviar fotos o evidencia por WhatsApp</button></div>}
      </div>
    );
  }
  const pintar = (c) => {
        const id = `${clave}-${c.k}`;
        return (
          <div className="fm-c" key={c.k}>
            <label htmlFor={id}>{c.etiqueta}{c.req ? "" : " (opcional)"}</label>
            {c.tipo === "area" ? (
              <textarea id={id} rows={3} maxLength={c.max || 500} value={v[c.k]} onChange={(e) => cambia(c.k, e.target.value)} placeholder={c.ph || ""} />
            ) : c.tipo === "fecha" || c.tipo === "hora" ? (
              <input id={id} type={c.tipo === "fecha" ? "date" : "time"} value={v[c.k]} onChange={(e) => cambia(c.k, e.target.value)} />
            ) : c.tipo === "opciones" ? (
              <div className="fm-op" role="group" aria-label={c.etiqueta}>
                {c.opciones.map((o) => (
                  <button key={o} type="button" aria-pressed={v[c.k] === o} className={v[c.k] === o ? "on" : ""} onClick={() => cambia(c.k, v[c.k] === o ? "" : o)}>{o}</button>
                ))}
              </div>
            ) : (
              <input id={id} type="text" maxLength={c.max || 120} value={v[c.k]} onChange={(e) => cambia(c.k, e.target.value)} placeholder={c.ph || ""} autoComplete="off" inputMode={c.campo === "Contacto" ? "tel" : undefined} />
            )}
          </div>
        );
      };
  return (
    <form className="fm" onSubmit={enviar} noValidate style={{ position: "relative" }}>
      <style>{CSS}</style>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 4 }}><BotonNavegacion /></div>
      <VideoEspacio clave={"form_" + cfg.id} alt="formularios" titulo="Cómo llenar este registro" />
      {cfg.campos.map((c, i) => (
        <React.Fragment key={c.k}>
          {pintar(c)}
          {c.campo === "Contacto" && cfg.ambito && (
              <fieldset className="fm-am" data-testid="fm-ambito">
                <legend>{cfg.ambitoDe ? "¿En qué ámbito está " + cfg.ambitoDe + "?" : "¿Desde dónde nos escribes?"}</legend>
                <AmbitoAyuda />
                <AmbitoSelector valor={ambito} onChange={(k) => { const n = k === ambito ? "" : k; setAmbito(n); guardarAmbitoForm(n); }} prefijo="ambito" etiqueta="Ámbito" />
                <div className="fm-c">
                  <label htmlFor={clave + "-loc"}>{etiquetaLoc}</label>
                  <input id={clave + "-loc"} type="text" required aria-required="true" maxLength={80} list={clave + "-locs"} value={localidad} onChange={(e) => setLocalidad(e.target.value)} placeholder={ambito === "Local" ? "Ej. Ecatepec, Jardines de Morelos" : ambito === "Nacional" ? "Ej. Puebla, Puebla" : "Ej. Houston, Estados Unidos"} autoComplete="off" />
                  {ambito === "Local" && <datalist id={clave + "-locs"}>{SUGERENCIAS_LOCALIDAD.map((x) => <option key={x} value={x} />)}</datalist>}
                </div>
                {cfg.modalidad && (
                  <div className="fm-c">
                    <label>¿Cómo prefieres que sea? (opcional)</label>
                    <div className="fm-op" role="group" aria-label="Modalidad">
                      {MODALIDADES.map((o) => <button key={o} type="button" aria-pressed={modalidad === o} className={modalidad === o ? "on" : ""} onClick={() => setModalidad(modalidad === o ? "" : o)} data-testid={"fm-mod-" + o}>{o}</button>)}
                    </div>
                  </div>
                )}
                {ambito === "Internacional" && <small className="fm-am-n" data-testid="fm-am-nota">Escribe tu WhatsApp con lada o código de país (ej. 52 55… o 1 713…). Te orientamos y vinculamos en línea; no prometemos cobertura presencial fuera de la zona.</small>}
              </fieldset>
          )}
        </React.Fragment>
      ))}
      <input type="text" name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trampa} onChange={(e) => setTrampa(e.target.value)} style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      {cfg.terceros && (
        <label className="fm-ac" data-testid="fm-terceros">
          <input type="checkbox" checked={aceptoTer} onChange={(e) => { setAceptoTer(e.target.checked); setErr(""); }} />
          <span>Lo que recomiendo no incluye teléfono, domicilio ni datos privados de nadie. Si es una persona, sabe que la recomiendo y está de acuerdo; si es un negocio u organización, escribí solo datos públicos.</span>
        </label>
      )}
      {cfg.folio && (
        <label className="fm-ac">
          <input type="checkbox" checked={acepto} onChange={(e) => { setAcepto(e.target.checked); setErr(""); }} />
          <span>He leído el <button type="button" onClick={() => abrirLegal("privacidad")}>🔒 Aviso de Privacidad</button> y acepto que DCUATES guarde lo que escribí para atenderme. Si puse datos de otra persona, ella lo sabe y está de acuerdo.{ambito === "Internacional" && " Como escribo desde otro país, acepto que mis datos se traten en México y en los servicios que usa DCUATES (hoja de Google y WhatsApp)."}</span>
        </label>
      )}
      {err && <p className="fm-e" role="alert">{err}</p>}
      <div className="fm-b"><button type="submit" className="fm-s">{cfg.boton || "Enviar"}</button></div>
      {cfg.folio && (
        <div className="fm-d">
          <button type="button" className="fm-w fm-f" onClick={directoWA}>📲 Prefiero enviarlo directo por WhatsApp</button>
          <small>Así no se guarda en nuestra hoja: tú lo mandas desde tu WhatsApp (los datos viajan por esa app).</small>
        </div>
      )}
      <small className="fm-n">Usamos tus datos solo para responderte. Revisamos todo antes de publicar. No escribas datos sensibles de otras personas.</small>
    </form>
  );
}

const CSS = `
.fm{display:flex;flex-direction:column;gap:10px;margin:8px 0 2px;font-family:Nunito,system-ui,sans-serif;color:#0f2d1e;text-align:left}
.fm-c label{display:block;font-size:13.5px;font-weight:900;margin:0 0 3px}
.fm-c input,.fm-c textarea{width:100%;box-sizing:border-box;border:2px solid #cbd5e1;border-radius:12px;padding:10px;font:inherit;font-size:16px;font-weight:700;background:#fff;color:#0f2d1e}
.fm-c input{min-height:48px}.fm-c textarea{min-height:84px;resize:vertical}
.fm-c input:focus,.fm-c textarea:focus{outline:3px solid #ffd84d;border-color:#0e7c4f}
.fm-op{display:flex;flex-wrap:wrap;gap:6px}
.fm-op button{min-height:44px;padding:0 14px;border-radius:999px;border:2px solid #0e7c4f;background:#fff;color:#0e7c4f;font:inherit;font-weight:900;font-size:14px;cursor:pointer}
.fm-op button.on{background:#0e7c4f;color:#fff}
.fm-b{display:flex;flex-wrap:wrap;gap:8px}
.fm-s,.fm-w{min-height:48px;padding:0 20px;border-radius:999px;border:0;font:inherit;font-weight:900;font-size:15px;cursor:pointer}
.fm-s{background:#BF360C;color:#fff;box-shadow:0 3px 0 #8a2607}.fm-w{background:#25a244;color:#fff}
.fm-e{margin:0;font-size:13.5px;font-weight:900;color:#b42318}
.fm-n{display:block;font-size:12.5px;font-weight:700;color:#5b6b62;line-height:1.35}
.fm-ok{display:flex;flex-direction:column;gap:6px;background:#e3f3e9;border-radius:14px;padding:12px;margin:8px 0 2px;font-family:Nunito,system-ui,sans-serif;color:#0f2d1e}
.fm-fol{display:inline-block;align-self:flex-start;background:#fff;border:2px dashed #0e7c4f;border-radius:10px;padding:6px 10px;font-size:15px;font-weight:800}.fm-fol strong{font-size:18px;letter-spacing:.04em}
.fm-w.fm-f{background:#fff;color:#128c7e;border:2px solid #128c7e}.fm-24{background:#fff;border-radius:10px;padding:8px 10px}.fm-sig{background:#fff;border-radius:12px;padding:10px 12px;text-align:left}.fm-sig ol{margin:6px 0 8px 18px;padding:0;font-size:14px;line-height:1.35}.fm-sig li{margin-bottom:4px}.fm-sig small{display:block;font-weight:900;color:#14532d}.fm-fo{margin-top:8px;width:100%}
.fm-ac{display:flex;gap:8px;align-items:flex-start;font-size:13px;font-weight:700;line-height:1.35;background:#fff;border:2px solid #d8d2bd;border-radius:12px;padding:8px 10px}.fm-ac input{flex:none;width:24px;height:24px;margin-top:1px;accent-color:#0e7c4f}.fm-ac button{border:0;background:none;padding:0;font:inherit;font-weight:900;color:#128c7e;text-decoration:underline;cursor:pointer}
.fm-d{display:flex;flex-direction:column;gap:4px;align-items:flex-start}.fm-d small{font-size:12px;font-weight:700;color:#5b6b62}
.fm-am{border:2px solid #d8d2bd;border-radius:14px;background:#fff;padding:8px 10px 10px;margin:0;display:flex;flex-direction:column;gap:8px}.fm-am legend{font-size:13.5px;font-weight:900;padding:0 4px}.fm-am-n{font-size:12.5px;font-weight:700;color:#4a5b52;line-height:1.35}
.fm-ok b{font-size:16px}.fm-ok small{font-size:13.5px;font-weight:700;line-height:1.35}
`;

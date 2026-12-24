// PRIMERA VISITA: 3 pantallas de bienvenida, una sola vez, que se pueden saltar. Se reabre desde EXPLORA.
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAtras } from "./atras.js";
import { ComoFuncionaVentana } from "./ComoFunciona.jsx";
import { OpcionesLeer } from "./accesibilidad.jsx";
import VideoEspacio from "./VideoEspacio.jsx"; // e109
import BotonCompartir from "./BotonCompartir.jsx";
import { abrirNegocio } from "./NegocioCuate.jsx";
import { enlaceWhatsApp } from "./utilidades/baserow.js";
import { registrar } from "./analitica.js";
import { BotonInstalar } from "./InstalarBoton.jsx";

// e111: la bienvenida queda en DOS ventanas. Ventana 1 = bienvenida + accesos (navegación, «es para ti si…», apoyo, sumar, ayuda). Ventana 2 = Tu camino.
const PARA_TI = "🙋 Tienes una necesidad y quieres contar con una RED DE APOYO.\\n🌱 Ya SUMAS en tu comunidad y quieres SUMAR MÁS Y MEJOR, con una RED DE APOYO MÁS SÓLIDA Y CRECIENTE.\\n🤝 Quieres compartir lo que sabes, tienes o haces, y descubrir cómo se multiplica cuando nos conectamos.\\n🤍 Si necesitas apoyo o tienes una urgencia, hay un botón siempre a la vista.";
const TOTAL = 2;
const lee = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

export default function PrimeraVisita() {
  const [paso, setPaso] = useState(-1);
  const [sub, setSub] = useState(null); // e111: null | "nav" | "para" (secciones dentro de la ventana 1)
  const [fallo, setFallo] = useState(false);
  const tituloRef = useRef(null);
  useEffect(() => { if (paso >= 0 && tituloRef.current) { try { tituloRef.current.focus({ preventScroll: true }); } catch (e) {} } }, [paso, sub]);
  const cerrar = () => { try { localStorage.setItem("dc_bienvenida", "1"); } catch (e) {} setSub(null); setPaso(-1); };
  useAtras(paso >= 0, () => { if (sub) setSub(null); else cerrar(); });
  useEffect(() => {
    const abrir = () => { setFallo(false); setSub(null); setPaso(0); };
    window.addEventListener("dcuates:bienvenida", abrir);
    let t;
    try {
      const llegoPorEnlace = window.location.hash && window.location.hash.length > 1;
      if (!lee("dc_bienvenida") && !llegoPorEnlace) t = setTimeout(abrir, 2000);
    } catch (e) {}
    return () => { clearTimeout(t); window.removeEventListener("dcuates:bienvenida", abrir); };
  }, []);
  if (paso < 0) return <ComoFuncionaVentana />;
  const ir = (fn, clave) => () => { registrar("bienvenida_" + clave); cerrar(); setTimeout(fn, 120); };
  const ultimo = paso === TOTAL - 1;
  const titulo = sub === "nav" ? "🎛️ Personaliza tu navegación" : sub === "para" ? "💛 DCUATES ES PARA TI SI:" : paso === 0 ? "¡Bienvenido(a) a DCUATES!" : "TU CAMINO DCUATES";
  return createPortal(
    <><ComoFuncionaVentana /><div className="zj-fondo" role="dialog" aria-modal="true" aria-label="Bienvenida" onClick={(ev) => { if (ev.target === ev.currentTarget) cerrar(); }} onKeyDown={(ev) => { if (ev.key === "Escape") { if (sub) setSub(null); else cerrar(); } }}>
      <div className="zj-caja pv-caja">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}><p className="pv-tour" style={{ margin: 0 }}>🧭 BIENVENIDA Y GUÍA RÁPIDA · {paso + 1} de {TOTAL}</p><BotonCompartir hash="tour" titulo="BIENVENIDA Y GUÍA RÁPIDA — DCUATES" texto="Un recorrido corto para moverte por la página" variante="circulo" /></div>
        {paso === 0 && !sub && !fallo && <img className="pv-logo" style={{ width: 72, height: 72 }} src="/images/logo-circular.webp" alt="Logo DCUATES" onError={() => setFallo(true)} />}
        {((paso === 0 && !sub && fallo) || paso === 1 || sub) && <div className="pv-e">{sub === "nav" ? "🎛️" : sub === "para" ? "💛" : "🧭"}</div>}
        <h2 className="pv-t" ref={tituloRef} tabIndex={-1} style={{ outline: "none" }}>{titulo}</h2>

        {sub === "nav" && <>
          <p className="pv-d">Ajusta el tamaño de letra y cómo prefieres leer. Se guarda en este celular.</p>
          <div style={{ marginBottom: 12 }}><OpcionesLeer /></div>
          <div className="zj-col"><button type="button" style={{ background: "#1F7A44" }} onClick={() => setSub(null)} data-testid="pv-volver-sub">‹ Volver a la bienvenida</button></div>
        </>}

        {sub === "para" && <>
          <p className="pv-d">{PARA_TI.split("\\n").map((l, i) => <span key={i}>{l}<br /></span>)}</p>
          <div className="zj-col"><button type="button" style={{ background: "#1F7A44" }} onClick={() => setSub(null)} data-testid="pv-volver-sub">‹ Volver a la bienvenida</button></div>
        </>}

        {!sub && paso === 0 && <>
          <p className="pv-d">Somos una comunidad de apoyo mutuo: libros, asesorías, mascotas, cupones y mucho más. Todo con confianza y sin costo de entrada. 💛</p>
          <p className="pv-d">⭐ Toca <b>LO + NUEVO</b> para ver las novedades · 🧭 <b>TODO LO QUE HAY</b> te muestra todo por áreas · 📰 la <b>GACETA DCUATES</b> cuenta lo que pasa en la comunidad.</p>
          <VideoEspacio clave="bienvenida" titulo="Bienvenida a DCUATES" />
          <div className="zj-col">
            <BotonInstalar desde="bienvenida" />
            <button type="button" style={{ background: "#0F4C5C" }} onClick={() => setSub("nav")} data-testid="pv-nav">🎛️ Personaliza tu navegación</button>
            <button type="button" style={{ background: "#14532D" }} onClick={() => setSub("para")} data-testid="pv-para">💛 DCUATES es para ti si…</button>
            <button type="button" style={{ background: "#1B6F8A", lineHeight: 1.25, padding: "12px 10px" }} onClick={ir(() => window.dispatchEvent(new CustomEvent("dcuates:elegir-puerta")), "camino")} data-testid="pv-camino">🧭 NECESITO APOYO-BUSCO<br />QUIERO SUMAR-MULTIPLICAR</button>
            <a className="pv-ayuda" href={enlaceWhatsApp("¡Hola DCUATES! Tengo una duda…")} target="_blank" rel="noopener noreferrer" onClick={() => registrar("bienvenida_ayuda")} data-testid="pv-ayuda">💬 ¿Dudas? Habla con una persona</a>
            <button type="button" style={{ background: "#1F7A44" }} onClick={() => setPaso(1)} data-testid="pv-sig">Siguiente ›</button>
            <button type="button" className="pv-sec" onClick={cerrar}>Saltar</button>
          </div>
        </>}

        {!sub && paso === 1 && <>
          <p className="pv-d">Elige tu camino (vecino, negocio, joven, familia…) y te guiamos paso a paso, tanto si buscas apoyo como si quieres sumar. También puedes ver los PROYECTOS o ir directo a la página.</p>
          <div className="zj-col">
            <button type="button" style={{ background: "#1F7A44" }} onClick={() => { cerrar(); setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:elegir-puerta")), 120); }} data-testid="tour-camino">🧭 ELEGIR MI CAMINO</button>
            <button type="button" style={{ background: "#1B6F8A" }} onClick={() => { cerrar(); setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:abrir-tablero", { detail: "conoce" })), 120); }}>📚 Ver los proyectos</button>
            <button type="button" style={{ background: "#7A4A00" }} data-testid="tour-express" onClick={() => { cerrar(); setTimeout(() => abrirNegocio("dcuates-express"), 120); }}>⚡ DCUATES Express: todo en una página</button>
            <button type="button" style={{ background: "#0F4C5C" }} onClick={() => { cerrar(); setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:abrir-legal", { detail: "faq" })), 120); }} data-testid="pv-faq">❓ Preguntas frecuentes</button>
            <button type="button" className="pv-sec" onClick={() => setPaso(0)} data-testid="pv-atras">‹ Volver a la primera pantalla</button>
            <button type="button" className="pv-sec" onClick={cerrar}>🌐 Ir a la página</button>
          </div>
        </>}

        <div className="pv-puntos" aria-hidden="true">{Array.from({ length: TOTAL }).map((_, i) => <i key={i} className={i === paso ? "on" : ""} />)}</div>
      </div>
      <style>{`.pv-ayuda{display:block;margin-top:12px;text-align:center;text-decoration:none;padding:12px 10px;border-radius:12px;background:#1B7F3B;color:#fff;font-weight:900;font-size:15px}.pv-tour{margin:0 0 8px;padding:5px 10px;border-radius:999px;background:#14532d;color:#fff;font-size:12.5px;font-weight:900;letter-spacing:.06em}.pv-caja{text-align:center;padding:18px 16px 18px}.pv-logo{width:96px;height:96px;object-fit:contain;margin:0 auto 6px;display:block}.pv-e{font-size:56px;line-height:1.1;margin-bottom:4px}.pv-t{margin:4px 0 6px;font-size:22px;font-weight:900;color:#14532d}.pv-d{margin:0 0 12px;font-size:15.5px;font-weight:700;line-height:1.4;text-align:left;color:#1f2a37}.pv-puntos{display:flex;gap:8px;justify-content:center;margin:10px 0 0}.pv-puntos i{width:10px;height:10px;border-radius:50%;background:#cbd5e1}.pv-puntos i.on{background:#1F7A44;width:24px;border-radius:6px}.pv-sec{background:#eef2f1!important;color:#334155!important}`}</style>
    </div></>, document.body);
}

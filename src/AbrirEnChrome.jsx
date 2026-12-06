// e113 (D73): aviso cuando la página se abre dentro del navegador interno de Facebook, Instagram o Messenger.
// Ahí suelen fallar guardar la app, el video y algunos formularios. Solo se SUGIERE abrirla en el navegador (se puede cerrar).
// WhatsApp abre los enlaces en el navegador del celular, por eso no necesita aviso.
import { useEffect, useState } from "react";
import { registrar } from "./analitica.js";

function detectar() {
  try {
    const ua = navigator.userAgent || "";
    const interno = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Messenger|musical_ly|TikTok|Line\//i.test(ua);
    if (!interno) return null;
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return null;
    if (sessionStorage.getItem("dc_chrome_no") === "1") return null;
    if (/\badmin=1\b/.test(window.location.search)) return null;
    return /Android/i.test(ua) ? "android" : /iPhone|iPad|iPod/i.test(ua) ? "ios" : "otro";
  } catch (e) { return null; }
}

export default function AbrirEnChrome() {
  const [sis, setSis] = useState(null);
  const [copiado, setCopiado] = useState(false);
  useEffect(() => {
    const s = detectar();
    if (s) { setSis(s); registrar("chrome_aviso_ver", { sis: s }); }
  }, []);
  if (!sis) return null;
  const cerrar = () => { try { sessionStorage.setItem("dc_chrome_no", "1"); } catch (e) {} setSis(null); };
  const url = window.location.href;
  const abrirChrome = () => {
    registrar("chrome_aviso_abrir", { sis });
    const sinProto = url.replace(/^https?:\/\//, "");
    window.location.href = "intent://" + sinProto + "#Intent;scheme=https;package=com.android.chrome;end";
  };
  const copiar = async () => {
    registrar("chrome_aviso_copiar", { sis });
    try { await navigator.clipboard.writeText(url); setCopiado(true); setTimeout(() => setCopiado(false), 2500); } catch (e) { window.prompt("Copia este enlace y pégalo en tu navegador:", url); }
  };
  return (
    <div className="ac-barra" role="region" aria-label="Sugerencia de navegador" data-testid="aviso-chrome">
      <style>{`.ac-barra{position:fixed;left:8px;right:8px;top:8px;z-index:900;background:#fff7d6;border:2px solid #b45309;border-radius:14px;padding:10px 12px;box-shadow:0 6px 18px rgba(0,0,0,.25);font-size:14px;font-weight:700;color:#3b2a00;line-height:1.3}.ac-barra b{font-weight:900}.ac-f{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}.ac-f button{flex:1 1 120px;min-height:44px;border:0;border-radius:10px;font:inherit;font-weight:900;cursor:pointer;background:#14532d;color:#fff}.ac-f .ac-s{background:#fff;color:#14532d;border:2px solid #14532d}.ac-f .ac-x{flex:0 0 auto;background:#eef2f1;color:#334155}`}</style>
      <b>Para verla mejor, ábrela en tu navegador.</b>{" "}
      {sis === "ios" ? "Toca ⋯ (o el ícono de compartir) y elige «Abrir en Safari»." : "Aquí dentro puede fallar el video, guardar la app o enviar formularios."}
      <div className="ac-f">
        {sis === "android" && <button type="button" onClick={abrirChrome} data-testid="ac-abrir">🌐 Abrir en Chrome</button>}
        <button type="button" className="ac-s" onClick={copiar} data-testid="ac-copiar">{copiado ? "✅ Enlace copiado" : "📋 Copiar enlace"}</button>
        <button type="button" className="ac-x" onClick={cerrar} data-testid="ac-cerrar" aria-label="Cerrar sugerencia">Ahora no</button>
      </div>
    </div>
  );
}

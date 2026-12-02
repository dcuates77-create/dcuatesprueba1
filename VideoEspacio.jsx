// ESPACIO PARA VIDEO (e109): un lugar listo para un video explicativo. Se llena desde la hoja «TextosDCUATES» con una fila cuya clave es video_… y cuyo texto es el enlace.
// Si la fila no existe o está vacía, NO se muestra nada (ni hueco ni aviso). Acepta YouTube, Vimeo, Drive, .mp4 y TikTok/Instagram/Facebook (estos abren su app).
// Uso: <VideoEspacio clave="que_es" titulo="¿Qué es DCUATES? en 1 minuto" />  → busca la clave «video_que_es». Con alt="formularios" usa esa clave si la principal está vacía.
import React, { useState } from "react";
import { texto, useTextos } from "./utilidades/tema.js";
import { claseMedio } from "./utilidades/medios.js";
import MediaInteligente, { CSS_MEDIA } from "./componentes/MediaInteligente.jsx";
import { registrar } from "./analitica.js";

export const TIPOS_VIDEO = ["yt", "vimeo", "drive", "mp4", "social"];
export function medioDeVideo(url) {
  const u = String(url || "").trim();
  if (!/^https:\/\//i.test(u)) return null;
  const m = claseMedio(u);
  return m && TIPOS_VIDEO.indexOf(m.t) >= 0 ? m : null;
}

export default function VideoEspacio({ clave, alt, titulo = "Mira este video", nota = "Corto y con subtítulos" }) {
  useTextos();
  const [activo, setActivo] = useState(false);
  const url = texto("video_" + clave, "") || (alt ? texto("video_" + alt, "") : "");
  const m = medioDeVideo(url);
  if (!m) return null;
  const abrir = () => { setActivo(true); try { registrar("video_espacio", { clave }); } catch (e) { /* solo medición */ } };
  return (
    <div className="ve" data-testid={"ve-" + clave} role="group" aria-label={titulo}>
      <style>{CSS_MEDIA}{CSS_VE}</style>
      <div className="ve-t"><span aria-hidden="true">🎬</span><b>{titulo}</b><small>{nota}</small></div>
      <div className="ve-m">
        {m.t === "yt"
          ? (activo
            ? <iframe title={titulo} src={`https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            : <button type="button" className="ve-p" onClick={abrir} aria-label={"Ver video: " + titulo}><img src={`https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} /><span aria-hidden="true">▶</span></button>)
          : <MediaInteligente medio={m} nombre={titulo} activo={activo} onActivar={abrir} />}
      </div>
    </div>
  );
}

const CSS_VE = `
.ve{margin:12px 14px;background:#fff;border:2px solid #d8d2bd;border-radius:16px;padding:10px;box-sizing:border-box;text-align:left}
.ve-t{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px;margin-bottom:8px;color:#0f2d1e}.ve-t b{font-size:15px;font-weight:900;line-height:1.2}.ve-t small{font-size:12px;opacity:.75;flex-basis:100%}
.ve-m{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#0f2d1e}
.ve-m iframe,.ve-m video{position:absolute;inset:0;width:100%;height:100%;border:0}
.ve-p{all:unset;cursor:pointer;display:block;width:100%;height:100%;position:relative}.ve-p img{width:100%;height:100%;object-fit:cover;display:block}
.ve-p span{position:absolute;inset:0;margin:auto;width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;font-size:28px;display:flex;align-items:center;justify-content:center;padding-left:4px}
.ve-p:focus-visible{outline:3px solid #FFD54F;outline-offset:-3px}
`;

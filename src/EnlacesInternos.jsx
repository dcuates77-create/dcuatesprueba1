// e145 — Enlaces compartidos a secciones que no tenían botón de compartir: abre o lleva a cada una.
//   #actividades → baja a ACTIVIDADES DCUATES · #vida → baja a VIDA EN DCUATES
//   #club-cuate → «Qué incluye ser Cuate» · #como-funciona → «Cómo funciona DCUATES»
import { useEffect } from "react";

export default function EnlacesInternos() {
  useEffect(() => {
    let tm = null;
    const ir = (id) => { // la sección puede tardar en pintarse: reintenta unos segundos
      let n = 0; clearInterval(tm);
      tm = setInterval(() => { const el = document.getElementById(id); n += 1; if (el) { clearInterval(tm); el.scrollIntoView({ behavior: "smooth", block: "start" }); } else if (n > 12) clearInterval(tm); }, 400);
    };
    const leer = () => {
      let h = ""; try { h = decodeURIComponent(window.location.hash || "").replace("#", ""); } catch (e) { return; }
      if (h === "actividades" || h === "vida") ir(h === "vida" ? "vida-dcuates" : "actividades-dcuates");
      else if (h === "club-cuate") setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:club-info")), 600);
      else if (h === "como-funciona") setTimeout(() => window.dispatchEvent(new CustomEvent("dcuates:como-funciona")), 600);
    };
    leer(); window.addEventListener("hashchange", leer);
    return () => { clearInterval(tm); window.removeEventListener("hashchange", leer); };
  }, []);
  return null;
}

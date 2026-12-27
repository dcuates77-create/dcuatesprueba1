// e136 — datos de los proyectos desde la pestaña «Proyectos DCUATES» de la hoja: { id: { titulo, subtitulo, descripcion, puntos, imagen, canalNombre, canalEnlace } }.
// Lo que venga vacío en la hoja no cambia nada: la página usa su texto de siempre.
import { useEffect, useState } from "react";
import { cargarProyectosHoja } from "./hojaPublica.js";

let memo = null;
export const useProyectosHoja = () => {
  const [m, setM] = useState(memo || {});
  useEffect(() => {
    let vivo = true;
    cargarProyectosHoja().then((x) => {
      if (!vivo || !Array.isArray(x)) return;
      const o = {}; x.forEach((r) => { if (r && r.id) o[r.id] = r; });
      memo = o; setM(o);
    }).catch(() => {});
    return () => { vivo = false; };
  }, []);
  return m;
};
// Portadas con el logo principal (e136). La hoja puede cambiar la de cada proyecto con la columna «Imagen».
export const PORTADAS_PROYECTO = {
  libros: "/images/proy/libros.jpg",
  ecatepets: "/images/proy/ecatepets.jpg",
  anuncio: "/images/og/anuncio.jpg",
  asesorias: "/images/proy/asesorias.jpg",
  bienestar: "/images/proy/cursos.jpg"
};

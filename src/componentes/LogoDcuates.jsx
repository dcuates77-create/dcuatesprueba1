// LOGO DCUATES COMUNIDAD (e91): tres personas + DCUATES con la D en naranja + COMUNIDAD.
// Se usa en «¿Qué es?» y, como franja pequeña (<MarcaVentana />), en el encabezado de las ventanas.
import React from "react";

export const NARANJA = "#E65100"; // el mismo naranja de «¡COMPARTE Y GANA!»

export function LogoDcuates({ alto = 34, claro = false }) {
  // e122: logo nuevo. Grande (≥ 48 px): el logo horizontal completo. Chico: el escudo redondo + el nombre en texto.
  if (alto >= 48) {
    return (
      <span className="lg-logo lg-grande" style={{ height: alto }} aria-label="DCUATES Redes Solidarias · Conexiones que transforman vidas" role="img">
        <img src="/images/logo-dcuates-horizontal.webp" alt="" height={alto} style={{ height: alto, width: "auto", maxWidth: "100%" }} />
      </span>
    );
  }
  return (
    <span className={"lg-logo" + (claro ? " lg-claro" : "")} style={{ height: alto }} aria-label="DCUATES Comunidad" role="img">
      <style>{CSS_LOGO}</style>
      <img src="/images/logo-circular.webp" alt="" width={alto} height={alto} style={{ height: alto, width: alto }} />
      {claro
        ? <span className="lg-t"><b><i>D</i>CUATES</b><small>REDES SOLIDARIAS</small></span>
        : <img src="/images/logo-titulo.webp" alt="" style={{ height: Math.round(alto * 1.1), width: "auto" }} />}
    </span>
  );
}

// Franja de marca para el encabezado de cualquier ventana (arriba del título).
export function MarcaVentana({ claro = false }) {
  return <div className="lg-marca" aria-hidden="false"><LogoDcuates alto={24} claro={claro} /></div>;
}

// Letra D en naranja para los títulos de texto «DCUATES».
export const DNaranja = ({ children = "CUATES" }) => <><span style={{ color: NARANJA }}>D</span>{children}</>;

const CSS_LOGO = `
.lg-logo{display:inline-flex;align-items:center;gap:7px}.lg-logo svg{width:auto}
.lg-t{display:flex;flex-direction:column;line-height:1}.lg-t b{font-size:21px;font-weight:900;color:#0B6E78;letter-spacing:.2px}.lg-t b i{color:#E65100;font-style:normal}
.lg-t small{font-size:7px;letter-spacing:1.4px;color:#0B6E78;margin-top:2px;font-weight:800}
.lg-claro .lg-t b,.lg-claro .lg-t small{color:#fff}
.lg-marca{display:flex;align-items:center;margin:0 0 6px;padding:0 0 4px;border-bottom:1px solid rgba(15,45,30,.12)}
.lg-marca .lg-t b{font-size:15px}.lg-marca .lg-t small{font-size:5.5px;letter-spacing:1.2px}
`;

// e147 — DATOS ESTRUCTURADOS (JSON-LD) de una página CUATE, para que buscadores (Google) entiendan qué es el negocio.
// Solo se usan datos que la página ya muestra al público; NO se incluyen teléfono ni WhatsApp. Las páginas de EJEMPLO no llevan datos estructurados.
const limpio = (t, n) => String(t == null ? "" : t).replace(/\s+/g, " ").trim().slice(0, n);
const https = (u) => { const x = String(u || "").trim(); return /^https:\/\//i.test(x) ? x.slice(0, 300) : ""; };
const absoluta = (u) => { const x = String(u || "").trim(); if (/^https:\/\//i.test(x)) return x.slice(0, 300); if (/^\/[^/]/.test(x)) return "https://dcuates.com" + x.slice(0, 200); return ""; };
export function construirLd(n, slug) {
  if (!n || !n.n || !slug) return null;
  const o = { "@context": "https://schema.org", "@type": "LocalBusiness", name: limpio(n.n, 120), url: "https://dcuates.com/n/" + String(slug).replace(/[^a-z0-9-]/g, "") };
  const d = limpio(n.d || n.e, 300); if (d) o.description = d;
  const img = absoluta(n.logo); if (img) o.image = img;
  const dir = limpio(n.dir, 160); if (dir) o.address = { "@type": "PostalAddress", streetAddress: dir, addressRegion: "Estado de México", addressCountry: "MX" };
  const web = https(n.web); const same = [web, https(n.fb), https(n.ig)].filter(Boolean); if (same.length) o.sameAs = same;
  o.areaServed = limpio(n.col, 80) ? limpio(n.col, 80) + ", Ecatepec, Estado de México" : "Ecatepec, Estado de México";
  return o;
}
// Pone (o quita, si ld es null) el <script type="application/ld+json" id="ld-negocio"> en la página.
export function ponerLd(ld) {
  try {
    const viejo = document.getElementById("ld-negocio"); if (viejo) viejo.remove();
    if (!ld) return;
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "ld-negocio";
    s.textContent = JSON.stringify(ld).replace(/</g, "\\u003c");
    document.head.appendChild(s);
  } catch (e) { /* sin datos estructurados */ }
}

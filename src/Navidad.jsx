import React from "react";

/* ===================== NAVIDAD ===================== */

// La portada se viste de Navidad del 1 de diciembre al 6 de enero (Reyes),
// sola: se pone y se quita con la fecha del móvil de quien mira. Fuera de esas
// fechas la portada es exactamente la de siempre (#171).
//
// El diseño lo trajo Félix hecho, como imagen. Su fondo (árbol, guirnaldas,
// lazo, bolas y piña) es `public/navidad/portada.jpg`: su propia imagen con el
// logo, los textos y los botones borrados, porque encima van los de verdad.
// `public/navidad/logo.png` es el logo de siempre en dorado y crema. El resto
// (gorro, arbolito, lazo del botón, tijeras y copos) se dibuja aquí. Todo se
// sirve desde este sitio: nada de fuera (promesa del aviso de privacidad).

export function esNavidad(hoy = new Date()) {
  const m = hoy.getMonth(); // 0 = enero
  return m === 11 || (m === 0 && hoy.getDate() <= 6);
}

const ORO = "#C9A227";
const ORO_CLARO = "#E8C766";
export const PORTADA_NAVIDAD = "/navidad/portada.jpg";
export const LOGO_NAVIDAD = "/navidad/logo.png";

function Lazo({ x, y, escala = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path d="M-3 4 L-20 46 L-12 42 L-8 50 L4 6 Z" fill="url(#navCinta)" />
      <path d="M3 4 L18 44 L10 41 L7 49 L-3 6 Z" fill="url(#navCinta)" />
      <path d="M0 0 C-14 -22 -40 -20 -38 -4 C-36 10 -14 8 0 0 Z" fill="url(#navCinta)" />
      <path d="M0 0 C14 -22 40 -20 38 -4 C36 10 14 8 0 0 Z" fill="url(#navCinta)" />
      <path d="M-30 -8 C-22 -13 -12 -8 -4 -2" stroke="#F0707F" strokeWidth="1.3" fill="none" opacity="0.6" />
      <path d="M30 -8 C22 -13 12 -8 4 -2" stroke="#F0707F" strokeWidth="1.3" fill="none" opacity="0.6" />
      <ellipse cx="0" cy="0" rx="7" ry="6" fill="#A3192A" stroke="#4A0710" strokeWidth="1" />
    </g>
  );
}

function Definiciones() {
  return (
    <defs>
      <linearGradient id="navCinta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D8344A" /><stop offset="0.5" stopColor="#99132A" /><stop offset="1" stopColor="#4A0710" /></linearGradient>
    </defs>
  );
}

// El gorro, inclinado sobre la «F» de Félix.
export function Gorro() {
  const borde = [6, 13, 20, 27, 34, 41, 48, 55];
  return (
    <svg aria-hidden="true" viewBox="0 0 104 84" style={{ position: "absolute", top: -20, left: 26, width: 56, height: 46, transform: "rotate(-16deg)", pointerEvents: "none", filter: "drop-shadow(0 4px 5px rgba(0,0,0,0.5))" }}>
      <defs>
        <linearGradient id="gorroTela" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#D62B3C" />
          <stop offset="0.55" stopColor="#9E1B2A" />
          <stop offset="1" stopColor="#4A0710" />
        </linearGradient>
        <radialGradient id="gorroPelo" cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F2F0EC" />
          <stop offset="1" stopColor="#C9C5BE" />
        </radialGradient>
      </defs>
      <path d="M9 64 C11 40 24 18 48 10 C62 6 77 10 85 22 C91 31 92 42 89 53 C85 45 79 37 71 33 C63 30 57 40 55 64 Z" fill="url(#gorroTela)" />
      <path d="M47 12 C40 28 37 46 35 63" stroke="#33060B" strokeWidth="5" fill="none" opacity="0.3" strokeLinecap="round" />
      <path d="M24 34 C30 23 40 16 54 12" stroke="#FFFFFF" strokeWidth="2.2" fill="none" opacity="0.25" strokeLinecap="round" />
      <rect x="4" y="58" width="56" height="15" rx="7.5" fill="url(#gorroPelo)" />
      {borde.map((x, i) => <circle key={x} cx={x + 2} cy={i % 2 ? 61 : 70} r="5.2" fill="url(#gorroPelo)" />)}
      {borde.map((x, i) => <circle key={"b" + x} cx={x + 5} cy={i % 2 ? 69 : 62} r="4.6" fill="url(#gorroPelo)" />)}
      {[[89, 57, 8], [84, 60, 5.5], [94, 61, 5.5], [89, 64, 6], [86, 53, 5], [93, 53, 5]].map(([cx, cy, r], i) => <circle key={"p" + i} cx={cx} cy={cy} r={r} fill="url(#gorroPelo)" />)}
    </svg>
  );
}

// Línea — arbolito dorado — línea, entre el título y la frase de debajo.
export function SeparadorArbolito() {
  return (
    <div aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, margin: "2px 0 8px" }}>
      <span style={{ width: 70, height: 1, background: `linear-gradient(90deg, transparent, ${ORO})` }} />
      <svg viewBox="0 0 20 24" width="14" height="17"><path d="M10 0 L14 7 L12 7 L17 14 L13 14 L19 21 L11 21 L11 24 L9 24 L9 21 L1 21 L7 14 L3 14 L8 7 L6 7 Z" fill={ORO_CLARO} /></svg>
      <span style={{ width: 70, height: 1, background: `linear-gradient(90deg, ${ORO}, transparent)` }} />
    </div>
  );
}

// El lazo pequeño en la esquina del botón de reservar.
export function LazoBoton() {
  return (
    <svg aria-hidden="true" viewBox="-42 -24 84 76" style={{ position: "absolute", left: -20, top: -16, width: 52, height: 47, transform: "rotate(-18deg)", pointerEvents: "none", filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.5))" }}>
      <Definiciones />
      <Lazo x={0} y={0} />
    </svg>
  );
}

// Línea — tijeras doradas — línea, bajo «Nuestros servicios».
export function SeparadorTijeras() {
  return (
    <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
      <span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${ORO}, rgba(201,162,39,0.4))` }} />
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={ORO_CLARO} strokeWidth="1.8" strokeLinecap="round"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" /></svg>
      <span style={{ flex: 1, height: 1, background: `linear-gradient(90deg, rgba(201,162,39,0.4), transparent)` }} />
    </div>
  );
}

// Copos finos sobre la foto de cada servicio.
export function Copos() {
  const copo = (x, y, s, o) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1="0" y1="-10" x2="0" y2="10" />
          <path d="M-3 -7 L0 -4 L3 -7 M-3 7 L0 4 L3 7" />
        </g>
      ))}
    </g>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 60 80" style={{ position: "absolute", top: 4, right: 4, width: 48, height: 64, pointerEvents: "none" }} fill="none" stroke="#F3E6CC" strokeWidth="1.1" strokeLinecap="round">
      {copo(36, 16, 1, 0.75)}
      {copo(18, 46, 0.6, 0.55)}
      {copo(44, 60, 0.45, 0.45)}
    </svg>
  );
}

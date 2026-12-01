import React from "react";

/* ===================== NAVIDAD ===================== */

// La portada se viste de Navidad del 1 de diciembre al 6 de enero (Reyes),
// sola: se pone y se quita con la fecha del móvil de quien mira. Fuera de esas
// fechas la portada es exactamente la de siempre (#171).
//
// El diseño lo trajo Félix hecho (una imagen de su portada navideña): guirnalda
// con luces arriba y abajo, lazo rojo, bolas rojas y dorada, árbol a la
// izquierda, gorro en el logo, arbolito dorado bajo el título, lazo en el botón
// y tarjetas con borde dorado y copos. Todo se dibuja aquí, en código: ni una
// imagen ni una fuente de fuera (promesa del aviso de privacidad).

export function esNavidad(hoy = new Date()) {
  const m = hoy.getMonth(); // 0 = enero
  return m === 11 || (m === 0 && hoy.getDate() <= 6);
}

const ORO = "#C9A227";
const ORO_CLARO = "#E8C766";
const VERDES = ["#0B2112", "#0F2C18", "#143820", "#1A4526", "#22552F", "#2C6638"];

// Aleatorio con semilla: la guirnalda sale igual en cada carga y en cada móvil.
function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Ramas de pino a lo largo de una curva: cientos de agujas cortas.
function agujas(puntos, { semilla, densidad = 16, largo = [7, 15], grosor = 1.7 }) {
  const r = azar(semilla);
  const out = [];
  puntos.forEach(([x, y], i) => {
    for (let k = 0; k < densidad; k++) {
      const a = r() * Math.PI * 2;
      const l = largo[0] + r() * (largo[1] - largo[0]);
      const ox = x + (r() - 0.5) * 6, oy = y + (r() - 0.5) * 6;
      out.push(
        <line key={i * 100 + k} x1={ox} y1={oy} x2={ox + Math.cos(a) * l} y2={oy + Math.sin(a) * l * 0.8}
          stroke={VERDES[Math.floor(r() * VERDES.length)]} strokeWidth={grosor} strokeLinecap="round" />
      );
    }
  });
  return out;
}

function curva(p0, p1, p2, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    pts.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]);
  }
  return pts;
}

function Luces({ puntos, semilla }) {
  const r = azar(semilla);
  return puntos.map(([x, y], i) => {
    const dx = (r() - 0.5) * 10, dy = (r() - 0.5) * 8;
    return (
      <g key={i} className="nav-luz" style={{ animationDelay: `${(r() * 3).toFixed(2)}s` }}>
        <circle cx={x + dx} cy={y + dy} r="5" fill="url(#navHalo)" />
        <circle cx={x + dx} cy={y + dy} r="1.3" fill="#FFF4CF" />
      </g>
    );
  });
}

function Bola({ x, y, r = 12, oro = false, hilo = 0 }) {
  return (
    <g>
      {hilo > 0 && <line x1={x} y1={y - r - hilo} x2={x} y2={y - r} stroke={ORO} strokeWidth="0.8" />}
      <rect x={x - r * 0.28} y={y - r - 3} width={r * 0.56} height="4" rx="1" fill="url(#navOro)" />
      <circle cx={x} cy={y} r={r} fill={oro ? "url(#navBolaOro)" : "url(#navBolaRoja)"} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity="0.55" transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.4})`} />
    </g>
  );
}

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

function Pina({ x, y }) {
  const escamas = [];
  for (let f = 0; f < 6; f++) for (let c = -2; c <= 2; c++) {
    const w = 13 - Math.abs(f - 2.5) * 2.2;
    if (Math.abs(c) * 4 > w) continue;
    escamas.push(<path key={f + "-" + c} d={`M${x + c * 4 - 3} ${y - 12 + f * 4.5} q3 4 6 0`} stroke="#3A2210" strokeWidth="1" fill="#8A5A2B" />);
  }
  return (
    <g transform={`rotate(-25 ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx="11" ry="16" fill="#6B4220" />
      {escamas}
    </g>
  );
}

function Definiciones() {
  return (
    <defs>
      <radialGradient id="navHalo"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" /><stop offset="0.35" stopColor="#FFC85A" stopOpacity="0.55" /><stop offset="1" stopColor="#FFB030" stopOpacity="0" /></radialGradient>
      <radialGradient id="navBolaRoja" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#F2505E" /><stop offset="0.45" stopColor="#B3182A" /><stop offset="1" stopColor="#3D0509" /></radialGradient>
      <radialGradient id="navBolaOro" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFF3C4" /><stop offset="0.45" stopColor="#D7A93C" /><stop offset="1" stopColor="#5E400C" /></radialGradient>
      <linearGradient id="navOro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A6A1C" /><stop offset="0.5" stopColor={ORO_CLARO} /><stop offset="1" stopColor="#8A6A1C" /></linearGradient>
      <linearGradient id="navCinta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D8344A" /><stop offset="0.5" stopColor="#99132A" /><stop offset="1" stopColor="#4A0710" /></linearGradient>
    </defs>
  );
}

const ESTILO = `
.nav-luz{animation:navLuz 2.6s ease-in-out infinite}
@keyframes navLuz{50%{opacity:.45}}
@media (prefers-reduced-motion: reduce){.nav-luz{animation:none}}
`;

// Arriba: guirnalda de lado a lado con luces, bola roja junto al menú, lazo y
// bola dorada a la derecha.
const ARRIBA = curva([-15, 10], [195, 52], [405, 8], 70);
const ARRIBA2 = curva([-15, 2], [195, 38], [405, 0], 60);
const ARRIBA3 = curva([-15, 18], [195, 62], [405, 16], 60);
export function GuirnaldaArriba() {
  return (
    <svg aria-hidden="true" viewBox="0 0 390 170" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "auto", pointerEvents: "none", filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.55))" }}>
      <Definiciones />
      <style>{ESTILO}</style>
      {agujas(ARRIBA2, { semilla: 7, densidad: 10 })}
      {agujas(ARRIBA3, { semilla: 13, densidad: 8 })}
      {agujas(ARRIBA, { semilla: 11 })}
      <Luces puntos={ARRIBA.filter((_, i) => i % 2 === 0)} semilla={3} />
      <Bola x={66} y={68} r={14} hilo={22} />
      <Bola x={367} y={128} r={15} oro hilo={40} />
      <Lazo x={366} y={44} escala={0.9} />
    </svg>
  );
}

// Abajo: dos ramilletes, el de la izquierda con bola y piña.
const ABAJO_IZQ = curva([-10, 70], [40, 30], [150, 92], 40);
const ABAJO_DER = curva([240, 92], [340, 30], [400, 64], 40);
const ABAJO_IZQ2 = curva([-10, 85], [50, 50], [130, 98], 30);
const ABAJO_DER2 = curva([260, 98], [340, 50], [400, 80], 30);
export function GuirnaldaAbajo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 390 100" style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "auto", pointerEvents: "none", filter: "drop-shadow(0 -2px 6px rgba(0,0,0,0.5))" }}>
      <Definiciones />
      {agujas(ABAJO_IZQ, { semilla: 21 })}
      {agujas(ABAJO_DER, { semilla: 23 })}
      {agujas(ABAJO_IZQ2, { semilla: 25, densidad: 10 })}
      {agujas(ABAJO_DER2, { semilla: 27, densidad: 10 })}
      <Luces puntos={[...ABAJO_IZQ, ...ABAJO_DER].filter((_, i) => i % 3 === 0)} semilla={5} />
      <Bola x={18} y={62} r={15} />
      <Pina x={56} y={74} />
      <Bola x={330} y={66} r={14} />
    </svg>
  );
}

// El árbol, a la izquierda, medio cortado por el borde como en una foto.
function puntosArbol() {
  const r = azar(41);
  const pts = [];
  for (let i = 0; i < 520; i++) {
    const t = Math.sqrt(r()); // más agujas abajo, donde el árbol es ancho
    const y = 18 + t * 222;
    const ancho = t * 58;
    pts.push([60 + (r() - 0.5) * 2 * ancho, y]);
  }
  return pts;
}
const ARBOL = puntosArbol();
export function Arbol() {
  const r = azar(77);
  const adornos = ARBOL.filter((_, i) => i % 18 === 0).map(([x, y], i) => (
    <Bola key={i} x={x} y={y} r={3 + r() * 2.5} oro={i % 2 === 0} />
  ));
  return (
    <svg aria-hidden="true" viewBox="0 0 120 250" style={{ position: "absolute", top: 92, left: -28, width: 120, height: 250, pointerEvents: "none", opacity: 0.92, filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.6))" }}>
      <Definiciones />
      <polygon points="60,18 8,238 112,238" fill="#0B2112" />
      {agujas(ARBOL, { semilla: 43, densidad: 5, largo: [6, 12], grosor: 1.6 })}
      {adornos}
      <Luces puntos={ARBOL.filter((_, i) => i % 10 === 0)} semilla={9} />
      <path d="M60 2 L63 11 L72 12 L65 17 L67 26 L60 21 L53 26 L55 17 L48 12 L57 11 Z" fill={ORO_CLARO} style={{ filter: "drop-shadow(0 0 4px #FFD76A)" }} />
    </svg>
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

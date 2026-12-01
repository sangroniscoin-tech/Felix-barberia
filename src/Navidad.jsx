import React from "react";

/* ===================== NAVIDAD ===================== */

// La portada se viste de Navidad del 1 de diciembre al 6 de enero (Reyes),
// sola: se pone y se quita con la fecha del móvil de quien mira. Fuera de esas
// fechas la portada es exactamente la de siempre (#171).
//
// El diseño lo trajo Félix hecho, como imagen (su propia portada con adornos
// de Navidad), y la quiere tal cual: ni redibujada ni retocada (lo probamos y no
// le gustó). `public/navidad/portada.jpg` es su imagen recortada solo por arriba
// (la barra del móvil) y por abajo (donde empiezan los servicios). Debajo, los
// servicios son los de siempre sobre el fondo marrón oscuro de su imagen. Se
// sirve desde este sitio: nada de fuera, como promete el aviso de privacidad.

export function esNavidad(hoy = new Date()) {
  const m = hoy.getMonth(); // 0 = enero
  return m === 11 || (m === 0 && hoy.getDate() <= 6);
}

export const PORTADA_NAVIDAD = "/navidad/portada.jpg";

// Más ancha que esto la imagen se vería borrosa, y el menú y el WhatsApp de
// verdad dejan de coincidir con los dibujados: en pantallas anchas se centra.
export const PORTADA_NAVIDAD_ANCHO_MAX = 520;

// La imagen mide 842 × 845 px. Dónde está «Reservar ahora» dentro de ella, en
// tantos por ciento para que valga en cualquier ancho de móvil.
export const PORTADA_NAVIDAD_PROPORCION = "842 / 845";
export const BOTON_RESERVAR_NAVIDAD = {
  left: `${(214 / 842) * 100}%`,
  top: `${(640 / 845) * 100}%`,
  width: `${(414 / 842) * 100}%`,
  height: `${(96 / 845) * 100}%`,
};

// En la portada de Navidad, mientras está arriba del todo, el menú y el
// WhatsApp de verdad se vuelven transparentes: los dibujados en la imagen
// quedan justo debajo y se tocan igual. Al bajar, vuelven a verse.
export function useBotonesTransparentes(activo) {
  const [arriba, setArriba] = React.useState(true);
  React.useEffect(() => {
    if (!activo) return undefined;
    const mirar = () => setArriba(window.scrollY < 40 && window.innerWidth <= PORTADA_NAVIDAD_ANCHO_MAX);
    mirar();
    window.addEventListener("scroll", mirar, { passive: true });
    window.addEventListener("resize", mirar);
    return () => {
      window.removeEventListener("scroll", mirar);
      window.removeEventListener("resize", mirar);
    };
  }, [activo]);
  return activo && arriba;
}

// Copos de nieve finos sobre la foto de cada servicio (lo pidió Félix el
// 1 de diciembre, después de elegir su imagen de portada).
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
    <svg aria-hidden="true" viewBox="0 0 60 80" style={{ position: "absolute", top: 4, right: 4, width: 48, height: 64, pointerEvents: "none", filter: "drop-shadow(0 0 2px rgba(0,0,0,0.6))" }} fill="none" stroke="#F3E6CC" strokeWidth="1.1" strokeLinecap="round">
      {copo(36, 16, 1, 0.8)}
      {copo(18, 46, 0.6, 0.6)}
      {copo(44, 60, 0.45, 0.5)}
    </svg>
  );
}

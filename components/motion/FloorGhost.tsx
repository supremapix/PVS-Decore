/* Piso em perspectiva traçado ao fundo do texto de topo (24/12/2026). Decorativo. */
import React from 'react';

export default function FloorGhost() {
  const vx = 520, vy = -40;
  const fan = Array.from({ length: 11 }, (_, i) => 120 + i * 82);
  const rows = [70, 104, 146, 196, 254, 320];
  return (
    <svg className="pvs-ghost" viewBox="0 0 1000 340" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
      {fan.map((x, i) => (
        <path key={x} className={i % 3 ? 'g' : 'g l'} pathLength={1} d={`M${(vx + (x - vx) * 0.18).toFixed(1)} ${vy + 110} L${x} 340`} />
      ))}
      {rows.map((y, i) => (
        <path key={y} className="g s" pathLength={1} style={{ animationDelay: `${0.9 + i * 0.12}s` }} d={`M${(vx - (y + 40) * 1.55).toFixed(1)} ${y} H${(vx + (y + 40) * 1.55).toFixed(1)}`} />
      ))}
    </svg>
  );
}

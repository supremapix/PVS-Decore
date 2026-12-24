/* Piso em perspectiva traçado ao fundo do texto de topo (24/12/2026): réguas que
   correm até o horizonte, como num showroom. Decorativo. */
import React from 'react';

const VX = 300, VY = -200, TOP = 40, BOT = 300;
const rays = Array.from({ length: 19 }, (_, i) => -150 + i * 50);
const rows = [40, 60, 86, 118, 158, 208, 270];
const toTop = (x: number) => VX + (x - VX) * ((TOP - VY) / (BOT - VY));

export default function FloorGhost() {
  return (
    <svg className="pvs-ghost" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      {rays.map((x, i) => (
        <path key={x} className={i % 4 === 1 ? 'g l' : 'g'} pathLength={1} style={{ animationDelay: `${0.2 + i * 0.04}s` }} d={`M${toTop(x).toFixed(1)} ${TOP} L${x} ${BOT}`} />
      ))}
      {rows.map((y, i) => (
        <path key={y} className="g s" pathLength={1} style={{ animationDelay: `${0.9 + i * 0.1}s` }} d={`M-200 ${y} H800`} />
      ))}
    </svg>
  );
}

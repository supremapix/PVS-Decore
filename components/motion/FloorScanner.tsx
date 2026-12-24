/* Scanner da obra (24/12/2026): um cômodo em perspectiva que se monta com a rolagem.
   1) as paredes e as cotas são traçadas, 2) um nível a laser percorre o contrapiso,
   3) as réguas são assentadas fileira por fileira e o rodapé acende.
   Cada ponto acende junto com o passo correspondente da seção. Decorativo (aria-hidden). */
import React from 'react';

type Label = readonly [string, string, string];
const BL = [160, 118], BR = [440, 118], FR = [576, 292], FL = [24, 292];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const at = (t: number) => {
  // posição no piso: t=0 fundo, t=1 frente (perspectiva simples)
  const y = lerp(BL[1], FL[1], t);
  return { y, l: lerp(BL[0], FL[0], t), r: lerp(BR[0], FR[0], t) };
};
const N = 9;
const edges = Array.from({ length: N + 1 }, (_, i) => Math.pow(i / N, 1.18));
const joints = [[0.3, 0.72], [0.12, 0.55, 0.9], [0.4, 0.82], [0.22, 0.63], [0.08, 0.48, 0.88], [0.34, 0.76], [0.18, 0.58, 0.95], [0.44, 0.8], [0.27, 0.68]];
const rows = edges.slice(0, N).map((t0, i) => {
  const a = at(t0), b = at(edges[i + 1]);
  const cuts = [0, ...joints[i], 1];
  return cuts.slice(0, -1).map((c0, k) => {
    const c1 = cuts[k + 1];
    const g = 0.004;
    const p = [
      [lerp(a.l, a.r, c0 + g), a.y + 0.6], [lerp(a.l, a.r, c1 - g), a.y + 0.6],
      [lerp(b.l, b.r, c1 - g), b.y - 0.6], [lerp(b.l, b.r, c0 + g), b.y - 0.6],
    ];
    return { d: p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' '), tone: (i + k) % 3 };
  });
});
const scanLines = Array.from({ length: 6 }, (_, i) => at((i + 1) / 7));

export default function FloorScanner({ labels = ['Ambiente', 'Base', 'Serviço'] }: { labels?: Label }) {
  const pts = [
    { x: 92, y: 60, lx: 92 },
    { x: 300, y: 205, lx: 300 },
    { x: 510, y: 250, lx: 508 },
  ];
  return (
    <div className="pvs-scanner" aria-hidden="true">
      <svg viewBox="0 0 600 350" focusable="false">
        <defs>
          <linearGradient id="pvsWood0" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c99f73" /><stop offset=".5" stopColor="#d9b88f" /><stop offset="1" stopColor="#b98a5d" /></linearGradient>
          <linearGradient id="pvsWood1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9b6c45" /><stop offset=".55" stopColor="#b5875c" /><stop offset="1" stopColor="#8e623e" /></linearGradient>
          <linearGradient id="pvsWood2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dcc19c" /><stop offset=".5" stopColor="#e9d4b4" /><stop offset="1" stopColor="#cfae86" /></linearGradient>
          <linearGradient id="pvsBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5550" /><stop offset="1" stopColor="#6c7570" /></linearGradient>
          <linearGradient id="pvsLaser" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="580" y2="0"><stop offset="0" stopColor="#ff8a4c" stopOpacity="0" /><stop offset=".5" stopColor="#ffd2ae" /><stop offset="1" stopColor="#ff8a4c" stopOpacity="0" /></linearGradient>
        </defs>
        <g className="sc-grid">
          {Array.from({ length: 12 }, (_, i) => <path key={'v' + i} d={`M${24 + i * 50} 14 V300`} />)}
          {Array.from({ length: 6 }, (_, i) => <path key={'h' + i} d={`M14 ${20 + i * 56} H586`} />)}
        </g>
        <polygon className="sc-slab" points={`${BL} ${BR} ${FR} ${FL}`} fill="url(#pvsBase)" />
        <g className="sc-check">
          {scanLines.map((s, i) => (
            <g key={i}>
              {[0.2, 0.5, 0.8].map((c) => <circle key={c} cx={lerp(s.l, s.r, c)} cy={s.y} r="2.6" />)}
            </g>
          ))}
        </g>
        <g className="sc-floor">
          {rows.map((row, i) => (
            <g className="sc-r" key={i} data-i={i}>
              {row.map((pl, k) => <polygon key={k} points={pl.d} fill={`url(#pvsWood${pl.tone})`} />)}
            </g>
          ))}
        </g>
        <g className="sc-room">
          <path className="g" pathLength={1} d={`M${BL[0]} 26 H${BR[0]} V${BR[1]} H${BL[0]} Z`} />
          <path className="g" pathLength={1} d={`M${BL[0]} 26 L40 4 M${BR[0]} 26 L560 4`} />
          <path className="l" pathLength={1} d={`M${BL} L${FL} M${BR} L${FR}`} />
          <path className="g" pathLength={1} d={`M${FL[0]} 306 H${FR[0]} M${FL[0]} 300 V312 M${FR[0]} 300 V312`} />
          <path className="g" pathLength={1} d={`M${BR[0] + 14} 26 V${BR[1]} M${BR[0] + 10} 26 H${BR[0] + 18} M${BR[0] + 10} ${BR[1]} H${BR[0] + 18}`} />
          <path className="g" pathLength={1} d="M262 118 V58 H338 V118" />
        </g>
        <path className="sc-rodape" d={`M${BL[0]} ${BR[1] - 3} H${BR[0]}`} />
        <g className="sc-laser">
          <line x1="0" y1="0" x2="600" y2="0" stroke="url(#pvsLaser)" />
          <circle cx="300" cy="0" r="4" />
        </g>
        {pts.map((p, i) => (
          <g className="sc-pt" data-n={i + 1} key={i}>
            <path d={`M${p.x} ${p.y} V318`} />
            <circle cx={p.x} cy={p.y} r="6" />
            <text x={p.lx} y="340" textAnchor="middle">{labels[i]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Réguas de piso que se soltam e revelam a foto quando ela entra na tela (24/12/2026).
   Fileiras com emendas desencontradas, como um piso clicado de verdade. Só decoração
   (aria-hidden). Sem JS ou com "reduzir movimento" o CSS esconde tudo e a foto aparece normal. */
import React, { useEffect, useRef, type CSSProperties } from 'react';

const ROWS: number[][] = [
  [38, 62],
  [22, 45, 33],
  [55, 45],
  [30, 40, 30],
  [47, 53],
];

export default function Planks() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.open = '';
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          timer = window.setTimeout(() => (el.dataset.open = ''), 80);
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);
  return (
    <>
      <span ref={ref} className="pvs-planks" aria-hidden="true">
        {ROWS.map((row, r) => (
          <span className="pvs-row" key={r}>
            {row.map((w, i) => (
              <span
                key={i}
                className={'pvs-plank t' + ((r + i) % 3)}
                style={{ '--w': w, '--d': r * 70 + i * 55, '--x': (r + i) % 2 ? 1 : -1 } as CSSProperties}
              />
            ))}
          </span>
        ))}
      </span>
      <span className="pvs-sweep" aria-hidden="true" />
    </>
  );
}

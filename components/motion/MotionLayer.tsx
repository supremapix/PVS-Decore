/* MOTION AO ROLAR (24/12/2026), no estilo do RVM Persianas e da Engtrax, adaptado a pisos:
   régua de luz cobre que mostra a rolagem, títulos revelados com um traço de rodapé,
   réguas de piso que se soltam das fotos (Planks.tsx), scanner da obra ligado aos passos
   (FloorScanner.tsx), piso em perspectiva no topo, luz de vitrine e inclinação 3D nas fotos.
   Um laço de rolagem (requestAnimationFrame), sem bibliotecas. Não altera textos;
   sem JS ou com "reduzir movimento", tudo aparece parado. */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './pvs-motion.css';

export default function MotionLayer() {
  const { pathname } = useLocation();

  useEffect(() => {
    const d = document;
    const root = d.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('mo');
      return;
    }
    const main = d.getElementById('conteudo');
    if (!main) return;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    root.classList.add('mo');

    let laser = d.querySelector<HTMLDivElement>('.pvs-laser');
    if (!laser) {
      laser = d.createElement('div');
      laser.className = 'pvs-laser';
      laser.setAttribute('aria-hidden', 'true');
      laser.innerHTML = '<span></span>';
      d.body.append(laser);
    }

    let vh = innerHeight;
    const cleanups: Array<() => void> = [];
    const timers: number[] = [];
    const isShown = (el: HTMLElement) => el.getClientRects().length > 0;

    /* títulos: o que já está na tela fica como está; o resto entra uma vez */
    const pendingHeads = new Set<HTMLElement>();
    const seen = new WeakSet<Element>();
    const collectHeads = () => {
      main.querySelectorAll<HTMLElement>('h2').forEach((h) => {
        if (seen.has(h)) return;
        seen.add(h);
        if (h.closest('dialog, [role=dialog], .sr-only, .feature-modal') || h.classList.contains('sr-only') || !isShown(h)) return;
        const r = h.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) return;
        if (getComputedStyle(h).textAlign === 'center') h.dataset.pvc = '';
        if (h.closest('.bg-brand-dark, .site-footer, .locality-quote')) h.dataset.pvd = '';
        h.dataset.pv = '';
        pendingHeads.add(h);
      });
    };
    collectHeads();
    const revealVisible = () => {
      pendingHeads.forEach((el) => {
        if (!el.isConnected) return void pendingHeads.delete(el);
        if (isShown(el) && el.getBoundingClientRect().top < vh * 0.88) {
          el.dataset.pv = 'on';
          pendingHeads.delete(el);
        }
      });
    };

    /* elementos acompanhados durante a rolagem */
    const visible = new Set<Element>();
    const track = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        request();
      },
      { rootMargin: '15% 0px 15% 0px' },
    );
    cleanups.push(() => track.disconnect());
    type Scan = { rows: SVGGElement[]; pts: SVGGElement[]; steps: HTMLElement | null; laser: SVGGElement | null };
    const scanData = new Map<HTMLElement, Scan>();
    const watched = new WeakSet<Element>();
    const watch = () => {
      main.querySelectorAll<HTMLElement>('.pvs-scanner, .pvs-ghost, .pvs-art').forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        track.observe(el);
        if (el.classList.contains('pvs-scanner')) {
          const section = el.closest('section');
          scanData.set(el, {
            rows: [...el.querySelectorAll<SVGGElement>('.sc-r')],
            pts: [...el.querySelectorAll<SVGGElement>('.sc-pt')],
            steps: section ? section.querySelector<HTMLElement>('.pvs-steps') : null,
            laser: el.querySelector<SVGGElement>('.sc-laser'),
          });
        }
      });
    };
    watch();

    let ticking = false;
    const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const prog = (el: Element, a: number, b: number) => {
      const r = el.getBoundingClientRect();
      return clamp((vh * a - r.top) / (r.height + vh * (a - b)));
    };
    function frame() {
      ticking = false;
      const y = scrollY;
      const max = root.scrollHeight - vh;
      laser!.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0');
      if (pendingHeads.size) revealVisible();
      visible.forEach((el) => {
        const h = el as HTMLElement;
        if (h.classList.contains('pvs-scanner')) {
          const p = prog(h, 1, 0.8);
          const draw = clamp(p / 0.3);
          const base = clamp((p - 0.26) / 0.3);
          const lay = clamp((p - 0.55) / 0.4);
          h.style.setProperty('--draw', draw.toFixed(3));
          h.style.setProperty('--base', base.toFixed(3));
          h.style.setProperty('--lay', lay.toFixed(3));
          const data = scanData.get(h);
          if (!data) return;
          if (data.laser) {
            const t = Math.pow(base, 1.18);
            const ly = 118 + (292 - 118) * t;
            data.laser.setAttribute('transform', `translate(0 ${ly.toFixed(1)})`);
            data.laser.style.opacity = base > 0.01 && base < 0.99 ? '1' : '0';
          }
          const n = data.rows.length;
          data.rows.forEach((r, i) => r.classList.toggle('on', lay * n > i + 0.15 || p >= 0.999));
          h.classList.toggle('done', lay >= 0.999);
          const lit = (draw >= 0.85 ? 1 : 0) + (base >= 0.85 ? 1 : 0) + (lay >= 0.9 ? 1 : 0);
          data.pts.forEach((pt, i) => pt.classList.toggle('lit', lit > i));
          if (data.steps) data.steps.dataset.lit = String(lit);
        } else if (h.classList.contains('pvs-ghost')) {
          h.style.setProperty('--gy', (y * 0.08).toFixed(1));
        } else if (h.classList.contains('pvs-art') && !fine) {
          const r = h.getBoundingClientRect();
          const c = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2)));
          h.style.setProperty('--rx', (c * 3).toFixed(2));
        }
      });
    }
    function request() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    }
    const onResize = () => {
      vh = innerHeight;
      request();
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', onResize);
    timers.push(window.setTimeout(request, 60), window.setTimeout(request, 700));

    /* conteúdo que entra depois (abas, filtros, galerias): acompanha também */
    let moTimer = 0;
    const mo = new MutationObserver(() => {
      clearTimeout(moTimer);
      moTimer = window.setTimeout(() => {
        collectHeads();
        watch();
        bindCards();
        request();
      }, 120);
    });
    mo.observe(main, { childList: true, subtree: true });
    cleanups.push(() => {
      mo.disconnect();
      clearTimeout(moTimer);
      removeEventListener('scroll', request);
      removeEventListener('resize', onResize);
      timers.forEach((t) => clearTimeout(t));
    });

    /* mouse: luz de vitrine e inclinação 3D nas fotos */
    const bound = new WeakSet<Element>();
    function bindCards() {
      if (!fine) return;
      main!.querySelectorAll<HTMLElement>('.pvs-art').forEach((art) => {
        if (bound.has(art)) return;
        bound.add(art);
        const move = (e: PointerEvent) => {
          const r = art.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const yy = (e.clientY - r.top) / r.height;
          art.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
          art.style.setProperty('--gy', `${(yy * 100).toFixed(1)}%`);
          art.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2));
          art.style.setProperty('--rx', ((0.5 - yy) * 5).toFixed(2));
        };
        const leave = () => {
          art.style.setProperty('--ry', '0');
          art.style.setProperty('--rx', '0');
        };
        art.addEventListener('pointermove', move, { passive: true });
        art.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          art.removeEventListener('pointermove', move);
          art.removeEventListener('pointerleave', leave);
        });
      });
    }
    bindCards();

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}

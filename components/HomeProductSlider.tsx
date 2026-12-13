import React, {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import './HomeProductSlider.css';

const duration = 6500;
const slides = [
  {file:'piso-amadeirado-espinha-peixe-jantar', name:'Piso em espinha de peixe', alt:'Sala de jantar luminosa com piso amadeirado assentado em espinha de peixe'},
  {file:'piso-laminado-carvalho-sala', name:'Laminado carvalho', alt:'Piso laminado em tom de carvalho em uma sala com sofá claro'},
  {file:'piso-vinilico-claro-quarto', name:'Vinílico claro', alt:'Piso vinílico em tom claro em um quarto com luz natural'},
  {file:'piso-spc-pedra-cozinha', name:'SPC efeito pedra', alt:'Cozinha com piso SPC de aparência pétrea e armários verdes'},
  {file:'rodape-branco-acabamento-canto', name:'Rodapé e acabamento', alt:'Detalhe de rodapé branco no encontro entre parede e piso amadeirado'},
] as const;

export default function HomeProductSlider() {
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(media.matches);
    const syncPage = () => setPageVisible(!document.hidden);
    syncMotion();
    syncPage();
    media.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncPage);
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold:0.25})
      : null;
    if (observer && root.current) observer.observe(root.current);
    else setVisible(true);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncPage);
    };
  }, []);

  const running = auto && visible && pageVisible && !reducedMotion && !hovered && !focused;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), duration);
    return () => window.clearTimeout(id);
  }, [active, running]);

  const choose = (index: number) => {
    setAuto(false);
    setActive((index + slides.length) % slides.length);
  };

  return (
    <div ref={root} className="pvs-product-slider" role="region" aria-roledescription="carrossel" aria-label="Inspirações de pisos e acabamentos"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="pvs-product-slider__stage" aria-live="off"
        onTouchStart={(event) => {
          const start = event.touches[0];
          touch.current = event.touches.length === 1 && start ? {x:start.clientX,y:start.clientY} : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={(event) => {
          const start = touch.current;
          touch.current = null;
          const end = event.changedTouches[0];
          if (!start || !end) return;
          const dx = end.clientX - start.x;
          const dy = end.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) choose(active + (dx < 0 ? 1 : -1));
        }}>
        {slides.map(({file, name, alt}, index) => (
          <figure key={file} className="pvs-product-slider__slide" data-current={index === active} data-slide={index + 1} aria-hidden={index !== active} aria-label={name}>
            <img src={'/imagens/' + file + '.webp'}
              srcSet={'/imagens/' + file + '-800.webp 800w, /imagens/' + file + '.webp 1536w'}
              sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1240px) calc(100vw - 40px), 1200px"
              width="1536" height="1024" alt={alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
          </figure>
        ))}
      </div>
      <div className="pvs-product-slider__rail">
        <p className="pvs-product-slider__caption">Ambientes ilustrativos. Consulte as amostras disponíveis.</p>
        <div className="pvs-product-slider__controls" role="group" aria-label="Controles do carrossel">
          {slides.map(({name}, index) => (
            <button type="button" key={name} aria-label={'Ver ' + name} aria-current={index === active ? 'true' : undefined}
              className="pvs-product-slider__bar" onClick={() => choose(index)}>
              <span aria-hidden="true">{index === active && <i key={running ? 'running' : 'still'} data-running={running}/>}</span>
            </button>
          ))}
          {!reducedMotion && (
            <button type="button" className="pvs-product-slider__toggle" aria-label={auto ? 'Pausar carrossel' : 'Reproduzir carrossel'} onClick={() => setAuto((value) => !value)}>
              {auto ? <Pause size={16} aria-hidden="true"/> : <Play size={16} aria-hidden="true"/>}
            </button>
          )}
        </div>
        <span className="sr-only" aria-live={running ? 'off' : 'polite'}>{slides[active].name}, imagem {active + 1} de {slides.length}</span>
      </div>
    </div>
  );
}

import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { ILLUSTRATIONS } from '../data/illustrations';
import './FeatureHero.css';
import FloorGhost from './motion/FloorGhost';

export type FeatureImage = { src: string; alt: string; title: string; note: string; small?: string; wide?: number; contain?: boolean };
export type FeatureLink = readonly [href: string, label: string];
const standardLinks: FeatureLink[] = [
  ['/product/piso-laminado','Piso laminado'], ['/product/piso-vinilico','Piso vinílico e SPC'],
  ['/product/rodape-poliestireno','Rodapés'], ['/nossos-produtos','Linhas e acabamentos'],
  ['/service/instalacao-residencial','Instalação residencial'], ['/guia-de-pisos','Guia de escolha'],
  ['/loja-showroom-sao-jose-dos-pinhais','Visitar a loja'], ['/contato','Falar com a PVS']
];
type IllustrationKey = keyof typeof ILLUSTRATIONS;
const names: Record<IllustrationKey,string> = {
  laminado:'Laminado tom de carvalho', vinilico:'Vinílico claro', spc:'SPC com efeito mineral',
  rodape:'Rodapé e encontro com a parede', residencial:'Preparação da instalação residencial',
  comercial:'Piso em ambiente comercial', manutencao:'Limpeza e cuidados com o piso',
  amostras:'Amostras de pisos e texturas', medicao:'Medição e avaliação do contrapiso', hero:'Piso em espinha de peixe'
};
const notes: Record<IllustrationKey,string> = {
  laminado:'Compare o desenho da régua e a indicação de uso da linha antes de comprar.',
  vinilico:'Confirme a indicação da linha e o tipo de instalação para o ambiente.',
  spc:'Observe o efeito mineral e confira as especificações do sistema clicado.',
  rodape:'Compare altura e acabamento com o encontro da parede, do piso e das portas.',
  residencial:'A base, os materiais complementares e o método dependem da ficha e da avaliação do imóvel.',
  comercial:'Descreva o tráfego, o uso de rodízios e a rotina de limpeza antes de definir o piso.',
  manutencao:'Confira no manual da linha o método de limpeza e os produtos permitidos.',
  amostras:'Compare textura e cor à luz do seu ambiente. Consulte a disponibilidade das amostras.',
  medicao:'Medidas, desníveis e umidade são pontos a verificar antes de definir o orçamento.',
  hero:'A composição das réguas muda com a linha e com o método de instalação.'
};
export function illustration(name: IllustrationKey): FeatureImage {
  const a=ILLUSTRATIONS[name]; return {...a, title:names[name], small:a.src.replace('.webp','-800.webp'),wide:1536,note:'Imagem ilustrativa, não representa obra da PVS. '+notes[name]};
}
export function reference(src:string,title:string,alt:string,note:string,small?:string,wide?:number):FeatureImage{
  return {src,title,alt,note,small,wide,contain:src.endsWith('.svg')};
}
export function gallery(...items:(FeatureImage|IllustrationKey)[]):FeatureImage[]{
  return items.map(item=>typeof item==='string'?illustration(item):item);
}

function Action({href,label}:{href:string;label:string}){
  return href.startsWith('/') ? <Link to={href}>{label}</Link> : <a href={href}>{label}</a>;
}

export default function FeatureHero({images,children,links=[],label='Galeria de pisos e serviços'}:{
  images:FeatureImage[]; children:React.ReactNode; links?:readonly FeatureLink[]; label?:string;
}){
  const entries=images.filter((item,i)=>images.findIndex(other=>other.src===item.src)===i);
  const actions=[...links,...standardLinks.filter(([href])=>!links.some(([url])=>url===href))];
  const count=entries.length, [active,setActive]=useState(0), [play,setPlay]=useState(true), [ticker,setTicker]=useState(true),
    [motion,setMotion]=useState(false), [near,setNear]=useState(false), [pageVisible,setPageVisible]=useState(true),
    [inside,setInside]=useState(false), [railInside,setRailInside]=useState(false), [open,setOpen]=useState(false);
  const img=entries[active] || entries[0], stage=useRef<HTMLElement>(null), modal=useRef<HTMLDialogElement>(null);
  const show=useRef<HTMLButtonElement>(null), rail=useRef<HTMLDivElement>(null), strip=useRef<HTMLElement>(null);
  const touch=useRef<{x:number;y:number}|null>(null), blockClick=useRef(false);
  const id=useId();
  const select=(i:number)=>count>1&&setActive((i+count)%count);
  const move=(value:number)=>{ setPlay(false);select(active+value); };
  const onKey=(e:React.KeyboardEvent)=>{if(e.altKey||e.ctrlKey||count<2)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}};
  useEffect(()=>{
    const mq=matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>setMotion(!mq.matches), syncVis=()=>setPageVisible(!document.hidden);
    sync();syncVis();mq.addEventListener('change',sync);document.addEventListener('visibilitychange',syncVis);
    const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(([evt])=>setNear(evt.isIntersecting),{threshold:.18}):null;
    if(observer&&stage.current)observer.observe(stage.current);else setNear(true);
    return()=>{observer?.disconnect();mq.removeEventListener('change',sync);document.removeEventListener('visibilitychange',syncVis)};
  },[]);
  useEffect(()=>{
    if(count<2||!motion||!near||!pageVisible||!play||inside||open)return;
    const id=window.setTimeout(()=>setActive((i)=>(i+1)%count),7000);
    return()=>clearTimeout(id);
  },[count,motion,near,pageVisible,play,inside,open,active]);
  useEffect(()=>{
    const target=rail.current;
    if(!motion||!pageVisible||!target||!ticker||railInside||open)return;
    let request=0, last=0, pos=target.scrollLeft, atEnd=0, visible=false;
    const io=typeof IntersectionObserver==='function'?new IntersectionObserver(([evt])=>{visible=evt.isIntersecting;last=0;}):null;
    if(io&&strip.current)io.observe(strip.current);else visible=true;
    const tick=(now:number)=>{
      const end=target.scrollWidth-target.clientWidth;
      if(visible&&last&&end>3){
        if(pos>=end-.5){if(!atEnd)atEnd=now;if(now-atEnd>1400){pos=0;atEnd=0;}}
        else pos=Math.min(end,pos+Math.min(now-last,40)*.024);
        target.scrollLeft=pos;
      }
      last=now;request=requestAnimationFrame(tick);
    };
    request=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(request);io?.disconnect()};
  },[motion,pageVisible,ticker,railInside,open,actions.length]);
  const stepRail=(n:number)=>{
    setTicker(false);
    rail.current?.scrollBy({left:250*n,behavior:motion?'smooth':'auto'});
  };
  function openImage(){
    if(blockClick.current){blockClick.current=false;return;}
    if(modal.current&&!modal.current.open){
      modal.current.showModal();setOpen(true);
    }
  }
  const arrows=<><button type="button" onClick={()=>move(-1)} aria-label="Imagem anterior"><ChevronLeft aria-hidden size={21}/></button><button type="button" onClick={()=>move(1)} aria-label="Próxima imagem"><ChevronRight aria-hidden size={21}/></button></>;
  return <section className="feature-hero" data-pvs-hero>
    {img&&<figure ref={stage} className="feature-stage" aria-label={label} onKeyDown={onKey}
      onMouseEnter={()=>setInside(true)} onMouseLeave={()=>setInside(false)}
      onFocusCapture={()=>setInside(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setInside(false)}}>
      <button ref={show} type="button" className="feature-photo" aria-haspopup="dialog" aria-controls={id} aria-label={'Ampliar imagem: '+img.title} onClick={openImage}
        onTouchStart={e=>{const p=e.touches[0];if(p)touch.current={x:p.clientX,y:p.clientY};blockClick.current=false;}}
        onTouchEnd={e=>{const start=touch.current,end=e.changedTouches[0];touch.current=null;if(!start||!end)return;const dx=end.clientX-start.x;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(end.clientY-start.y)*1.4&&count>1){blockClick.current=true;move(dx<0?1:-1);window.setTimeout(()=>{blockClick.current=false},400);}}}>
        <img key={img.src} src={img.src} srcSet={img.small&&img.wide ? img.small+' 800w, '+img.src+' '+img.wide+'w':undefined}
          sizes="(max-width: 720px) 100vw, 1240px" width={1600} height={900} className={img.contain?'feature-contains':''}
          alt={img.alt} decoding="async" loading={active===0?'eager':undefined} fetchPriority={active===0?'high':undefined}/>
      </button>
      <figcaption className="feature-stage-bar">
        <span className="feature-image-name"><strong>{img.title}</strong><span aria-live={play&&motion?'off':'polite'}>{count>1?' · '+(active+1)+' de '+count:''}</span></span>
        <div className="feature-controls">{count>1&&arrows}{count>1&&motion&&<button type="button" aria-label={play?'Pausar imagens':'Reproduzir imagens'} onClick={()=>setPlay(v=>!v)}>{play?<Pause aria-hidden size={18}/>:<Play aria-hidden size={18}/>}</button>}
          <button type="button" onClick={openImage} aria-label={'Ver imagem inteira: '+img.title}><Expand aria-hidden size={19}/></button>
        </div>
      </figcaption>
    </figure>}
    <div className="feature-band"><FloorGhost/>
      <div className="feature-copy">{children}</div>
      <nav aria-label="Atalhos de pisos e serviços" ref={strip} className="feature-strip"
        onMouseEnter={()=>setRailInside(true)} onMouseLeave={()=>setRailInside(false)}
        onFocusCapture={()=>setRailInside(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setRailInside(false)}}>
        <div className="feature-strip-tools"><span>Explore nesta página e no catálogo</span><div className="feature-controls">
          <button type="button" onClick={()=>stepRail(-1)} aria-label="Atalhos anteriores"><ChevronLeft aria-hidden size={19}/></button>
          <button type="button" onClick={()=>stepRail(1)} aria-label="Próximos atalhos"><ChevronRight aria-hidden size={19}/></button>
          {motion&&<button type="button" aria-label={ticker?'Pausar letreiro':'Reproduzir letreiro'} onClick={()=>setTicker(v=>!v)}>{ticker?<Pause aria-hidden size={18}/>:<Play aria-hidden size={18}/>}</button>}
        </div></div>
        <div className="feature-strip-rail" ref={rail} onPointerDown={()=>setTicker(false)} onWheel={()=>setTicker(false)}>
          {actions.map(([href,label])=><Action href={href} label={label} key={href+'-'+label}/>)}
        </div>
      </nav>
    </div>
    {img&&<dialog ref={modal} id={id} className="feature-modal" aria-labelledby={id+'-title'} onKeyDown={onKey} onClose={()=>{setOpen(false);show.current?.focus({preventScroll:true});}} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close();}}>
      <div className="feature-modal-body">
        <div className="feature-modal-head"><h2 id={id+'-title'}>{img.title}</h2><button type="button" className="feature-close" onClick={()=>modal.current?.close()} aria-label="Fechar imagem" autoFocus><X aria-hidden size={24}/></button></div>
        {open&&<img src={img.src} alt={img.alt} decoding="async"/>}
        <p>{img.note}</p>{count>1&&<div className="feature-controls"><span aria-live="polite">Imagem {active+1} de {count}</span>{arrows}</div>}
      </div>
    </dialog>}
  </section>;
}

import React from 'react';
import FeatureHero,{gallery,reference,type FeatureImage,type FeatureLink} from './FeatureHero';
import Illustration from './Illustration';
import type { ILLUSTRATIONS } from '../data/illustrations';

type Props={label:string;title:string;children?:React.ReactNode;media:React.ReactNode;images?:FeatureImage[];links?:readonly FeatureLink[]};
function readMedia(media:React.ReactNode,title:string):FeatureImage[]{
  if(!React.isValidElement(media))return [];
  if(media.type===Illustration){
    const name=(media.props as {name:keyof typeof ILLUSTRATIONS}).name;
    return gallery(name);
  }
  const parts=React.Children.toArray((media.props as {children?:React.ReactNode}).children);
  const image=parts.find(el=>React.isValidElement(el)&&el.type==='img');
  const caption=parts.find(el=>React.isValidElement(el)&&el.type==='figcaption');
  if(!React.isValidElement(image))return [];
  const p=image.props as {src:string;alt:string};
  const c=React.isValidElement(caption)?(caption.props as {children?:React.ReactNode}).children:null;
  return [reference(p.src,title,p.alt,typeof c==='string'?c:'Imagem de referência do conteúdo desta página.')];
}
export default function PvsHero({label,title,children,media,images,links}:Props){
  return <FeatureHero images={images??readMedia(media,title)} links={links} label={'Galeria de '+title}>
    <div><p className="eyebrow">{label}</p><h1 className="editorial-title">{title}</h1>{children}</div>
  </FeatureHero>;
}

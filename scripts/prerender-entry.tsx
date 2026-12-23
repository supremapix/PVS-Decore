import {PVS_ATENDIMENTO_PATH} from '../data/atendimento';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom/server';
import {HelmetProvider} from 'react-helmet-async';
import {SiteContent} from '../App';
import {PVS_BLOG_PATH,PVS_FIRST_POST,PVS_SECOND_POST,PVS_THIRD_POST,PVS_FOURTH_POST,PVS_FIFTH_POST,PVS_SIXTH_POST,PVS_SEVENTH_POST,PVS_EIGHTH_POST,PVS_NINTH_POST,PVS_TENTH_POST,PVS_ELEVENTH_POST} from '../pages/BlogPage';
import {PVS_HISTORY_PATH,PVS_LAMINATE_HISTORY_PATH,PVS_VINYL_HISTORY_PATH,PVS_BASEBOARD_HISTORY_PATH} from '../pages/FloorHistory';
import {LOCATIONS,PAGE_CONTENT} from '../constants';

export const routes = ['/', '/loja-showroom-sao-jose-dos-pinhais', '/areas-atendidas', '/guia-de-pisos', PVS_ATENDIMENTO_PATH, PVS_BLOG_PATH, PVS_FIRST_POST, PVS_SECOND_POST, PVS_THIRD_POST, PVS_FOURTH_POST, PVS_FIFTH_POST, PVS_SIXTH_POST, PVS_SEVENTH_POST, PVS_EIGHTH_POST, PVS_NINTH_POST, PVS_TENTH_POST, PVS_ELEVENTH_POST, PVS_HISTORY_PATH, PVS_LAMINATE_HISTORY_PATH, PVS_VINYL_HISTORY_PATH, PVS_BASEBOARD_HISTORY_PATH, '/nossos-produtos', '/faq', '/contato', '/mapa-do-site', '/piso-laminado-direto-da-fabrica-sao-jose-dos-pinhais', ...Object.entries(PAGE_CONTENT).map(([slug,page])=>`/${page.type}/${slug}`), ...LOCATIONS.map(place=>`/${place.type}/${place.slug}`)];
export function render(path:string){
  const context:any={};
  const html=renderToString(<HelmetProvider context={context}><StaticRouter location={path}><SiteContent/></StaticRouter></HelmetProvider>);
  const helmet=context.helmet;
  return {html,head:[helmet.title,helmet.meta,helmet.link,helmet.script].map(item=>item.toString()).join('\n')};
}



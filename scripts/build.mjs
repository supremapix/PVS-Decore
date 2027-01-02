import {build} from 'vite';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';

// Use existing Vite/React dependencies to publish crawlable HTML for current URLs.
await build();
await build({ssr:{noExternal:['react-helmet-async']},build:{ssr:'scripts/prerender-entry.tsx',outDir:'dist-ssr',rollupOptions:{output:{entryFileNames:'prerender-entry.mjs'}}}});
const {routes,render}=await import(pathToFileURL(resolve('dist-ssr/prerender-entry.mjs')).href);
const template=await readFile('dist/index.html','utf8');
const indexed=[];
for(const route of [...new Set(routes),'/404']){
  const {html,head}=render(route);
  if(!head.includes('<title')||!head.includes('rel="canonical"')||!html.includes('<h1'))throw new Error('Missing page content: '+route);
  const file=resolve('dist',route==='/'?'index.html':route.slice(1)+'.html');
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,template.replace('</head>',head+'\n</head>').replace('<div id="root"></div>',()=>'<div id="root">'+html+'</div>'));
  if(route!=='/404'&&!head.includes('noindex')){
    const images=[...html.matchAll(/<img\b[^>]*\bsrc="([^"?]+)"/g)].map(match=>match[1]).filter(src=>src.startsWith('/imagens/'));
    indexed.push({route,images:[...new Set(images)]});
  }
}
const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const origin='https://www.pvsdecore.com.br';
const LASTMOD={'/':'2026-12-05','/blog':'2026-12-23','/blog/piso-laminado-ou-vinilico-qual-escolher':'2026-12-15','/product/piso-laminado':'2026-12-06','/product/piso-vinilico':'2026-12-06','/product/eucafloor-prime-click':'2026-12-06','/cidade/so-jos-dos-pinhais':'2026-12-07','/cidade/pinhais':'2026-12-07','/bairro/batel':'2026-12-08','/bairro/centro':'2026-12-08','/bairro/cabral':'2026-12-08','/blog/piso-laminado-em-apartamento-condominio-barulho':'2026-12-15','/guia-de-pisos':'2026-12-11','/blog/piso-vinilico-na-cozinha':'2026-12-15','/faq':'2026-12-11','/blog/quanto-custa-trocar-piso-em-curitiba':'2026-12-15','/nossos-produtos':'2026-12-12','/bairro/pinheirinho':'2026-12-13','/bairro/boqueiro':'2026-12-13','/bairro/capo-raso':'2026-12-13','/blog/piso-para-quem-tem-pet':'2026-12-14','/bairro/xaxim':'2026-12-15','/bairro/novo-mundo':'2026-12-15','/bairro/fanny':'2026-12-15','/blog/piso-para-home-office':'2026-12-16','/bairro/lindia':'2026-12-17','/bairro/hauer':'2026-12-17','/bairro/uberaba':'2026-12-17','/blog/piso-para-quarto-infantil-e-bebe':'2026-12-18','/bairro/guara':'2026-12-19','/bairro/parolin':'2026-12-19','/bairro/vila-izabel':'2026-12-19','/blog/piso-para-area-de-servico-e-lavanderia':'2026-12-20','/blog/piso-para-corredor-e-hall-de-entrada':'2026-12-21','/bairro/porto':'2026-12-22','/bairro/gua-verde':'2026-12-22','/bairro/seminrio':'2026-12-22','/blog/piso-para-escada-interna':'2026-12-23','/bairro/juvev':'2026-12-24','/bairro/bigorrilho':'2026-12-24','/bairro/alto-da-xv':'2026-12-24','/bairro/ah':'2026-12-25','/bairro/bacacheri':'2026-12-25','/bairro/cajuru':'2026-12-25','/bairro/cristo-rei':'2026-12-26','/bairro/jardim-das-amricas':'2026-12-26','/bairro/alto-da-glria':'2026-12-26','/bairro/hugo-lange':'2026-12-27','/bairro/bom-retiro':'2026-12-27','/bairro/centro-cvico':'2026-12-27','/bairro/atuba':'2026-12-28','/bairro/augusta':'2026-12-28','/bairro/bairro-alto':'2026-12-28','/bairro/barreirinha':'2026-12-29','/bairro/boa-vista':'2026-12-29','/bairro/butiatuvinha':'2026-12-29','/bairro/cachoeira':'2026-12-30','/bairro/campina-do-siqueira':'2026-12-30','/bairro/campo-comprido':'2026-12-30','/bairro/campo-de-santana':'2026-12-31','/bairro/capo-da-imbuia':'2026-12-31','/bairro/cascatinha':'2026-12-31','/bairro/cidade-industrial-de-curitiba':'2027-01-01','/bairro/caximba':'2027-01-01','/bairro/fazendinha':'2027-01-01','/bairro/alto-boqueiro':'2027-01-02','/bairro/caiu':'2027-01-02','/bairro/centro-histrico':'2027-01-02'};
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+indexed.map(({route,images})=>'<url><loc>'+origin+escape(route)+'</loc>'+(LASTMOD[route]?'<lastmod>'+LASTMOD[route]+'</lastmod>':'')+images.map(src=>'<image:image><image:loc>'+origin+escape(src)+'</image:loc></image:image>').join('')+'</url>').join('\n')+'</urlset>');

// RealFavicon: gera favicon-96x96.png (96x96) a partir do icone oficial apple-touch-icon.png
{
  const {inflateSync,deflateSync}=await import('node:zlib');
  const src=await readFile('public/apple-touch-icon.png');
  let off=8,idat=[];let W=0,H=0,depth=0,ctype=0;
  while(off<src.length){const len=src.readUInt32BE(off);const type=src.toString('ascii',off+4,off+8);const data=src.subarray(off+8,off+8+len);
    if(type==='IHDR'){W=data.readUInt32BE(0);H=data.readUInt32BE(4);depth=data[8];ctype=data[9];}
    if(type==='IDAT')idat.push(data);off+=12+len;}
  if(depth!==8||(ctype!==6&&ctype!==2))throw new Error('apple-touch-icon PNG inesperado: '+depth+'/'+ctype);
  const ch=ctype===6?4:3,raw=inflateSync(Buffer.concat(idat)),stride=W*ch;
  const px=Buffer.alloc(H*stride);let prev=Buffer.alloc(stride);
  for(let y=0;y<H;y++){const f=raw[y*(stride+1)],line=raw.subarray(y*(stride+1)+1,(y+1)*(stride+1)),out=px.subarray(y*stride,(y+1)*stride);
    for(let i=0;i<stride;i++){const a=i>=ch?out[i-ch]:0,bb=prev[i],c=i>=ch?prev[i-ch]:0;let v=line[i];
      if(f===1)v+=a;else if(f===2)v+=bb;else if(f===3)v+=Math.floor((a+bb)/2);
      else if(f===4){const p=a+bb-c,pa=Math.abs(p-a),pb=Math.abs(p-bb),pc=Math.abs(p-c);v+=pa<=pb&&pa<=pc?a:pb<=pc?bb:c;}
      out[i]=v&255;}prev=out;}
  const S=96,outRaw=Buffer.alloc(S*(S*4+1));
  for(let y=0;y<S;y++){outRaw[y*(S*4+1)]=0;for(let x=0;x<S;x++){
    const sx=Math.min(W-1,Math.floor((x+0.5)*W/S)),sy=Math.min(H-1,Math.floor((y+0.5)*H/S));
    const si=(sy*W+sx)*ch,di=y*(S*4+1)+1+x*4;
    outRaw[di]=px[si];outRaw[di+1]=px[si+1];outRaw[di+2]=px[si+2];outRaw[di+3]=ch===4?px[si+3]:255;}}
  const crcTable=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[n]=c>>>0;}
  const crc=buf=>{let c=0xffffffff;for(const byte of buf)c=crcTable[(c^byte)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
  const chunk=(type,data)=>{const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const body=Buffer.concat([Buffer.from(type,'ascii'),data]);const cc=Buffer.alloc(4);cc.writeUInt32BE(crc(body));return Buffer.concat([len,body,cc]);};
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(S,0);ihdr.writeUInt32BE(S,4);ihdr[8]=8;ihdr[9]=6;
  const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(outRaw)),chunk('IEND',Buffer.alloc(0))]);
  await writeFile('dist/favicon-96x96.png',png);
  console.log('Generated dist/favicon-96x96.png from public/apple-touch-icon.png');
}

console.log(`Generated ${routes.length} existing routes, a 404 page and ${indexed.length} sitemap entries.`);


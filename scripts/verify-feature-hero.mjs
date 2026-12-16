import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
const dist=path.resolve('dist');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const routes=walk(dist).filter(p=>p.endsWith('.html')&&!p.endsWith('/404.html'));
for(const file of routes){
 const s=fs.readFileSync(file,'utf8');assert.equal((s.match(/\bdata-pvs-hero=/g)||[]).length,1,file+' hero');
 assert.equal((s.match(/<h1[\s>]/g)||[]).length,1,file+' h1');
 const src=s.match(/class="feature-photo"[^>]*><img[^>]*src="([^"]+)"/)?.[1];
 assert(src&&fs.existsSync(path.join(dist,src)),file+' gallery source '+src);
 assert(s.includes('feature-strip-rail'),file+' accessible links');
}
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg'};
const server=http.createServer((req,res)=>{
 let file=path.join(dist,req.url.split('?')[0]);
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)&&fs.existsSync(file+'.html'))file+='.html';
 if(!fs.existsSync(file)){res.writeHead(404);return res.end();}
 res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const home=process.argv[2]||'http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch(process.env.PVS_CHROMIUM?{executablePath:process.env.PVS_CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage']}:undefined);
const example='/piso-laminado-direto-da-fabrica-sao-jose-dos-pinhais';
const sample=['/',example,'/product/piso-laminado','/product/piso-vinilico','/product/rodape-poliestireno','/service/instalacao-residencial','/service/manutencao','/cidade/so-jos-dos-pinhais','/bairro/batel','/blog/piso-laminado-ou-vinilico-qual-escolher','/contato','/mapa-do-site','/faq','/loja-showroom-sao-jose-dos-pinhais','/nossos-produtos'];
try {
 for(const width of [320,390,1440]){
  const page=await browser.newPage({viewport:{width,height:880},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(home).origin?r.continue():r.abort());
  for(const route of sample){
   assert.equal((await page.goto(home+route,{waitUntil:'domcontentloaded'})).status(),200,route);
   const box=page.locator('.feature-hero'), pic=box.locator('.feature-photo');
   await pic.locator('img').evaluate(i=>i.decode());
   assert.equal(await box.count(),1,route);
   assert(await page.locator('h1').evaluate(e=>!!e.closest('.feature-band')),route);
   assert.equal(await pic.textContent(),'',route+' text over photo');
   assert(await box.locator('.feature-strip-rail a[href]').count()>=6);
   const bar=box.locator('.feature-strip-rail');
   if(await bar.evaluate(e=>e.scrollWidth>e.clientWidth+3)){
     await box.getByRole('button',{name:'Próximos atalhos',exact:true}).click();
     assert(await bar.evaluate(e=>e.scrollLeft>0),route+' manual rail');
   }
   const initial=await pic.locator('img').getAttribute('src');
   await box.getByRole('button',{name:'Próxima imagem',exact:true}).click();
   assert.notEqual(await pic.locator('img').getAttribute('src'),initial,route);
   await pic.click();
   const dialog=page.locator('.feature-modal');assert(await dialog.isVisible(),route);
   assert(await dialog.locator('h2').textContent(),route);
   assert(await dialog.locator('p').textContent(),route+' image context');
   await dialog.locator('img').evaluate(i=>i.decode());
   assert(await dialog.locator('img').evaluate(i=>getComputedStyle(i).objectFit==='contain'));
   await dialog.getByRole('button',{name:'Imagem anterior',exact:true}).click();
   assert.equal(await dialog.locator('img').getAttribute('src'),initial,route+' context navigation');
   await page.keyboard.press('Escape');assert(!await dialog.isVisible());
   assert(await pic.evaluate(e=>e===document.activeElement));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow '+width);
   if(route===example){
    for(const link of await box.locator('a[href^="#"]').all()) assert(await page.locator(await link.getAttribute('href')).count(),route+' target');
    if(width===390)await page.screenshot({path:'/tmp/pvs-gallery/factory-390.png'});
   }
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log(`${routes.length} páginas pré-renderizadas: uma galeria, uma H1 e imagem existente em todas. ${sample.length*3} verificações de navegação, atalhos e pop-up.`);
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}

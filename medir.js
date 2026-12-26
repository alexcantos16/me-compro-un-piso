/* Medición sin cookies de la web del libro.
   Vacío = no se envía nada. Para activarla: poner el código de GoatCounter, por ejemplo 'mecomprounpiso' */
const CODIGO='mecomprounpiso';
/* Qué cuenta: páginas vistas, uso de cada herramienta (una vez por visita a la página) y clics a Amazon.
   Nunca envía lo que se escribe en las herramientas. No guarda nada en el navegador. */
(()=>{
const q=new URLSearchParams(location.search),utm=['utm_source','utm_medium','utm_campaign'].filter(k=>q.get(k));
/* El origen de la visita se conserva al pasar de una página a otra de la web */
if(utm.length)for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location);
  if(u.origin===location.origin&&!a.getAttribute('href').startsWith('#')){for(const k of utm)u.searchParams.set(k,q.get(k));a.href=u}}
const canon=document.querySelector('link[rel=canonical]'),ruta=canon?new URL(canon.href).pathname:location.pathname;
const envia=(p,t,evento)=>{const d={p,t,r:evento?(q.get('utm_source')||'directo'):document.referrer,s:screen.width,q:location.search,rnd:Math.random().toString(36).slice(2,7)};
  if(evento)d.e=true;if(navigator.webdriver)d.b=153;
  document.dispatchEvent(new CustomEvent('medir',{detail:d}));
  if(!CODIGO||location.hostname==='localhost')return;
  const url=`https://${CODIGO}.goatcounter.com/count?`+new URLSearchParams(d);
  if(!navigator.sendBeacon||!navigator.sendBeacon(url))new Image().src=url};
envia(ruta,document.title,false);
const hechos=new Set(),una=(p,t)=>{if(!hechos.has(p)){hechos.add(p);envia(p,t,true)}};
for(const e of['input','click'])document.addEventListener(e,ev=>{const z=ev.target.closest?.('[data-uso]');
  if(z&&(e==='input'||ev.target.closest('button')))una('uso-'+z.dataset.uso,'Usa: '+z.dataset.uso)});
document.addEventListener('click',ev=>{const a=ev.target.closest?.('a[href*="amazon.es"]');if(!a)return;
  const f=a.href.includes('create-review')?'resena':a.href.includes('B0HWGYTNNW')?'papel':'ebook';
  const pag=ruta.replace(/\/$/,'').split('/').pop();
  envia(`amazon-${f}/${pag==='me-compro-un-piso'?'inicio':pag}`,'Clic a Amazon: '+f,true)});
})();
/* Ebook gratis del 2 al 6 de enero de 2027: avisa en los botones de las páginas interiores y vuelve solo al texto normal */
if(Date.now()>=Date.parse('2027-01-02T09:30:00+01:00')&&Date.now()<Date.parse('2027-01-07T00:00:00+01:00'))
  for(const a of document.querySelectorAll('.libro a.btn[href*="B0HWGVJGDY"]'))a.textContent='Ebook gratis hasta el 6 de enero';

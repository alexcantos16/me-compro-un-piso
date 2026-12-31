/* Medición sin cookies de la web del libro.
   Vacío = no se envía nada. Para activarla: poner el código de GoatCounter, por ejemplo 'mecomprounpiso' */
const CODIGO='mecomprounpiso';
/* Qué cuenta, además de las páginas vistas:
   entrada/PAGINA                   se llega a la web por esa página, desde fuera. Es lo más parecido a una visita completa
   uso-HERRAMIENTA                  una vez por carga de la página. La calculadora añade -termina, -ve-libro, -comparte y -copia: son pasos del mismo uso, no se suman
   descarga/ARCHIVO                 hoja de cálculo, tabla CSV o calendario
   video/NOMBRE                     se pone en marcha un vídeo, una vez por carga de la página
   amazon-FORMATO/PAGINA/POSICION   clic, no venta. Posición: cabecera, linea, resultado, bloque, comprar, pie o texto
   Origen de los eventos: utm_source o la web que enlaza. Las variantes de LinkedIn, Google e Instagram se juntan en un solo nombre.
   Nunca envía lo que se escribe en las herramientas. No guarda nada en el navegador. */
(()=>{
const q=new URLSearchParams(location.search),utm=['utm_source','utm_medium','utm_campaign'].filter(k=>q.get(k));
/* El origen de la visita se conserva al pasar de una página a otra de la web */
if(utm.length)for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.href,location);
  if(u.origin===location.origin&&!a.getAttribute('href').startsWith('#')){for(const k of utm)u.searchParams.set(k,q.get(k));a.href=u}}
const canon=document.querySelector('link[rel=canonical]'),ruta=canon?new URL(canon.href).pathname:location.pathname;
let de=null;try{de=new URL(document.referrer)}catch{}
const junta=h=>/linkedin|^lnkd\.in$/.test(h)?'linkedin':/^google\.[a-z.]+$|^com\.google\.android\.googlequicksearchbox$/.test(h)?'google':/instagram/.test(h)?'instagram':h;
const interna=de&&de.origin===location.origin,origen=junta((q.get('utm_source')||(interna?'otra-pagina-de-la-web':de?de.hostname.replace(/^www\./,''):'directo')).toLowerCase());
const pag=ruta.replace(/\/$/,'').split('/').pop(),pagina=!canon?'pagina-404':pag==='me-compro-un-piso'||!pag?'inicio':pag;
const envia=(p,t,evento)=>{const d={p,t,r:evento?origen:document.referrer,s:screen.width,q:location.search,rnd:Math.random().toString(36).slice(2,7)};
  if(evento)d.e=true;if(navigator.webdriver)d.b=153;
  document.dispatchEvent(new CustomEvent('medir',{detail:d}));
  if(!CODIGO||location.hostname==='localhost')return;
  const url=`https://${CODIGO}.goatcounter.com/count?`+new URLSearchParams(d);
  if(!navigator.sendBeacon||!navigator.sendBeacon(url))new Image().src=url};
envia(ruta,document.title,false);
if(!interna)envia('entrada/'+pagina,'Entra por: '+pagina,true);
const hechos=new Set(),una=(p,t)=>{if(!hechos.has(p)){hechos.add(p);envia(p,t,true)}};
for(const e of['input','click'])document.addEventListener(e,ev=>{const z=ev.target.closest?.('[data-uso]');
  if(z&&(e==='input'||ev.target.closest('button')))una('uso-'+z.dataset.uso,'Usa: '+z.dataset.uso)});
document.addEventListener('click',ev=>{const a=ev.target.closest?.('a[href*="amazon.es"]');if(!a)return;
  const f=a.href.includes('create-review')?'resena':a.href.includes('B0HWGYTNNW')?'papel':'ebook';
  const z=[['footer','pie'],['.hero','cabecera'],['.alhilo','linea'],['.sig','resultado'],['.libro','bloque'],['.book','bloque'],['#comprar','comprar']].find(([s])=>a.closest(s));
  envia(`amazon-${f}/${pagina}/${z?z[1]:'texto'}`,'Clic a Amazon: '+f,true)});
document.addEventListener('play',ev=>{const n=ev.target.dataset?.video;if(n)una('video/'+n,'Ve el vídeo: '+n)},true);
document.addEventListener('click',ev=>{const a=ev.target.closest?.('a[download],[data-descarga]');if(!a)return;
  una('descarga/'+(a.dataset.descarga||new URL(a.href).pathname.split('/').pop()),'Descarga')});
})();
/* Ebook gratis, 2 al 6 de enero de 2027. INTERRUPTOR: poner true solo después de ver 0,00 € en https://www.amazon.es/dp/B0HWGVJGDY ,
   y false si Amazon la cierra antes. Aunque siga en true, los avisos se quitan solos al acabar el 6 de enero. */
const GRATIS=false;
if(GRATIS&&Date.now()>=Date.parse('2027-01-02T09:00:00+01:00')&&Date.now()<Date.parse('2027-01-07T00:00:00+01:00')){
  const E='a[href*="/dp/B0HWGVJGDY"]',$=i=>document.getElementById(i),pon=(i,t)=>{if($(i))$(i).textContent=t},hasta='Ebook gratis hasta el 6 de enero';
  for(const a of document.querySelectorAll(`:is(.libro,.sig,.book) ${E}.btn`))a.textContent=hasta;
  for(const a of document.querySelectorAll('footer '+E))a.textContent='Ebook gratis en Amazon hasta el 6 de enero';
  for(const a of document.querySelectorAll('.alhilo a.az')){a.href='https://www.amazon.es/dp/B0HWGVJGDY';a.textContent=hasta}
  const aviso='El ebook está gratis hasta el 6 de enero. Comprueba que marca 0,00 € antes de pedirlo.';
  pon('promoB',aviso);
  if($('promoTicket'))$('promoTicket').hidden=false;
  /* Portada */
  if($('nowT')){
    pon('nowT','El ebook está gratis');pon('nowP','Hasta el 6 de enero, en Amazon. Comprueba que marca 0,00 € antes de pedirlo.');pon('promo',aviso);pon('eb','0 €');
    pon('ante','Ebook gratis en Amazon hasta el 6 de enero');
    const c=document.querySelector('#comprar '+E);if(c)c.textContent='Descargar el ebook gratis';
    const e=$('hE'),p=$('hP');e.textContent='Descargar el ebook gratis';e.className='btn y';p.className='btn';e.after(p)}
}

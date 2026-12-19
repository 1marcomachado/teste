;(() => {
  if (!['www.bzronline.com', 'bzronline.com'].includes(location.hostname)) return;

  const id = 'bzr-preview-oswald-700';
  if (document.getElementById(id)) return;

  const fontUrl = 'https://fonts.googleapis.com/css2?family=Oswald:wght@400;700&display=swap';
  if (!document.querySelector(`link[rel~="stylesheet"][href="${fontUrl}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = fontUrl;
    document.head.appendChild(link);
  }

  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    :is(#main, #containerSite) :is(.contentTitles_title, .contentTitles_subtitle,
      .contentTitles_button, .contentTitles_link, .banner16 .contentTitles_description,
      .nt-question h1, .nt-options button strong, .nt-button) {
      font-family: Oswald, 'Arial Narrow', sans-serif !important;
      font-weight: 700 !important;
      text-transform: uppercase;
    }
    :is(#main, #containerSite) :is(.contentTitles_description2,
      .wrapper-banner:not(.banner16) .contentTitles_description,
      .prod-info-cb-name, .nt-card h3, .nt-question p) {
      font-family: 'Metrocity-Book', Metrocity, Arial, sans-serif !important;
    }
    :is(#main, #containerSite) :is(form label, form button[type="submit"],
      form input[type="submit"], .prod-info-cb-price) {
      font-family: 'Metrocity-Bold', Metrocity, Arial, sans-serif !important;
    }
  `;
  document.head.appendChild(style);
})();

;(function(){
if(location.hostname!=='www.bzronline.com'||!/^\/pt\/(?:$|desporto_1871\.html$|guia-de-presentes_3546\.html$|natal-2026\/natal-bzr_3477\.html$|.*_p\d+\.html$)/.test(location.pathname)||Date.now()>=Date.UTC(2026,11,25))return;
if(document.readyState!=="loading"||document.getElementById("natal-faixa"))return;var s=document.createElement('style');
s.id='bzr-cls-natal';
s.textContent=':root{--bzr-reserva:48px}#main:not(.home):not(:has(#natal-faixa))::before,#main.home .wrapper-home:not(:has(#natal-faixa))::before{content:"";display:block;height:var(--bzr-reserva)}.banner-id-16007{min-height:min(715px,85vh)}@media(max-width:767px){:root{--bzr-reserva:61.25px}#main #natal-faixa{margin-top:0!important}.banner-id-16007{min-height:95vh}}@media(min-width:1200px){html:not(.bc-top-announcement) body #main{margin-top:36px!important}html:not(.bc-top-announcement) body #main:has(.wrapper-page):not(:has(.banner-id-16007)):not(:has(#block-id-16024)){margin-top:0!important}}';
document.head.appendChild(s);
function done(){s.remove();if(m&&prev!==undefined&&!document.querySelector(".bc-announcement")&&m.style.marginTop==="4px")m.style.setProperty("margin-top",prev,priority)}
var m,prev,priority;function reserve(){if(!matchMedia("(max-width:767px)").matches||document.documentElement.classList.contains("bc-top-announcement"))return;m=document.getElementById("main");if(m&&m.style.marginTop!=="4px"){prev=m.style.marginTop;priority=m.style.getPropertyPriority("margin-top");m.style.setProperty("margin-top","4px","important")}}var obs=new MutationObserver(function(){reserve();if(document.getElementById('natal-faixa')&&document.querySelector('.bc-announcement')&&(!location.pathname.includes('guia-de-presentes_3546')||document.querySelector('.banner-id-16007 .nt-quiz'))){obs.disconnect();setTimeout(done,850)}});
reserve();obs.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});
setTimeout(function(){obs.disconnect();done()},12000)
})();
;(()=>{
 if(location.origin!=='https://www.bzronline.com'||!location.pathname.startsWith('/pt/')||Date.now()>=Date.UTC(2026,11,25))return;
 function hint(rel,href,as){
   const l=document.createElement('link');l.rel=rel;l.href=href;
   if(as){l.as=as;l.fetchPriority='high'}else l.crossOrigin='anonymous';
   document.head.append(l);
 }
 hint('preconnect','https://bzrac.peboys.workers.dev');
 hint('preload','https://cdn.jsdelivr.net/gh/1marcomachado/teste@4aca268bd/natal-roda-15c.js','script');
 if(location.pathname!=='/pt/desporto_1871.html')return;
 // Use the URL from the responsive Redicom markup. Keep the carousel in charge of rendering.
 const selector='#block-id-16024 img.primary_image[data-lazy],#block-id-16025 img.primary_image[data-lazy]';
 const observer=new MutationObserver(()=>{
   const img=document.querySelector(selector);
   if(!img)return;
   observer.disconnect();
   const src=img.dataset.lazy;
   if(/^https:\/\/[^/]+\.rsc\.cdn77\.org\/images\//.test(src))hint('preload',src,'image');
 });
 observer.observe(document.body,{childList:true,subtree:true});
 document.addEventListener('DOMContentLoaded',()=>observer.disconnect(),{once:true});
})();
;(function(w,d){
 if(w.__bzr_alerts_executed||w.__bzrProductNotice||!d.querySelector('meta[property="og:type"][content="product"]'))return;
 w.__bzr_alerts_executed=true;
 w.__bzrProductNotice='pending';
 function start(){setTimeout(function(){
  if(!d.querySelector('.product-holder .column-images'))return;
  var s=d.createElement('script');
  s.src='https://cdn.jsdelivr.net/gh/1marcomachado/teste@04746665b/produto-alinhado18.js';s.async=true;s.charset='utf-8';d.head.appendChild(s);
 },3000)}
 if(d.readyState==='complete')start();else w.addEventListener('load',start,{once:true});
})(window,document);

;(function(w,d){
 if(w.__bzrGiftDelivery || !/^\/pt\//.test(location.pathname) || !d.querySelector('meta[property="og:type"][content="product"]'))return;
 const start=Date.UTC(2026,11,19), change=Date.UTC(2026,11,21), end=Date.UTC(2026,11,25);
 if(Date.now()<start||Date.now()>=end)return;
 w.__bzrGiftDelivery=true;
 function init(){
  const cart=d.querySelector('.product-holder .column-desc .buttons #btt_addcart');
  if(!cart||d.getElementById('bzr-gift-delivery'))return;
  const box=d.createElement('div'),css=d.createElement('style');
  box.id='bzr-gift-delivery';
  css.textContent=`
.column-desc .rdc-product-beforebuttons:has(~ #bzr-gift-delivery:not([hidden])) #rdc-productrange-expeditioninfo{display:none!important}
#bzr-gift-delivery[hidden]{display:none!important}
#bzr-gift-delivery{box-sizing:border-box;clear:both;width:100%;margin:12px 0 16px;padding:10px 12px 12px;background:#f2f2f2;color:#333;font:400 12px/1.45 Metrocity-Book,Arial,sans-serif;letter-spacing:normal;text-align:left;text-transform:none;display:flex;flex-direction:column;gap:8px}
#bzr-gift-delivery b,#bzr-gift-delivery strong{font-family:Metrocity-Bold,Arial,sans-serif;font-weight:700}
#bzr-gift-delivery a{color:#1a5d9b;text-decoration:underline;font:inherit;white-space:nowrap}
#bzr-gift-delivery [role=timer]{display:flex;align-items:flex-end;gap:6px;font-variant-numeric:tabular-nums}
#bzr-gift-delivery [role=timer] span{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:9px;line-height:1.25;text-transform:uppercase;letter-spacing:1px}
#bzr-gift-delivery [role=timer] strong{width:100%;box-sizing:border-box;padding:5px 0;background:white;color:#333;border:1px solid #ddd;font-size:20px;line-height:1;text-align:center;letter-spacing:0}
#bzr-gift-delivery [role=timer] b{font-size:18px;line-height:1;padding-bottom:19px}
#bzr-gift-delivery.pickup{flex-direction:row;align-items:flex-start;gap:10px;padding:12px 14px;font-size:11px;line-height:1.5}
#bzr-gift-delivery svg{flex:none;margin-top:2px}`;
  d.head.appendChild(css);
  cart.closest('.buttons').before(box);
  let timer,phase=0,cells;
  function refresh(){
   clearTimeout(timer);
   const now=Date.now();
   if(now>=end||!box.isConnected){
    box.remove();css.remove();w.removeEventListener('pageshow',refresh);d.removeEventListener('visibilitychange',refresh);return;
   }
   if(now>=change){
    if(phase!==2){
     phase=2;box.hidden=false;box.className='pickup';
     box.innerHTML='<svg aria-hidden="true" fill="none" height="20" stroke="#333" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24" width="20"><path d="M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6"/></svg><span><b>Compra online e levanta na loja</b><br>Gr\u00e1tis, numa das 9 lojas. <a href="/pt/lojas_653.html">Ver lojas</a>.</span>';
    }
    timer=setTimeout(refresh,end-now);return;
   }
   if(phase!==1){
    phase=1;box.className='';
    box.innerHTML='<div role="timer" aria-label="Tempo restante para encomendar">'+['horas','min','seg'].map(unit=>'<span><strong></strong>'+unit+'</span>').join('<b aria-hidden="true">:</b>')+'</div><span>\u00daltimas horas para receber antes do Natal.<br>Encomenda at\u00e9 <b>20 dez. \u00e0s 23h59</b>. <a href="/pt/ajuda-e-condicoes/envios_665.html">Ver condi\u00e7\u00f5es</a></span>';
    cells=box.querySelectorAll('strong');
   }
   const seconds=Math.max(0,Math.floor((change-60000-now)/1000));
   if(now>=change-60000){
    box.hidden=true;timer=setTimeout(refresh,change-now);return;
   }
   [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].forEach((v,i)=>{
    const text=String(v).padStart(2,'0');if(cells[i].textContent!==text)cells[i].textContent=text;
   });
   timer=setTimeout(refresh,1000-now%1000);
  }
  w.addEventListener('pageshow',refresh);d.addEventListener('visibilitychange',refresh);refresh();
 }
 if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window,document);

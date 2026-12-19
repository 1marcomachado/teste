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

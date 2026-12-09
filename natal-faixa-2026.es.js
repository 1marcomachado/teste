/* Faixa de Natal por baixo do cabeçalho (desenho da Rita, N1/N2 DHome e MHome); desde 09/12 em todas as páginas PT, a pedido.
   Até 18/12: «Encomenda até 20 de dezembro…»; 19 e 20/12: contagem até 20/12 23:59; 21 a 24/12: lojas e levantamento.
   ?natal-faixa=1|2|3 mostra uma fase para testar. */
(()=>{
'use strict';
if(location.hostname!=='www.bzronline.com'||!/^\/es(\/|$)/.test(location.pathname))return;
const isHome=/^\/es\/?$/.test(location.pathname);
const forced=Number(new URLSearchParams(location.search).get('natal-faixa'));
const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon'}).format(new Date());
const phase=forced>=1&&forced<=3?forced:day<='2026-12-18'?1:day<='2026-12-20'?2:day<='2026-12-24'?3:0;
if(!phase)return;
const deadline=Date.parse('2026-12-20T23:59:00Z'); // 23:59 em Lisboa (UTC+0 em dezembro)
const css=`
#natal-faixa{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 40px;background:#EFEFEF;color:#0B0B0B;border-top:1px solid #E0E0E0;text-decoration:none;box-sizing:border-box}
#natal-faixa:hover,#natal-faixa:focus{color:#0B0B0B;text-decoration:none}
#natal-faixa .nf-txt{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:12px;font-size:13px;font-weight:700;line-height:1.45;text-align:center}
#natal-faixa .nf-link{font-weight:700;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
#natal-faixa .nf-cd{display:inline-flex;align-items:center;gap:2px;vertical-align:middle;margin:0 4px}
#natal-faixa .nf-cd span{display:inline-block;min-width:22px;padding:2px 4px;background:#FFFFFF;border:1px solid #CFCFCF;font-weight:700;text-align:center;font-variant-numeric:tabular-nums}
#natal-faixa svg{flex:none}
/* O site tem uma família por peso: o negrito é a Metrocity-Bold (font-weight 700 na Metrocity-Book não engrossa). */
#natal-faixa,#natal-faixa .nf-txt,#natal-faixa .nf-link,#natal-faixa .nf-cd span{font-family:'Metrocity-Bold',Arial,Helvetica,sans-serif;font-weight:400}
@media(max-width:767px){
 #natal-faixa{padding:12px 16px}
 #natal-faixa .nf-txt{justify-content:space-between;font-size:12.5px;text-align:left}
 #natal-faixa .nf-cd span{min-width:20px;padding:1px 3px}
}`;
const arrow='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B0B0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h20M22 12l-5-5M22 12l-5 5"></path></svg>';
const two=n=>String(n).padStart(2,'0');
function countdown(){
  const ms=Math.max(0,deadline-Date.now());
  return [Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60].map(two);
}
function build(){
  const a=document.createElement('a');a.id='natal-faixa';
  let text;
  if(phase===3){
    a.href='/es/comprar/tarjeta-de-regalo_1643.html';
    text='<span>Aún estás a tiempo: pasa por una de nuestras 9 tiendas o compra online y recoge en tienda. <span class="nf-link">Saber más</span></span>';
  }else{
    a.href='/es/navidad-2026/navidad-bzr_3477.html';
    text=phase===2&&Date.now()<deadline
      ?'<span>Últimas horas para recibirlo antes de Navidad: <span class="nf-cd" role="timer" aria-label="Tiempo restante"><span></span>:<span></span>:<span></span></span> <span class="nf-link">Ver regalos</span></span>'
      :'<span>Haz tu pedido hasta el 20 de diciembre y recíbelo antes de Navidad. <span class="nf-link">Ver regalos</span></span>';
  }
  a.innerHTML='<span class="nf-txt">'+text+arrow+'</span>';
  const cells=a.querySelectorAll('.nf-cd span');
  if(cells.length){
    const tick=()=>{countdown().forEach((v,i)=>{cells[i].textContent=v});if(Date.now()>=deadline)clearInterval(timer)};
    const timer=setInterval(tick,1000);tick();
  }
  return a;
}
function place(){
  if(document.getElementById('natal-faixa'))return true;
  const home=isHome?document.querySelector('#main.home .wrapper-home'):document.querySelector('section#main');
  if(!home)return false;
  if(!document.getElementById('natal-faixa-css')){const s=document.createElement('style');s.id='natal-faixa-css';s.textContent=css;document.head.append(s);}
  const strip=build();
  home.prepend(strip);
  // Outside the home page the site's category bar (li.sel > .submenu, absolute) can hang below the header and over the
  // top of #main: push the strip down to its bottom. Hover menus are other li, so they never move it.
  // Measured only with the page at the top: rects are relative to the window, and once the visitor has scrolled the
  // header is fixed while the strip has moved up, which gave a margin as tall as the scroll (white page, 09/12).
  const align=()=>{
    if(isHome||scrollY>2)return;
    strip.style.marginTop='0px';
    const header=document.querySelector('#header');
    if(!header)return;
    let bottom=header.getBoundingClientRect().bottom;
    const bar=header.querySelector('nav.menu > ul > li.sel > .submenu');
    if(bar&&bar.offsetHeight)bottom=Math.max(bottom,bar.getBoundingClientRect().bottom);
    const gap=Math.round(bottom-strip.getBoundingClientRect().top);
    if(gap>0)strip.style.marginTop=Math.min(gap,200)+'px';
  };
  align();
  addEventListener('resize',align);addEventListener('load',align);
  addEventListener('scroll',()=>{if(scrollY<=2)align();},{passive:true});
  [500,1500,3000,6000].forEach(ms=>setTimeout(align,ms));
  return true;
}
if(!place()){
  const obs=new MutationObserver(()=>{if(place())obs.disconnect()});
  obs.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(()=>obs.disconnect(),15000);
}
})();

(() => {
  // Public from 09/12: Rita's Natal cart for every visitor of the PT cart summary (expression 306 is PT only), until
  // 25/12. Before, it ran only with ?natal-demo=1&natal-vista=rita, kept across Redicom's redirects by sessionStorage.nc.
  const url = new URL(location.href);
  if (location.origin !== 'https://www.bzronline.com' || url.pathname !== '/checkout/v1/' || url.searchParams.get('id') !== '1' || Date.now() >= Date.parse('2026-12-25T00:00:00Z')) return;
  const ritaView = true;
  const resume=()=>{};
  document.addEventListener('click',e=>{if(e.target.closest('a[href*="actions_cart.php"],.frmVouchers button,.desconto-card,.rdc-shop-counter-button'))resume()},true);
  const list = document.querySelector('.wrapper-shoppingbag-product-list');
  // Empty cart: no postals, voucher panel or suggestions.
  const anchor=list?.querySelector('[id^="rdc-prd-dkt-"]') && list;
  if (!anchor || document.querySelector('#natal-cart-extras')) return;
  // Rita's phase line under «Confirma os produtos…», in place of Redicom's free-shipping bar,
  // rotating with the gift card. Phases: 1-10, 11-20 and 21-24 December. ?natal-fase=1|2|3 previews one.
  if(ritaView && !document.querySelector('#natal-fase')){
    const forced=Number(url.searchParams.get('natal-fase')),now=new Date(),day=now.getMonth()===11?now.getDate():0;
    const phase=forced>=1 && forced<=3?forced:day>=1 && day<=10?1:day>=11 && day<=20?2:day>=21 && day<=24?3:0;
    const giftCard={text:(phase===3?'Ou compra':'Compra')+' o Cartão Presente online: o presente certo quando não sabes o tamanho ou o gosto.',more:'Saber mais',href:new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Lisbon'}).format(new Date())<='2026-12-20'?'/pt/unissexo/acessorios/cartao-presente-fisico-bazar-desportivo-x-bzr_p410057.html':'/pt/comprar/cartao-presente_1643.html'}; // CP-ONLINE (physical card) while it still arrives before Christmas, as in the gift guide
    const lines=[[],[{text:'Envios grátis a partir de 69,90 €.'}],[{text:'Encomenda até 20 de dezembro e recebe antes do Natal.'}],[{text:'Ainda vais a tempo: passa numa das nossas 9 lojas ou compra online e levanta na loja.',more:'Saber mais',href:'/pt/lojas_653.html'}]][phase];
    if(lines.length)lines.push(giftCard);
    const header=document.querySelector('#wp-header');
    if(lines.length && header){
      const box=document.createElement('div');
      box.id='natal-fase';
      const slides=lines.map((line,i)=>{
        const slide=document.createElement(line.href?'a':'div'),text=document.createElement('span');
        if(line.href)slide.href=line.href;
        text.textContent=line.text;
        if(line.more){const more=document.createElement('u');more.textContent=line.more;text.append(' ',more)}
        slide.append(text);
        if(line.href)slide.insertAdjacentHTML('beforeend','<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0B0B0B" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h20M22 12l-5-5M22 12l-5 5"/></svg>');
        if(i){slide.setAttribute('aria-hidden','true');slide.tabIndex=-1}else slide.classList.add('on');
        box.append(slide);
        return slide;
      });
      // Every 6 s, paused while the pointer or keyboard focus is on it.
      let current=0,paused=false;
      box.addEventListener('mouseenter',()=>paused=true);
      box.addEventListener('mouseleave',()=>paused=false);
      box.addEventListener('focusin',()=>paused=true);
      box.addEventListener('focusout',()=>paused=false);
      if(slides.length>1)setInterval(()=>{
        if(paused || document.hidden)return;
        slides[current].classList.remove('on');slides[current].setAttribute('aria-hidden','true');slides[current].tabIndex=-1;
        current=(current+1)%slides.length;
        slides[current].classList.add('on');slides[current].removeAttribute('aria-hidden');slides[current].removeAttribute('tabindex');
      },6000);
      const style=document.createElement('style');
      style.textContent=`
        .free_shipping_notification{display:none!important}
        #natal-fase{display:grid;margin:10px 0 0;background:#efefef;border:1px solid #e0e0e0}
        #natal-fase>*{grid-area:1/1;display:flex;align-items:center;gap:12px;padding:12px 18px;color:#0b0b0b;text-decoration:none;opacity:0;visibility:hidden;transition:opacity .5s,visibility .5s}
        #natal-fase>.on{opacity:1;visibility:visible}
        #natal-fase span{flex:1;min-width:0;font:700 13px/1.45 'Metrocity-Bold',Arial,sans-serif;color:#0b0b0b}
        #natal-fase u{text-underline-offset:3px}
        #natal-fase svg{flex:none}
        @media(prefers-reduced-motion:reduce){#natal-fase>*{transition:none}}
        @media(max-width:767px){#natal-fase{margin:12px 0 0}#natal-fase>*{padding:11px 14px}#natal-fase span{font-size:12px}#natal-fase svg{width:22px;height:22px}}`;
      // Right under «Confirma os produtos…» (hidden on mobile, so then under the title).
      header.append(style);(header.querySelector('.rdc-header-subtitle') || header.querySelector('.rdc-header-title') || header.lastElementChild).after(box);
    }
  }
  const {cards,products} = {"cards": [{"name": "Postal de Natal Gato", "id": 399013, "image": "https://1565619539.rsc.cdn77.org/temp/1764859512_a625059e9b48d7b17aef6fff0a0d49d7.jpg"}, {"name": "Postal de Natal Hold My Wine", "id": 399015, "image": "https://1565619539.rsc.cdn77.org/temp/1764859462_e514dd138247195efb8ac9d8cc450a35.jpg"}, {"name": "Postal de Natal Aviso", "id": 399011, "image": "https://1565619539.rsc.cdn77.org/temp/1764859650_10447c2c15d7cbda8efea2cec3394fc2.jpg"}, {"name": "Postal de Natal Cão", "id": 399012, "image": "https://1565619539.rsc.cdn77.org/temp/1764859327_66e99a2c76328a7e52ad1bedea2bff79.jpg"}, {"name": "Postal de Natal Pai Natal", "id": 399009, "image": "https://1565619539.rsc.cdn77.org/temp/1764859229_3a2a4949274425f25c1cd167bbee1f2f.jpg"}, {"name": "Postal de Natal O Postal", "id": 399014, "image": "https://1565619539.rsc.cdn77.org/temp/1764859583_6b93822f6a186c7fcccb458b63d6ae57.jpg"}], "products": [{"name": "Spray Crep Protect 200 ML: Protetor Impermeável Para Chuva e Manchas", "price": 1500, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/3809930000_1.jpg?1705926584", "sizes": {"Único": 1395}}, {"name": "Borracha Crep Protect Para Camurça e Nobuck: Proteção Contra Marcas de Uso", "price": 1000, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/4016109000_1.jpg?1705073133", "sizes": {"Único": 1427}}, {"name": "Formas Crep Protect Guards 2.0 Antirrugas e Vincos", "price": 1499, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/CP20_1.jpg?1747047327", "sizes": {"35-40": 384336, "41-48": 384337}}, {"name": "Spray Crep Protect Revitalizante Para Camurça e Nobuck", "price": 1499, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/CP2789_1.jpg?1768992015", "sizes": {"Único": 401661}}, {"name": "Cordões de Corda Crep Protect Rope Brancos", "price": 1499, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/CP2833_1.jpg?1793382596", "sizes": {"Único": 415478}}, {"name": "Pack de Limpeza Crep Protect Foam Mini Para Remoção da Sujidade", "price": 1199, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/CP3274_1.jpg?1774884602", "sizes": {"Único": 407325}}, {"name": "Spray Crep Protect 200 ML: Protetor Impermeável Para Chuva e Manchas", "price": 1499, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/CP3434_1.jpg?1795524364", "sizes": {"Único": 416561}}, {"name": "T-shirt Adidas Trefoil Essentials Branca", "price": 2799, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/IZ2098_1.jpg?1718705974", "sizes": {"L": 355611, "M": 355612, "S": 355613, "XL": 355614}}, {"name": "Boné Adidas Adicolor Classic Curved Foam Trucker Bege", "price": 2299, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/KH0165_1.jpg?1775551949", "sizes": {"S/M": 407631}}, {"name": "T-shirt Adidas Trefoil Essentials Caqui", "price": 2499, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/KS7389_1.jpg?1789646537", "sizes": {"L": 413809, "M": 413810, "S": 413811, "XL": 413812}}, {"name": "Meias Adidas Trefoil", "price": 1299, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/S20273_1.jpg?1737393245", "sizes": {"31-34": 165766}}, {"name": "Meias Adidas Trefoil", "price": 1299, "image": "https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/S20274_1.jpg?1737373943", "sizes": {"31-34": 325994, "35-38": 165770}}]};
  const section = document.createElement('section');
  section.id='natal-cart-extras';
  section.className='container';
  section.classList.toggle('rita-postais', ritaView);
  section.innerHTML=`
    <style>
      #natal-cart-extras{margin-block:18px 26px;color:#1f1f1f}
      #natal-cart-extras h2{margin:0 0 12px;font:600 16px/1.3 'Metrocity-Medium',Arial,sans-serif}
      #natal-cart-extras .rail{display:flex;gap:16px;overflow-x:auto;padding-bottom:12px}
      #natal-cart-extras article{min-width:0;display:flex;flex-direction:column;align-items:stretch;gap:6px}
      #natal-cart-extras .rail article{flex:0 0 min(180px,44%)}
      #natal-cart-extras article img{width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;display:block;background:#f7f7f7}
      #natal-cart-extras article strong{font:600 13px/1.3 'Metrocity-Book',Arial,sans-serif}
      #natal-cart-extras article span{font-size:14px}
      #natal-cart-extras button,#natal-cart-extras select{font:inherit;min-height:36px;padding:5px 8px;cursor:pointer}
      #natal-cart-extras article button{background:#1f1f1f;color:#fff;border:0;margin-top:auto}
      #natal-cart-extras button:disabled{opacity:.55}
      @media(max-width:767px){#natal-cart-extras [data-cards]{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 8px}#natal-cart-extras article button{min-height:40px}}

      #natal-cart-extras [data-postal-block]{border:1px solid #ddd;border-radius:4px;padding:18px 20px;margin:16px 0 24px}
      #natal-cart-extras summary{display:flex;align-items:center;gap:12px;cursor:pointer;list-style:none}
      #natal-cart-extras summary::-webkit-details-marker{display:none}
      #natal-cart-extras summary,#natal-cart-extras summary:focus,#natal-cart-extras summary:focus-visible{outline:none;-webkit-tap-highlight-color:transparent} /* Rita, 09/12: sem o contorno preto ao tocar */
      #natal-cart-extras summary strong,#natal-cart-extras summary small{display:block;color:#333}
      #natal-cart-extras summary strong{font-size:14px}
      #natal-cart-extras summary small{margin-top:3px;font-size:12px}
      #natal-cart-extras summary:after{content:'';border:solid #333;border-width:0 2px 2px 0;padding:4px;transform:rotate(45deg)}
      #natal-cart-extras details[open] summary:after{transform:rotate(225deg)}
      #natal-cart-extras [data-fan]{margin-left:auto;display:flex;padding-right:4px}
      #natal-cart-extras [data-fan] img{width:28px;height:38px;object-fit:cover;border:2px solid white;box-shadow:0 1px 3px #0004;transform:rotate(-6deg)}
      #natal-cart-extras [data-fan] img+img{margin-left:-10px;transform:rotate(3deg)}
      #natal-cart-extras [data-fan] img:last-child{transform:rotate(8deg)}
      #natal-cart-extras [data-postal-block] h2{border-top:1px solid #ddd;padding-top:14px;margin:14px 0 8px;font-size:13px}
      #natal-cart-extras [data-cards]{display:block}
      #natal-cart-extras [data-cards] article{display:grid;grid-template-columns:60px minmax(0,1fr) auto;grid-template-rows:auto auto;gap:4px 12px;align-items:center;border-top:1px solid #eee;padding:8px 0}
      #natal-cart-extras [data-cards] strong{align-self:end;font-size:12px}
      #natal-cart-extras [data-cards] article>span{grid-column:2;grid-row:2;align-self:start;font-size:12px}
      #natal-cart-extras [data-cards] button{margin:0;grid-column:3;grid-row:1/3;background:white;color:#333;border:1px solid #333;min-height:40px;padding:0 14px;font-size:11px;font-weight:bold}
      #natal-cart-extras [data-cards] button.zoom{grid-row:1/3;grid-column:1;padding:0;border:0;position:relative;cursor:zoom-in}
      #natal-cart-extras .zoom img{width:60px;height:80px;object-fit:cover}
      #natal-cart-extras dialog{padding:14px;max-width:92vw;border:0}
      #natal-cart-extras dialog img{display:block;max-height:68vh;max-width:78vw;margin:8px auto}
      #natal-cart-extras dialog::backdrop{background:#0009}
      @media(max-width:767px){#natal-cart-extras [data-postal-block]{padding:14px}#natal-cart-extras [data-fan] img{width:24px;height:32px}#natal-cart-extras [data-fan] img:nth-child(3){display:none}#natal-cart-extras .zoom:after{content:'+';position:absolute;right:3px;bottom:3px;background:white;border-radius:50%;width:18px;line-height:18px;color:#333}}

      #natal-cart-extras [data-postal-block]{box-sizing:border-box;font-family:'Metrocity-Book',Arial,sans-serif;color:#333}
      #natal-cart-extras summary .postal-gift{display:grid;place-items:center;flex:0 0 40px;height:40px;border-radius:50%;background:#f2f2f2}
      #natal-cart-extras summary strong{font:800 14px/1.3 'Metrocity-Medium',Arial,sans-serif}
      #natal-cart-extras summary small{color:#555;line-height:1.3}
      #natal-cart-extras [data-cards] strong{font-size:12px;line-height:1.3}
      #natal-cart-extras [data-cards] button:not(.zoom){font:700 11px/1.2 'Metrocity-Medium',Arial,sans-serif;letter-spacing:.5px}
      #natal-cart-extras .postal-hover{display:none}
      @media(hover:hover) and (min-width:768px){
        #natal-cart-extras .zoom:is(:hover,:focus-visible) .postal-hover{position:absolute;display:block;left:72px;top:50%;transform:translateY(-50%);width:240px;padding:8px;z-index:5;pointer-events:none;background:white;box-shadow:0 8px 24px #0004;color:#666;font-size:10px;text-transform:none}
        #natal-cart-extras .postal-hover img{width:100%;height:auto;margin-bottom:6px}
      }
      #natal-cart-extras dialog{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(760px,88vw);height:min(84vh,850px);max-width:none;max-height:none;overflow:hidden;background:white}
      #natal-cart-extras dialog[open]{display:flex;flex-direction:column;align-items:center;justify-content:center}
      #natal-cart-extras dialog::backdrop{background:rgba(0,0,0,.75)}
      #natal-cart-extras dialog img{width:100%;max-width:none;height:100%;max-height:none;margin:0;object-fit:contain;cursor:zoom-out}
      #natal-cart-extras dialog strong,#natal-cart-extras dialog small{display:none}
      #natal-cart-extras dialog button{position:absolute;border:0;background:white;color:#333;border-radius:50%;line-height:1;width:40px;height:40px;font-size:24px;padding:0}
      #natal-cart-extras .postal-close{top:12px;right:12px}
      #natal-cart-extras .postal-prev{left:16px;top:48%}
      #natal-cart-extras .postal-next{right:16px;top:48%}
      @media(max-width:767px){
        #natal-cart-extras [data-postal-block]{width:calc(100vw - 32px);max-width:none;margin-inline:calc((100% - 100vw + 32px)/2)}
        #natal-cart-extras summary strong{font-size:13px}
        #natal-cart-extras dialog{background:transparent;color:white;width:100%;height:100%;padding:24px;gap:14px}
        #natal-cart-extras dialog img{height:auto;max-height:70%;background:white}
        #natal-cart-extras dialog strong,#natal-cart-extras dialog small{display:block;color:white}
        #natal-cart-extras dialog strong{font-size:13px}
        #natal-cart-extras dialog small{font-size:11px;color:#ddd}
        #natal-cart-extras dialog .postal-close{position:static;align-self:flex-end;background:transparent;color:white}
        #natal-cart-extras dialog .postal-prev,#natal-cart-extras dialog .postal-next{display:none}
      }
      #natal-cart-extras.rita-postais [data-cards] strong,
      #natal-cart-extras.rita-postais [data-postal-block] summary strong {
        font-family:'Metrocity-Bold',Arial,sans-serif;
        font-weight:700;
      }
      @media(max-width:767px){
        #natal-cart-extras.rita-postais [data-postal-block] summary{
          border-radius:3px;
          box-shadow:0 0 0 2px #333;
        }
        #natal-cart-extras.rita-postais [data-postal-block] summary strong,
        #natal-cart-extras.rita-postais summary small{line-height:15px}
        #natal-cart-extras.rita-postais summary small{max-width:155px}
        #natal-cart-extras.rita-postais .zoom:after{
          content:'';
          width:18px;height:18px;bottom:2px;right:2px;
          background:white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23333' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='6.5' cy='6.5' r='4'/%3E%3Cpath d='m10 10 3.5 3.5'/%3E%3C/svg%3E") center/11px no-repeat;
          box-shadow:0 1px 3px #0003;
        }
      }
      #natal-cart-extras.rita-postais .rita-premio:has([data-vale]:not(:empty)){
        border:1px solid #ddd;border-radius:4px;padding:clamp(14px,2vw,24px);margin-bottom:18px
      }
      #natal-cart-extras.rita-postais [data-vale]:not(:empty){display:grid;gap:8px;color:#333}
      #natal-cart-extras.rita-postais [data-vale] small{font:bold 10px/1.4 Arial,sans-serif;letter-spacing:1px;color:#666}
      #natal-cart-extras.rita-postais [data-vale] p{font-size:14px;line-height:1.45;margin:0}
      #natal-cart-extras.rita-postais [data-vale] b{color:#bb302a}
      #natal-cart-extras.rita-postais [data-vale] progress{appearance:none;width:100%;height:8px;border:0;border-radius:4px;overflow:hidden;background:#e6e6e6}
      #natal-cart-extras.rita-postais progress::-webkit-progress-bar{background:#e6e6e6}
      #natal-cart-extras.rita-postais progress::-webkit-progress-value{background:#2e9e4f}
      #natal-cart-extras.rita-postais progress::-moz-progress-bar{background:#2e9e4f}
      #natal-cart-extras.rita-postais .vale-montantes{display:flex;justify-content:space-between;font-size:11px;color:#666}
      #natal-cart-extras.rita-postais [data-vale] button{justify-self:start}
      #natal-cart-extras [data-vale] .vans-premio{display:flex;gap:16px;align-items:center}
      #natal-cart-extras [data-vale] .vans-premio img{width:130px;height:auto;flex:none;display:block}
      #natal-cart-extras.rita-postais [data-vale] p>strong{font-weight:700;color:#333}
      #natal-cart-extras [data-vale] .vans-premio .vans-stock-note{font-weight:700}
      #natal-cart-extras [data-vale] .vans-picker{display:grid;gap:16px}
      #natal-cart-extras [data-vale] .vans-picker>div{display:grid;gap:10px}
      #natal-cart-extras [data-vale] .vans-step{font:800 13px/1.3 'Metrocity-Bold',Arial,sans-serif;color:#333}
      #natal-cart-extras [data-vale] .vans-step span{font-weight:400;color:#6b6b6b}
      #natal-cart-extras [data-vale] .vans-models{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
      #natal-cart-extras [data-vale] .vans-models button{justify-self:stretch;display:flex;flex-direction:column;align-items:stretch;gap:4px;text-align:left;text-transform:none;letter-spacing:0;padding:10px;min-height:0;border:1px solid #ddd;background:#fff;color:#333;min-width:0;font:12px/1.3 'Metrocity-Book',Arial,sans-serif}
      #natal-cart-extras [data-vale] .vans-models button[aria-pressed="true"]{border:2px solid #0b0b0b;padding:9px}
      #natal-cart-extras [data-vale] .vans-models img{width:100%;aspect-ratio:4/3;object-fit:contain;display:block;background:#f4f4f4}
      #natal-cart-extras [data-vale] .vans-name{font:700 15px/1.2 Oswald,'Arial Narrow',sans-serif;text-transform:uppercase;color:#0b0b0b;margin-top:4px}
      #natal-cart-extras [data-vale] .vans-ref{font-size:10.5px;color:#6b6b6b;overflow-wrap:anywhere}
      #natal-cart-extras [data-vale] .vans-stock{font-size:10px;font-weight:700;color:#1f6e3c}
      #natal-cart-extras [data-vale] .vans-sizes{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:6px}
      #natal-cart-extras [data-vale] .vans-sizes button{justify-self:stretch;height:40px;min-height:40px;padding:0;border:1px solid #ddd;background:#fff;color:#333;font:700 13px/1 'Metrocity-Bold',Arial,sans-serif}
      #natal-cart-extras [data-vale] .vans-sizes button[aria-pressed="true"]{border:2px solid #0b0b0b;background:#0b0b0b;color:#fff}
      #natal-cart-extras [data-vale] .vans-sizes button:disabled{opacity:1;background:#f4f4f4;color:#b5b5b5;text-decoration:line-through;cursor:not-allowed}
      #natal-cart-extras [data-vale] .vans-picker small{font:11px/1.4 'Metrocity-Book',Arial,sans-serif;letter-spacing:0;color:#6b6b6b}
      #natal-cart-extras [data-vale] button.vans-add{justify-self:stretch;height:48px;border:0;background:#0b0b0b;color:#fff;font:700 13px/1 'Metrocity-Bold',Arial,sans-serif;letter-spacing:.8px}
      #natal-cart-extras [data-vale] button.vans-add:disabled{opacity:1;background:#bdbdbd;cursor:not-allowed}
      #natal-cart-extras [data-vale] .vans-pronto{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#f6efe2;border:1px dashed #c9a34e;padding:12px 14px;font-size:13px;line-height:1.45}
      #natal-cart-extras [data-vale] .vans-pronto button{justify-self:auto;text-transform:none;letter-spacing:0;min-height:0;padding:0;border:0;background:none;font-size:12px;color:#1a5cb0;text-decoration:underline}
      @media(max-width:767px){#natal-cart-extras [data-vale] .vans-models{grid-template-columns:repeat(2,minmax(0,1fr))}#natal-cart-extras [data-vale] .vans-premio img{width:90px}}
      #natal-cart-extras [data-vale] .premio-tabs{display:flex;flex-wrap:wrap;gap:10px}
      #natal-cart-extras [data-vale] .premio-tabs button{justify-self:auto;display:flex;align-items:center;gap:10px;min-width:0;min-height:0;padding:9px 12px;border:1.5px dashed #bdbdbd;border-radius:4px;background:#fff;color:#111;text-align:left;text-transform:none;letter-spacing:0;font:12px/1.25 'Metrocity-Book',Arial,sans-serif;cursor:pointer}
      #natal-cart-extras [data-vale] .premio-tabs button[aria-selected="true"]{border-style:solid;border-color:#333;background:#333;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25)}
      #natal-cart-extras [data-vale] .premio-tabs .premio-vale{flex:none;width:34px;height:24px;display:flex;align-items:center;justify-content:center;background:#f4f4f4;border:1px solid #cfcfcf;color:#111;font:bold 11px/1 Arial,sans-serif}
      #natal-cart-extras [data-vale] .premio-tabs .premio-sep{align-self:stretch;border-left:1.5px dashed #bdbdbd}
      #natal-cart-extras [data-vale] .premio-tabs button[aria-selected="true"] .premio-sep{border-left-color:rgba(255,255,255,.45)}
      #natal-cart-extras [data-vale] .premio-tabs .premio-txt{display:grid;gap:2px}
      #natal-cart-extras [data-vale] .premio-tabs .premio-nome{display:flex;align-items:center;gap:5px;font:bold 12px/1.2 'Metrocity-Bold',Arial,sans-serif;text-transform:uppercase;white-space:nowrap}
      #natal-cart-extras [data-vale] .premio-tabs .premio-min,#natal-cart-extras [data-vale] .premio-tabs .premio-ate{font-size:11px}
      #natal-cart-extras [data-vale] .premio-tabs .premio-ate.urgente{color:#d93025;font-weight:bold}
      #natal-cart-extras [data-vale] .premio-tabs button[aria-selected="true"] .premio-ate.urgente{color:#ff8a80}
      @media(max-width:767px){#natal-cart-extras [data-vale] .premio-tabs button{flex:1 1 calc(50% - 5px);padding:8px 10px}}
      #natal-cart-extras.rita-postais [data-vale] p.premio-nota{font-size:12px;color:#666}
      #natal-cart-extras.rita-postais [data-vale] p.premio-ok{display:flex;gap:10px;align-items:flex-start;background:#f2f8f4;border-left:4px solid #2e9e4f;padding:12px 14px}
      #natal-cart-extras.rita-postais [data-vale] p.premio-ok svg{flex:none;margin-top:2px}
      #natal-cart-extras.rita-postais [data-vale] progress::-webkit-progress-value{background:#2e9e4f}
      #natal-cart-extras.rita-postais [data-vale] progress::-moz-progress-bar{background:#2e9e4f}
      #natal-cart-extras.rita-postais [data-vale]:not(:empty)+[data-suggest]:not(:empty){border-top:1px solid #ddd;margin-top:14px;padding-top:14px}
      #natal-cart-extras.rita-postais .suggest-nav{display:flex;align-items:center;gap:8px;margin-bottom:10px}
      #natal-cart-extras.rita-postais .suggest-nav h2{flex:1;margin:0}
      #natal-cart-extras.rita-postais .suggest-nav button{width:30px;height:30px;min-height:30px;padding:0;border:1px solid currentColor;color:#333;border-radius:50%;background:white;font:22px/1 Arial}
      #natal-cart-extras.rita-postais .suggest-nav button:disabled{color:#bbb;cursor:default}
      #natal-cart-extras.rita-postais .rita-premio:has(.rail){box-sizing:border-box;width:min(1200px,calc(100vw - 32px));margin-inline:calc((100% - min(1200px,100vw - 32px))/2);border:1px solid #ddd;border-radius:4px;padding:18px 20px}
      #natal-cart-extras.rita-postais .rail{gap:14px;padding-bottom:0;scrollbar-width:none}
      #natal-cart-extras.rita-postais .suggest-nav h2{font:700 12px/1.3 'Metrocity-Bold',Arial,sans-serif}
      #natal-cart-extras.rita-postais .rail article{flex:0 0 calc((100% - 56px)/4.5)}
      #natal-cart-extras.rita-postais .rail strong{flex:1;font:700 11px/1.3 'Metrocity-Bold',Arial,sans-serif}
      #natal-cart-extras.rita-postais .rail .sg-brand{display:block;color:#666;font:400 11px/1.3 'Metrocity-Book',Arial,sans-serif}
      #natal-cart-extras.rita-postais .rail article>span{font:700 11px/1.3 'Metrocity-Bold',Arial,sans-serif}
      #natal-cart-extras.rita-postais .rail article button{height:32px;min-height:32px;font:bold 11px/1 Arial;letter-spacing:.5px}
      #natal-cart-extras.rita-postais .rail select[hidden]{display:none}
      @media(max-width:767px){
        #natal-cart-extras.rita-postais .rita-premio:has(.rail){padding:14px}
        #natal-cart-extras.rita-postais .rail{gap:8px}
        #natal-cart-extras.rita-postais .rail article{flex-basis:calc((100% - 16px)/2.5)}
      }
    </style>
    <div data-vale></div>
    <div data-suggest></div>
    <details data-postal-block><summary><i class="postal-gift" aria-hidden="true"><svg aria-hidden="true" fill="none" height="20" stroke="#333333" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" viewBox="0 0 24 24" width="20"><rect height="4" rx="1" width="18" x="3" y="8"></rect><path d="M12 8v13"></path><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"></path><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"></path></svg></i><span><strong>Junta um postal de Natal à prenda</strong><small>6 modelos a 2,00 € · <u>Ver postais</u></small></span><span data-fan aria-hidden="true"></span></summary><h2>Postais de Natal a 2,00 €</h2><div data-cards></div></details><dialog aria-label="Postal ampliado"><button type="button" aria-label="Fechar" class="postal-close">×</button><img alt=""><strong></strong><small>Toca em qualquer sítio para fechar</small><button type="button" aria-label="Anterior" class="postal-prev">‹</button><button type="button" aria-label="Seguinte" class="postal-next">›</button></dialog><p role="status" aria-live="polite"></p>`;
  anchor.after(section);
  if(ritaView){
    const wrapper=document.createElement('div');
    wrapper.className='rita-premio';
    const panel=section.querySelector('[data-vale]');
    panel.before(wrapper);
    wrapper.append(panel,section.querySelector('[data-suggest]'));
  }
  const rows=list?[...list.querySelectorAll('[id^="rdc-prd-dkt-"]')]:[];
  const names=rows.map(r=>r.querySelector('.rdc-shop-prd-title')?.textContent.toLowerCase() || '');
  const money=n=>(n/100).toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
  const cents=e=>Math.round(Number((e?.textContent || '0').replace(/[^\d,]/g,'').replace(',','.'))*100);
  const subtotal=cents(document.querySelector('#rdc-shop-order-resume-desktop tr:first-child .rdc-shop-prd-price-current'));
  const footwear=names.some(n=>/sapatilh|sapato|bota|gazelle|sneaker/.test(n));
  const suede=names.some(n=>/camurça|nobuck|gazelle/.test(n));
  const clothing=names.some(n=>/t-shirt|casaco|sweat|calças|camisola/.test(n));
  // 09/12: stock and price come from the product page itself (each size option carries stock="N"). The suggestions JSON
  // and the catalogue keep the stock and prices of the day they were made, and Redicom accepts sold-out sizes in the cart.
  // Only what is about to be shown is checked (8 suggestions, ~90 KB a page), 4 pages at a time, kept 10 minutes in this tab.
  const STOCK_KEY='nc-stock', STOCK_TTL=600000;
  const sitePath=({sp:'es',es:'es',gb:'en',en:'en'})[(document.documentElement.lang||'pt').slice(0,2).toLowerCase()]||'pt';
  let stockCache={};
  try{stockCache=JSON.parse(sessionStorage.getItem(STOCK_KEY)||'{}')}catch{}
  for(const k of Object.keys(stockCache))if(!(Date.now()-stockCache[k].t<STOCK_TTL))delete stockCache[k];
  const stockQueue=[], stockWaiting=new Set();
  let stockRunning=0, stockRender=null;
  const stockId=p=>String(p.id || Object.values(p.sizes || {})[0] || '');
  const priceCents=t=>Math.round(parseFloat(String(t || '').replace(/[^\d,]/g,'').replace(',','.'))*100) || 0;
  async function readStock(id){
    const response=await fetch('/'+sitePath+'/item_'+Number(id)+'.html',{credentials:'same-origin'});
    if(!response.ok)return {t:Date.now(),on:[]};
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    const options=[...doc.querySelectorAll('#sizes option[pid]')];
    const box=[...doc.querySelectorAll('div.price')].find(d=>!d.closest('[class*="mini-cart"]') && d.querySelector('span.current'));
    return {t:Date.now(),on:options.filter(o=>Number(o.getAttribute('stock'))>0).map(o=>o.value),price:priceCents(box?.querySelector('span.current')?.textContent),old:priceCents(box?.querySelector('span.old')?.textContent)};
  }
  function pumpStock(){
    while(stockRunning<4 && stockQueue.length){
      const id=stockQueue.shift();stockRunning++;
      readStock(id).catch(()=>({t:Date.now(),on:[]})).then(answer=>{
        stockCache[id]=answer;
        try{sessionStorage.setItem(STOCK_KEY,JSON.stringify(stockCache))}catch{}
      }).finally(()=>{
        stockRunning--;stockWaiting.delete(id);pumpStock();
        clearTimeout(stockRender);
        stockRender=setTimeout(()=>{try{markPostals();render()}catch{}},150);
      });
    }
  }
  // True once the page confirmed stock now; then only sizes with stock stay, at today's price. Unknown ones are queued.
  function liveStock(p){
    const id=stockId(p), known=stockCache[id];
    if(!known){
      if(id && !stockWaiting.has(id)){stockWaiting.add(id);stockQueue.push(id);pumpStock()}
      return false;
    }
    if(!known.on?.length)return false;
    if(p.sizes){
      const keep=Object.fromEntries(Object.entries(p.sizes).filter(([,v])=>known.on.includes(String(v))));
      if(!Object.keys(keep).length)return false;
      p.sizes=keep;
    }
    if(known.price>0){p.price=known.price;p.discounted=known.old>known.price}
    return true;
  }
  // Sold-out postcards stay in the fan and the zoom, but their button says so and cannot add them.
  function markPostals(){
    for(const row of section.querySelectorAll('[data-cards] [data-postal]')){
      const known=stockCache[row.dataset.postal], button=row.querySelector('button:not(.zoom)');
      if(known && !known.on?.length && button && button.textContent!=='No carrinho'){button.disabled=true;button.textContent='Esgotado'}
    }
  }
  let busy=false;
  async function add(id,source,button){
    if (!id || busy) return;
    busy=true;button.disabled=true;
    const status=section.querySelector('[role=status]');
    status.textContent='A adicionar ao teu carrinho…';
    try {
      const response=await fetch('/api/api.php/addToBasket/'+source+'/0/'+Number(id)+'/1/1',{credentials:'same-origin',cache:'no-store'});
      const data=await response.json();
      const cart=data.response?.cart;
      if (!response.ok || !cart || !JSON.stringify(cart.items || []).match(new RegExp('(?:^|[^0-9])'+Number(id)+'(?:[^0-9]|$)'))) throw Error();
      const removal=document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]');
      const encoded=removal && new URL(removal.href).searchParams.get('vid');
      let activeCode='';
      try {activeCode=encoded?atob(encoded):''} catch {}
      if(/^(NATAL5-|NT-V(?:5|10|25)-)/i.test(activeCode))sessionStorage.setItem('nc-revalidate',JSON.stringify({code:activeCode,until:Date.now()+20000}));
      location.reload();
    } catch { status.textContent='Confirma os artigos do carrinho antes de tentares novamente.';busy=false;button.disabled=false; }
  }
  function card(p,postal=false){
    const box=document.createElement('article'),img=document.createElement('img'),label=document.createElement('strong'),price=document.createElement('span'),button=document.createElement('button');
    img.src=p.image;img.alt='';img.loading=postal?'eager':'lazy';label.textContent=p.name;price.textContent=money(postal?200:p.price);
    box.append(img,label,price);let select;
    if(ritaView && !postal){
      const brand=document.createElement('span');
      brand.className='sg-brand';
      brand.textContent=p.brand ?? (/crep protect/i.test(p.name)?'Crep Protect':'Adidas Originals');
      label.prepend(brand);
    }
    if(!postal && Object.keys(p.sizes).some(s=>!/^único$/i.test(s))){
      select=document.createElement('select');select.setAttribute('aria-label','Tamanho de '+p.name);
      select.add(new Option('Escolher tamanho',''));Object.entries(p.sizes).forEach(([s,v])=>select.add(new Option(s,v)));box.append(select);
    }
    const inCart=postal && rows.some(r=>r.id.endsWith('-'+p.id));
    button.type='button';button.textContent=inCart?'No carrinho':'Adicionar';button.disabled=inCart||!!select;
    if(select){
      select.hidden=ritaView;
      if(ritaView)button.disabled=false;
      select.onchange=()=>button.disabled=!select.value;
    }
    button.addEventListener('click',()=>{
      if(select && !select.value){select.hidden=false;select.focus();return}
      add(postal?p.id:select?select.value:Object.values(p.sizes)[0],postal?3482:5,button);
    });box.append(button);return box;
  }
  const zoom=section.querySelector('dialog');
  const order=[399013,399009,399014,399012,399015,399011];
  let activePostal;
  const showPostal=id=>{
    const item=cards.find(p=>p.id===id);
    if(!item)return;
    activePostal=id;
    zoom.querySelector('img').src=item.image;
    zoom.querySelector('img').alt=item.name;
    zoom.querySelector('strong').textContent=item.name+' · 2,00 €';
    zoom.querySelector('.postal-prev').hidden=id===order[0];
    zoom.querySelector('.postal-next').hidden=id===order[order.length-1];
    if(!zoom.open)zoom.showModal();
  };
  zoom.onclick=e=>{
    if(e.target.closest('.postal-prev'))showPostal(order[order.indexOf(activePostal)-1]);
    else if(e.target.closest('.postal-next'))showPostal(order[order.indexOf(activePostal)+1]);
    else zoom.close();
  };
  // The postcards are checked when the block opens (their stock is high and each page weighs ~90 KB).
  section.querySelector('[data-postal-block]')?.addEventListener('toggle',e=>{if(e.target.open)cards.forEach(p=>{if(order.includes(p.id))liveStock(p)})});
  for(const id of order){
    const p=cards.find(item=>item.id===id);
    if(!p)continue;
    const row=card(p,true), img=row.querySelector('img');
    if(order.indexOf(id)<3)section.querySelector('[data-fan]').append(img.cloneNode());
    const closer=document.createElement('button');
    closer.type='button';closer.className='zoom';closer.setAttribute('aria-label','Ampliar '+p.name);
    img.replaceWith(closer);closer.append(img);
    const preview=document.createElement('span');
    preview.className='postal-hover';preview.setAttribute('aria-hidden','true');
    preview.append(img.cloneNode(),'Clica para ampliar');closer.append(preview);
    closer.onclick=()=>showPostal(id);
    row.dataset.postal=String(p.id);
    section.querySelector('[data-cards]').append(row);
  }
  // Wheel prizes. Vouchers sit in the member's wallet; gift codes are typed in the cart and become Redicom campaigns 553-559.
  const PRIZES=[
    {code:/^(NATAL5-|NT-V5-)/i,min:6000,name:'5 € para as tuas prendas',won:'5 € para as tuas prendas'},
    {code:/^NT-V10-/i,min:10000,name:'10 € para as tuas prendas',won:'10 € para as tuas prendas'},
    {code:/^NT-V25-/i,min:15000,name:'25 € para as tuas prendas',won:'25 € para as tuas prendas'},
    {code:/^NT-CREP-/i,campaign:553,min:6000,name:'Crep Protect Foam Mini de oferta',won:'um Crep Protect Foam Mini de oferta',choose:'Junta a oferta à encomenda.'},
    {code:/^NT-MEIAS-/i,campaign:554,min:5000,name:'3 pares de meias Pixis pretas de oferta',won:'3 pares de meias Pixis pretas de oferta',choose:'Escolhe o tamanho antes de as juntarmos à encomenda.'},
    {code:/^NT-KIT-/i,campaign:555,min:5000,name:'cordões Pixis azuis e formas de oferta',won:'cordões Pixis azuis e formas de oferta',choose:'Escolhe os cordões e as formas antes de os juntarmos à encomenda.'},
    {code:/^NT-CADERNO-/i,campaign:556,min:6000,name:'caderno Moleskine azul-turquesa de oferta',won:'um caderno Moleskine azul-turquesa de oferta',choose:'Junta a oferta à encomenda.'},
    {code:/^NT-VANS-/i,campaign:557,min:18000,name:'sapatilhas Vans à tua escolha',won:'umas sapatilhas Vans à tua escolha',choose:'Escolhe o modelo e o teu número antes de as juntarmos à encomenda.'},
    {code:/^NT-TSHIRT-/i,campaign:558,min:7000,name:'t-shirt Pixis Abel laranja de oferta',won:'uma t-shirt Pixis Abel laranja de oferta',choose:'Escolhe o tamanho antes de a juntarmos à encomenda.'},
    {code:/^NT-POSTAL-/i,campaign:559,min:3000,name:'postal de Natal «Hold My Wine» de oferta',won:'um postal de Natal «Hold My Wine» de oferta',choose:'Junta a oferta à encomenda.'}
  ];
  const prizeOf=code=>code?PRIZES.find(p=>p.code.test(code)):null;
  const euros=n=>n/100+' €';
  const VOUCHER_APPLIED=/(?:NATAL5-|NT-V(?:5|10|25)-)/i;
  // 10/12: Redicom swaps the wheel code (NT-V5-…) for a voucher of its own (C…), so the resume often shows only the amount.
  const VOUCHER_BY_AMOUNT={5:PRIZES[0],10:PRIZES[1],25:PRIZES[2]};
  const voucherByAmount=()=>{
    let e=document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]');
    for(let i=0;e && i<5;i++,e=e.parentElement){const m=e.textContent.match(/\((\d+)[,.]00\s*€\)/);if(m)return VOUCHER_BY_AMOUNT[m[1]]||null}
    return null;
  };
  // Test links (private file, not for customers): #nc-teste=<key>.<code> shows that prize in the cart without the wheel.
  const TEST_KEY_SHA='100096158300ae602340a8994318537ad15bd487723fad8fb77e70c5bc2bab65';
  const testCode=()=>{const c=sessionStorage.getItem('nc-teste');return prizeOf(c)?c:null};
  async function readTestLink(){
    const m=location.hash.match(/nc-teste=([^&]+)/);if(!m)return;
    history.replaceState(null,'',location.pathname+location.search);
    if(m[1]==='fim'){for(const k of ['nc-teste','nc-teste-limpo','nc-oferta-auto','nc-premio','nc-premio-escolhido','nc-premio-auto','nc-vale-auto'])sessionStorage.removeItem(k);return}
    const [key,code]=decodeURIComponent(m[1]).split('.');
    const sha=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key||'')))].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(sha!==TEST_KEY_SHA || !prizeOf(code))return;
    for(const k of ['nc-premio-escolhido','nc-premio-auto','nc-vale-auto','nc-teste-limpo','nc-oferta-auto'])sessionStorage.removeItem(k);
    sessionStorage.setItem('nc-teste',code.toUpperCase());sessionStorage.setItem('nc-premio',code.toUpperCase());
  }
  // Gifts with one option (Crep, Moleskine, postal) join the order straight away, without Redicom's «Ativar» drawer.
  const SINGLE_GIFT={553:'CP3274',555:'PXC100-003',556:'8058647629070',559:'POSTAL-N-VINHO'};
  // Once the gift is in the cart Redicom drops the campaign from the list; the gift row (no price, «Oferta») tells it apart.
  const GIFT_REFS={553:['CP3274'],554:['PD2023-010'],555:['PXC100-003','PX2500-002'],556:['8058647629070'],557:['8FRVOT','VN000CS0M8I1','VN000CTNYA61','VN0A5JMPBM01','VN0A5KRD705','VN0A5KS9GWP1','WMAVNT'],558:['PX1000-046'],559:['POSTAL-N-VINHO']};
  const giftInCart=campaign=>rows.some(r=>{const ref=(r.querySelector('.rdc-shop-prd-reference-value')?.textContent || '').trim().replace(/^#\s*/,'');return (GIFT_REFS[campaign]||[]).some(g=>ref.startsWith(g+'|')) && !r.querySelector('.rdc-shop-prd-price-current')});
  const giftAdded=()=>PRIZES.find(p=>p.campaign && giftInCart(p.campaign)) || null;
  async function addSingleGift(campaign){
    try{
      const response=await fetch('/checkout/v1/ajax_prod_oferta.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:'id='+campaign});
      const data=await response.json(),list=(Array.isArray(data)?data:data.products||[]).filter(v=>v.pid && Number(v.stock)>0);
      // A kit (555: laces and shoe trees) comes as {products,quantity}: every item joins at once, as Redicom's «Confirmar» does.
      const kit=!Array.isArray(data) && Number(data.quantity)>1 && list.length===Number(data.quantity);
      if(!kit && list.length!==1)throw new Error('options');
      resume();
      const form=document.createElement('form');form.method='POST';form.action='/checkout/v1/actions_ofertas.php';form.hidden=true;
      if(kit){for(const [name,value] of [...list.map(v=>['products[]',v.pid]),['oferta_id',String(campaign)]]){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.append(input)}document.body.append(form);form.submit();return}
      for(const [name,value] of [['produto',list[0].pid],['oferta_tamanho',String(list[0].tamanho || '')],['oferta_cor',String(list[0].cor || '')],['oferta_id',String(campaign)]]){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.append(input)}
      document.body.append(form);form.submit();
    }catch{document.querySelector('#wp-campaigns .rdc-campaign-'+campaign+' .btn-activate')?.click()}
  }
  let lastEligible=0,autoApplied=false;
  // Set before the automatic removal; read once because render() runs several times.
  const valeRemoved=Number(sessionStorage.getItem('nc-vale-retirado'))>0;
  if(valeRemoved && !document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]'))sessionStorage.removeItem('nc-vale-retirado');
  const coupon=()=>[...document.querySelectorAll('.desconto-card[data-code]')].find(e=>prizeOf(e.dataset.code));
  const campaignPrize=()=>PRIZES.find(p=>p.campaign && document.querySelector('#wp-campaigns .rdc-campaign-'+p.campaign));
  const typedCode=()=>{if(!testCode()&&!wheelPrizes.length)return null;const code=sessionStorage.getItem('nc-premio');return prizeOf(code)&&(testCode()||wheelPrizes.some(w=>w.code===code))?code:null};
  const submitCode=code=>{
    resume();
    const forms=[...document.querySelectorAll('.frmVouchers')],form=forms.find(f=>f.offsetWidth)||forms[0],input=form?.querySelector('[name=gid]');
    if(!input)return;
    input.value=code;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
    form.querySelector('button[type=submit],input[type=submit]')?.click();
  };
  // Vans prize (campaign 557): Rita's model and number picker, fed by Redicom's own offer list and stock.
  let vansModels,vansChoice={model:null,size:null};
  async function loadVans(){
    if(vansModels)return vansModels;
    const response=await fetch('/checkout/v1/ajax_prod_oferta.php',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-Requested-With':'XMLHttpRequest'},body:'id=557'});
    const list=await response.json();
    const byRef=new Map();
    for(const v of Array.isArray(list)?list:[]){
      const ref=String(v.ref || '').split('|')[0];
      if(!ref || !v.pid)continue;
      if(!byRef.has(ref))byRef.set(ref,{ref,name:String(v.nome || '').replace(/^Sapatilhas\s+Vans\s+/i,''),img:new URL(v.imagem,location.origin+'/checkout/v1/').href,sizes:[]});
      byRef.get(ref).sizes.push({label:String(v.tamanho || '').replace(/^Tamanho:\s*/i,'').replace('.',','),pid:String(v.pid),size:String(v.tamanho || ''),color:String(v.cor || ''),stock:Number(v.stock) || 0});
    }
    for(const m of byRef.values())m.sizes.sort((a,b)=>parseFloat(a.label.replace(',','.'))-parseFloat(b.label.replace(',','.')));
    return vansModels=[...byRef.values()];
  }
  const vansRow=models=>rows.find(r=>{const ref=(r.querySelector('.rdc-shop-prd-reference-value')?.textContent || '').trim().replace(/^#\s*/,'');return models.some(m=>ref.startsWith(m.ref+'|'))});
  function addVans(model,size){
    resume();
    const form=document.createElement('form');form.method='POST';form.action='/checkout/v1/actions_ofertas.php';form.hidden=true;
    for(const [name,value] of [['produto',size.pid],['oferta_tamanho',size.size],['oferta_cor',size.color],['oferta_id','557']]){const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.append(input)}
    document.body.append(form);form.submit();
  }
  function vansPicker(box){
    loadVans().then(models=>{
      box.replaceChildren();
      if(!models.length)return;
      const added=vansRow(models);
      const banner=box.closest('[data-vale]')?.querySelector('.vans-premio img');
      if(added){
        const ref=(added.querySelector('.rdc-shop-prd-reference-value')?.textContent || '').trim().replace(/^#\s*/,'');
        const model=models.find(m=>ref.startsWith(m.ref+'|')),number=String(parseFloat(ref.split('|')[1])).replace('.',',');
        if(banner)banner.src=model.img;
        const done=document.createElement('div');done.className='vans-pronto';
        done.innerHTML='<span><strong>Pronto!</strong> <span></span></span><button type="button">Alterar escolha</button>';
        done.querySelector('span span').textContent='As tuas Vans '+model.name+' ('+model.ref+'), número '+number+', já estão na encomenda, a 0,00 €.';
        done.querySelector('button').onclick=()=>{const remove=[...added.querySelectorAll('a[href*="actions_cart.php"]')].find(a=>/remover/i.test(a.textContent));if(remove){resume();location.href=remove.href}};
        box.append(done);return;
      }
      const model=models[vansChoice.model],size=model?.sizes.find(z=>z.pid===vansChoice.size);
      const step1=document.createElement('div'),title1=document.createElement('strong'),grid=document.createElement('div');
      title1.className='vans-step';title1.textContent='1. Escolhe o modelo';grid.className='vans-models';
      models.forEach((m,i)=>{
        const b=document.createElement('button'),img=document.createElement('img'),name=document.createElement('span'),ref=document.createElement('span'),price=document.createElement('span'),stock=document.createElement('span');
        b.type='button';b.setAttribute('aria-pressed',String(vansChoice.model===i));
        img.src=m.img;img.alt='Vans '+m.name+' '+m.ref;img.loading='lazy';
        name.className='vans-name';name.textContent='Vans '+m.name;
        ref.className='vans-ref';ref.textContent='Ref. '+m.ref;
        price.innerHTML='<strong>0,00 €</strong> · oferta';
        const free=m.sizes.filter(z=>z.stock>0).length;
        stock.className='vans-stock';stock.textContent=free===1?'1 número disponível':free+' números disponíveis';
        b.append(img,name,ref,price,stock);
        b.onclick=()=>{if(vansChoice.model!==i){vansChoice={model:i,size:null}}vansPicker(box)};
        grid.append(b);
      });
      step1.append(title1,grid);box.append(step1);
      if(model){
        const step2=document.createElement('div'),title2=document.createElement('strong'),sizes=document.createElement('div'),note=document.createElement('small');
        title2.className='vans-step';title2.innerHTML='2. Escolhe o teu número <span>(EUR)</span>';sizes.className='vans-sizes';
        for(const z of model.sizes){
          const b=document.createElement('button');b.type='button';b.textContent=z.label;b.disabled=z.stock<=0;
          b.setAttribute('aria-pressed',String(vansChoice.size===z.pid));b.setAttribute('aria-label',z.stock>0?'Número '+z.label:z.label+' esgotado');
          b.onclick=()=>{vansChoice.size=z.pid;vansPicker(box)};
          sizes.append(b);
        }
        note.textContent='Os números riscados estão esgotados neste modelo. Se não houver o teu número em nenhum modelo, recebes um vale de 25 €.';
        step2.append(title2,sizes,note);box.append(step2);
      }
      const add=document.createElement('button');add.type='button';add.className='vans-add';
      add.disabled=!size;add.textContent=size?'ADICIONAR AS MINHAS VANS · 0,00 €':(model?'ESCOLHE O TEU NÚMERO':'ESCOLHE O MODELO');
      add.onclick=()=>{if(size){add.disabled=true;add.textContent='A JUNTAR À ENCOMENDA…';addVans(model,size)}};
      box.append(add);
      if(banner)banner.src=(model || models[0]).img;
    }).catch(()=>{box.replaceChildren();const b=document.createElement('button');b.type='button';b.textContent='Escolher a oferta';b.onclick=()=>document.querySelector('#wp-campaigns .rdc-campaign-557 .btn-activate')?.click();box.append(b)});
  }
  // Wheel codes are shared per prize, so the worker confirms this client won it before Redicom sees the code.

  const userId=(()=>{
    for(const s of document.scripts){
      if(s.src)continue;
      const m=s.textContent.match(/(?:^|[,{\s])['"]?user_id['"]?\s*:\s*['"]?([1-9]\d{0,19})(?=['"\s,}])/);
      if(m)return m[1];
    }
    return '';
  })();
  // Never reuse a previous member's selection on a shared device.
  if(sessionStorage.getItem('nc-cart-account')!==userId){
    for(const key of ['nc-premio','nc-premio-escolhido','nc-premio-auto','nc-vale-auto','nc-oferta-auto','nc-revalidate','nc-teste','nc-teste-limpo','nc-roda-premios','nc-vale-retirado'])sessionStorage.removeItem(key);
    sessionStorage.setItem('nc-cart-account',userId);
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  async function wonByClient(code){
    if(testCode() && testCode()===String(code).toUpperCase())return true;
    try{
      const body={code};
      if(userId)body.id_utilizador=userId;
      else {
        for(const store of [localStorage,sessionStorage]){
          try{const item=JSON.parse(store.getItem('nc-roda'));if(item?.token&&!item.userId){body.token=item.token;break}}catch{}
        }
        if(!body.token)return false;
      }
      const response=await fetch('https://bzrac.peboys.workers.dev/natal/roda/verificar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(16000)});
      if(!response.ok)return false;
      const data=await response.json();
      
      return data.ok===true;
    }catch{return false}
  }
  // Rita, 09/12: the prizes the member won on the wheel enter the cart by themselves. Open prizes only (not used,
  // not past their 2 weeks), newest first, one per prize; refreshed on each cart visit.
  let wheelPrizes=[];
  const SHORT={553:'Crep Protect',554:'Meias Pixis',555:'Cordões Pixis',556:'Moleskine',557:'Vans',558:'T-shirt Pixis',559:'Postal de Natal'};
  const shortName=p=>p.campaign?SHORT[p.campaign]:'Vale '+p.name.split(' para')[0];
  async function loadWheelPrizes(){
    const test=testCode();
    if(test){wheelPrizes=[{code:test,until:'',prize:prizeOf(test)}];render();return}
    if(!userId)return;
    const response=await fetch('https://bzrac.peboys.workers.dev/natal/roda/estado',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id_utilizador:userId}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(16000)});
    if(!response.ok)return;
    const data=await response.json();
    if(!data.ativo||!data.membro||!Array.isArray(data.premios))return;
    const list=data.premios.filter(w=>w&&w.usado===false&&w.expirado===false&&/^\d{4}-\d{2}-\d{2}$/.test(w.ate)&&Date.parse(w.ate+'T23:59:59.999Z')>=Date.now());
    const seen=new Set();
    wheelPrizes=list.slice().reverse().filter(w=>w&&!w.usado&&!w.expirado&&typeof w.code==='string'&&prizeOf(w.code)&&!seen.has(w.segment)&&seen.add(w.segment))
      .map(w=>({code:w.code.toUpperCase(),until:/^\d{4}-\d{2}-\d{2}$/.test(w.ate||'')?w.ate:'',prize:prizeOf(w.code)}));
    if(wheelPrizes.length){section.querySelector('[data-vale]').dataset.origem='conta';render()}
  }
  const validity=until=>{
    if(!until)return {text:'',urgent:false};
    const today=new Date().toLocaleDateString('sv',{timeZone:'Europe/Lisbon'});
    const days=Math.round((Date.parse(until)-Date.parse(today))/864e5);
    if(days<=0)return {text:'Termina hoje',urgent:true};
    if(days===1)return {text:'Termina amanhã',urgent:true};
    if(days<=3)return {text:'Termina em '+days+' dias',urgent:true};
    return {text:'Válido até '+until.slice(8,10)+'/'+until.slice(5,7),urgent:false};
  };
  const TICK='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7ED957" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function prizeTabs(pick,appliedPrize){
    const tabs=document.createElement('div');tabs.className='premio-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Os teus prémios da roda');
    for(const w of wheelPrizes){
      const on=w===pick,b=document.createElement('button'),v=validity(w.until);
      b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',String(on));
      b.innerHTML=(w.prize.campaign?'':'<span class="premio-vale"></span><span class="premio-sep"></span>')+'<span class="premio-txt"><span class="premio-nome"></span><span class="premio-min"></span>'+(v.text?'<span class="premio-ate"></span>':'')+'</span>';
      if(!w.prize.campaign)b.querySelector('.premio-vale').textContent=w.prize.name.split(' para')[0].replace(' ','');
      const name=b.querySelector('.premio-nome');name.innerHTML=on?TICK:'';name.append(shortName(w.prize));
      b.querySelector('.premio-min').textContent='Compra mín. '+euros(w.prize.min);
      if(v.text){const a=b.querySelector('.premio-ate');a.textContent=v.text;if(v.urgent)a.classList.add('urgente')}
      b.onclick=()=>{
        if(on)return;
        sessionStorage.setItem('nc-premio-escolhido',w.code);sessionStorage.setItem('nc-premio',w.code);
        // Not cumulative: take the prize in use out of the order first; the chosen one enters after the reload.
        const removal=document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]');
        if(appliedPrize&&appliedPrize!==w.prize&&removal){resume();location.href=removal.href;return}
        // An active gift campaign has no removal link: the chosen code takes its place.
        if(appliedPrize?.campaign&&appliedPrize!==w.prize&&campaignPrize()===appliedPrize){sessionStorage.removeItem('nc-oferta-auto');submitCode(w.code);return}
        render();
      };
      tabs.append(b);
    }
    return tabs;
  }
  // natal-roda-carrinho.js makes the same check when this cart is not installed (empty cart, other pages).
  window.__natalRodaCarrinho=true;
  document.addEventListener('submit',e=>{
    const form=e.target.closest?.('.frmVouchers');
    const code=form && [...form.querySelectorAll('input')].map(i=>i.value.trim()).find(v=>prizeOf(v));
    const prize=prizeOf(code);
    if(!prize)return;
    // A wheel code typed below its minimum: Redicom refuses gift codes without a message, so keep it and show what is missing.
    if(lastEligible<prize.min){
      e.preventDefault();e.stopImmediatePropagation();
      sessionStorage.setItem('nc-premio',code.toUpperCase());
      render();
      const status=section.querySelector('[role=status]');
      if(status)status.textContent='O teu prémio da roda só fica disponível com '+euros(prize.min)+' em artigos sem desconto. Faltam '+money(prize.min-lastEligible)+'.';
      return;
    }
    if(form.dataset.ncVerificado===code.toUpperCase()){delete form.dataset.ncVerificado;return}
    e.preventDefault();e.stopImmediatePropagation();
    wonByClient(code).then(ok=>{
      if(ok){form.dataset.ncVerificado=code.toUpperCase();resume();form.querySelector('button[type=submit],input[type=submit]')?.click();return}
      if(sessionStorage.getItem('nc-premio')===code.toUpperCase())sessionStorage.removeItem('nc-premio');
      render();
      const status=section.querySelector('[role=status]');
      if(status)status.textContent='Não foi possível confirmar o prémio. Verifica a conta BAZARclub e a validade do código e tenta novamente.';
    });
  },true);
  const gazelle=names.some(n=>n.includes('gazelle indoor') && n.includes('camurça'));
  let associated=[];
  async function loadAssociations(){
    const refs=new Set(rows.map(r=>r.querySelector('.rdc-shop-prd-reference-value')?.textContent.trim().replace(/^#\s*/,'').split('|')[0].trim()).filter(Boolean));
    if(!ritaView || !refs.size || gazelle)return;
    const response=await fetch('https://raw.githubusercontent.com/1marcomachado/upselling-json/main/upselling_final.json',{credentials:'omit'});
    if(!response.ok)return;
    const {produtos}=await response.json();
    const byRef=new Map();
    for(const p of produtos){
      byRef.set(p.mpn,p);
      if(p.reference)byRef.set(p.reference,p);
    }
    const related=new Set();
    for(const ref of refs){
      let suggestions=byRef.get(ref)?.sugestoes || [];
      if(!suggestions.length && ref==='IM8906-274'){
        // As Jordan Brooklyn de homem usam os complementos das Jordan 23 Engineered.
        suggestions=(byRef.get('DQ8066-252')?.sugestoes || []).filter(mpn=>{
          const item=byRef.get(mpn);
          return item?.age_group==='adulto' && item.category!=='Roupa > Calças' && !/^calças\b/i.test(item.title?.pt || '');
        });
      }
      for(const mpn of suggestions)related.add(mpn);
    }
    for(const mpn of related){
      const p=byRef.get(mpn);
      if(!p || refs.has(p.mpn) || refs.has(p.reference))continue;
      const sizes=Object.fromEntries((p.variantes || []).filter(v=>v.availability==='in stock' && v.size && Number(v.id)>0).map(v=>[v.size,v.id]));
      const price=Math.round((Number(p.sale_price)||Number(p.price))*100);
      const name=p.title?.pt || (typeof p.title==='string' && p.title);
      if(name && price>0 && Object.keys(sizes).length && p.image)associated.push({name,brand:p.brand || '',price,sizes,image:p.image,discounted:price<Math.round(Number(p.price)*100)});
    }
    if(associated.length)render();
  }
  let railObserver;
  function render(){
    railObserver?.disconnect();
    const voucher=wheelPrizes.length||testCode()?coupon():null;
    const eligibleRows=rows.filter(r=>!r.querySelector('.rdc-shop-prd-price-old,.rdc-shop-prd-price-before,del,s')&&!/postal de natal|cartão presente/i.test(r.textContent));
    const eligible=Math.min(subtotal,eligibleRows.reduce((v,r)=>v+cents(r.querySelector('.rdc-shop-prd-price-current')),0));
    const panel=section.querySelector('[data-vale]');panel.replaceChildren();
    const appliedVoucher=document.querySelector('#rdc-shop-order-resume-desktop')?.textContent.match(VOUCHER_APPLIED);
    // A gift campaign the member did not win (e.g. left by a test link) gives way to the member's own prize.
    let gift=campaignPrize();if(gift && !testCode() && wheelPrizes.length && !wheelPrizes.some(w=>w.prize===gift))gift=null;
    let typed=typedCode();
    if(typed && gift && prizeOf(typed)===gift){sessionStorage.removeItem('nc-premio');typed=null}
    let voucherPrize=(appliedVoucher && prizeOf(appliedVoucher[0])) || null;
    if(!voucherPrize){const p=voucherByAmount();if(p && (wheelPrizes.some(w=>w.prize===p) || prizeOf(typed)===p))voucherPrize=p}
    if(voucherPrize && prizeOf(typed)===voucherPrize){sessionStorage.removeItem('nc-premio');typed=null}
    const added=gift?null:giftAdded();
    if(added && prizeOf(typed)===added){sessionStorage.removeItem('nc-premio');typed=null}
    // Test links: a prize already in the order (the member's own voucher) leaves first, as when changing tabs.
    const testRemoval=document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]'),test=testCode();
    if(test && testRemoval && (voucherPrize||voucherByAmount())!==prizeOf(test) && sessionStorage.getItem('nc-teste-limpo')!==test){
      sessionStorage.setItem('nc-teste-limpo',test);sessionStorage.removeItem('nc-premio-auto');resume();location.href=testRemoval.href;return;
    }
    if(test && gift && gift!==prizeOf(test) && sessionStorage.getItem('nc-teste-limpo')!==test){
      sessionStorage.setItem('nc-teste-limpo',test);sessionStorage.removeItem('nc-oferta-auto');submitCode(test);return;
    }
    const appliedPrize=voucherPrize || gift || added || null;
    let pick=null;
    if(wheelPrizes.length){
      // The prize chosen in the tabs, else the one in use, else the first already reached, else the first.
      pick=wheelPrizes.find(w=>w.code===sessionStorage.getItem('nc-premio-escolhido')) || (appliedPrize && wheelPrizes.find(w=>w.prize===appliedPrize)) || wheelPrizes.find(w=>eligible>=w.prize.min) || wheelPrizes[0];
      if(!appliedPrize && !testCode())typed=null;
    }
    const prize=appliedPrize || (pick && pick.prize) || (voucher && prizeOf(voucher.dataset.code)) || prizeOf(typed);
    const applied=!!(voucherPrize || gift || added);
    const min=prize?.min ?? 6000;
    const gap=Math.max(0,min-eligible);
    lastEligible=eligible;
    // Backup for Rita's rule (postals and gift cards do not count) if a coupon lacks the catalogue 779 restriction.
    const removal=document.querySelector('#rdc-shop-order-resume-desktop a[href*="delVoucher"]');
    if(voucherPrize && gap && removal && !sessionStorage.getItem('nc-vale-retirado')){
      sessionStorage.setItem('nc-vale-retirado',String(gap));resume();location.href=removal.href;return;
    }
    if(applied && !gap)sessionStorage.removeItem('nc-vale-retirado');
    const removed=!applied && valeRemoved;
    document.querySelectorAll('.desconto-card[data-code]').forEach(e=>{const p=prizeOf(e.dataset.code);if(p)e.style.display=eligible<p.min?'none':''});
    if(ritaView && (prize || removed)){
      panel.innerHTML='<small></small><p></p>';
      panel.firstChild.textContent=wheelPrizes.length>1?'OS TEUS PRÉMIOS DA RODA DA SORTE ('+wheelPrizes.length+')':'PRÉMIO DA RODA DA SORTE';
      const description=panel.querySelector('p');
      if(wheelPrizes.length){
        panel.firstChild.after(prizeTabs(pick,appliedPrize));
        if(wheelPrizes.length>1){const note=document.createElement('p');note.className='premio-nota';note.textContent='Os prémios não são acumuláveis: escolhe o que queres usar nesta encomenda. Os outros ficam guardados até ao fim da validade.';panel.querySelector('.premio-tabs').after(note)}
      }
      if(pick&&!applied&&!gap&&!testCode()){
        description.textContent='Já atingiste o mínimo para usar este prémio.';
      }else if(gap && !applied){
        // Rita's texts (Claude design, 8 Dec).
        // Rita, 09/12: the tabs show the prize and its minimum.
        description.innerHTML='<strong>Estás quase!</strong> Faltam <b></b> para ganhares o teu prémio da roda da sorte.';
        description.querySelector('b').textContent=money(gap);
      }else{
        // Rita, 9 Dec: the design's text.
        if(prize && prize.campaign!==557){
          // Rita, 09/12: «Prémio garantido» box.
          const name=prize.name.charAt(0).toUpperCase()+prize.name.slice(1);
          const ok=added===prize?'A oferta já está na tua encomenda.':!prize.campaign?'O desconto de '+prize.name.split(' para')[0]+' é aplicado no total da encomenda.':prize.campaign===558?'Escolhes o tamanho antes de finalizar.':(prize.choose||'');
          description.className='premio-ok';
          description.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2E9E4F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><span><strong></strong> <span></span></span>';
          description.querySelector('strong').textContent='Prémio garantido: '+name+'.';
          description.querySelector('span span').textContent=ok;
        } else description.innerHTML='<strong>Boa! Já chegaste lá.</strong> O teu prémio da roda da sorte já fica nesta compra.';
        if(added===prize && prize.campaign===557){const done=document.createElement('span');done.textContent=' A oferta já está na tua encomenda.';description.append(done)}
        else if(prize?.choose && prize.campaign===557){const choose=document.createElement('span');choose.textContent=' '+prize.choose;description.append(choose)}
        if(prize?.campaign===557 && added!==prize){const note=document.createElement('strong');note.className='vans-stock-note';note.textContent=' Limitado ao stock existente.';description.append(note)}
      }
      const progress=document.createElement('progress');
      progress.max=min;progress.value=applied?min:Math.min(eligible,min);
      progress.setAttribute('aria-label','Valor elegível para o prémio da roda da sorte');
      progress.setAttribute('aria-valuetext',gap && !applied?money(eligible)+' de '+euros(min):'Mínimo de '+euros(min)+' atingido');
      if(removed){const note=document.createElement('p');note.textContent='Retirámos o vale: os postais e cartões presente não contam para os '+euros(min)+'.';description.after(note)}
      if(description.classList.contains('premio-ok'))description.before(progress);else panel.append(progress);
      if(gift?.campaign===557 && !gap){
        // Rita's layout: bar first, then prize picture and text, then the picker.
        const row=document.createElement('div'),img=document.createElement('img');
        row.className='vans-premio';img.alt='Vans à tua escolha';
        progress.after(row);row.append(img,description);
      }
      if(gap && !applied){
        const labels=document.createElement('div');
        labels.className='vale-montantes';
        labels.innerHTML='<span></span><span></span>';
        labels.firstChild.textContent=money(eligible);labels.lastChild.textContent=euros(min);
        panel.append(labels);
      }
    }
    if(pick&&!applied&&!gap&&!testCode()){
      const btn=document.createElement('button');btn.type='button';
      btn.textContent=prize.campaign?'Ativar a minha oferta':'Aplicar o meu vale';
      btn.onclick=()=>submitCode(pick.code);panel.append(btn);
    }else if(gift?.campaign===557 && !gap){
      if(!ritaView){const p=document.createElement('p');p.textContent='Prémio da roda · '+gift.won+'. '+gift.choose;panel.append(p)}
      const box=document.createElement('div');box.className='vans-picker';panel.append(box);vansPicker(box);
    }else if(gift && !gap){
      // Gift active: Redicom's own «Ativar» drawer lists the models and sizes.
      if(!ritaView){const p=document.createElement('p');p.textContent='Prémio da roda · '+gift.won+'. '+(gift.choose||'');panel.append(p)}
      const b=document.createElement('button');b.type='button';b.textContent='Escolher a oferta';
      b.onclick=()=>document.querySelector('#wp-campaigns .rdc-campaign-'+gift.campaign+' .btn-activate')?.click();
      if(SINGLE_GIFT[gift.campaign]){
        if(giftInCart(gift.campaign)){const p=document.createElement('p');p.className='premio-junto';p.textContent='A oferta já está na tua encomenda.';b.hidden=true;panel.append(p)}
        else{
        b.textContent='Juntar a oferta à encomenda';b.onclick=()=>{b.disabled=true;b.textContent='A juntar à encomenda…';addSingleGift(gift.campaign)}}
      }
      panel.append(b);
      // Fewer steps (user, 10/12): the first time the gift is active, join it (one option) or open its size list.
      if(!b.hidden && sessionStorage.getItem('nc-oferta-auto')!==String(gift.campaign)){sessionStorage.setItem('nc-oferta-auto',String(gift.campaign));setTimeout(()=>b.click(),SINGLE_GIFT[gift.campaign]?0:600)}
    }else if(added){
      if(!ritaView){const p=document.createElement('p');p.textContent='Prémio da roda · '+added.won+'. A oferta já está na tua encomenda.';panel.append(p)}
    }else if(!ritaView && voucherPrize){panel.textContent='Vale da roda de '+(prize?.name.split(' para')[0] || '5 €')+' aplicado.'} else if(!applied && typed && !gap){
      // Gift code kept from an earlier attempt: apply it now that the minimum is met.
      const b=document.createElement('button');b.type='button';b.textContent='Ativar a minha oferta';b.hidden=ritaView;b.onclick=()=>submitCode(typed);panel.append(b);
      const tried=sessionStorage.getItem('nc-premio-auto');
      if(tried!==typed){sessionStorage.setItem('nc-premio-auto',typed);autoApplied=true;queueMicrotask(()=>b.click())}else if(!autoApplied)b.hidden=false;
    } else if(!applied && (voucher || (!ritaView && gap))){
      if(!ritaView){
      const p=document.createElement('p');p.textContent=(removed?'Retirámos o vale: os postais e cartões presente não contam para os '+euros(min)+'. ':'')+(gap?(voucher?'Estás quase! ':'Se ganhaste o vale de 5 € na roda, este é o mínimo da campanha. ')+'Faltam '+money(gap)+' em artigos elegíveis para chegares aos '+euros(min)+'.':'Prémio da roda · '+(prize?.name || '5 € para as tuas prendas')+' em compras a partir de '+euros(min)+' em artigos sem desconto.');
      panel.append(p);
      }
      if(!gap && voucher){const b=document.createElement('button');b.type='button';b.textContent='Aplicar o meu prémio da roda';b.hidden=ritaView;b.onclick=()=>{resume();voucher.click();const form=[...document.querySelectorAll('.frmVouchers')].find(f=>[...f.querySelectorAll('input')].some(i=>i.value===voucher.dataset.code));form?.querySelector('button[type=submit],input[type=submit]')?.click()};panel.append(b);
        let pending;try{pending=JSON.parse(sessionStorage.getItem('nc-revalidate'))}catch{}
        if(pending){sessionStorage.removeItem('nc-revalidate');if(pending.until>Date.now()&&pending.code.toUpperCase()===voucher.dataset.code.toUpperCase())queueMicrotask(()=>b.click())}
        // Rita's view has no button: apply the voucher once by itself; show the button if Redicom did not keep it.
        else if(ritaView && pick && pick.prize===prizeOf(voucher.dataset.code)){const tried=sessionStorage.getItem('nc-vale-auto');if(tried!==voucher.dataset.code){sessionStorage.setItem('nc-vale-auto',voucher.dataset.code);autoApplied=true;queueMicrotask(()=>b.click())}else if(!autoApplied)b.hidden=false}
      }
    }
    const suggestions=section.querySelector('[data-suggest]');suggestions.replaceChildren();
    if(ritaView && (applied || (prize && !gap)))return;
    const suggestionGap=ritaView && (!prize || applied)?0:gap;
    const seen=new Set(names);
    const useAssociations=ritaView && associated.length>0;
    const matches=(useAssociations?associated:products).filter(p=>{
      const n=p.name.toLowerCase();if(seen.has(n) || (suggestionGap && p.discounted))return false;
      if(useAssociations){seen.add(n);return true}
      if(!suggestionGap&&p.price>subtotal*.3)return false;
      if(/camurça|nobuck/.test(n)&&!suede)return false;
      if(/crep protect/.test(n)?!footwear:!(footwear||clothing))return false;
      seen.add(n);return true;
        });
    const completes=matches.filter(p=>p.price>=suggestionGap);
    const sorted=(suggestionGap && completes.length?completes:matches).sort((a,b)=>suggestionGap?Math.abs(a.price-suggestionGap)-Math.abs(b.price-suggestionGap):0);
    // Only products whose page confirmed stock; the rest are checked and render() runs again when they answer.
    const shortlist=[];
    for(const p of sorted){
      if(liveStock(p))shortlist.push(p);
      if(useAssociations && shortlist.length+stockWaiting.size>=10)break;
    }
    const chosen=shortlist.slice(0,useAssociations?8:7);
    if(ritaView && !useAssociations){
      const groups=new Map();
      for(const product of shortlist){
        const family=/crep protect/i.test(product.name)?'cuidado':product.name.split(' ')[0];
        if(!groups.has(family))groups.set(family,[]);
        groups.get(family).push(product);
      }
      chosen.length=0;
      for(let index=0;index<shortlist.length && chosen.length<7;index++){
        for(const group of groups.values())if(group[index] && chosen.length<7)chosen.push(group[index]);
      }
    }
    if(ritaView && !suggestionGap && gazelle){
      const socks={name:'Meias de Cano Médio Adidas 3-Stripes Brancas (3 Pares)',price:1499,image:'https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/JV7401_1.jpg?v=1778748475',sizes:{M:408951,L:408950}};
      const cap={name:'Boné Adidas Adicolor Classic Trefoil Baseball Castanho',price:1999,image:'https://1565619539.rsc.cdn77.org/images_prods_static/SKU_GROUP/KC8037_1.jpg?v=1772558328',sizes:{'XS/S':407635}};
      const pool=shortlist.slice();
      for(const extra of [cap,socks]){
        if(!names.includes(extra.name.toLowerCase()) && extra.price<=subtotal*.3 && liveStock(extra))pool.push(extra);
      }
      const order=['revitalizante','classic trefoil baseball castanho','essentials caqui','protetor impermeável','trucker bege','essentials branca','cano médio adidas','borracha crep'];
      chosen.length=0;
      for(const term of order){
        const item=pool.find(p=>p.name.toLowerCase().includes(term));
        if(item)chosen.push(item);
      }
    }
    if(chosen.length){const title=document.createElement('h2'),rail=document.createElement('div');title.textContent=suggestionGap?(completes.length?'Junta um destes artigos e chega lá':'Artigos para te aproximares do mínimo'):'Combina com o que tens no carrinho';rail.className='rail';chosen.forEach(p=>rail.append(card(p)));suggestions.append(title,rail)}
    if(ritaView && chosen.length){
      const rail=suggestions.querySelector('.rail');
      const nav=document.createElement('div');
      nav.className='suggest-nav';
      suggestions.prepend(nav);
      nav.append(suggestions.querySelector('h2'));
      const arrows=[-1,1].map(direction=>{
        const button=document.createElement('button');
        button.type='button';
        button.textContent=direction<0?'‹':'›';
        button.setAttribute('aria-label',direction<0?'Sugestão anterior':'Sugestão seguinte');
        button.onclick=()=>rail.scrollBy({left:direction*(rail.firstElementChild.offsetWidth+parseFloat(getComputedStyle(rail).columnGap)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        nav.append(button);
        return button;
      });
      const updateArrows=()=>{
        arrows[0].disabled=rail.scrollLeft<=1;
        arrows[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1;
      };
      rail.addEventListener('scroll',updateArrows,{passive:true});
      railObserver=new ResizeObserver(updateArrows);
      railObserver.observe(rail);
      updateArrows();
    }
  }
  if(!list)return;
  render();
  loadAssociations().catch(()=>{});
  readTestLink().catch(()=>{}).finally(()=>loadWheelPrizes().catch(()=>{}));
  const footer=document.querySelector('#wrapper-shoppingbag-shop-footer');
  if(footer){let current=coupon();new MutationObserver(()=>{const next=coupon();if(next!==current){current=next;render()}}).observe(footer,{childList:true,subtree:true})}
})();

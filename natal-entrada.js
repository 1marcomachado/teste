(()=>{
  const cdn='https://cdn.jsdelivr.net/gh/1marcomachado/teste@';
  function load(path){
    const script=document.createElement('script');
    script.src=cdn+path;
    document.head.append(script);
  }
  load('1d164b7/natal-topbar-2026.js');
  if(location.origin==='https://www.bzronline.com' && location.pathname==='/pt/' && new URLSearchParams(location.search).get('natal-piloto')==='vale5'){load('d0225667dbca6e49449bd88d05ed568e261a00b1/natal-piloto-vale5.js');}
  const onGuide=/_(3546|3547)\.html$/.test(location.pathname);
  if(location.hostname==='www.bzronline.com' && !onGuide && new URLSearchParams(location.search).get('natal-demo')==='1'){
    load('211576361ce2539295cda9e58ab36e3d09eb872d/natal-demo-2026.js');
  }
})();

if(location.hostname==='www.bzronline.com'&&new URLSearchParams(location.search).get('natal-demo')==='1'){
  const style=document.createElement('style');
  style.textContent='@media(max-width:700px){.nw-widget .nw-dialog.nw-won .nw-layout .nw-prize-photo{width:min(100%,150px);height:clamp(112px,36vw,140px);max-width:100%;object-fit:contain;background:radial-gradient(ellipse at center,rgba(255,248,219,.33),rgba(255,248,219,.18) 40%,transparent 72%)}}';
  style.textContent += "@media (max-width: 700px) {\n  .nw-widget .nw-dialog.nw-won .nw-layout .nw-wheel {\n    grid-area: 2 / 1;\n    align-self: center;\n    justify-self: center;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-layout .nw-prize-photo {\n    grid-area: 2 / 2;\n    align-self: center;\n    justify-self: center;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-layout:not(:has(.nw-prize-photo)) .nw-wheel { grid-column: 1 / -1; }\n  .nw-widget .nw-dialog.nw-won .nw-result > :is(.nw-kicker,h3,h3 + p) {\n    grid-column: 1 / -1;\n    justify-self: center;\n    text-align: center;\n    max-width: 100%;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-result > .nw-kicker { grid-row: 3; }\n  .nw-widget .nw-dialog.nw-won .nw-result > h3 { grid-row: 4; }\n  .nw-widget .nw-dialog.nw-won .nw-result > h3 + p { grid-row: 5; }\n}\n";
  style.textContent += "@media (min-width:701px) {\n  .nw-widget .nw-dialog.nw-busy .nw-layout .nw-left {\n    display:grid;\n    grid-template-rows:auto minmax(0,1fr);\n    justify-items:center;\n    padding:16px 32px 38px;\n    row-gap:12px;\n    box-sizing:border-box;\n  }\n  .nw-widget .nw-dialog.nw-busy .nw-layout .nw-heading {\n    position:static;\n    margin:0;\n  }\n  .nw-widget .nw-dialog.nw-busy .nw-layout .nw-wheel {\n    position:relative;\n    inset:auto;\n    translate:none;\n    align-self:center;\n    margin:0;\n    height:auto;\n    max-height:100%;\n    max-width:100%;\n    aspect-ratio:1;\n    width:auto;\n    justify-self:stretch;\n    margin-inline:auto;\n    height:min(410px,44dvh,100%);\n  }\n}\n";
  document.head.append(style);
}

;(() => {
  const url = new URL(location.href);
  const invite = /^#convite=([\w-]{43})$/.exec(url.hash);
  if (url.origin !== 'https://www.bzronline.com' || url.pathname !== '/pt/' ||
      url.search !== '?natal=roda-rita' || !invite || document.getElementById('bzr-roda-rita')) return;
  const origin = 'https://bazarclub-natal-convite.peboys.workers.dev';
  const frame = document.createElement('iframe');
  frame.id = 'bzr-roda-rita';
  frame.title = 'Roda de Natal BAZARclub';
  frame.referrerPolicy = 'no-referrer';
  frame.allow = 'clipboard-write';
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483647';
  frame.src = origin + '/#' + invite[1];
  window.addEventListener('message', function receive(event) {
    if (event.origin !== origin || event.source !== frame.contentWindow) return;
    if (event.data === 'roda-carrinho') location.assign('/checkout/v1/?id=1');
    if (event.data === 'roda-fechar') {
      frame.remove();
      history.replaceState(history.state, '', '/pt/');
      window.removeEventListener('message', receive);
    }
  });
  document.body.appendChild(frame);
  frame.focus();
})();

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
    load('3b6f21f8d459d0aa3730ac6598a8a47b20d38a5a/natal-demo-2026.js');
  }
})();

if(location.hostname==='www.bzronline.com'&&new URLSearchParams(location.search).get('natal-demo')==='1'){
  const style=document.createElement('style');
  style.textContent='@media(max-width:700px){.nw-widget .nw-dialog.nw-won .nw-layout .nw-prize-photo{width:min(100%,150px);height:clamp(112px,36vw,140px);max-width:100%;object-fit:contain;background:radial-gradient(ellipse at center,rgba(255,248,219,.33),rgba(255,248,219,.18) 40%,transparent 72%)}}';
  style.textContent += "@media (max-width: 700px) {\n  .nw-widget .nw-dialog.nw-won .nw-layout .nw-wheel {\n    grid-area: 2 / 1;\n    align-self: center;\n    justify-self: center;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-layout .nw-prize-photo {\n    grid-area: 2 / 2;\n    align-self: center;\n    justify-self: center;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-layout:not(:has(.nw-prize-photo)) .nw-wheel { grid-column: 1 / -1; }\n  .nw-widget .nw-dialog.nw-won .nw-result > :is(.nw-kicker,h3,h3 + p) {\n    grid-column: 1 / -1;\n    justify-self: center;\n    text-align: center;\n    max-width: 100%;\n  }\n  .nw-widget .nw-dialog.nw-won .nw-result > .nw-kicker { grid-row: 3; }\n  .nw-widget .nw-dialog.nw-won .nw-result > h3 { grid-row: 4; }\n  .nw-widget .nw-dialog.nw-won .nw-result > h3 + p { grid-row: 5; }\n}\n";
  document.head.append(style);
}

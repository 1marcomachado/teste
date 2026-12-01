(()=>{
  const cdn='https://cdn.jsdelivr.net/gh/1marcomachado/teste@';
  function load(path){
    const script=document.createElement('script');
    script.src=cdn+path;
    document.head.append(script);
  }
  load('1d164b7/natal-topbar-2026.js');
  if(location.origin==='https://www.bzronline.com' && location.pathname==='/pt/' && new URLSearchParams(location.search).get('natal-piloto')==='vale5'){load('93e0ee9a60e27be645333a1586856838168540bb/natal-piloto-vale5.js');}
  const onGuide=/_(3546|3547)\.html$/.test(location.pathname);
  if(location.hostname==='www.bzronline.com' && !onGuide && new URLSearchParams(location.search).get('natal-demo')==='1'){
    load('3b6f21f8d459d0aa3730ac6598a8a47b20d38a5a/natal-demo-2026.js');
  }
})();

(()=>{
  const cdn='https://cdn.jsdelivr.net/gh/1marcomachado/teste@';
  function load(path){
    const script=document.createElement('script');
    script.src=cdn+path;
    document.head.append(script);
  }
  load('1d164b7/natal-topbar-2026.js');
  const onGuide=/_(3546|3547)\.html$/.test(location.pathname);
  if(location.hostname==='www.bzronline.com' && !onGuide && new URLSearchParams(location.search).get('natal-demo')==='1'){
    load('6089b5fee84daaa30a6aea0a20718829088eb8f7/natal-demo-2026.js');
  }
})();

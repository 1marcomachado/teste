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
    load('0db6ceed0fc9d3804701c40560f3041e1074b138/natal-demo-2026.js');
  }
})();

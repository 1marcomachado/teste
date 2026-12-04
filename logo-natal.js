;(() => {
  const style = document.createElement('style');
  style.textContent = 'a.logo img[src*="/sysimages/logo-bzr_new.svg"]{content:url("https://cdn.jsdelivr.net/gh/1marcomachado/teste@be9ea27db1f0a252ff7decaee8f7a3c4341b9660/bzr-logo-natal-2026.svg");width:96px!important;height:48px!important;object-fit:contain} @media(max-width:767px){a.logo img[src*="/sysimages/logo-bzr_new.svg"]{width:64px!important;height:32px!important}}';
  document.head.append(style);
})();

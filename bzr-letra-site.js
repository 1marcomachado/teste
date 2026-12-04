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

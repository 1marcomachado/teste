(() => {
  if (!['www.bzronline.com', 'bzronline.com'].includes(location.hostname)) return;
  if (new URLSearchParams(location.search).get('mostra_letra') === 'nao') return;

  const id = 'bzr-tipografia-natal';
  if (document.getElementById(id)) return;

  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    @font-face {
      font-family: 'BZR Oswald';
      src: url('https://fonts.gstatic.com/s/oswald/v57/TK3_WkUHHAIjg75cFRf3bXL8LICs1xZosUZiZQ.woff2') format('woff2');
      font-style: normal;
      font-weight: 700;
      font-display: optional;
    }
    :is(#main, #containerSite) :is(.contentTitles_title, .contentTitles_subtitle,
      .contentTitles_button, .contentTitles_link, .banner16 .contentTitles_description,
      .product-info .name h1, .title_list_1, .nt-question h1, .nt-options button strong, .nt-button) {
      font-family: 'BZR Oswald', 'Oswald-Regular', 'Arial Narrow', sans-serif !important;
      font-weight: 700 !important;
      text-transform: uppercase;
    }
    :is(#main, #containerSite) :is(.contentTitles_subtitle, .contentTitles_button,
      .banner16 .contentTitles_description, .product-info .name h1, .title_list_1,
      .nt-question h1, .nt-options button strong, .nt-button) {
      height: auto;
      max-width: 100%;
      white-space: normal;
      overflow-wrap: break-word;
      line-height: 1.5;
    }
    :is(#main, #containerSite) :is(.contentTitles_description2,
      .wrapper-banner:not(.banner16) .contentTitles_description,
      .prod-info-cb-name, .item-name, .nt-card h3, .nt-question p, .product-info .sizes .check span) {
      font-family: 'Metrocity-Book', Metrocity, Arial, sans-serif !important;
    }
    :is(#main, #containerSite) :is(form label, form button[type="submit"]:not(.nt-button),
      form input[type="submit"], .prod-info-cb-price) {
      font-family: 'Metrocity-Bold', Metrocity, Arial, sans-serif !important;
    }
  `;
  document.head.appendChild(style);
})();

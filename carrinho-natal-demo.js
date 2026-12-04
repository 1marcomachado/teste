(() => {
  const params = new URLSearchParams(location.search);
  if (location.origin !== 'https://www.bzronline.com' || location.pathname !== '/pt/' || params.get('natal-demo') !== '1' || params.get('natal') !== 'carrinho' || document.getElementById('natal-native-cart')) return;
  const frame = document.createElement('iframe');
  frame.id = 'natal-native-cart';
  frame.title = 'Pré-visualização do carrinho Redicom';
  frame.setAttribute('sandbox', 'allow-same-origin');
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100dvh;border:0;background:white;z-index:2147483647';
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    const main = doc && doc.querySelector('#main');
    if (!main) return;
    // Leave the actual basket in read-only mode while reviewing the campaign.
    for (const link of doc.querySelectorAll('a[href]')) link.removeAttribute('href');
    for (const field of doc.querySelectorAll('input,button,select,textarea')) field.disabled = true;
    const list = main.querySelector('.wrapper-shoppingbag-product-list');
    const header = main.querySelector('#wp-header') || main.querySelector('h1')?.parentElement;
    if (!header) return;
    const note = doc.createElement('p');
    note.textContent = 'Pré-visualização de Natal · Os artigos e os valores são os do teu carrinho.';
    note.style.cssText = 'font-size:13px;margin:12px 0;color:#555';
    header.append(note);
    if (!list) return;
    const block = doc.createElement('section');
    block.className = 'container';
    block.setAttribute('aria-label','Natal');
    block.innerHTML = '<div style="border-top:1px solid #ddd;padding:16px 0"><details><summary style="cursor:pointer;font-weight:600">Junta um postal de Natal à prenda · 2 €</summary><div data-postais style="display:flex;gap:12px;overflow-x:auto;padding:14px 0"></div><p role="status"></p></details></div>';
    const cards = [["Postal de Natal Gato", 200, "https://1565619539.rsc.cdn77.org/temp/1764859512_a625059e9b48d7b17aef6fff0a0d49d7.jpg"], ["Postal de Natal Hold My Wine", 200, "https://1565619539.rsc.cdn77.org/temp/1764859462_e514dd138247195efb8ac9d8cc450a35.jpg"], ["Postal de Natal Aviso", 200, "https://1565619539.rsc.cdn77.org/temp/1764859650_10447c2c15d7cbda8efea2cec3394fc2.jpg"], ["Postal de Natal C\u00e3o", 200, "https://1565619539.rsc.cdn77.org/temp/1764859327_66e99a2c76328a7e52ad1bedea2bff79.jpg"], ["Postal de Natal Pai Natal", 200, "https://1565619539.rsc.cdn77.org/temp/1764859229_3a2a4949274425f25c1cd167bbee1f2f.jpg"], ["Postal de Natal O Postal", 200, "https://1565619539.rsc.cdn77.org/temp/1764859583_6b93822f6a186c7fcccb458b63d6ae57.jpg"]];
    for (const [name,,src] of cards) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.style.cssText = 'flex:0 0 124px;padding:4px;background:white;border:1px solid #ddd;color:inherit;cursor:pointer;font:inherit';
      const image = doc.createElement('img');
      image.src = src;
      image.alt = '';
      image.style.cssText = 'width:100%;height:100px;object-fit:contain;display:block';
      button.append(image, name);
      button.setAttribute('aria-pressed','false');
      button.onclick = () => {
        const selected = button.getAttribute('aria-pressed') !== 'true';
        for(const other of block.querySelectorAll('button')) {other.setAttribute('aria-pressed','false');other.style.borderColor='#ddd';}
        button.setAttribute('aria-pressed',String(selected));
        if(selected) button.style.borderColor='#222';
        block.querySelector('[role=status]').textContent = selected ? name + ' · 2 € na pré-visualização.' : '';
      };
      block.querySelector('[data-postais]').append(button);
    }
    list.after(block);
  });
  frame.src = '/checkout/v1/?id=1';
  document.body.append(frame);
  document.documentElement.style.overflow = 'hidden';
  document.title = 'Carrinho de Natal · BZR';
})();
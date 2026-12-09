// Natal 2026 wheel: before Redicom sees a wheel prize code (NT-…), the bzrac worker confirms that this
// client won it. Runs for every visitor of the cart; the Natal demo cart has its own copy of this check.
// Fails open when the worker does not answer: Redicom still allows one use per registered client.
(() => {
  if (location.origin !== 'https://www.bzronline.com' || !location.pathname.startsWith('/checkout/')) return;
  if (/natal-demo=1/.test(location.search) || Number(sessionStorage.nc) > Date.now()) return;
  if (window.__natalRodaCarrinho) return;
  window.__natalRodaCarrinho = true;
  const api = 'https://bzrac.peboys.workers.dev/natal/roda/verificar';
  const userId = ([...document.scripts].map(s => s.textContent.match(/'user_id':\s*'(\d{1,20})'/)).find(Boolean) || [])[1] || '';
  const saved = () => {
    for (const store of [localStorage, sessionStorage]) {
      try { const value = JSON.parse(store.getItem('nc-roda') || 'null'); if (value?.token) return value; } catch {}
    }
    return null;
  };
  async function wonByClient(code) {
    try {
      const body = {code}, mine = saved();
      // A token saved by another shop account on this browser is not this client's.
      if (mine && (!mine.userId || mine.userId === userId)) body.token = mine.token;
      if (userId) body.id_utilizador = userId;
      const response = await fetch(api, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body), credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(8000)});
      if (!response.ok) return true;
      const data = await response.json();
      if (data.token) { try { localStorage.setItem('nc-roda', JSON.stringify({userId, token: data.token})); } catch {} }
      return data.ok !== false;
    } catch { return true; }
  }
  function say(form, text) {
    let note = form.parentNode.querySelector('.nc-roda-aviso');
    if (!note) {
      note = document.createElement('p');
      note.className = 'nc-roda-aviso';
      note.setAttribute('role', 'status');
      note.style.cssText = 'margin:8px 0 0;font-size:13px;line-height:1.4;color:#b3261e';
      form.after(note);
    }
    note.textContent = text;
  }
  document.addEventListener('submit', e => {
    const form = e.target.closest?.('.frmVouchers');
    const code = form && [...form.querySelectorAll('input')].map(i => i.value.trim().toUpperCase()).find(v => /^NT-[A-Z0-9-]{2,40}$/.test(v));
    if (!code) return;
    if (form.dataset.ncRodaOk === code) { delete form.dataset.ncRodaOk; return; }
    e.preventDefault(); e.stopImmediatePropagation();
    say(form, 'Confirmando tu premio de la ruleta…');
    wonByClient(code).then(ok => {
      if (ok) {
        form.parentNode.querySelector('.nc-roda-aviso')?.remove();
        form.dataset.ncRodaOk = code;
        const button = form.querySelector('button[type=submit],input[type=submit]');
        if (button) button.click(); else form.requestSubmit();
        return;
      }
      say(form, 'Este premio de la ruleta no está asociado a esta cuenta. Abre la ruleta de Navidad y entra con el e-mail con el que giraste, o usa la cuenta BAZARclub con la que ganaste el premio.');
    });
  }, true);
})();

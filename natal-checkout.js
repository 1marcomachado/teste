// Natal 2026 checkout entry, loaded by expression 306 (a field limited to 300 characters).
// From 09/12 Rita's Natal cart runs for every visitor of the PT cart (it stops by itself on 25/12). It carries its own
// check of wheel codes; natal-roda-carrinho.js makes the same check wherever the cart did not install it.
const cdn = 'https://cdn.jsdelivr.net/gh/1marcomachado/teste@';
import(cdn + '98fef0393c6ede0beeefc3647dcb35b37fb9e983/nc-rita-associacoes.js')
  .catch(() => {})
  .finally(() => import(cdn + 'a3e9ccc366f97412f3bab5a095fa9fdd1dab9716/natal-roda-carrinho.js'));

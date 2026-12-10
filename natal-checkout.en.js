// Natal 2026 checkout entry, loaded by expression 306 (a field limited to 300 characters).
// From 09/12 Rita's Natal cart runs for every visitor of the EN cart (expression 306, EN field) (it stops by itself on 25/12). It carries its own
// check of wheel codes; natal-roda-carrinho.js makes the same check wherever the cart did not install it.
const cdn = 'https://cdn.jsdelivr.net/gh/1marcomachado/teste@';
import(cdn + '54eeb4bc666cf9d4cdbdb73adccc19e0aa67cc0a/nc-rita-associacoes.en.js')
  .catch(() => {})
  .finally(() => import(cdn + '0c637793b5670b615d049ee1a4846d9e9fb24201/natal-roda-carrinho.en.js'));

// That's Suber store. Prices and Gumroad links live on each <article class="item"> in store/index.html.
Liquid.place(document.getElementById('subi'), 'Mascot', { shape: 'triangle', tone: 'blue' });
const $ = (id) => document.getElementById(id);
const items = [...document.querySelectorAll('.item')];
items.forEach((el) => {
  if (el.dataset.price) el.querySelector('.price').textContent = el.dataset.price;
  if (el.dataset.buy) el.querySelector('.flag').remove();
});
function pick(id) {
  const el = items.find((i) => i.dataset.id === id), buy = $('p-buy');
  $('p-name').textContent = el.querySelector('h3').textContent;
  $('p-text').textContent = el.querySelector('p').textContent;
  $('p-price').textContent = el.querySelector('.price').textContent;
  document.querySelector('.stage use').setAttribute('href', '#p-' + id);
  document.querySelectorAll('.options button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
  if (el.dataset.buy) { buy.href = el.dataset.buy; buy.removeAttribute('aria-disabled'); buy.textContent = 'Buy now'; }
  else { buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); buy.textContent = 'Coming soon'; }
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); });
pick('device');

/* Aurelia Fine Jewellery – shared script */
const BRAND = 'Aurelia';
const WHATSAPP = '919876543210'; // client's WhatsApp number, country code first, no +
const money = n => '₹' + n.toLocaleString('en-IN');

/* ---------- Illustrated jewellery (replace with real photography via the `img` field) ---------- */
let gid = 0;
function art(type, gem = '#e8f3ff') {
  const g = 'g' + (++gid);
  const defs = `<defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dfae"/><stop offset=".5" stop-color="#b8935a"/><stop offset="1" stop-color="#7a5a2b"/></linearGradient>
    <radialGradient id="${g}s" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${gem}"/><stop offset="1" stop-color="${gem}" stop-opacity=".55"/></radialGradient></defs>`;
  const stone = (x, y, r) => `<g transform="translate(${x} ${y})"><polygon points="${-r},0 ${-r/2},${-r*.8} ${r/2},${-r*.8} ${r},0 0,${r*1.1}" fill="url(#${g}s)" stroke="url(#${g})" stroke-width="2"/><path d="M${-r},0H${r}M${-r/2},${-r*.8}L0,${r*1.1}L${r/2},${-r*.8}" stroke="#fff" stroke-opacity=".6" stroke-width="1" fill="none"/></g>`;
  let b = '';
  if (type === 'ring') b = `<ellipse cx="100" cy="128" rx="52" ry="54" fill="none" stroke="url(#${g})" stroke-width="10"/><ellipse cx="100" cy="128" rx="41" ry="43" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/><path d="M82 78l18-14 18 14-18 12z" fill="url(#${g})"/>${stone(100, 60, 22)}`;
  if (type === 'necklace') b = `<path d="M30 40Q100 190 170 40" fill="none" stroke="url(#${g})" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M30 40Q100 190 170 40" fill="none" stroke="url(#${g})" stroke-width="1.5"/><circle cx="100" cy="128" r="3" fill="url(#${g})"/>${stone(100, 150, 20)}`;
  if (type === 'earrings') b = [58, 142].map(x => `<circle cx="${x}" cy="38" r="6" fill="url(#${g})"/><path d="M${x} 44v34" stroke="url(#${g})" stroke-width="3"/>${stone(x, 100, 18)}<circle cx="${x}" cy="140" r="7" fill="url(#${g}s)" stroke="url(#${g})" stroke-width="2"/>`).join('');
  if (type === 'bracelet') b = `<ellipse cx="100" cy="100" rx="70" ry="48" fill="none" stroke="url(#${g})" stroke-width="8"/>` + [0,1,2,3,4,5,6].map(i => { const a = Math.PI * (.12 + i * .13); return `<circle cx="${100 - 70 * Math.cos(a) * 1}" cy="${100 + 48 * Math.sin(a)}" r="6" fill="url(#${g}s)" stroke="url(#${g})" stroke-width="1.5"/>`; }).join('') + `<rect x="92" y="144" width="16" height="10" rx="3" fill="url(#${g})"/>`;
  return `<svg viewBox="0 0 200 200" role="img" aria-hidden="true">${defs}${b}</svg>`;
}

/* ---------- Catalogue ---------- */
const PRODUCTS = [
  { id: 1, name: 'Éternelle Solitaire Ring', cat: 'Rings', price: 8450, was: 0, rating: 5, badge: 'Bestseller', type: 'ring', gem: '#e6f2ff', desc: 'A timeless brilliant-cut solitaire in 18k gold vermeil, hand-set in a six-prong cathedral setting.' },
  { id: 2, name: 'Celeste Pendant Necklace', cat: 'Necklaces', price: 6900, was: 8200, rating: 5, badge: 'Sale', type: 'necklace', gem: '#f6dff0', desc: 'A delicate rose-quartz drop on a hand-finished fine chain. Layer it or wear it alone.' },
  { id: 3, name: 'Aurora Drop Earrings', cat: 'Earrings', price: 5750, was: 0, rating: 5, badge: 'New', type: 'earrings', gem: '#dff6ea', desc: 'Emerald-toned stones suspended from sculpted gold studs for effortless evening glamour.' },
  { id: 4, name: 'Soleil Tennis Bracelet', cat: 'Bracelets', price: 11200, was: 0, rating: 5, badge: 'Bestseller', type: 'bracelet', gem: '#ffffff', desc: 'A continuous line of sparkling zirconia set in polished gold, secured by a hidden clasp.' },
  { id: 5, name: 'Opaline Cocktail Ring', cat: 'Rings', price: 7300, was: 8900, rating: 4, badge: 'Sale', type: 'ring', gem: '#e9e2ff', desc: 'An oversized lavender stone framed by a sculpted halo. Bold, romantic, unforgettable.' },
  { id: 6, name: 'Marquise Layered Chain', cat: 'Necklaces', price: 4950, was: 0, rating: 5, badge: '', type: 'necklace', gem: '#fff1c9', desc: 'Two fine chains with a champagne-citrine charm, designed to stack beautifully.' },
  { id: 7, name: 'Duchess Pearl Studs', cat: 'Earrings', price: 3850, was: 0, rating: 5, badge: 'New', type: 'earrings', gem: '#fffaf0', desc: 'Lustrous pearl-inspired studs with a polished gold crown. A wardrobe essential.' },
  { id: 8, name: 'Verona Charm Bracelet', cat: 'Bracelets', price: 6200, was: 7400, rating: 4, badge: 'Sale', type: 'bracelet', gem: '#dcebff', desc: 'A graceful chain bracelet with sapphire-toned accents and an adjustable fit.' }
];
const CATS = [['Rings', 'ring', '#e6f2ff'], ['Necklaces', 'necklace', '#f6dff0'], ['Earrings', 'earrings', '#dff6ea'], ['Bracelets', 'bracelet', '#ffffff']];

/* ---------- Shared header / footer ---------- */
const page = document.body.dataset.page || 'home';
const link = (h, t, k) => `<a href="${h}" class="${page === k ? 'on' : ''}">${t}</a>`;
document.getElementById('hdr').innerHTML = `
<div class="ann">Complimentary insured shipping on orders over ₹5,000 · Certified jewellery</div>
<header class="nav"><div class="wrap">
  <div><button class="burger" aria-label="Open menu"><span></span></button>
  <ul id="menu"><li>${link('index.html', 'Home', 'home')}</li><li>${link('shop.html', 'Shop', 'shop')}</li><li>${link('about.html', 'Our Story', 'about')}</li><li>${link('contact.html', 'Contact', 'contact')}</li></ul></div>
  <a href="index.html" class="logo" aria-label="${BRAND} Fine Jewellery">${BRAND}<small>FINE JEWELLERY</small></a>
  <div class="nav-r"><button class="cart-btn" id="openCart" aria-label="Open bag">Bag <b id="cnt">0</b></button></div>
</div></header>`;
document.getElementById('ftr').innerHTML = `
<footer><div class="wrap">
 <div class="fgrid">
  <div><a class="logo" href="index.html">${BRAND}</a><p>Handcrafted fine jewellery, designed to be treasured and passed down. Every piece is certified and insured.</p></div>
  <div><h5>Explore</h5><ul><li><a href="shop.html">Shop all</a></li><li><a href="shop.html?c=Rings">Rings</a></li><li><a href="shop.html?c=Necklaces">Necklaces</a></li><li><a href="shop.html?c=Earrings">Earrings</a></li></ul></div>
  <div><h5>Maison</h5><ul><li><a href="about.html">Our story</a></li><li><a href="contact.html">Contact</a></li><li><a href="contact.html">Care guide</a></li><li><a href="contact.html">Shipping &amp; returns</a></li></ul></div>
  <div><h5>Visit</h5><ul><li>Mumbai, India</li><li>hello@aurelia-jewellery.com</li><li>+91 98765 43210</li><li>Mon–Sat · 11am–8pm</li></ul></div>
 </div>
 <div class="fbot"><span>© ${new Date().getFullYear()} ${BRAND} Fine Jewellery. All rights reserved.</span><span>BIS Hallmarked · Secure Payments · Insured Delivery</span></div>
</div></footer>
<div class="ov" id="ov"></div>
<aside class="drawer" id="drawer" aria-label="Shopping bag"><header><h3>Your Bag</h3><button class="x" id="closeCart" style="position:static" aria-label="Close">×</button></header>
<div class="items" id="items"></div><div class="dfoot"><div class="tot"><span>Total</span><span id="total">₹0</span></div><button class="btn dark" id="checkout">Pay securely</button><button class="rm" id="wa" style="margin-top:14px;display:block;width:100%;text-align:center">or order via WhatsApp</button></div></aside>
<div class="modal" id="modal"><div class="mbox" id="mbox"></div></div><div class="toast" id="toast"></div>`;

/* ---------- Cart ---------- */
let cart = JSON.parse(localStorage.getItem('aur_cart') || '[]');
const $ = s => document.querySelector(s);
function save() { localStorage.setItem('aur_cart', JSON.stringify(cart)); renderCart(); }
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); }
function addToCart(id) { const i = cart.find(c => c.id === id); i ? i.q++ : cart.push({ id, q: 1 }); save(); toast('Added to your bag'); }
function renderCart() {
  const el = $('#items'); let tot = 0, n = 0;
  el.innerHTML = cart.length ? cart.map(c => { const p = PRODUCTS.find(x => x.id === c.id); tot += p.price * c.q; n += c.q;
    return `<div class="it"><div class="t">${art(p.type, p.gem)}</div><div><h4>${p.name}</h4><div class="price">${money(p.price)}</div>
    <div class="qty"><button data-d="-1" data-id="${p.id}">−</button><span>${c.q}</span><button data-d="1" data-id="${p.id}">+</button></div></div>
    <button class="rm" data-rm="${p.id}">Remove</button></div>`; }).join('') : '<p class="empty">Your bag is empty.</p>';
  $('#total').textContent = money(tot); $('#cnt').textContent = n;
}
const drawer = open => { $('#drawer').classList.toggle('on', open); $('#ov').classList.toggle('on', open); };
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('#openCart')) drawer(true);
  if (t.closest('#closeCart') || t.id === 'ov') drawer(false);
  if (t.closest('.burger')) $('#menu').classList.toggle('on');
  if (t.dataset.d) { const i = cart.find(c => c.id == t.dataset.id); i.q += +t.dataset.d; if (i.q < 1) cart = cart.filter(c => c !== i); save(); }
  if (t.dataset.rm) { cart = cart.filter(c => c.id != t.dataset.rm); save(); }
  if (t.dataset.add) { e.stopPropagation(); addToCart(+t.dataset.add); }
  else if (t.closest('[data-view]')) openModal(+t.closest('[data-view]').dataset.view);
  if (t.id === 'checkout') pay();
  if (t.id === 'wa') whatsapp();  if (t.classList.contains('x') && t.closest('#mbox') || t.id === 'modal') $('#modal').classList.remove('on');
});
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  $('#mbox').innerHTML = `<button class="x">×</button><div class="pic">${art(p.type, p.gem)}</div><div class="txt"><span class="eyebrow" style="gap:0">${p.cat}</span><h2>${p.name}</h2>
  <div class="stars">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</div><div class="price" style="font-size:20px;margin-top:10px">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</div>
  <p>${p.desc}</p><ul><li>18k gold-plated, tarnish resistant</li><li>Certified stones · BIS hallmarked</li><li>Luxury gift box included</li><li>30-day easy returns</li></ul>
  <button class="btn dark" data-add="${p.id}" style="width:100%">Add to bag</button></div>`;
  $('#modal').classList.add('on');
}
function whatsapp() {
  if (!cart.length) return toast('Your bag is empty');
  const lines = cart.map(c => { const p = PRODUCTS.find(x => x.id === c.id); return `• ${p.name} × ${c.q} – ${money(p.price * c.q)}`; });
  const total = cart.reduce((a, c) => a + PRODUCTS.find(x => x.id === c.id).price * c.q, 0);
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(`Hello ${BRAND}, I would like to order:\n${lines.join('\n')}\nTotal: ${money(total)}`), '_blank');
}
/* ---------- Razorpay checkout (needs /api functions + env vars on Vercel) ---------- */
function loadRzp() {
  return new Promise((ok, no) => { if (window.Razorpay) return ok(); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
}
async function pay() {
  if (!cart.length) return toast('Your bag is empty');
  const btn = $('#checkout'); btn.disabled = true; btn.textContent = 'Please wait…';
  try {
    const r = await fetch('/api/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart }) });
    if (!r.ok) throw new Error('unavailable');
    const o = await r.json(); await loadRzp();
    new Razorpay({
      key: o.keyId, order_id: o.orderId, amount: o.amount, currency: o.currency, name: BRAND + ' Fine Jewellery', description: 'Your order', theme: { color: '#b8935a' },
      handler: async resp => {
        const v = await fetch('/api/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(resp) });
        if (v.ok) { cart = []; save(); drawer(false); toast('Payment successful — thank you!'); } else toast('Payment could not be verified. Please contact us.');
      }
    }).open();
  } catch (e) { toast('Online payment unavailable here — use WhatsApp to order'); }
  btn.disabled = false; btn.textContent = 'Pay securely';
}
renderCart();

/* ---------- Product cards ---------- */
function cardHTML(p) {
  return `<article class="card rv"><div class="pic" data-view="${p.id}">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}${art(p.type, p.gem)}<button class="add" data-add="${p.id}">Add to bag</button></div>
  <div class="info"><small>${p.cat}</small><h3><a href="product-${p.id}.html">${p.name}</a></h3><div class="stars">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</div><div class="price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ''}</div></div></article>`;
}
const feat = $('#featured');
if (feat) feat.innerHTML = PRODUCTS.filter(p => p.badge && p.badge !== 'Sale' || p.id === 2).slice(0, 4).map(cardHTML).join('');
const cats = $('#cats');
if (cats) cats.innerHTML = CATS.map(([n, t, g]) => `<a class="cat rv" href="shop.html?c=${n}"><div class="art">${art(t, g)}</div><div class="lbl"><h3>${n}</h3><span>${PRODUCTS.filter(p => p.cat === n).length} designs</span></div></a>`).join('');

/* ---------- Shop page ---------- */
const shop = $('#shopGrid');
if (shop) {
  let cat = new URLSearchParams(location.search).get('c') || 'All', sort = 'featured';
  const names = ['All', ...CATS.map(c => c[0])];
  $('#filters').innerHTML = names.map(n => `<button class="chip" data-c="${n}">${n}</button>`).join('');
  const draw = () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.c === cat));
    let l = PRODUCTS.filter(p => cat === 'All' || p.cat === cat);
    if (sort === 'lo') l.sort((a, b) => a.price - b.price); if (sort === 'hi') l.sort((a, b) => b.price - a.price); if (sort === 'top') l.sort((a, b) => b.rating - a.rating);
    shop.innerHTML = l.map(cardHTML).join(''); $('#res').textContent = l.length + ' pieces';
    requestAnimationFrame(() => shop.querySelectorAll('.rv').forEach(e => e.classList.add('in')));
  };
  $('#filters').onclick = e => { if (e.target.dataset.c) { cat = e.target.dataset.c; draw(); } };
  $('#sort').onchange = e => { sort = e.target.value; draw(); };
  draw();
}

/* ---------- Effects ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(e => io.observe(e));
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const to = +e.target.dataset.to, suf = e.target.dataset.s || '', t0 = performance.now();
  (function f(t) { const k = Math.min((t - t0) / 1600, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN') + suf; if (k < 1) requestAnimationFrame(f); })(t0);
}));
document.querySelectorAll('[data-to]').forEach(e => cio.observe(e));

/* sale countdown – resets 5 days ahead, stored so it persists */
if ($('#cd')) {
  let end = +localStorage.getItem('aur_end'); if (!end || end < Date.now()) { end = Date.now() + 5 * 864e5; localStorage.setItem('aur_end', end); }
  const tick = () => { let s = Math.max(0, (end - Date.now()) / 1000 | 0); const v = [s / 86400 | 0, s % 86400 / 3600 | 0, s % 3600 / 60 | 0, s % 60];
    document.querySelectorAll('#cd b').forEach((b, i) => b.textContent = String(v[i]).padStart(2, '0')); };
  tick(); setInterval(tick, 1000);
}
document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const m = f.parentElement.querySelector('.ok') || f.querySelector('.ok'); if (m) m.textContent = f.dataset.demo; f.reset(); }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { drawer(false); $('#modal').classList.remove('on'); } });

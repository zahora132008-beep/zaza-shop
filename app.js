/* ZAZA app */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const fmt = n => 'EGP ' + n.toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const qs = k => new URLSearchParams(location.search).get(k);

const ICONS = {
  home:'<path d="M3 11.2 12 4l9 7.2V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  heart:'<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
  user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
  bag:'<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  chev:'<path d="M9 5l7 7-7 7"/>',
  chevdown:'<path d="M5 9l7 7 7-7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',
  sort:'<path d="M7 5v14M7 19l-3-3M17 19V5M17 5l3 3"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8L12 16.9 6.7 19.6l1.1-5.8L3.5 9.7l5.9-.8z"/>',
  truck:'<path d="M3 7h10v9H3zM13 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
  lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
  card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  cash:'<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="12" cy="12" r="2.4"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
  share:'<circle cx="17" cy="6" r="2.4"/><circle cx="7" cy="12" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M9.2 10.9l5.6-3.2M9.2 13.1l5.6 3.2"/>',
  ruler:'<path d="M4 14.5 14.5 4l5.5 5.5L9.5 20z"/><path d="M8 11l2 2M11 8l2 2"/>',
  camera:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.4"/><path d="M8 7l1.2-2h5.6L16 7"/>',
  send:'<path d="M4 12l16-7-6 16-3.2-6.4z"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 1.8"/>',
  trash:'<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 3H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  globe:'<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16"/>',
  help:'<circle cx="12" cy="12" r="8"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6"/><circle cx="12" cy="16.6" r=".6" fill="currentColor" stroke="none"/>',
  out:'<path d="M10 5H5v14h5M15 8l4 4-4 4M19 12H9"/>',
  pin:'<path d="M12 21s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10z"/><circle cx="12" cy="11" r="2.2"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
  chat:'<path d="M4 6h16v10H9l-5 4z"/>',
  hanger:'<path d="M12 8a2 2 0 1 1 2-2c0 1.2-2 1.3-2 2.6M12 8.6 3.5 15.4a1.4 1.4 0 0 0 .9 2.6h15.2a1.4 1.4 0 0 0 .9-2.6z"/>',
  eye:'<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12S18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
  mute:'<path d="M4 9.5h3L12 6v12l-5-3.5H4z"/><path d="M16 9l5 6M21 9l-5 6"/>',
  sound:'<path d="M4 9.5h3L12 6v12l-5-3.5H4z"/><path d="M16 9.2a4 4 0 0 1 0 5.6"/>',
  info:'<circle cx="12" cy="12" r="8"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none"/>',
  bolt:'<path d="M13 3 5 14h5l-1 7 8-11h-5z"/>',
  edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  wallet:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M16 12h3"/>'
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

/* store */
const S = {
  get cart() { try { return JSON.parse(localStorage.getItem('zaza.cart') || '[]'); } catch { return []; } },
  set cart(v) { localStorage.setItem('zaza.cart', JSON.stringify(v)); paintCounts(); },
  get wish() { try { return JSON.parse(localStorage.getItem('zaza.wish') || '[]'); } catch { return []; } },
  set wish(v) { localStorage.setItem('zaza.wish', JSON.stringify(v)); paintCounts(); },
  get recent() { try { return JSON.parse(localStorage.getItem('zaza.recent') || '[]'); } catch { return []; } },
  set recent(v) { localStorage.setItem('zaza.recent', JSON.stringify(v.slice(0, 12))); }
};
const byId = id => PRODUCTS[Number(String(id).replace('p', ''))];
const pid = p => 'p' + PRODUCTS.indexOf(p);
const catOf = id => CATS.find(c => c.id === id) || CATS[0];
const cartCount = () => S.cart.reduce((n, l) => n + l.qty, 0);
const subtotal = () => S.cart.reduce((n, l) => n + byId(l.id).p * l.qty, 0);
const shipping = () => (subtotal() >= 1500 || subtotal() === 0 ? 0 : 60);
const inWish = id => S.wish.includes(id);

function addToCart(id, size, colour, qty = 1) {
  const p = byId(id);
  const sz = size || (p.sizes ? p.sizes[2] : 'M');
  const cl = colour || p.col[0][0];
  const cart = S.cart;
  const hit = cart.find(l => l.id === id && l.size === sz && l.colour === cl);
  if (hit) hit.qty += qty; else cart.push({ id, size: sz, colour: cl, qty });
  S.cart = cart; toast('Added to bag');
}
function toggleWish(id, btn) {
  const w = S.wish;
  const i = w.indexOf(id);
  if (i > -1) { w.splice(i, 1); } else { w.push(id); }
  S.wish = w;
  if (btn) btn.classList.toggle('on', inWish(id));
  $$('.heart[data-wish="' + id + '"]').forEach(b => b.classList.toggle('on', inWish(id)));
  toast(inWish(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}
function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
}

/* chrome */
function paintCounts() {
  const n = cartCount();
  $$('[data-count]').forEach(el => { el.textContent = n ? n : ''; });
  $$('[data-wishcount]').forEach(el => { el.textContent = S.wish.length ? S.wish.length : ''; });
}
function topbar(opts = {}) {
  const el = $('#topbar'); if (!el) return;
  const right = opts.right || `<a class="iconbtn" href="search.html" aria-label="Search">${ic('search')}</a>
    <a class="iconbtn" href="bag.html" aria-label="Bag">${ic('bag')}<span class="badge" data-count></span></a>`;
  el.className = 'topbar';
  el.innerHTML = (opts.back
      ? `<a class="iconbtn" href="${opts.back}" aria-label="Back">${ic('back')}</a>`
      : `<a class="wordmark sm" href="home.html">ZAZA</a>`) +
    `<h1 style="flex:1;text-align:${opts.back ? 'center' : 'left'}">${esc(opts.title || '')}</h1>
     <div class="actions">${right}</div>`;
  const onScroll = () => el.classList.toggle('scrolled', window.scrollY > 4);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  paintCounts();
}
function tabbar(active) {
  const el = $('#tabbar'); if (!el) return;
  const items = [['home','Home','home.html'],['grid','Categories','categories.html'],['search','Search','search.html'],['heart','Wishlist','wishlist.html'],['user','Profile','profile.html']];
  el.className = 'tabbar';
  el.innerHTML = items.map(([i, l, h]) => `<a href="${h}" class="${active === i ? 'on' : ''}">${ic(i)}<span>${l}</span></a>`).join('');
  paintCounts();
}
function footer() {
  const el = $('#footer'); if (!el) return;
  el.className = 'footer';
  el.innerHTML = `<div class="wordmark sm">ZAZA</div>
    <div class="caption" style="margin-top:6px">Fashion house, Cairo. Est. 2025.</div>
    <div class="links">
      <a href="about.html">About us</a><a href="contact.html">Contact</a>
      <a href="learn.html">Learn</a><a href="faq.html">FAQ</a>
      <a href="shipping.html">Shipping &amp; returns</a><a href="size-guide.html">Size guide</a>
      <a href="privacy.html">Privacy</a><a href="terms.html">Terms</a>
    </div>
    <div class="note">Prices in Egyptian pounds, VAT included. Free delivery over EGP 1,500. Photography: Pexels contributors, used under the Pexels licence.</div>`;
}

/* product card */
function card(p) {
  const id = pid(p), off = p.w ? Math.round((1 - p.p / p.w) * 100) : 0;
  return `<article class="pcard">
    <a href="product.html?id=${id}" aria-label="${esc(p.n)}">
      <div class="ph">
        ${p.w ? `<span class="sale">-${off}%</span>` : ''}
        <img src="${IMG(p.i, 600, 750)}" alt="${esc(p.n)}" loading="lazy" width="600" height="750">
      </div>
    </a>
    <button class="heart ${inWish(id) ? 'on' : ''}" data-wish="${id}" aria-label="Save ${esc(p.n)}">${ic('heart')}</button>
    <a href="product.html?id=${id}">
      <div class="nm">${esc(p.n)}</div>
      <div class="pr"><span class="now ${p.w ? 'disc' : ''}">${fmt(p.p)}</span>${p.w ? `<s>${fmt(p.w)}</s>` : ''}</div>
      <div class="dots">${p.col.slice(0, 4).map(([n, h]) => `<i style="background:${h}" title="${esc(n)}"></i>`).join('')}</div>
      <div class="tg">${p.t.join(' · ')}</div>
    </a>
  </article>`;
}
function wireCards(root = document) {
  $$('.heart[data-wish]', root).forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation(); toggleWish(b.dataset.wish, b);
  }));
}
function grid(list) { return `<div class="grid">${list.map(card).join('')}</div>`; }
function pick(n, c) { const pool = PRODUCTS.filter(p => !c || p.c === c); return pool.slice(0, n); }

/* home */
function initHome() {
  tabbar('home');
  paintCounts();
  const chips = ['All', ...CATS.slice(0, 7).map(c => c.name), 'Sale'];
  $('#chips').innerHTML = chips.map((c, i) => `<a class="chip ${i === 0 ? 'active' : ''}" href="${i === 0 ? 'home.html' : 'category.html?c=' + (CATS[i - 1] ? CATS[i - 1].id : 'dresses')}">${esc(c)}</a>`).join('');
  const newIn = PRODUCTS.slice(0, 6);
  $('#feed').innerHTML = grid(newIn);
  wireCards();
  $('#stylistFab').innerHTML = ic('chat');
  const hc = $('#homeCats');
  if (hc) hc.innerHTML = CATS.slice(0, 6).map(c => `<a class="cattile" href="category.html?c=${c.id}">
      <img src="${IMG(c.photo, 400, 400)}" alt="${esc(c.name)}" loading="lazy" width="400" height="400">
      <div class="scrim"></div><span>${esc(c.name)}<small>${c.count} items</small></span></a>`).join('');
  videoHero();
}
function videoHero() {
  const v = $('#heroVideo'), bar = $('#heroBar'), mute = $('#muteBtn');
  if (!v) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { v.removeAttribute('autoplay'); v.pause(); if (mute) mute.style.display = 'none'; return; }
  if (mute) mute.innerHTML = ic('mute');
  const play = () => v.play().catch(() => {});
  play();
  v.addEventListener('timeupdate', () => { if (bar && v.duration) bar.style.width = (v.currentTime / v.duration * 100) + '%'; });
  document.addEventListener('visibilitychange', () => { document.hidden ? v.pause() : play(); });
  if (mute) mute.addEventListener('click', () => {
    v.muted = !v.muted; mute.innerHTML = ic(v.muted ? 'mute' : 'sound');
    if (!v.muted) v.play().catch(() => {});
  });
}

/* categories */
function initCategories() {
  tabbar('grid');
  $('#catgrid').innerHTML = CATS.map(c => `<a class="cattile" href="category.html?c=${c.id}">
      <img src="${IMG(c.photo, 500, 500)}" alt="${esc(c.name)}" loading="lazy" width="500" height="500">
      <div class="scrim"></div><span>${esc(c.name)}<small>${c.count} items</small></span></a>`).join('');
  const wide = `<a class="cattile wide" href="category.html?c=dresses"><img src="${IMG(23877646, 900, 506)}" alt="New in" loading="lazy"><div class="scrim"></div><span>New in<small>Winter Edit 26</small></span></a>`;
  $('#catgrid').insertAdjacentHTML('afterbegin', wide);
  $('#tagrow').innerHTML = ['minimal','modest','evening','office','streetwear','linen','satin','denim-on-denim','monochrome','quiet luxury','co-ord','wide-leg','pleated','tailored','resort','layered','old money','boho']
    .map(t => `<a class="chip small" href="search.html?q=${encodeURIComponent(t)}">${t}</a>`).join('');
  footer();
}

/* category listing */
let LIST = { sort: 'new', filters: [] };
function initCategory() {
  const c = catOf(qs('c') || 'dresses');
  document.title = c.name + ' · ZAZA';
  topbar({ title: c.name, back: 'categories.html' });
  tabbar('grid');
  $('#hero').innerHTML = `<div class="cattile wide" style="border-radius:0;aspect-ratio:16/10">
    <img src="${IMG(c.photo, 900, 560)}" alt="${esc(c.name)}" width="900" height="560">
    <div class="scrim"></div><span style="font-family:var(--serif);font-size:24px">${esc(c.name)}<small>${c.count} items · Winter Edit 26</small></span></div>`;
  $('#subs').innerHTML = c.subs.map((s, i) => `<a href="category.html?c=${c.id}">
      <div class="ci"><img src="${IMG(PRODUCTS.filter(p => p.c === c.id)[i % Math.max(1, PRODUCTS.filter(p => p.c === c.id).length)].i, 160, 160)}" alt="${esc(s)}" loading="lazy"></div>${esc(s)}</a>`).join('');
  const base = PRODUCTS.filter(p => p.c === c.id);
  LIST.items = base.concat(PRODUCTS.filter(p => p.c !== c.id).slice(0, 8));
  LIST.count = c.count;
  $('#sortrow').innerHTML = `<span class="caption">${c.count} items</span>
    <button class="chip small" id="sortBtn">Sort: Newest ${ic('chevdown')}</button>`;
  $('#filters').innerHTML = ['Size M','Under 2,000','In stock','Blue'].map(f =>
    `<button class="chip small" data-f="${f}">${f} ${ic('close')}</button>`).join('') + `<button class="linkbtn" style="border:0;color:var(--muted);font-size:12px" id="clearAll">Clear all</button>`;
  renderList();
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    b.remove(); renderList(); toast('Filter removed');
  });
  $('#clearAll').addEventListener('click', () => { $$('#filters [data-f]').forEach(b => b.remove()); toast('Filters cleared'); });
  $('#sortBtn').addEventListener('click', () => {
    const order = ['new','price-asc','price-desc','rating'];
    const next = order[(order.indexOf(LIST.sort) + 1) % order.length];
    LIST.sort = next;
    const label = { 'new': 'Newest', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', 'rating': 'Top rated' }[next];
    $('#sortBtn').innerHTML = `Sort: ${label} ${ic('chevdown')}`;
    renderList();
  });
  setTimeout(() => { $('#more').innerHTML = grid(PRODUCTS.slice(3, 9)); wireCards(); $('#skeleton').remove(); }, 700);
  footer();
}
function renderList() {
  let items = LIST.items.slice();
  if (LIST.sort === 'price-asc') items.sort((a, b) => a.p - b.p);
  if (LIST.sort === 'price-desc') items.sort((a, b) => b.p - a.p);
  if (LIST.sort === 'rating') items.sort((a, b) => b.r - a.r);
  $('#list').innerHTML = grid(items.slice(0, 8));
  wireCards();
}

/* product detail */
function initProduct() {
  const p = byId(qs('id') || 'p0') || PRODUCTS[0];
  const id = pid(p);
  document.title = p.n + ' · ZAZA';
  topbar({ title: '', back: 'javascript:history.back()' });
  const c = catOf(p.c);
  const off = p.w ? Math.round((1 - p.p / p.w) * 100) : 0;
  const gal = [p.i, ...PRODUCTS.filter(x => x.c === p.c && x.i !== p.i).slice(0, 3).map(x => x.i)];
  $('#gallery').innerHTML = `<div class="gallery">
      <img src="${IMG(gal[0], 800, 1000)}" alt="${esc(p.n)}" width="800" height="1000">
      <div class="overlay-top">
        <a class="roundbtn" href="javascript:history.back()" aria-label="Back">${ic('back')}</a>
        <div class="row" style="gap:8px">
          <button class="roundbtn" id="shareBtn" aria-label="Share">${ic('share')}</button>
          <button class="roundbtn heart ${inWish(id) ? 'on' : ''}" data-wish="${id}" aria-label="Save" style="background:rgba(15,15,18,.35);color:#fff">${ic('heart')}</button>
        </div>
      </div>
      <div class="counter">1 / ${gal.length}</div>
    </div>`;
  $('#detail').innerHTML = `
    <div class="micro" style="margin-bottom:6px"><a href="category.html?c=${c.id}" style="color:var(--muted)">${esc(c.name)}</a></div>
    <h1>${esc(p.n)}</h1>
    <div class="price-row"><span class="now ${p.w ? 'disc' : ''}">${fmt(p.p)}</span>
      ${p.w ? `<s>${fmt(p.w)}</s><span class="off">-${off}%</span>` : ''}</div>
    <div class="rating">${ic('star')} ${p.r.toFixed(1)} <span>(${p.rv} reviews)</span></div>

    <div class="opt"><div class="lbl"><span>Colour: <span id="colName">${esc(p.col[0][0])}</span></span></div>
      <div class="swatches" id="sw">${p.col.map(([n, h], i) => `<button class="${i === 0 ? 'on' : ''}" data-col="${esc(n)}" style="background:${h}" aria-label="${esc(n)}"></button>`).join('')}</div></div>

    <div class="opt"><div class="lbl"><span>Size</span><a class="linkbtn" href="size-guide.html">Size guide ${ic('ruler')}</a></div>
      <div class="sizes" id="sz">${(p.sizes || ['XS','S','M','L','XL','XXL']).map((s, i) => `<button class="${i === 2 ? 'on' : ''}" ${s === 'XS' ? 'disabled' : ''}>${s}</button>`).join('')}</div></div>

    <div class="opt row between"><span class="caption">Quantity</span>
      <div class="qty"><button id="minus" aria-label="Decrease">${ic('minus')}</button><span id="qnum">1</span><button id="plus" aria-label="Increase">${ic('plus')}</button></div></div>

    <div class="info-row" style="margin-top:20px">${ic('truck')}<div><div>Delivered in 2 to 4 days</div><div class="caption">Cairo and Giza · free over EGP 1,500</div></div></div>
    <div class="acc">
      <details open><summary>Details and fabric ${ic('chevdown')}</summary><div class="body">${esc(p.n)} in a mid-weight cloth with a clean finish. Composition: 68% viscose, 29% linen, 3% elastane. Made in Egypt. Model is 174 cm and wears size M.</div></details>
      <details><summary>Care ${ic('chevdown')}</summary><div class="body">Cool machine wash at 30°C on a gentle cycle, inside out. Do not tumble dry. Iron on the reverse at low heat. Dry flat in shade.</div></details>
      <details><summary>Returns ${ic('chevdown')}</summary><div class="body">Free returns within 14 days in original condition with tags attached. The first exchange is free. See <a href="shipping.html" style="text-decoration:underline">shipping and returns</a>.</div></details>
    </div>
    <div class="sec"><h2>Complete the look</h2><a class="linkbtn" href="category.html?c=bags">See all</a></div>
    <div id="look">${grid([PRODUCTS.find(x => x.c === 'bags'), PRODUCTS.find(x => x.c === 'footwear'), PRODUCTS.find(x => x.c === 'accessories')].filter(Boolean))}</div>
    <div class="sec"><h2>You may also like</h2></div>
    <div id="related">${grid(PRODUCTS.filter(x => x.c === p.c && x.i !== p.i).slice(0, 4))}</div>`;
  wireCards();
  let size = p.sizes ? p.sizes[2] : 'M', colour = p.col[0][0], qty = 1;
  $$('#sz button').forEach(b => b.addEventListener('click', () => { $$('#sz button').forEach(x => x.classList.remove('on')); b.classList.add('on'); size = b.textContent; }));
  $$('#sw button').forEach(b => b.addEventListener('click', () => { $$('#sw button').forEach(x => x.classList.remove('on')); b.classList.add('on'); colour = b.dataset.col; $('#colName').textContent = colour; }));
  $('#plus').addEventListener('click', () => { qty++; $('#qnum').textContent = qty; });
  $('#minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); $('#qnum').textContent = qty; });
  $('#addBtn').addEventListener('click', () => addToCart(id, size, colour, qty));
  $('#favBtn').innerHTML = ic('heart');
  $('#favBtn').classList.toggle('on', inWish(id));
  $('#favBtn').addEventListener('click', () => { toggleWish(id); $('#favBtn').classList.toggle('on', inWish(id)); });
  $('#shareBtn').addEventListener('click', () => {
    if (navigator.share) navigator.share({ title: p.n, url: location.href }).catch(() => {});
    else { navigator.clipboard && navigator.clipboard.writeText(location.href); toast('Link copied'); }
  });
  S.recent = [id, ...S.recent.filter(x => x !== id)];
  footer();
}

/* bag */
function initBag() {
  topbar({ title: '' }); tabbar('cart');
  const draw = () => {
    const cart = S.cart, n = cartCount();
    document.title = 'Bag · ZAZA';
    $('#bagTitle').textContent = 'Bag (' + n + ')';
    if (!cart.length) {
      $('#bagBody').innerHTML = `<div class="empty">${ic('bag')}<h3>Your bag is empty</h3>
        <p>Nothing saved yet. Start with the pieces everyone is buying.</p>
        <a class="btn" href="home.html" style="margin-top:20px">Shop new in</a></div>`;
      return;
    }
    const sub = subtotal(), ship = shipping(), tot = sub + ship;
    $('#bagBody').innerHTML = cart.map((l, i) => {
      const p = byId(l.id);
      return `<div class="line-item">
        <a class="th" href="product.html?id=${l.id}"><img src="${IMG(p.i, 200, 250)}" alt="${esc(p.n)}" width="200" height="250"></a>
        <div class="meta">
          <div class="row between"><a class="nm" href="product.html?id=${l.id}">${esc(p.n)}</a>
            <button class="rm" data-rm="${i}">Remove</button></div>
          <div class="sub">${esc(l.colour)} · Size ${esc(l.size)}</div>
          <div class="bot"><div class="qty"><button data-dec="${i}">${ic('minus')}</button><span>${l.qty}</span><button data-inc="${i}">${ic('plus')}</button></div>
            <div style="font-variant-numeric:tabular-nums;font-weight:500">${fmt(p.p * l.qty)}</div></div>
        </div></div>`;
    }).join('') + `
      <div class="promo"><input placeholder="Promo code" aria-label="Promo code" id="promo"><button id="apply">Apply</button></div>
      <div class="summary">
        <div class="r"><span>Subtotal</span><span>${fmt(sub)}</span></div>
        <div class="r"><span>Shipping</span><span class="${ship ? '' : 'ok'}">${ship ? fmt(ship) : 'Free'}</span></div>
        <div class="r"><span>Discount</span><span class="ok">${fmt(0)}</span></div>
        <div class="r total"><span>Total</span><span>${fmt(tot)}</span></div>
        <div class="caption" style="margin-top:8px">${ship ? 'Free delivery on orders over EGP 1,500' : 'Free delivery applied'}</div>
      </div>
      <div style="margin-top:20px"><a class="btn" href="checkout.html">Checkout · ${fmt(tot)}</a>
        <div class="safe">${ic('lock')} Secure checkout · card, Vodafone Cash, InstaPay or cash</div></div>`;
    $$('[data-rm]').forEach(b => b.addEventListener('click', () => { const c = S.cart; c.splice(+b.dataset.rm, 1); S.cart = c; draw(); }));
    $$('[data-inc]').forEach(b => b.addEventListener('click', () => { const c = S.cart; c[+b.dataset.inc].qty++; S.cart = c; draw(); }));
    $$('[data-dec]').forEach(b => b.addEventListener('click', () => { const c = S.cart; const i = +b.dataset.dec; c[i].qty = Math.max(1, c[i].qty - 1); S.cart = c; draw(); }));
    const ap = $('#apply'); if (ap) ap.addEventListener('click', () => toast('Promo codes are not active on the demo store'));
  };
  draw();
  footer();
}

/* checkout */
function initCheckout() {
  topbar({ title: 'Checkout', back: 'bag.html' });
  const sub = subtotal() || 2890, ship = sub >= 1500 ? 0 : 60, tot = sub + ship;
  let pay = 'Card ending 4821';
  $('#co').innerHTML = `
    <div class="steps"><div class="st done"><div class="bar"></div><span>Address</span></div>
      <div class="st now"><div class="bar"></div><span>Payment</span></div>
      <div class="st"><div class="bar"></div><span>Review</span></div></div>
    <div class="sec"><h2 style="font-size:18px">Delivery address</h2><a class="linkbtn" href="#">Edit</a></div>
    <div class="radio-card on"><span class="rd"></span><div><div class="t">Fatema Alzhraa</div>
      <div class="d">14 El Nakhil Street, Sheikh Zayed, Giza 12588<br>+20 106 481 9143</div></div></div>
    <div class="radio-card"><span class="rd"></span><div><div class="t">Add a new address</div><div class="d">Deliver somewhere else</div></div></div>
    <div class="sec"><h2 style="font-size:18px">Delivery method</h2></div>
    <div class="radio-card on"><span class="rd"></span><div><div class="t">Standard</div><div class="d">2 to 4 working days</div></div><span class="p">Free</span></div>
    <div class="radio-card"><span class="rd"></span><div><div class="t">Express</div><div class="d">Next working day before 6pm</div></div><span class="p">EGP 60</span></div>
    <div class="sec"><h2 style="font-size:18px">Payment</h2></div>
    <div id="pays">
      ${[['Card ending 4821','Visa · saved','card'],['Vodafone Cash','Wallet · 010 6481 9143','wallet'],['InstaPay','Bank transfer','bolt'],['Cash on delivery','Pay the courier · up to EGP 8,000','cash']]
        .map(([t, d, i], k) => `<div class="radio-card ${k === 0 ? 'on' : ''}" data-pay="${esc(t)}"><span class="rd"></span>
          <div><div class="t">${t}</div><div class="d">${d}</div></div><span class="p">${ic(i)}</span></div>`).join('')}
    </div>
    <div class="summary" style="margin-top:24px">
      <div class="r"><span>Subtotal</span><span>${fmt(sub)}</span></div>
      <div class="r"><span>Shipping</span><span class="${ship ? '' : 'ok'}">${ship ? fmt(ship) : 'Free'}</span></div>
      <div class="r total"><span>Total</span><span>${fmt(tot)}</span></div>
    </div>
    <div style="margin-top:20px"><button class="btn" id="payBtn">Pay ${fmt(tot)}</button>
      <div class="safe">${ic('lock')} Payments are encrypted. Nothing is charged in this demo.</div></div>`;
  $('#pays').addEventListener('click', e => {
    const c = e.target.closest('[data-pay]'); if (!c) return;
    $$('#pays .radio-card').forEach(x => x.classList.remove('on')); c.classList.add('on'); pay = c.dataset.pay;
  });
  $('#payBtn').addEventListener('click', () => {
    toast('Order placed · ' + pay);
    S.cart = [];
    setTimeout(() => location.href = 'order.html', 700);
  });
  footer();
}

/* order tracking */
function initOrder() {
  topbar({ title: 'Order ZA-10428', back: 'profile.html' }); tabbar('user');
  $('#track').innerHTML = `
    <div class="steps">
      <div class="st done"><div class="bar"></div><span>Confirmed</span></div>
      <div class="st done"><div class="bar"></div><span>Packed</span></div>
      <div class="st now"><div class="bar"></div><span>Shipped</span></div>
      <div class="st"><div class="bar"></div><span>Out for delivery</span></div></div>
    <ul class="timeline" style="margin-top:24px">
      <li class="now"><div class="t">Shipped from Cairo warehouse</div><div class="d">Today, 9:14 AM</div></li>
      <li class="done"><div class="t">Packed</div><div class="d">Yesterday, 6:02 PM</div></li>
      <li class="done"><div class="t">Payment confirmed</div><div class="d">Yesterday, 5:48 PM</div></li>
      <li class="done"><div class="t">Order placed</div><div class="d">Yesterday, 5:44 PM</div></li>
    </ul>
    <div class="rows" style="margin-top:24px"><a href="contact.html"><span class="ico">${ic('truck')}</span>
      <span class="lbl">Courier · Ahmed, Bosta<div class="caption">Arriving tomorrow, 10am to 2pm</div></span>
      <span class="ico">${ic('pin')}</span></a></div>
    <div class="sec"><h2 style="font-size:18px">In this order</h2></div>
    <div class="row" style="gap:10px;overflow:auto">
      ${PRODUCTS.slice(0, 3).map(p => `<a href="product.html?id=${pid(p)}" style="flex:0 0 90px"><div style="border-radius:8px;overflow:hidden;background:var(--stone);aspect-ratio:4/5"><img src="${IMG(p.i, 200, 250)}" alt="${esc(p.n)}" style="width:100%;height:100%;object-fit:cover"></div></a>`).join('')}
    </div>
    <div style="margin-top:24px" class="center"><a class="linkbtn" href="contact.html">Need help with this order</a></div>`;
  footer();
}

/* wishlist */
function initWishlist() {
  topbar({ title: 'Wishlist' }); tabbar('heart');
  const items = S.wish.map(byId).filter(Boolean);
  $('#wish').innerHTML = items.length
    ? `<div class="caption" style="margin-bottom:12px">${items.length} saved</div>` + grid(items)
    : `<div class="empty">${ic('hanger')}<h3>Nothing saved yet</h3><p>Tap the heart on anything you like and it waits here.</p>
       <a class="btn ghost" href="home.html" style="margin-top:20px">Browse new in</a></div>`;
  wireCards();
  footer();
}

/* profile */
function initProfile() {
  topbar({ title: 'Profile' }); tabbar('user');
  $('#prof').innerHTML = `
    <div class="row" style="gap:14px;padding:8px 0 18px">
      <div style="width:56px;height:56px;border-radius:999px;overflow:hidden;background:var(--stone)">
        <img src="${IMG(13387674, 160, 160)}" alt="Fatema" width="160" height="160" style="width:100%;height:100%;object-fit:cover"></div>
      <div class="grow"><div style="font-size:17px;font-weight:500">Fatema</div>
        <div class="caption">Member since 2025</div></div>
      <a class="linkbtn" href="contact.html">Edit</a></div>
    <div class="statrow"><div><div class="n">12</div><div class="l">Orders</div></div>
      <div><div class="n">${S.wish.length}</div><div class="l">Wishlist</div></div>
      <div><div class="n">3</div><div class="l">Reviews</div></div></div>
    <div class="rows" style="margin-top:20px">
      <a href="order.html"><span class="ico">${ic('truck')}</span><span class="lbl">My orders</span>${ic('chev','chev')}</a>
      <a href="checkout.html"><span class="ico">${ic('pin')}</span><span class="lbl">Addresses</span>${ic('chev','chev')}</a>
      <a href="checkout.html"><span class="ico">${ic('card')}</span><span class="lbl">Payment methods</span>${ic('chev','chev')}</a>
      <a href="size-guide.html"><span class="ico">${ic('ruler')}</span><span class="lbl">Size profile</span>${ic('chev','chev')}</a>
      <a href="wishlist.html"><span class="ico">${ic('heart')}</span><span class="lbl">Wishlist</span><span class="val">${S.wish.length}</span>${ic('chev','chev')}</a>
      <a href="learn.html"><span class="ico">${ic('info')}</span><span class="lbl">Learn</span>${ic('chev','chev')}</a>
      <a href="faq.html"><span class="ico">${ic('help')}</span><span class="lbl">Help and support</span>${ic('chev','chev')}</a>
      <a href="home.html"><span class="ico" style="color:var(--error)">${ic('out')}</span><span class="lbl" style="color:var(--error)">Sign out</span></a>
    </div>
    <div class="micro" style="margin-top:24px">ZAZA 1.0.0</div>`;
  footer();
}

/* search */
function initSearch() {
  topbar({ title: 'Search', back: 'home.html', right: '' }); tabbar('search');
  const recent = ['abaya', 'satin midi', 'wide-leg denim'];
  $('#sug').innerHTML = `
    <div class="sec" style="padding-top:8px"><h2 style="font-size:16px">Recent searches</h2></div>
    <div class="rows">${recent.map(r => `<button data-q="${r}"><span class="ico">${ic('clock')}</span><span class="lbl">${r}</span>${ic('close','chev')}</button>`).join('')}</div>
    <div class="sec"><h2 style="font-size:16px">Trending</h2></div>
    <div class="row" style="flex-wrap:wrap;gap:8px">${['Abaya','Linen set','Wide-leg denim','Knitwear','Satin','Hijab'].map(t => `<button class="chip small" data-q="${t}">${t}</button>`).join('')}</div>
    <div class="sec"><h2 style="font-size:16px">Popular right now</h2></div>
    <div class="grid">${[23877646, 13776727, 22432981, 27256466].map((i, k) => `<a href="category.html?c=${['dresses','skirts','bags','footwear'][k]}"><div style="aspect-ratio:1/1;border-radius:8px;overflow:hidden;background:var(--stone)"><img src="${IMG(i, 300, 300)}" alt="" style="width:100%;height:100%;object-fit:cover" loading="lazy"></div></a>`).join('')}</div>`;
  const run = q => {
    const term = q.trim().toLowerCase();
    if (!term) { $('#results').innerHTML = ''; $('#sug').style.display = ''; return; }
    const hits = PRODUCTS.filter(p => (p.n + ' ' + p.c + ' ' + p.t.join(' ')).toLowerCase().includes(term));
    $('#sug').style.display = 'none';
    $('#results').innerHTML = hits.length
      ? `<div class="caption" style="margin:4px 0 12px">${hits.length} results for "${esc(q)}"</div>` + grid(hits.slice(0, 10))
      : `<div class="empty">${ic('search')}<h3>Nothing matched "${esc(q)}"</h3><p>Try a category, a fabric or a colour.</p></div>`;
    wireCards();
  };
  $('#sug').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (b) { $('#q').value = b.dataset.q; run(b.dataset.q); }
  });
  $('#q').addEventListener('input', e => run(e.target.value));
  const initial = qs('q'); if (initial) { $('#q').value = initial; run(initial); }
  footer();
}

/* stylist */
const OUTFITS = [
  { t: 'Engagement, garden light', ids: [4, 14, 20], note: 'The satin skirt catches light without competing with the dress code, and the knit keeps it from looking like evening.' },
  { t: 'Office, long day', ids: [36, 30, 44], note: 'A high gorge blazer lengthens the torso over a straight trouser. It reads senior without reading severe.' },
  { t: 'Wedding, modest', ids: [2, 8, 15], note: 'The column keeps one unbroken line, the abaya adds movement, and the heel stays low enough for a long night.' }
];
function initStylist() {
  topbar({ title: 'Stylist', back: 'home.html' });
  const log = $('#log');
  const bot = html => { const d = document.createElement('div'); d.className = 'msg bot'; d.innerHTML = html + `<span class="tm">Just now</span>`; log.appendChild(d); d.scrollIntoView({ block: 'end' }); };
  const me = txt => { const d = document.createElement('div'); d.className = 'msg me'; d.innerHTML = esc(txt) + `<span class="tm">Just now</span>`; log.appendChild(d); };
  const typing = () => { const d = document.createElement('div'); d.className = 'msg bot'; d.id = 'typing'; d.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`; log.appendChild(d); };
  const looks = () => `<div class="look">${OUTFITS.map(o => `<div class="card">
      <a class="im" href="product.html?id=p${o.ids[0]}"><img src="${IMG(byId('p' + o.ids[0]).i, 300, 400)}" alt=""></a>
      <div class="b"><div class="tt">${esc(o.t)}</div>
      <div class="pp">${fmt(o.ids.reduce((n, i) => n + byId('p' + i).p, 0))} · 3 pieces</div>
      <a class="vv" href="product.html?id=p${o.ids[0]}">View look</a></div></div>`).join('')}</div>`;
  const reply = txt => {
    typing();
    setTimeout(() => {
      const t = $('#typing'); if (t) t.remove();
      bot(`<div>${esc(answer(txt))}</div>${looks()}`);
    }, 900);
  };
  bot('Tell me the occasion and I will build the outfit. A wedding, work, Eid, a dinner, or nothing in particular.');
  $('#quick').innerHTML = STYLIST_QUICK.map(q => `<button class="chip small" data-q="${esc(q)}">${esc(q)}</button>`).join('');
  $('#quick').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return; me(b.dataset.q); reply(b.dataset.q);
  });
  const send = () => { const v = $('#msg').value.trim(); if (!v) return; me(v); $('#msg').value = ''; reply(v); };
  $('#sendBtn').addEventListener('click', send);
  $('#msg').addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
}
function answer(q) {
  if (/wedding|engagement|فرح|خطوبة/i.test(q)) return 'For a wedding where you do not want to compete with the bride: one long line, one shine, no print. Keep the metal cool and the shoe low. Here is what I would put together.';
  if (/capsule|wardrobe|أساسي/i.test(q)) return 'Seven pieces, two columns, one register-changer. Build the first column in stone or cream, the second in navy or charcoal, then add the piece that changes the room.';
  if (/work|office|شغل/i.test(q)) return 'A high gorge blazer, a straight trouser that breaks at the shoe, and a shirt that holds its collar. Nothing tight, nothing oversized. The shape does the work.';
  if (/shape|body|قصير|طويل/i.test(q)) return 'This shape works on you because the waist sits high and the fabric falls straight, so it lengthens rather than widens. Between sizes, take the smaller in knit and the larger in woven.';
  if (/1500|budget|سعر|رخيص/i.test(q)) return 'Under EGP 1,500 I would spend it on one piece that changes the others, not on three that repeat what you own. A satin skirt and a knit top together come in under the number.';
  return 'Tell me a little more: where you are going, what you usually avoid wearing, and your budget. I will build two options and tell you which one I would wear.';
}

/* learn */
function initLearn() {
  if (qs('a')) { const w = $('#learnIndex'); if (w) w.style.display = 'none'; return initArticle(); }
  tabbar('home');
  const a = ARTICLES[0];
  $('#feature').innerHTML = `<a class="feature" href="learn.html?a=${a.slug}">
      <img src="${IMG(a.photo, 600, 800)}" alt="${esc(a.title)}" width="600" height="800">
      <div class="scrim"></div>
      <div class="txt"><div class="eyebrow" style="color:rgba(255,255,255,.8)">${esc(a.cat)} · ${a.read}</div>
      <h3>${esc(a.title)}</h3></div></a>`;
  $('#arts').innerHTML = ARTICLES.slice(1).map(x => `<a href="learn.html?a=${x.slug}">
      <div class="th"><img src="${IMG(x.photo, 200, 250)}" alt="" loading="lazy" width="200" height="250"></div>
      <div class="grow"><div class="eyebrow">${esc(x.cat)} · ${x.read}</div>
      <h3>${esc(x.title)}</h3><div class="caption" style="margin-top:4px">${esc(x.dek)}</div></div></a>`).join('');
  $('#learnChips').innerHTML = ['All','Fabric','Colour','Silhouette','Modest fashion','Capsule wardrobe','Care and repair'].map((c, i) => `<button class="chip small ${i === 0 ? 'active' : ''}">${c}</button>`).join('');
  $('#gloss').innerHTML = GLOSSARY.map(([t, d]) => `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><div style="font-weight:500">${t}</div><div class="caption" style="margin-top:2px">${d}</div></div>`).join('');
  footer();
}
function initArticle() {
  const a = ARTICLES.find(x => x.slug === qs('a')) || ARTICLES[0];
  document.title = a.title + ' · ZAZA Learn';
  topbar({ title: 'Learn', back: 'learn.html' });
  $('#article').innerHTML = `
    <div class="article-hero"><img src="${IMG(a.photo, 800, 600)}" alt="${esc(a.title)}" width="800" height="600"></div>
    <div class="article">
      <div class="eyebrow">${esc(a.cat)} · ${a.read}</div>
      <h1>${esc(a.title)}</h1>
      <div class="byline">By the ZAZA studio · ${esc(a.dek)}</div>
      <div class="body">
        <p>${esc(a.body[0])}</p>
        <blockquote>${esc(a.quote)}</blockquote>
        <p>${esc(a.body[1])}</p>
        <div class="summary" style="margin:24px 0">
          <div class="micro" style="margin-bottom:8px">Shop the story</div>
          ${grid(PRODUCTS.slice(0, 2))}
        </div>
        <p>${esc(a.body[2])}</p>
      </div>
      <div class="row between" style="margin-top:24px;padding-top:20px;border-top:1px solid var(--line)">
        <button class="chip" id="saveArt">Save article</button>
        <a class="linkbtn" href="learn.html">More from Learn ${ic('chev')}</a>
      </div>
      <div class="sec"><h2 style="font-size:18px">Related reading</h2></div>
      <div class="artlist">${ARTICLES.filter(x => x.slug !== a.slug).slice(0, 3).map(x => `<a href="learn.html?a=${x.slug}">
        <div class="th"><img src="${IMG(x.photo, 200, 250)}" alt="" loading="lazy"></div>
        <div class="grow"><div class="eyebrow">${esc(x.cat)} · ${x.read}</div><h3>${esc(x.title)}</h3></div></a>`).join('')}</div>
    </div>`;
  wireCards();
  $('#saveArt').addEventListener('click', () => toast('Article saved'));
  footer();
}

function initStatic() { footer(); }

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const map = { home: initHome, categories: initCategories, category: initCategory, product: initProduct,
    bag: initBag, checkout: initCheckout, order: initOrder, wishlist: initWishlist, profile: initProfile,
    search: initSearch, stylist: initStylist, learn: initLearn, article: initArticle };
  (map[page] || initStatic)();
  paintCounts();
});


const products = window.DIAL_A_CAKE_PRODUCTS || [];
const config = window.DIAL_A_CAKE || {};
const money = n => `${config.currency || '₦'}${Number(n).toLocaleString('en-NG')}`;
const grid = document.getElementById('productGrid');
const filters = document.getElementById('filters');
const cart = new Map();
let activeCategory = 'All';
const categories = ['All', ...new Set(products.map(p => p.category))];

function renderFilters(){
  filters.innerHTML = categories.map(c => `<button class="filter ${c===activeCategory?'active':''}" data-category="${c}">${c}</button>`).join('');
  filters.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {activeCategory=b.dataset.category;renderFilters();renderProducts();}));
}

function renderProducts(){
  const visible = activeCategory==='All' ? products : products.filter(p=>p.category===activeCategory);
  grid.innerHTML = visible.map(p => `<article class="product-card">
    <div class="product-image"><img src="assets/${p.image}" alt="${p.name}" loading="lazy"><button class="quick-add" data-add="${p.name}" aria-label="Add ${p.name} to bag">+</button></div>
    <div class="product-meta"><h3>${p.name}</h3><p>${p.description}</p><div class="product-price">${money(p.price)}</div></div>
  </article>`).join('');
  grid.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>addToCart(b.dataset.add)));
}

function addToCart(name){
  cart.set(name,(cart.get(name)||0)+1);renderCart();showToast(`${name} added to your bag`);
}

function renderCart(){
  const count=[...cart.values()].reduce((a,b)=>a+b,0);
  const total=products.reduce((sum,p)=>sum+p.price*(cart.get(p.name)||0),0);
  document.getElementById('cartCount').textContent=count;
  document.getElementById('drawerCount').textContent=`(${count})`;
  document.getElementById('cartTotal').textContent=money(total);
  const items=document.getElementById('cartItems');
  if(!count){items.innerHTML='<div class="empty-cart">Your bag is waiting for something sweet. <a href="#shop" id="continueShopping">Explore the treats →</a></div>';return;}
  items.innerHTML=products.filter(p=>cart.has(p.name)).map(p=>`<div class="cart-row"><img src="assets/${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)} each</small><div class="quantity"><button data-minus="${p.name}">−</button><span>${cart.get(p.name)}</span><button data-plus="${p.name}">+</button></div></div><button class="remove" data-remove="${p.name}">Remove</button></div>`).join('');
  items.querySelectorAll('[data-minus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.minus,-1));
  items.querySelectorAll('[data-plus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.plus,1));
  items.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart.delete(b.dataset.remove);renderCart();});
}

function changeQty(name,delta){const next=(cart.get(name)||0)+delta;if(next<=0)cart.delete(name);else cart.set(name,next);renderCart();}

function openCart(){document.getElementById('cartDrawer').classList.add('show');document.getElementById('cartOverlay').classList.add('show');}

function closeCart(){document.getElementById('cartDrawer').classList.remove('show');document.getElementById('cartOverlay').classList.remove('show');}

function showToast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900);}

function whatsapp(message){
  const number=(config.whatsappNumber||'').replace(/\D/g,'');
  if(!number){showToast('Add the WhatsApp number in config.js before publishing.');return;}
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,'_blank','noopener');
}

document.getElementById('openCart').onclick=openCart;
document.getElementById('closeCart').onclick=closeCart;
document.getElementById('cartOverlay').onclick=closeCart;

document.getElementById('checkout').onclick=()=>{
  if(!cart.size){showToast('Your bag is empty. Add something sweet first.');return;}
  const lines=products.filter(p=>cart.has(p.name)).map(p=>`• ${p.name} x ${cart.get(p.name)} — ${money(p.price*cart.get(p.name))}`);
  const total=products.reduce((s,p)=>s+p.price*(cart.get(p.name)||0),0);
  whatsapp(`Hello ${config.businessName||'Dial A Cake'}! I'd like to place an order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery fee and payment details.`);
};

document.getElementById('customOrder').onclick=e=>{e.preventDefault();whatsapp(`Hello ${config.businessName||'Dial A Cake'}! I'd like to enquire about a custom cake. Please guide me on the available options.`);};

document.getElementById('footerWhatsApp').onclick=e=>{e.preventDefault();whatsapp(`Hello ${config.businessName||'Dial A Cake'}! I'd like to make an enquiry.`);};

document.getElementById('menuToggle').onclick=()=>document.querySelector('.site-header nav').classList.toggle('open');

document.getElementById('year').textContent=new Date().getFullYear();

renderFilters();
renderProducts();
renderCart();

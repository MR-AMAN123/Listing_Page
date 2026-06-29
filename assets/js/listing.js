const API_URL = 'https://dummyjson.com/products?limit=194';
const productsEl = document.getElementById('products');
const loadingEl = document.getElementById('loading');

function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  document.getElementById('cart-count').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

async function load(){
  try{
    const res = await fetch(API_URL);
    const data = await res.json();
    loadingEl.style.display='none';
    render(data.products||[]);
  }catch(e){
    loadingEl.textContent='Failed to load products.';
    console.error(e);
  }
}

function render(list){
  productsEl.innerHTML = '';
  list.forEach(p=>{
    const a = document.createElement('a');
    a.className='card';
    a.href = `product.html?id=${p.id}`;
    a.innerHTML = `
      <img src="${p.thumbnail}" alt="${escapeHtml(p.title)}">
      <h3>${escapeHtml(p.title)}</h3>
      <div class="price">$${p.price}</div>
    `;
    productsEl.appendChild(a);
  })
}

function escapeHtml(s){return String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[m])}

updateCartCount();
load();

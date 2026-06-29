function updateCartCount(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  document.getElementById('cart-count').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function qs(param){return new URLSearchParams(location.search).get(param)}

const id = qs('id');
const productEl = document.getElementById('product');
const loadingEl = document.getElementById('loading');

async function load(){
  if(!id){ loadingEl.textContent='No product id provided.'; return }
  try{
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    loadingEl.style.display='none';
    render(p);
  }catch(e){
    loadingEl.textContent='Failed to load product.';
    console.error(e);
  }
}

function render(p){
  productEl.innerHTML = `
    <div class="gallery"><img src="${p.thumbnail}" alt="${escapeHtml(p.title)}"></div>
    <div class="info">
      <h2>${escapeHtml(p.title)}</h2>
      <p>${escapeHtml(p.description)}</p>
      <p><strong>Price:</strong> $${p.price} <small>(${p.discountPercentage}% off)</small></p>
      <div class="cart-actions">
        <button class="btn" id="add">Add to Cart</button>
        <a href="cart.html" class="btn" style="background:#28a745;margin-left:8px">Go to Cart</a>
      </div>
    </div>
  `;

  document.getElementById('add').addEventListener('click',()=>addToCart(p));
}

function addToCart(p){
  const key='cart';
  const existing = JSON.parse(localStorage.getItem(key)||'[]');
  const idx = existing.findIndex(i=>i.id===p.id);
  if(idx>-1){ existing[idx].qty +=1 }
  else{ existing.push({id:p.id,title:p.title,price:p.price,thumbnail:p.thumbnail,discountPercentage:p.discountPercentage||0,qty:1}) }
  localStorage.setItem(key,JSON.stringify(existing));
  updateCartCount();
  alert('Added to cart');
}

function escapeHtml(s){return String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[m])}

updateCartCount();
load();

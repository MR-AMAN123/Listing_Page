const cartEl = document.getElementById('cart-items');
const billEl = document.getElementById('bill');
const emptyEl = document.getElementById('empty');

function loadCart(){
  return JSON.parse(localStorage.getItem('cart')||'[]');
}

function saveCart(cart){ localStorage.setItem('cart',JSON.stringify(cart)); updateCartCount(); render(); }

function updateCartCount(){
  const cart = loadCart();
  document.getElementById('cart-count').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

function render(){
  const cart = loadCart();
  if(!cart.length){ cartEl.innerHTML=''; billEl.innerHTML=''; emptyEl.style.display='block'; return }
  emptyEl.style.display='none';
  cartEl.innerHTML = '';
  cart.forEach(item=>{
    const row = document.createElement('div');
    row.className='cart-row';
    row.innerHTML = `
      <img src="${item.thumbnail}" alt="${escapeHtml(item.title)}">
      <div style="flex:1">
        <div><strong>${escapeHtml(item.title)}</strong></div>
        <div>$${item.price} × <input type="number" min="1" value="${item.qty}" data-id="${item.id}" style="width:64px"> = $${(item.price*item.qty).toFixed(2)}</div>
      </div>
      <div>
        <button data-remove="${item.id}" class="btn" style="background:#e55353">Remove</button>
      </div>
    `;
    cartEl.appendChild(row);
  });

  // attach events
  cartEl.querySelectorAll('input[type=number]').forEach(inp=>{
    inp.addEventListener('change',e=>{
      const id = Number(e.target.dataset.id);
      const qty = Math.max(1,Number(e.target.value)||1);
      const c = loadCart();
      const idx = c.findIndex(i=>i.id===id);
      if(idx>-1){ c[idx].qty = qty; saveCart(c) }
    })
  });

  cartEl.querySelectorAll('button[data-remove]').forEach(btn=>{
    btn.addEventListener('click',e=>{
      const id = Number(e.target.dataset.remove);
      let c = loadCart();
      c = c.filter(i=>i.id!==id);
      saveCart(c);
    })
  });

  renderBill(cart);
}

function renderBill(cart){
  const subtotal = cart.reduce((s,i)=>s + i.price * i.qty,0);
  const discount = cart.reduce((s,i)=>s + (i.price * (i.discountPercentage||0)/100) * i.qty,0);
  const taxable = subtotal - discount;
  const tax = +(taxable * 0.05).toFixed(2);
  const total = +(taxable + tax).toFixed(2);
  billEl.innerHTML = `
    <h3>Bill Summary</h3>
    <div>Subtotal: $${subtotal.toFixed(2)}</div>
    <div>Discount: -$${discount.toFixed(2)}</div>
    <div>Tax (5%): $${tax.toFixed(2)}</div>
    <hr>
    <h4>Total: $${total.toFixed(2)}</h4>
    <button class="btn" id="checkout" style="width:100%;margin-top:12px">Checkout</button>
  `;

  document.getElementById('checkout').addEventListener('click',()=>{
    alert('Checkout simulated.');
  });
}

function escapeHtml(s){return String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[m])}

updateCartCount();
render();

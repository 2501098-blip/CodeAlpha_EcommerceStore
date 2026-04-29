const API = 'http://localhost:5000/api';

// Products load karo
async function loadProducts() {
  try {
    const res = await fetch(`${API}/products`);
    const products = await res.json();
    const grid = document.getElementById('product-grid');

    if (products.length === 0) {
      grid.innerHTML = '<p>Koi product nahi mila!</p>';
      return;
    }

    grid.innerHTML = products.map(p => `
      <div class="card">
        <img src="${p.image || 'https://via.placeholder.com/250'}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Rs. ${p.price}</p>
        <button onclick="addToCart('${p._id}', '${p.name}', ${p.price})">
          🛒 Add to Cart
        </button>
      </div>
    `).join('');
  } catch (err) {
    console.log('Error:', err);
  }
}

// Cart mein add karo
function addToCart(id, name, price) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`✅ ${name} cart mein add ho gaya!`);
}

// Cart load karo
function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const list = document.getElementById('cart-items');
  const totalEl = document.getElementById('total');

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '<p>Cart khali hai!</p>';
    totalEl.textContent = '';
    return;
  }

  let total = 0;
  list.innerHTML = cart.map(item => {
    total += item.price * item.quantity;
    return `
      <div class="cart-item">
        <span>${item.name} x${item.quantity}</span>
        <span>Rs. ${item.price * item.quantity}</span>
      </div>
    `;
  }).join('');

  totalEl.textContent = `Total: Rs. ${total}`;
}

// Order place karo
async function placeOrder() {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Pehle login karo!');
    window.location.href = 'login.html';
    return;
  }

  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  if (cart.length === 0) {
    alert('Cart khali hai!');
    return;
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const res = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ items: cart, totalAmount: total })
  });

  const data = await res.json();
  alert(data.message);
  localStorage.removeItem('cart');
  loadCart();
}

// Register
async function register() {
  const name     = document.getElementById('name').value;
  const email    = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  alert(data.message || data.error);
  if (data.message) window.location.href = 'login.html';
}

// Login
async function login() {
  const email    = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  if (data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('userName', data.name);
    alert(`Welcome ${data.name}!`);
    window.location.href = 'index.html';
  } else {
    alert(data.error);
  }
}

// Page load pe
if (document.getElementById('product-grid')) loadProducts();
if (document.getElementById('cart-items')) loadCart();
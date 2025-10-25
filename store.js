const app = document.getElementById('app');

const products = [
  { id: 1, name: "The Great Gatsby", category: "books", price: 12.99, image: "./image/book1.jpg", description: "Classic American novel" },
  { id: 2, name: "To Kill a Mockingbird", category: "books", price: 14.99, image: "./image/book2.jpg", description: "Pulitzer Prize winner" },
  { id: 3, name: "1984", category: "books", price: 13.99, image: "./image/book3.jpg", description: "Dystopian masterpiece" },
];

let user = null;
let selectedCategory = 'all';
let cart = [];
let orderComplete = false;

function renderLogin() {
  app.innerHTML = `
    <div class="card">
      <h1>ShopHub</h1>
      <p>Enter your name to login</p>
      <input type="text" id="username" placeholder="Your name"/>
      <button class="primary" id="loginBtn">Login</button>
    </div>
  `;
  document.getElementById('loginBtn').addEventListener('click', () => {
    const val = document.getElementById('username').value.trim();
    if (val) {
      user = val;
      renderHome();
    }
  });
}

function renderHome() {
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  app.innerHTML = `
    <nav>
      <div class="flex-between">
        <strong>ShopHub</strong>
        <div class="nav-right">
          <span>${user}</span>
          <button onclick="renderCart()">Cart (${getCartCount()})</button>
          <button onclick="logout()">Logout</button>
        </div>
      </div>
    </nav>
    <div style="margin: 1rem;">
      <button onclick="selectCategory('all')">All</button>
      <button onclick="selectCategory('books')">Books</button>
      <button onclick="selectCategory('clothes')">Clothes</button>
    </div>
    <div class="products">
      ${filteredProducts.map(p => `
        <div class="product">
          <img src="${p.image}" alt="${p.name}">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="flex-between">
            <span>$${p.price.toFixed(2)}</span>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function selectCategory(cat) {
  selectedCategory = cat;
  renderHome();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) item.quantity++;
  else cart.push({ ...product, quantity: 1 });
  renderHome();
}

function renderCart() {
  if (cart.length === 0) {
    app.innerHTML = `
      <div class="card">
        <h2>Your Cart is Empty</h2>
        <button onclick="renderHome()">Back to Shop</button>
      </div>
    `;
    return;
  }
  app.innerHTML = `
    <nav>
      <div class="flex-between">
        <strong>ShopHub</strong>
        <div class="nav-right">
          <span>${user}</span>
          <button onclick="renderHome()">Home</button>
          <button onclick="logout()">Logout</button>
        </div>
      </div>
    </nav>
    <div class="cart-items">
      ${cart.map(i => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}">
          <div>
            <h3>${i.name}</h3>
            <p>$${i.price.toFixed(2)} x ${i.quantity}</p>
          </div>
          <div>
            <button onclick="updateQuantity(${i.id}, -1)">-</button>
            <button onclick="updateQuantity(${i.id}, 1)">+</button>
            <button onclick="removeFromCart(${i.id})">Remove</button>
          </div>
        </div>
      `).join('')}
    </div>
    <div class="card">
      <strong>Total: $${getCartTotal().toFixed(2)}</strong>
      <button onclick="checkout()">Checkout</button>
    </div>
  `;
}

function updateQuantity(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) removeFromCart(id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.quantity, 0);
}

function checkout() {
  orderComplete = true;
  cart = [];
  app.innerHTML = `
    <div class="card">
      <h2>Order Complete!</h2>
      <p>Thank you for your purchase, ${user}</p>
      <button onclick="renderHome()">Back to Shop</button>
    </div>
  `;
}

function logout() {
  user = null;
  cart = [];
  renderLogin();
}

// Initialize
renderLogin();

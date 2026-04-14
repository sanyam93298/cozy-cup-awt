// REQUIRED for React module usage
export {};

/* ==========================================================
   HELPER FUNCTIONS
   ========================================================== */
/* ==========================================================
   INITIAL PRODUCTS
   ========================================================== */
export function ensureProducts(){
  if(!localStorage.getItem("cafe-products")){
    const items = [
      { id:1, name:"Cappuccino", price:150, available:true, img:"https://media.istockphoto.com/id/505168330/photo/cup-of-cafe-latte-with-coffee-beans-and-cinnamon-sticks.jpg" },
      { id:2, name:"Chocolate Cake", price:160, available:true, img:"https://i.pinimg.com/736x/07/7c/41/077c41d93b331b866e27b68ea485e4fa.jpg" },
      { id:3, name:"Brownie Bliss", price:90, available:true, img:"https://www.shutterstock.com/image-photo/rich-brownie-topped-scoop-vanilla-600nw-2627792239.jpg" },
      { id:4, name:"Cold Coffee", price:110, available:true, img:"https://thumbs.dreamstime.com/b/cold-coffee-drink.jpg" },
      { id:5, name:"Espresso", price:90, available:true, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrjyHlkViXf1t9FlpAnmlozT9DZSvPbFi-Lg&s" },
      { id:6, name:"Matcha Latte", price:150, available:true, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4RPzNy5gLWOBYUHHVWoKmQG_tFa_V2Gl15w&s" },
      { id:7, name:"Golden Crisps", price:80, available:true, img:"https://png.pngtree.com/png-vector/20250129/ourmid/pngtree-golden-french-fries.png" },
      { id:8, name:"Truffle Pizza", price:220, available:true, img:"https://images.unsplash.com/photo-1601924582975-7aa6fbb0d4c8" },
      { id:9, name:"Smokewich Sandwich", price:120, available:true, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTw_h7VGU_1LFSchqR1vX9Dl51qWgCW5EOHg&s" }
    ];

    localStorage.setItem("cafe-products", JSON.stringify(items));
  }
}

/* ==========================================================
   STORAGE FUNCTIONS
   ========================================================== */
function getProducts(){ return JSON.parse(localStorage.getItem("cafe-products") || "[]"); }
function getCart(){ return JSON.parse(localStorage.getItem("cafe-cart") || "[]"); }
function saveCart(cart){ localStorage.setItem("cafe-cart", JSON.stringify(cart)); }

/* ==========================================================
   CART UPDATE
   ========================================================== */
function updateCartQty(productId, action){
  let cart = getCart();
  let item = cart.find(c => c.productId === productId);

  if(action === "add"){
    if(item) item.qty++;
    else cart.push({productId, qty:1});
  }

  if(action === "plus"){
    item.qty++;
  }

  if(action === "minus"){
    if(item.qty > 1){
      item.qty--;
    } else {
      cart = cart.filter(c => c.productId !== productId);
    }
  }

  saveCart(cart);
}

/* ==========================================================
   MENU RENDER
   ========================================================== */
export function initCustomerMenu(){
  ensureProducts();

  const box = document.querySelector("#menu-grid");
  const items = getProducts();
  const cart = getCart();

  box.innerHTML = "";

  items.forEach(item => {
    const cartItem = cart.find(c => c.productId === item.id);
    const qty = cartItem ? cartItem.qty : 0;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${item.img}">
      <h3>${item.name}</h3>
      <div class="price">₹${item.price}</div>
      <div id="action-${item.id}">
        ${
          qty > 0
          ? `<button class='btn-inline minus' data-id='${item.id}'>-</button>
             <span>${qty}</span>
             <button class='btn-inline plus' data-id='${item.id}'>+</button>`
          : `<button class='btn-inline add' data-id='${item.id}'>Add</button>`
        }
      </div>
    `;

    box.appendChild(card);
  });

  // EVENTS
  box.querySelectorAll(".add").forEach(btn => {
    btn.onclick = () => {
      updateCartQty(parseInt(btn.dataset.id), "add");
      initCustomerMenu();
    };
  });

  box.querySelectorAll(".plus").forEach(btn => {
    btn.onclick = () => {
      updateCartQty(parseInt(btn.dataset.id), "plus");
      initCustomerMenu();
    };
  });

  box.querySelectorAll(".minus").forEach(btn => {
    btn.onclick = () => {
      updateCartQty(parseInt(btn.dataset.id), "minus");
      initCustomerMenu();
    };
  });
}

/* ==========================================================
   CART PAGE
   ========================================================== */
export function initCustomerCart(){
  const box = document.querySelector("#cart-container");
  const cart = getCart();
  const products = getProducts();

  if(cart.length === 0){
    box.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  let html = "<h3>Your Items</h3>";
  let total = 0;

  cart.forEach(c => {
    const p = products.find(pr => pr.id === c.productId);
    const subtotal = p.price * c.qty;
    total += subtotal;

    html += `
      <div style="margin:10px 0">
        ${p.name} - ₹${p.price} x ${c.qty} = ₹${subtotal}
      </div>
    `;
  });

  html += `<h3>Total: ₹${total}</h3>`;

  box.innerHTML = html;
}
export function initAdminProducts() {
  const box = document.querySelector("#admin-products");
  const items = JSON.parse(localStorage.getItem("cafe-products") || "[]");

  let html = `
    <table class="table">
      <tr><th>Name</th><th>Price</th><th>Status</th></tr>
  `;

  items.forEach(p => {
    html += `
      <tr>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.available ? "Available" : "Not Available"}</td>
      </tr>
    `;
  });

  html += `</table>`;

  box.innerHTML = html;
}
export function initAdminOrders() {
  const box = document.querySelector("#admin-orders");
  const orders = JSON.parse(localStorage.getItem("cafe-orders") || "[]");

  if (orders.length === 0) {
    box.innerHTML = "<p>No orders yet.</p>";
    return;
  }

  let html = `
    <table class="table">
      <tr><th>Order ID</th><th>Name</th><th>Total</th></tr>
  `;

  orders.forEach(o => {
    html += `
      <tr>
        <td>${o.id}</td>
        <td>${o.name}</td>
        <td>₹${o.total}</td>
      </tr>
    `;
  });

  html += `</table>`;

  box.innerHTML = html;
}
<div style={{
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  marginTop: "10px"
}}></div>
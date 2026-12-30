const GST_RATE = 0.05;
const DISCOUNT_RATE = 0.10;
const foods = [
  { id: "rice", name: "Veg Fried Rice", price: 80, category: "Meals", image: "vegfried_rice.jpeg" },
  { id: "biryani", name: "Chicken Biryani", price: 150, category: "Meals", image: "biriyani.jpeg" },
  { id: "dosa", name: "Masala Dosa", price: 60, category: "Snacks", image: "masala_dosa.jpeg" },
  { id: "sandwich", name: "Sandwich", price: 50, category: "Snacks", image: "sandwich.jpeg" },
  { id: "juice", name: "Fresh Juice", price: 40, category: "Drinks", image: "juice.jpeg" }
];
let cart = {};            // { foodId: quantity }
let orders = loadOrders();
let category = "All";
let toastTimer;

const byId = (id) => document.getElementById(id);
const money = (amount) => `₹${amount.toFixed(2)}`;
const escapeText = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function loadOrders() {
  try { return JSON.parse(localStorage.getItem("orders")) || []; }
  catch (error) { return []; }
}
function saveOrders() {
  try { localStorage.setItem("orders", JSON.stringify(orders)); }
  catch (error) { console.log("Could not save orders"); }
}
function showToast(message) {
  byId("toast").textContent = message;
  byId("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => byId("toast").classList.remove("show"), 2500);
}

// Menu
byId("foodGrid").innerHTML = foods.map((food) => `
  <article class="food-card" data-id="${food.id}">
    <div class="food-image"><img src="images/${food.image}" alt="${food.name}"></div>
    <div class="food-info">
      <div class="food-meta"><span>${food.category}</span><span>₹${food.price}</span></div>
      <h3>${food.name}</h3>
      <button class="button button-dark add-button" data-id="${food.id}">Add to cart</button>
    </div>
  </article>`).join("");

function filterMenu() {
  const search = byId("foodSearch").value.toLowerCase().trim();
  let shown = 0;
  document.querySelectorAll(".food-card").forEach((card) => {
    const food = foods.find((f) => f.id === card.dataset.id);
    const match = food.name.toLowerCase().includes(search) && (category === "All" || food.category === category);
    card.hidden = !match;
    if (match) shown++;
  });
  byId("menuCount").textContent = shown ? `${shown} items` : "No food found";
}
byId("foodSearch").addEventListener("input", filterMenu);
byId("filters").addEventListener("click", (event) => {
  if (!event.target.dataset.category) return;
  category = event.target.dataset.category;
  document.querySelectorAll("#filters button").forEach((b) => b.classList.toggle("active", b === event.target));
  filterMenu();
});

// Cart and bill
function getBill() {
  const subtotal = foods.reduce((sum, f) => sum + f.price * (cart[f.id] || 0), 0);
  const discount = subtotal * DISCOUNT_RATE;
  const gst = (subtotal - discount) * GST_RATE;
  return { subtotal, discount, gst, total: subtotal - discount + gst };
}
function renderCart() {
  const items = foods.filter((f) => cart[f.id]);
  const count = items.reduce((sum, f) => sum + cart[f.id], 0);
  byId("cartCount").textContent = byId("navCartCount").textContent = count;
  byId("cartItems").innerHTML = items.length ? items.map((f) => `
    <div class="cart-row">
      <span class="cart-item-name">${f.name}</span>
      <div class="quantity-control">
        <button data-id="${f.id}" data-change="-1" aria-label="Decrease">−</button>
        <span>${cart[f.id]}</span>
        <button data-id="${f.id}" data-change="1" aria-label="Increase">+</button>
      </div>
      <span class="cart-subtotal">${money(f.price * cart[f.id])}</span>
    </div>`).join("") : `<div class="empty-cart"><p>Your cart is empty. Add food from the menu.</p></div>`;
  const bill = getBill();
  byId("subtotal").textContent = money(bill.subtotal);
  byId("discount").textContent = `−${money(bill.discount)}`;
  byId("gst").textContent = money(bill.gst);
  byId("grandTotal").textContent = money(bill.total);
}
function changeQuantity(id, change) {
  cart[id] = (cart[id] || 0) + change;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
byId("foodGrid").addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  changeQuantity(button.dataset.id, 1);
  showToast("Added to cart");
});
byId("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-change]");
  if (button) changeQuantity(button.dataset.id, Number(button.dataset.change));
});
byId("clearCart").addEventListener("click", () => {
  if (Object.keys(cart).length && confirm("Clear your cart?")) { cart = {}; renderCart(); }
});

// Orders
function renderOrders() {
  byId("orderList").innerHTML = orders.length ? orders.map((order) => {
    const ready = Date.now() >= order.readyAt;
    return `
    <div class="order-card">
      <div><b>Token #${order.token}</b><p>${escapeText(order.items)}</p><p>${escapeText(order.name)} (${escapeText(order.studentId)}), ${order.payment}</p></div>
      <div><b>${money(order.total)}</b><p class="${ready ? "ready" : ""}">${ready ? "Ready for pickup" : "Preparing..."}</p></div>
    </div>`;
  }).join("") : "<p>No orders yet.</p>";
}
byId("checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = byId("studentName").value.trim();
  const studentId = byId("studentId").value.trim();
  const items = foods.filter((f) => cart[f.id]).map((f) => `${f.name} x ${cart[f.id]}`).join(", ");
  if (!items) return alert("Your cart is empty.");
  if (!name || !studentId) return alert("Enter your name and ID number.");
  const total = getBill().total;
  if (!confirm(`Place order for ${money(total)}?`)) return;
  const token = orders.length ? orders[0].token + 1 : 101;
  orders.unshift({ token, name, studentId, items, total, payment: byId("payment").value, readyAt: Date.now() + 30000 }); // 30s demo
  saveOrders();
  cart = {};
  renderCart();
  renderOrders();
  event.target.reset();
  showToast(`Order placed! Token #${token}`);
  setTimeout(() => { renderOrders(); showToast(`Token #${token} is ready`); }, 30000);
});

// Navigation
byId("menuToggle").addEventListener("click", () => {
  const open = byId("mainNav").classList.toggle("open");
  byId("menuToggle").setAttribute("aria-expanded", String(open));
});
byId("mainNav").addEventListener("click", () => byId("mainNav").classList.remove("open"));

byId("year").textContent = new Date().getFullYear();
filterMenu();
renderCart();
renderOrders();
setInterval(renderOrders, 5000);

// Library 1: Typed.js
if (window.Typed) {
  new Typed("#typedText", { strings: ["Welcome to RGUKT Canteen!", "Order Your Favourite Food!", "Fresh Food, Happy Campus!"], typeSpeed: 60, backSpeed: 30, loop: true });
}
// Library 2: CountUp.js
if (window.countUp) {
  document.querySelectorAll("[data-count]").forEach((stat) => new countUp.CountUp(stat, Number(stat.dataset.count), { duration: 2.5 }).start());
}
// Library 3: Vanilla Tilt.js
if (window.VanillaTilt) {
  const cards = document.querySelectorAll(".food-card");
  cards.forEach((card) => card.classList.add("tilt-card"));
  VanillaTilt.init(cards, { max: 12, speed: 400, scale: 1.04, glare: true, "max-glare": 0.25 });
}
if (window.particlesJS) {              
  particlesJS("particles", {           
    particles: {
      number: { value: 60 },           
      color: { value: "#246b50" },
      opacity: { value: 0.4 },
      size: { value: 3, random: true },
      line_linked: { color: "#246b50", opacity: 0.25, distance: 140 },
      move: { speed: 2 }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },  
        onclick: { enable: true, mode: "push" }   
      }
    },
    retina_detect: true                
  });
}
// AOS scroll animation
if (window.AOS) {
  AOS.init({ duration: 1000, once: true });
}
// GSAP entrance animation
if (window.gsap) {
  gsap.from(".hero h1", { x: -100, opacity: 0, duration: 1 });
  gsap.from(".hero-actions", { y: 40, opacity: 0, duration: 1, delay: 0.5 });
}
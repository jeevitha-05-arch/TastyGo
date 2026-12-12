// TastyGo menu and cart interactions - all food artwork is stored locally.
const foods = [
  {id:1, name:'Chicken Dum Biryani', restaurant:'Kovai Royal Biryani', category:'Biryani', price:220, rating:'4.6', time:'25-30 min', offer:'20% OFF', desc:'Aromatic basmati rice with tender chicken.', image:'images/dish-01.jpg'},
  {id:2, name:'Mutton Biryani', restaurant:'Dindigul Kitchen', category:'Biryani', price:320, rating:'4.7', time:'30-35 min', offer:'POPULAR', desc:'Rich spices and traditional seeraga samba rice.', image:'images/dish-02.jpg'},
  {id:3, name:'Veg Biryani', restaurant:'Spice Route', category:'Biryani', price:170, rating:'4.3', time:'25 min', offer:'15% OFF', desc:'Fragrant rice cooked with fresh vegetables.', image:'images/dish-03.jpg'},
  {id:4, name:'Malabar Chicken Biryani', restaurant:'Malabar Kitchen', category:'Kerala', price:260, rating:'4.7', time:'30 min', offer:'CHEF PICK', desc:'Kerala-style fragrant biryani with chicken.', image:'images/dish-04.jpg'},
  {id:5, name:'South Indian Meals', restaurant:'Anjappar Kitchen', category:'South Indian', price:160, rating:'4.4', time:'20-25 min', offer:'BESTSELLER', desc:'A homely meal with rice, curry and sides.', image:'images/dish-05.jpg'},
  {id:6, name:'Masala Dosa', restaurant:'Madras Tiffin', category:'South Indian', price:99, rating:'4.5', time:'15-20 min', offer:'10% OFF', desc:'Crispy dosa with potato masala, chutney and sambar.', image:'images/dish-06.jpg'},
  {id:7, name:'Idli & Vada', restaurant:'Filter Coffee House', category:'South Indian', price:75, rating:'4.3', time:'15 min', offer:'FRESH', desc:'Soft idlis and crispy vada with chutneys.', image:'images/dish-07.jpg'},
  {id:8, name:'Ven Pongal', restaurant:'Aachi Mess', category:'South Indian', price:85, rating:'4.4', time:'15 min', offer:'HOT', desc:'Comforting rice and lentil pongal with pepper.', image:'images/dish-08.jpg'},
  {id:9, name:'Paneer Butter Masala', restaurant:'Delhi Darbar', category:'North Indian', price:210, rating:'4.6', time:'25 min', offer:'POPULAR', desc:'Paneer cubes in a creamy tomato gravy.', image:'images/dish-09.jpg'},
  {id:10, name:'Butter Naan', restaurant:'Tandoori Treat', category:'North Indian', price:55, rating:'4.5', time:'20 min', offer:'PAIR IT', desc:'Soft naan brushed with butter.', image:'images/dish-10.jpg'},
  {id:11, name:'Chole Bhature', restaurant:'Punjab House', category:'North Indian', price:150, rating:'4.5', time:'25 min', offer:'FAVOURITE', desc:'Fluffy bhature served with spicy chickpea curry.', image:'images/dish-11.jpg'},
  {id:12, name:'Dal Makhani', restaurant:'Delhi Darbar', category:'North Indian', price:180, rating:'4.4', time:'25 min', offer:'RICH & CREAMY', desc:'Slow-cooked black lentils with creamy spices.', image:'images/dish-12.jpg'},
  {id:13, name:'Kerala Parotta', restaurant:'Coconut Grove', category:'Kerala', price:65, rating:'4.6', time:'20 min', offer:'MUST TRY', desc:'Flaky layered Kerala-style flatbread.', image:'images/dish-13.jpg'},
  {id:14, name:'Appam with Stew', restaurant:'Coconut Grove', category:'Kerala', price:145, rating:'4.5', time:'25 min', offer:'TRADITIONAL', desc:'Soft lacy appam served with vegetable stew.', image:'images/dish-14.jpg'},
  {id:15, name:'Puttu & Kadala Curry', restaurant:'Malabar Kitchen', category:'Kerala', price:120, rating:'4.4', time:'20 min', offer:'LOCAL FAV', desc:'Steamed rice puttu with black chickpea curry.', image:'images/dish-15.jpg'},
  {id:16, name:'Kerala Fish Curry Rice', restaurant:'Coastal Spice', category:'Kerala', price:230, rating:'4.6', time:'30 min', offer:'SPICY', desc:'Kerala fish curry served with steamed rice.', image:'images/dish-16.jpg'},
  {id:17, name:'Chettinad Chicken', restaurant:'Chettinad Corner', category:'Tamil Special', price:240, rating:'4.7', time:'30 min', offer:'SPICY', desc:'Peppery Chettinad chicken with roasted spices.', image:'images/dish-17.jpg'},
  {id:18, name:'Kothu Parotta', restaurant:'Madurai Mess', category:'Tamil Special', price:160, rating:'4.5', time:'25 min', offer:'STREET FOOD', desc:'Chopped parotta tossed with masala and vegetables.', image:'images/dish-18.jpg'},
  {id:19, name:'Farmhouse Pizza', restaurant:'Pizza Corner', category:'Pizza', price:249, rating:'4.3', time:'30 min', offer:'BUY 1 GET 1', desc:'Loaded with cheese, capsicum, onion and olives.', image:'images/dish-19.jpg'},
  {id:20, name:'Margherita Pizza', restaurant:'Oven Story', category:'Pizza', price:199, rating:'4.2', time:'25 min', offer:'15% OFF', desc:'Classic tomato, basil and melted mozzarella.', image:'images/dish-20.jpg'},
  {id:21, name:'Classic Cheese Burger', restaurant:'Burger Hub', category:'Burger', price:149, rating:'4.2', time:'20 min', offer:'15% OFF', desc:'Cheesy burger with fresh lettuce and sauce.', image:'images/dish-21.jpg'},
  {id:22, name:'Double Patty Burger', restaurant:'Grill House', category:'Burger', price:219, rating:'4.5', time:'25 min', offer:'POPULAR', desc:'Two juicy patties layered with cheese.', image:'images/dish-22.jpg'},
  {id:23, name:'Veg Hakka Noodles', restaurant:'Wok Express', category:'Chinese', price:179, rating:'4.1', time:'25 min', offer:'10% OFF', desc:'Wok-tossed noodles with crunchy vegetables.', image:'images/dish-23.jpg'},
  {id:24, name:'Schezwan Fried Rice', restaurant:'Dragon Bowl', category:'Chinese', price:189, rating:'4.3', time:'25 min', offer:'SPICY', desc:'Flavourful fried rice with a spicy Schezwan kick.', image:'images/dish-24.jpg'},
  {id:25, name:'Veg Momos', restaurant:'Himalayan Bites', category:'Chinese', price:120, rating:'4.4', time:'20 min', offer:'POPULAR', desc:'Steamed vegetable dumplings with spicy dip.', image:'images/dish-25.jpg'},
  {id:26, name:'Crispy French Fries', restaurant:'Snack Stop', category:'Starters', price:89, rating:'4.2', time:'15 min', offer:'QUICK BITE', desc:'Golden, crispy fries with a seasoning sprinkle.', image:'images/dish-26.jpg'},
  {id:27, name:'Paneer Tikka', restaurant:'Tandoori Treat', category:'Starters', price:189, rating:'4.4', time:'25 min', offer:"CHEF'S PICK", desc:'Marinated paneer grilled with peppers.', image:'images/dish-27.jpg'},
  {id:28, name:'Chocolate Cake', restaurant:'Sweet Truth', category:'Dessert', price:150, rating:'4.5', time:'20 min', offer:'SWEET DEAL', desc:'Moist chocolate cake for your sweet cravings.', image:'images/dish-28.jpg'},
  {id:29, name:'Gulab Jamun', restaurant:'Dessert Corner', category:'Dessert', price:79, rating:'4.4', time:'15 min', offer:'2 PCS', desc:'Soft milk dumplings soaked in sugar syrup.', image:'images/dish-29.jpg'},
  {id:30, name:'Rasmalai', restaurant:'Sweet Truth', category:'Dessert', price:99, rating:'4.6', time:'15 min', offer:'POPULAR', desc:'Soft cheese patties in fragrant saffron milk.', image:'images/dish-30.jpg'},
  {id:31, name:'Fresh Lime Soda', restaurant:'Juice Junction', category:'Drinks', price:59, rating:'4.2', time:'10 min', offer:'REFRESHING', desc:'A chilled sweet and salty lime refresher.', image:'images/dish-31.jpg'},
  {id:32, name:'Mango Milkshake', restaurant:'Juice Junction', category:'Drinks', price:99, rating:'4.5', time:'10-15 min', offer:'POPULAR', desc:'Creamy mango milkshake served chilled.', image:'images/dish-32.jpg'},
  {id:33, name:'Filter Coffee', restaurant:'Madras Tiffin', category:'Drinks', price:45, rating:'4.7', time:'10 min', offer:'CLASSIC', desc:'South Indian filter coffee with rich aroma.', image:'images/dish-33.jpg'},
  {id:34, name:'Vanilla Cake', restaurant:'Sweet Truth', category:'Dessert', price:150, rating:'4.5', time:'20 min', offer:'FRESHLY BAKED', desc:'Soft vanilla sponge cake with creamy frosting.', image:'images/dish-34.jpg'},
  {id:35, name:'Red Velvet Cake', restaurant:'Cake Studio', category:'Dessert', price:150, rating:'4.6', time:'20 min', offer:'POPULAR', desc:'Red velvet sponge layered with smooth cream.', image:'images/dish-35.jpg'},
  {id:36, name:'Black Forest Cake', restaurant:'Cake Studio', category:'Dessert', price:150, rating:'4.6', time:'20 min', offer:'BESTSELLER', desc:'Chocolate cake with cream and cherry topping.', image:'images/dish-36.jpg'}
];

const STORAGE_KEY = "tastygoCartV2";
let cart = {};
try { cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch { cart = {}; }
let activeCategory = "All";
let searchTerm = "";
let toastTimer;

const $ = (id) => document.getElementById(id);
const grid = $("menuGrid");
const toast = $("toast");
const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderFoods() {
  const filtered = foods.filter(food => {
    const categoryMatch = activeCategory === "All" || food.category === activeCategory;
    const haystack = `${food.name} ${food.restaurant} ${food.category} ${food.desc}`.toLowerCase();
    return categoryMatch && haystack.includes(searchTerm.toLowerCase());
  });
  grid.innerHTML = filtered.map(food => `
    <article class="food-card">
      <div class="food-image">
        <img src="${food.image}" alt="${food.name}" loading="lazy"
          onerror="this.onerror=null;this.closest('.food-image').classList.add('image-unavailable');this.remove();">
        <span class="offer-label">${food.offer}</span>
      </div>
      <div class="card-body">
        <div class="card-title"><h3>${food.name}</h3><span class="rating">★ ${food.rating}</span></div>
        <p class="food-desc">${food.desc}</p>
        <div class="card-meta"><span>${food.restaurant}</span><span>${food.time}</span></div>
        <div class="card-bottom"><span class="price">${rupees(food.price)}</span><button class="add-btn" type="button" data-add="${food.id}">ADD +</button></div>
      </div>
    </article>`).join("");
  $("resultCount").textContent = `${filtered.length} items`;
  $("emptyState").hidden = filtered.length !== 0;
}

function addToCart(id) {
  const food = foods.find(item => item.id === Number(id));
  if (!food) return;
  cart[id] = (Number(cart[id]) || 0) + 1;
  saveCart();
  showToast(`${food.name} added to cart`);
}

function changeQty(id, change) {
  if (!cart[id]) return;
  cart[id] = Number(cart[id]) + change;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
  renderCart();
}

function renderCart() {
  const entries = Object.entries(cart).filter(([id, qty]) => foods.some(f => f.id === Number(id)) && Number(qty) > 0);
  let subtotal = 0, count = 0;
  if (!entries.length) {
    $("cartItems").innerHTML = '<p class="cart-empty">Your cart is empty. Add something delicious!</p>';
  } else {
    $("cartItems").innerHTML = entries.map(([id, qty]) => {
      const item = foods.find(f => f.id === Number(id));
      const quantity = Number(qty);
      subtotal += item.price * quantity;
      count += quantity;
      return `<div class="cart-row">
        <div><strong>${item.name}</strong><small>${item.restaurant} · ${rupees(item.price)} each</small></div>
        <div class="qty" aria-label="Quantity controls for ${item.name}">
          <button type="button" data-qty="${id}" data-change="-1" aria-label="Remove one">−</button>
          <span>${quantity}</span>
          <button type="button" data-qty="${id}" data-change="1" aria-label="Add one">+</button>
        </div>
        <b>${rupees(item.price * quantity)}</b>
      </div>`;
    }).join("");
  }
  const delivery = subtotal === 0 || subtotal >= 499 ? 0 : 30;
  const tax = subtotal ? Math.round(subtotal * 0.05) : 0;
  $("subtotal").textContent = rupees(subtotal);
  $("deliveryFee").textContent = delivery === 0 && subtotal > 0 ? "FREE" : rupees(delivery);
  $("tax").textContent = rupees(tax);
  $("total").textContent = rupees(subtotal + delivery + tax);
  $("cartCount").textContent = count;
  $("checkoutBtn").disabled = entries.length === 0;
}

$("categories").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category").forEach(item => item.classList.toggle("active", item === button));
  renderFoods();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-add]");
  if (button) addToCart(button.dataset.add);
});

$("cartItems").addEventListener("click", event => {
  const button = event.target.closest("button[data-qty]");
  if (button) changeQty(button.dataset.qty, Number(button.dataset.change));
});

$("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = $("searchInput").value.trim();
  renderFoods();
  $("menu").scrollIntoView({ behavior: "smooth" });
});

$("cartJump").addEventListener("click", () => $("cart").scrollIntoView({ behavior: "smooth" }));
$("checkoutBtn").addEventListener("click", () => $("checkout").scrollIntoView({ behavior: "smooth" }));

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!Object.values(cart).some(qty => Number(qty) > 0)) {
    showToast("Your cart is empty. Add food before checkout.");
    $("menu").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = $("customerName").value.trim();
  const orderId = "TG" + Math.floor(100000 + Math.random() * 900000);
  const payment = $("payment").value;
  $("successBox").hidden = false;
  $("successBox").innerHTML = `<strong>Order placed successfully, ${escapeHTML(name)}!</strong><br>Your demo order ID is <b>${orderId}</b>.<br>Payment method: ${escapeHTML(payment)}.<br><small>This is a frontend academic demo. No real payment or delivery has been made.</small>`;
  cart = {};
  saveCart();
  form.reset();
  $("successBox").scrollIntoView({ behavior: "smooth", block: "center" });
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}

renderFoods();
renderCart();

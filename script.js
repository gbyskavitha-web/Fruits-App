/* =========================================================
   FRESH FRUITS – Home Delivery App
   Built by Kavitha Purushothaman
   ========================================================= */

/* ---------- 1. SHOP SETTINGS (change these) ---------- */
const SHOP_NAME = "Chengai Fruits Paradise";
const SHOP_PHONE = "919361496379";  // WhatsApp number with 91, no + or spaces (other number: 8220693356)
const DELIVERY_CHARGE = 0;           // ₹ charged for small orders (0 = FREE door delivery)
const FREE_DELIVERY_ABOVE = 500;     // free delivery when items total is ₹500 or more

/* ---------- 2. FRUIT DATA ----------
   img   = photo in the images folder (if no photo, the emoji is shown)
   price = rupees per unit
   category = "combo", "everyday" or "exotic" (used by the filter buttons)
   desc  = extra line shown under the name (used for combos)            */
const fruits = [
  { id: 101, name: "5 Fruits Combo – 3 kg", tamil: "5 பழங்கள் காம்போ", emoji: "🧺", price: 399, unit: "combo", category: "combo", img: "images/combo-399.jpg",
    desc: "Apple ½ kg, Pomegranate ½ kg, Red Banana ½ kg, Papaya 1 kg, Taiwan Guava ½ kg" },
  { id: 102, name: "Choose Your Combo – 2.5 kg", tamil: "உங்கள் காம்போ", emoji: "🧺", price: 299, unit: "combo", category: "combo", img: "images/combo-299.jpg",
    desc: "Apple ½ kg, Red Banana ½ kg, Taiwan Guava ½ kg + Orange (Kamala) ½ kg OR Papaya – write your choice in Note" },
  { id: 1,  name: "Apple",           tamil: "ஆப்பிள்",          emoji: "🍎", price: 180, unit: "kg",    category: "everyday", img: "images/apple.jpg" },
  { id: 2,  name: "Banana (Elakki)", tamil: "ஏலக்கி வாழை",      emoji: "🍌", price: 60,  unit: "kg",    category: "everyday" },
  { id: 3,  name: "Red Banana",      tamil: "செவ்வாழை",         emoji: "🍌", price: 60,  unit: "kg",    category: "everyday", img: "images/red-banana.jpg" },
  { id: 4,  name: "Banana",          tamil: "வாழைப்பழம்",        emoji: "🍌", price: 60,  unit: "kg",    category: "everyday", img: "images/banana.jpg" },
  { id: 5,  name: "Country Orange",  tamil: "நாட்டு ஆரஞ்சு",     emoji: "🍊", price: 90,  unit: "kg",    category: "everyday", img: "images/orange.jpg" },
  { id: 6,  name: "Green Grapes",    tamil: "பச்சை திராட்சை",    emoji: "🍇", price: 120, unit: "kg",    category: "everyday" },
  { id: 7,  name: "Grapes",          tamil: "திராட்சை",          emoji: "🍇", price: 90,  unit: "kg",    category: "everyday" },
  { id: 8,  name: "Mango",           tamil: "மாம்பழம்",          emoji: "🥭", price: 150, unit: "kg",    category: "everyday" },
  { id: 9,  name: "Pomegranate",     tamil: "மாதுளை",           emoji: "🍎", price: 220, unit: "kg",    category: "everyday", img: "images/pomegranate.jpg" },
  { id: 10, name: "Kiwi",            tamil: "கிவி",              emoji: "🥝", price: 200, unit: "kg",    category: "exotic" },
  { id: 11, name: "Litchi",          tamil: "லிச்சி",            emoji: "🍒", price: 220, unit: "kg",    category: "exotic" },
  { id: 12, name: "Pineapple",       tamil: "அன்னாசி",          emoji: "🍍", price: 90,  unit: "kg",    category: "everyday" },
  { id: 13, name: "Guava",           tamil: "கொய்யா",           emoji: "🍐", price: 140, unit: "kg",    category: "everyday" },
  { id: 14, name: "Strawberry",      tamil: "ஸ்ட்ராபெர்ரி",       emoji: "🍓", price: 90,  unit: "box",   category: "exotic",   img: "images/strawberry.jpg" },
  { id: 15, name: "Avocado",         tamil: "அவகேடோ",           emoji: "🥑", price: 90,  unit: "kg",    category: "exotic" },
  { id: 16, name: "Papaya",          tamil: "பப்பாளி",           emoji: "🍈", price: 90,  unit: "kg",    category: "everyday" },
  { id: 17, name: "Watermelon",      tamil: "தர்பூசணி",          emoji: "🍉", price: 90,  unit: "kg",    category: "everyday" },
  { id: 18, name: "Jackfruit",       tamil: "பலாப்பழம்",         emoji: "🍈", price: 90,  unit: "kg",    category: "everyday" },
  { id: 19, name: "Melon",           tamil: "முலாம்பழம்",        emoji: "🍈", price: 60,  unit: "kg",    category: "everyday" },
  { id: 20, name: "Dragon Fruit",    tamil: "டிராகன் பழம்",      emoji: "🐉", price: 60,  unit: "piece", category: "exotic",   img: "images/dragon-fruit.jpg" },
  { id: 21, name: "Persimmon",       tamil: "பெர்சிமன்",          emoji: "🍅", price: 200, unit: "kg",    category: "exotic",   img: "images/persimmon.jpg" },
  { id: 22, name: "Longan",          tamil: "லாங்கன்",           emoji: "🟤", price: 250, unit: "kg",    category: "exotic",   img: "images/longan.jpg" },
  { id: 23, name: "Fig",             tamil: "அத்திப்பழம்",        emoji: "🟢", price: 60,  unit: "box",   category: "exotic",   img: "images/fig.jpg" },
  { id: 24, name: "Amla",            tamil: "நெல்லிக்காய்",       emoji: "🟢", price: 80,  unit: "kg",    category: "everyday", img: "images/amla.jpg" },
];

/* ---------- 3. CART ----------
   The cart is an object: { fruitId: quantity }
   Example: { 1: 2, 9: 1 } means 2 kg Apple and 1 kg Pomegranate.
   It is saved in localStorage, so it stays after a page refresh. */
let cart = JSON.parse(localStorage.getItem("cart")) || {};
let currentCategory = "all";

/* ---------- 4. GET HTML ELEMENTS ---------- */
const fruitList   = document.getElementById("fruit-list");
const searchInput = document.getElementById("search");
const filters     = document.getElementById("filters");
const noResults   = document.getElementById("no-results");
const cartCount   = document.getElementById("cart-count");
const cartDrawer  = document.getElementById("cart-drawer");
const overlay     = document.getElementById("overlay");
const cartItems   = document.getElementById("cart-items");
const cartEmpty   = document.getElementById("cart-empty");
const cartSummary = document.getElementById("cart-summary");
const orderForm   = document.getElementById("order-form");
const formError   = document.getElementById("form-error");
const toast       = document.getElementById("toast");

/* ---------- 5. HELPER FUNCTIONS ---------- */
function findFruit(id) {
  return fruits.find(function (fruit) { return fruit.id === id; });
}

// Shows the photo if there is one, otherwise the emoji
function fruitImage(fruit) {
  if (fruit.img) {
    return `<img src="${fruit.img}" alt="${fruit.name}" loading="lazy">`;
  }
  return `<div class="emoji-img">${fruit.emoji}</div>`;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(function () { toast.classList.remove("show"); }, 1800);
}

function getTotals() {
  let subtotal = 0;
  for (const id in cart) {
    subtotal += findFruit(Number(id)).price * cart[id];
  }
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_CHARGE;
  return { subtotal: subtotal, delivery: delivery, total: subtotal + delivery };
}

/* ---------- 6. SHOW FRUIT CARDS ---------- */
function renderFruits() {
  const searchText = searchInput.value.trim().toLowerCase();

  const visibleFruits = fruits.filter(function (fruit) {
    const matchCategory = currentCategory === "all" || fruit.category === currentCategory;
    const matchSearch = fruit.name.toLowerCase().includes(searchText) ||
                        fruit.tamil.includes(searchText) ||
                        (fruit.desc || "").toLowerCase().includes(searchText);
    return matchCategory && matchSearch;
  });

  fruitList.innerHTML = visibleFruits.map(function (fruit) {
    const qty = cart[fruit.id] || 0;

    // If the fruit is already in the cart, show - qty + ; otherwise show "Add to Cart"
    const button = qty > 0
      ? `<div class="qty">
           <button data-action="minus" data-id="${fruit.id}">−</button>
           <span>${qty} ${fruit.unit}</span>
           <button data-action="plus" data-id="${fruit.id}">+</button>
         </div>`
      : `<button class="add-btn" data-action="plus" data-id="${fruit.id}">Add to Cart</button>`;

    return `
      <div class="card">
        ${fruitImage(fruit)}
        <div class="card-body">
          ${fruit.category === "combo" ? '<span class="combo-tag">COMBO OFFER</span>' : ""}
          <h3>${fruit.name}</h3>
          <p class="tamil">${fruit.tamil}</p>
          ${fruit.desc ? `<p class="desc">${fruit.desc}</p>` : ""}
          <p class="price">₹${fruit.price} <small>/ ${fruit.unit}</small></p>
          ${button}
        </div>
      </div>`;
  }).join("");

  noResults.classList.toggle("hidden", visibleFruits.length > 0);
}

/* ---------- 7. SHOW CART ---------- */
function renderCart() {
  const ids = Object.keys(cart);

  // Cart count in the header (number of different fruits)
  cartCount.textContent = ids.length;

  cartEmpty.classList.toggle("hidden", ids.length > 0);
  cartSummary.classList.toggle("hidden", ids.length === 0);

  cartItems.innerHTML = ids.map(function (id) {
    const fruit = findFruit(Number(id));
    const qty = cart[id];
    return `
      <li class="cart-item">
        ${fruitImage(fruit)}
        <div class="details">
          <h4>${fruit.name}</h4>
          <p>₹${fruit.price} × ${qty} ${fruit.unit} = ₹${fruit.price * qty}</p>
        </div>
        <div class="qty">
          <button data-action="minus" data-id="${fruit.id}">−</button>
          <span>${qty}</span>
          <button data-action="plus" data-id="${fruit.id}">+</button>
        </div>
      </li>`;
  }).join("");

  const totals = getTotals();
  document.getElementById("subtotal").textContent = totals.subtotal;
  document.getElementById("delivery").textContent = totals.delivery === 0 ? "FREE" : "₹" + totals.delivery;
  document.getElementById("total").textContent = totals.total;

  const hint = document.getElementById("delivery-hint");
  if (DELIVERY_CHARGE > 0 && totals.subtotal > 0 && totals.subtotal < FREE_DELIVERY_ABOVE) {
    hint.textContent = `Add ₹${FREE_DELIVERY_ABOVE - totals.subtotal} more for FREE delivery`;
  } else {
    hint.textContent = "";
  }
}

// Re-draws the whole page and saves the cart
function updateAll() {
  saveCart();
  renderFruits();
  renderCart();
}

/* ---------- 8. ADD / REMOVE FROM CART ---------- */
function addToCart(id) {
  const isNew = !cart[id];
  cart[id] = (cart[id] || 0) + 1;
  if (isNew) showToast(findFruit(id).name + " added to cart");
  updateAll();
}

function removeFromCart(id) {
  cart[id] = cart[id] - 1;
  if (cart[id] <= 0) delete cart[id];
  updateAll();
}

// One click listener for ALL + and − buttons (cards and cart).
// We read data-action and data-id from the button that was clicked.
document.addEventListener("click", function (event) {
  const btn = event.target.closest("[data-action]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.dataset.action === "plus") addToCart(id);
  if (btn.dataset.action === "minus") removeFromCart(id);
});

/* ---------- 9. SEARCH AND FILTER ---------- */
searchInput.addEventListener("input", renderFruits);

filters.addEventListener("click", function (event) {
  if (!event.target.matches(".filter")) return;
  document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("active"); });
  event.target.classList.add("active");
  currentCategory = event.target.dataset.category;
  renderFruits();
});

/* ---------- 10. OPEN / CLOSE CART ---------- */
function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.remove("hidden");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.add("hidden");
}
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

/* ---------- 11. PLACE ORDER ON WHATSAPP ---------- */
orderForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name    = document.getElementById("cust-name").value.trim();
  const phone   = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const slot    = document.getElementById("cust-slot").value;
  const note    = document.getElementById("cust-note").value.trim();

  // Simple checks
  if (!name || !address) {
    formError.textContent = "Please enter your name and address.";
    return;
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    formError.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }
  if (SHOP_PHONE.includes("X")) {
    formError.textContent = "Shop WhatsApp number is not set yet (SHOP_PHONE in script.js).";
    return;
  }
  formError.textContent = "";

  // Build the order message
  const totals = getTotals();
  let message = `🛒 *New Order – ${SHOP_NAME}*\n\n`;
  for (const id in cart) {
    const fruit = findFruit(Number(id));
    message += `• ${fruit.name} – ${cart[id]} ${fruit.unit} = ₹${fruit.price * cart[id]}\n`;
    if (fruit.desc) message += `   (${fruit.desc})\n`;
  }
  message += `\nItems total: ₹${totals.subtotal}`;
  message += `\nDelivery: ${totals.delivery === 0 ? "FREE" : "₹" + totals.delivery}`;
  message += `\n*Total: ₹${totals.total}* (Cash on delivery)\n`;
  message += `\n👤 ${name}\n📞 ${phone}\n🏠 ${address}\n🕒 ${slot}`;
  if (note) message += `\n📝 ${note}`;

  // Save the order in this browser (order history)
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push({ date: new Date().toLocaleString(), name: name, phone: phone, items: cart, total: totals.total });
  localStorage.setItem("orders", JSON.stringify(orders));

  // Open WhatsApp with the message ready to send
  window.open(`https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(message)}`, "_blank");

  // Empty the cart and form
  cart = {};
  orderForm.reset();
  updateAll();
  closeCart();
  showToast("Order sent to WhatsApp ✅");
});

/* ---------- 12. INSTALL AS AN APP (PWA) ---------- */
// Register the service worker (works only on https, e.g. GitHub Pages)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}

// Android Chrome tells us when the app can be installed.
// We keep that event and show our own "Install App" button.
let installEvent = null;
const installBtn = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();
  installEvent = event;
  installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", function () {
  if (!installEvent) return;
  installEvent.prompt();          // shows the phone's install popup
  installEvent = null;
  installBtn.classList.add("hidden");
});

/* ---------- 13. START THE APP ---------- */
document.querySelector(".shop-name-footer").textContent = SHOP_NAME;
document.getElementById("year").textContent = new Date().getFullYear();
updateAll();
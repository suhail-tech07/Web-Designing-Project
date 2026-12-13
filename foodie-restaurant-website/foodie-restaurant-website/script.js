const dishes = [
  {
    id: 1,
    name: "Cheese Burger",
    category: "Burgers",
    price: 249,
    rating: "4.6",
    reviews: 320,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 2,
    name: "Veg Pizza",
    category: "Pizza",
    price: 499,
    rating: "4.5",
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 3,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 299,
    rating: "4.8",
    reviews: 450,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 4,
    name: "Fried Chicken",
    category: "Chicken",
    price: 349,
    rating: "4.6",
    reviews: 180,
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 5,
    name: "Creamy Noodles",
    category: "Noodles",
    price: 199,
    rating: "4.4",
    reviews: 145,
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 6,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 159,
    rating: "4.7",
    reviews: 205,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 7,
    name: "Cold Coffee",
    category: "Drinks",
    price: 129,
    rating: "4.5",
    reviews: 118,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=650&q=85",
  },
  {
    id: 8,
    name: "Classic Chicken Burger",
    category: "Burgers",
    price: 279,
    rating: "4.7",
    reviews: 267,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=650&q=85",
  },
];
// Keep the demo resilient if an external image is unavailable.
dishes[6].image =
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=650&q=85";
dishes[7].image =
  "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=650&q=85";

const dishGrid = document.getElementById("dishGrid");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.querySelector(".cart-count");
const cart = new Map();
let activeCategory = "All";
let searchTerm = "";
let toastTimer;

const money = (amount) => "₹" + amount.toLocaleString("en-IN");
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function renderDishes() {
  const filtered = dishes.filter(
    (d) =>
      (activeCategory === "All" || d.category === activeCategory) &&
      (d.name.toLowerCase().includes(searchTerm) ||
        d.category.toLowerCase().includes(searchTerm)),
  );
  dishGrid.innerHTML = filtered
    .map(
      (d) => `
    <article class="dish-card">
      <div class="dish-image"><img src="${d.image}" alt="${d.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#e7b98d,#8b3c20)';"></div>
      <div class="dish-info"><h3>${d.name}</h3><div class="rating"><span>★</span> ${d.rating} (${d.reviews})</div>
      <div class="dish-bottom"><span class="price">${money(d.price)}</span><button class="add-button" data-add="${d.id}" aria-label="Add ${d.name} to cart">+</button></div></div>
    </article>`,
    )
    .join("");
  emptyState.hidden = filtered.length !== 0;
}
function cartQuantity() {
  return [...cart.values()].reduce((sum, item) => sum + item.quantity, 0);
}
function renderCart() {
  cartCountEl.textContent = cartQuantity();
  const items = [...cart.values()];
  if (!items.length) {
    cartItemsEl.innerHTML =
      '<p class="cart-empty">Your cart is empty. Add something delicious!</p>';
    cartTotalEl.textContent = money(0);
    return;
  }
  cartItemsEl.innerHTML = items
    .map(
      ({ dish, quantity }) => `
    <div class="cart-item">
      <img src="${dish.image}" alt="">
      <div><h3>${dish.name}</h3><p>${money(dish.price)} each</p><div class="quantity">
        <button data-qty="${dish.id}" data-change="-1" aria-label="Remove one ${dish.name}">−</button><span>${quantity}</span>
        <button data-qty="${dish.id}" data-change="1" aria-label="Add one ${dish.name}">+</button>
      </div></div><span class="cart-item-price">${money(dish.price * quantity)}</span>
    </div>`,
    )
    .join("");
  cartTotalEl.textContent = money(
    items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0),
  );
}
function addToCart(id) {
  const dish = dishes.find((d) => d.id === Number(id));
  if (!dish) return;
  const existing = cart.get(dish.id);
  cart.set(dish.id, { dish, quantity: existing ? existing.quantity + 1 : 1 });
  renderCart();
  showToast(`${dish.name} added to your cart`);
}
function changeQuantity(id, change) {
  const item = cart.get(Number(id));
  if (!item) return;
  item.quantity += Number(change);
  if (item.quantity <= 0) cart.delete(Number(id));
  else cart.set(Number(id), item);
  renderCart();
}
function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  document.body.style.overflow = "";
}
dishGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
cartItemsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty]");
  if (button) changeQuantity(button.dataset.qty, button.dataset.change);
});
document.querySelectorAll(".category").forEach((button) =>
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document
      .querySelectorAll(".category")
      .forEach((c) => c.classList.toggle("active", c === button));
    renderDishes();
    document
      .getElementById("menu")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }),
);
document
  .querySelectorAll(".cart-open")
  .forEach((button) => button.addEventListener("click", openCart));
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.size) return showToast("Your cart is empty — choose a dish first!");
  const items = [...cart.values()].map(({ dish, quantity }) => ({
    name: dish.name,
    price: dish.price,
    quantity,
  }));
  const order = {
    id: `FD-${Date.now().toString(36).toUpperCase()}`,
    placedAt: new Date().toISOString(),
    items,
    total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
  try {
    sessionStorage.setItem("foodie:lastOrder", JSON.stringify(order));
  } catch (error) {
    console.error("Could not save order details for the receipt.", error);
    showToast("We couldn't prepare your receipt. Please try checkout again.");
    return;
  }
  cart.clear();
  renderCart();
  window.location.href = "order-confirmation.html";
});
document.getElementById("comboButton").addEventListener("click", () => {
  addToCart(1);
  addToCart(4);
  addToCart(7);
  openCart();
});
document.getElementById("viewAll").addEventListener("click", () => {
  activeCategory = "All";
  searchTerm = "";
  document
    .querySelectorAll(".category")
    .forEach((c) => c.classList.toggle("active", c.dataset.category === "All"));
  renderDishes();
});
const searchDialog = document.getElementById("searchDialog");
document
  .querySelector(".search-toggle")
  .addEventListener("click", () => searchDialog.showModal());
document.getElementById("searchSubmit").addEventListener("click", (event) => {
  event.preventDefault();
  searchTerm = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  activeCategory = "All";
  document
    .querySelectorAll(".category")
    .forEach((c) => c.classList.toggle("active", c.dataset.category === "All"));
  renderDishes();
  searchDialog.close();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("searchInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("searchSubmit").click();
});
const accountDialog = document.getElementById("accountDialog");
document
  .getElementById("accountButton")
  .addEventListener("click", () => accountDialog.showModal());
document
  .getElementById("accountContinue")
  .addEventListener("click", (event) => {
    event.preventDefault();
    accountDialog.close();
    showToast("Account sign-in is not connected in this demo.");
  });
document
  .querySelector(".mobile-menu")
  .addEventListener("click", () =>
    document.getElementById("navLinks").classList.toggle("open"),
  );
document
  .querySelectorAll(".nav-links a")
  .forEach((link) =>
    link.addEventListener("click", () =>
      document.getElementById("navLinks").classList.remove("open"),
    ),
  );
document.querySelectorAll(".hero-dots button").forEach((dot, index) =>
  dot.addEventListener("click", () => {
    document
      .querySelectorAll(".hero-dots button")
      .forEach((d) => d.classList.remove("selected"));
    dot.classList.add("selected");
    const hero = document.querySelector(".hero");
    const slides = [
      [
        "Delicious Food",
        "Delivered to You",
        "Order your favorite meals online",
      ],
      ["Fresh Meals", "Made With Love", "Your next favorite meal is waiting"],
      ["Big Flavor", "At Your Door", "Good food, great moments, delivered"],
    ];
    const heroTitle = hero.querySelector("h2");
    heroTitle.innerHTML = `${slides[index][0]}<br><span>${slides[index][1]}</span>`;
    heroTitle.classList.remove("hero-title-animate");
    void heroTitle.offsetWidth;
    heroTitle.classList.add("hero-title-animate");
    hero.querySelector(".hero-copy>p:not(.eyebrow)").innerHTML =
      `${slides[index][2]}<br class="desktop-break"> and enjoy at home.`;
  }),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});
renderDishes();
renderCart();

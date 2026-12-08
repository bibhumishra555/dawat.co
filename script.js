/* ============================================================
   The Dawat.co — interactions
   Menu rendering, category filter, cart → WhatsApp checkout,
   mobile nav, scroll reveal, sticky header.
   ============================================================ */

/* Change these two lines to go live: WhatsApp number in full
   international format (no +, no spaces) and the delivery note. */
const ORDER_PHONE = "917549403697";
const RESTAURANT = "The Dawat.co";

const MENU = [
  {
    id: "paneer-korma",
    name: "Paneer Korma",
    desc: "Hand-pressed paneer in a cashew-and-onion gravy bhuna for four hours. Finished with cream, fried onion and almond slivers.",
    price: 289,
    cat: "main",
    veg: true,
    spice: 1,
    serves: "Serves 2",
    tag: "Bestseller",
    img: "paneer-korma.jpg",
    alt: "Paneer korma in a black bowl with cream swirl and coriander",
  },
  {
    id: "chicken-lollipop",
    name: "Chicken Lollipop",
    desc: "Frenched wings, twelve-hour buttermilk marinade, fried in fresh oil and tossed in a sesame-chilli glaze.",
    price: 249,
    cat: "starters",
    veg: false,
    spice: 3,
    serves: "6 pieces",
    tag: "Crowd favourite",
    img: "chicken-lollipop.jpg",
    alt: "Glazed chicken lollipops stacked on a dark plate with lemon",
  },
  {
    id: "dum-biryani",
    name: "Hyderabadi Dum Biryani",
    desc: "Aged basmati layered with marinated chicken and saffron, sealed and finished on slow coal. Served with mirchi ka salan and raita.",
    price: 329,
    cat: "biryani",
    veg: false,
    spice: 2,
    serves: "Serves 1–2",
    tag: "Chef's pick",
    img: "biryani.jpg",
    alt: "Hyderabadi dum biryani in a copper handi with saffron rice and mint",
  },
  {
    id: "butter-chicken",
    name: "Butter Chicken",
    desc: "Tandoor-charred thigh in a 24-hour makhani base, finished with white butter and a whisper of kasuri methi.",
    price: 349,
    cat: "main",
    veg: false,
    spice: 1,
    serves: "Serves 2",
    tag: "",
    img: "butter-chicken.jpg",
    alt: "Butter chicken with cream swirl served beside butter naan",
  },
  {
    id: "chicken-tikka",
    name: "Chicken Tikka Angara",
    desc: "Coal-kissed chicken thigh in smoked chilli and hung curd, with mint chutney and pickled onion.",
    price: 269,
    cat: "starters",
    veg: false,
    spice: 3,
    serves: "6 pieces",
    tag: "",
    img: "chicken-tikka.jpg",
    alt: "Charred chicken tikka skewers with mint chutney and lemon",
  },
  {
    id: "family-thali",
    name: "Dawat Family Thali",
    desc: "Two mains, dal makhani, jeera rice, four rotis, salad, achaar and dessert — packed as one table-to-go.",
    price: 649,
    cat: "main",
    veg: true,
    spice: 1,
    serves: "Serves 3–4",
    tag: "Feeds the table",
    img: "hero.jpg",
    alt: "A full Dawat family spread with curries, rice, naan and chutneys",
  },
];

/* ── Helpers ──────────────────────────────────────────────── */
const rupee = (n) => "₹" + n.toLocaleString("en-IN");

const FLAME = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2s5 4.6 5 9a5 5 0 0 1-10 0c0-1.6.7-3 1.4-4.2C9 8.9 10 11 11.4 11.6 11 8.3 12 4.6 12 2Z" fill="currentColor"/></svg>`;

const spiceMarkup = (level) =>
  `<span class="spice" title="Spice level ${level} of 3">` +
  [1, 2, 3].map((n) => `<span class="${n <= level ? "" : "off"}">${FLAME}</span>`).join("") +
  `<span class="sr-only">Spice ${level} of 3</span></span>`;

/* ── Menu rendering ───────────────────────────────────────── */
const grid = document.getElementById("menu-grid");
const cart = new Map();

function renderMenu(filter = "all") {
  const items = filter === "all" ? MENU : MENU.filter((d) => d.cat === filter);

  grid.innerHTML = items
    .map(
      (d, i) => `
      <article class="dish" style="animation-delay:${i * 45}ms">
        <div class="dish-media">
          <img src="assets/images/${d.img}" alt="${d.alt}" loading="lazy" width="1184" height="880" />
          ${d.tag ? `<span class="dish-tag">${d.tag}</span>` : ""}
        </div>
        <div class="dish-body">
          <div class="dish-top">
            <h3 class="dish-name">${d.name}</h3>
            <span class="dish-price">${rupee(d.price)}</span>
          </div>
          <p class="dish-desc">${d.desc}</p>
          <div class="dish-meta">
            <span class="diet ${d.veg ? "veg" : "nonveg"}"><span class="diet-dot" aria-hidden="true"></span>${d.veg ? "Veg" : "Non-veg"}</span>
            ${spiceMarkup(d.spice)}
            <span>${d.serves}</span>
          </div>
          <button class="dish-add" type="button" data-add="${d.id}">Add to order</button>
        </div>
      </article>`
    )
    .join("");
}

/* ── Cart ─────────────────────────────────────────────────── */
const cartBtn = document.getElementById("cart-btn");
const cartCount = document.getElementById("cart-count");
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function totalItems() {
  let n = 0;
  cart.forEach((qty) => (n += qty));
  return n;
}

function syncCart() {
  const n = totalItems();
  cartCount.textContent = n;
  cartBtn.hidden = n === 0;
  if (n > 0) cartBtn.setAttribute("aria-label", `View order, ${n} item${n > 1 ? "s" : ""}`);
}

function whatsappUrl(items) {
  let text = `Hi ${RESTAURANT}, I'd like to place an order:\n\n`;
  let total = 0;
  items.forEach(({ name, price, qty }) => {
    total += price * qty;
    text += `• ${qty} × ${name} — ${rupee(price * qty)}\n`;
  });
  text += `\nOrder total: ${rupee(total)}\nDelivery address: `;
  return `https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(text)}`;
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const dish = MENU.find((d) => d.id === btn.dataset.add);
  if (!dish) return;

  cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
  syncCart();

  btn.classList.add("added");
  const original = btn.textContent;
  btn.textContent = "Added ✓";
  setTimeout(() => {
    btn.classList.remove("added");
    btn.textContent = original;
  }, 1500);

  showToast(`${dish.name} added — ${totalItems()} item${totalItems() > 1 ? "s" : ""} in your order`);
});

cartBtn.addEventListener("click", () => {
  const items = [...cart.entries()].map(([id, qty]) => {
    const dish = MENU.find((d) => d.id === id);
    return { name: dish.name, price: dish.price, qty };
  });
  window.open(whatsappUrl(items), "_blank", "noopener");
});

/* ── Filters ──────────────────────────────────────────────── */
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-pressed", String(c === chip));
    });
    renderMenu(chip.dataset.filter);
  });
});

/* ── Footer / CTA WhatsApp links ──────────────────────────── */
document.querySelectorAll("[data-wa-link]").forEach((link) => {
  const msg = link.dataset.waMessage || `Hi ${RESTAURANT}, I'd like to place an order.`;
  link.href = `https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(msg)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

/* ── Header state + mobile nav ────────────────────────────── */
const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");

const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navToggle.focus();
  }
});

/* ── Scroll reveal ────────────────────────────────────────── */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ── Boot ─────────────────────────────────────────────────── */
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
syncCart();

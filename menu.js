/* ============================================================
   The Dawat.co — full menu page
   Renders every dish with its regular price and offer price,
   plus the cart → WhatsApp checkout for this page.
   ============================================================ */

/* Change these to go live: WhatsApp number in full international
   format (no +, no spaces). Keep in sync with script.js. */
const ORDER_PHONE = "917549403697";
const RESTAURANT = "The Dawat.co";

/* `price`  → regular à la carte price (delivery apps)
   `offer`  → today's direct-order price, shown in saffron          */
const CATEGORIES = [
  { id: "starters", name: "Starters", note: "Fried and coal-fired, made to order. Nothing held under a lamp." },
  { id: "main", name: "Main course", note: "Slow-simmered gravies, finished in the pan with cream and butter." },
  { id: "biryani", name: "Biryani & rice", note: "Sealed on dum, opened only at the packing counter." },
  { id: "breads", name: "Breads", note: "Straight off the tandoor, wrapped in foil within the minute." },
  { id: "desserts", name: "Desserts", note: "Made in-house every afternoon, in small batches." },
  { id: "drinks", name: "Drinks", note: "Chilled and house-made. No powders, no syrups." },
];

const MENU = [
  /* ── Starters ─────────────────────────────────────────── */
  {
    id: "chicken-lollipop", cat: "starters", name: "Chicken Lollipop",
    desc: "Frenched wings, twelve-hour buttermilk marinade, fried in fresh oil and tossed in a sesame-chilli glaze.",
    price: 249, offer: 199, veg: false, spice: 3, serves: "6 pieces", tag: "Bestseller",
  },
  {
    id: "chicken-tikka", cat: "starters", name: "Chicken Tikka Angara",
    desc: "Coal-kissed thigh in smoked chilli and hung curd, served with mint chutney and pickled onion.",
    price: 269, offer: 215, veg: false, spice: 3, serves: "6 pieces", tag: "",
  },
  {
    id: "paneer-tikka", cat: "starters", name: "Paneer Tikka Malai",
    desc: "Hand-pressed paneer in a cardamom-cream marinade, charred on skewers and finished with chaat masala.",
    price: 259, offer: 209, veg: true, spice: 1, serves: "6 pieces", tag: "Veg favourite",
  },
  {
    id: "tandoori-mushroom", cat: "starters", name: "Tandoori Mushroom",
    desc: "Button mushrooms in hung curd and ajwain, roasted until the edges catch, with lemon and mint.",
    price: 229, offer: 185, veg: true, spice: 2, serves: "Serves 2", tag: "",
  },
  {
    id: "mutton-seekh", cat: "starters", name: "Mutton Seekh Kebab",
    desc: "Hand-minced mutton with green chilli and raw papaya, moulded on iron skewers over coal.",
    price: 319, offer: 259, veg: false, spice: 2, serves: "4 pieces", tag: "",
  },
  {
    id: "corn-kebab", cat: "starters", name: "Corn & Cheese Kebab",
    desc: "Sweet corn, paneer and mozzarella bound with roasted cumin, crumbed and fried to order.",
    price: 219, offer: 175, veg: true, spice: 1, serves: "6 pieces", tag: "New",
  },

  /* ── Main course ──────────────────────────────────────── */
  {
    id: "paneer-korma", cat: "main", name: "Paneer Korma",
    desc: "Cashew-and-onion gravy bhuna for four hours, finished with cream, fried onion and almond slivers.",
    price: 289, offer: 239, veg: true, spice: 1, serves: "Serves 2", tag: "Most ordered",
  },
  {
    id: "butter-chicken", cat: "main", name: "Butter Chicken",
    desc: "Tandoor-charred thigh in a 24-hour makhani base, finished with white butter and kasuri methi.",
    price: 349, offer: 289, veg: false, spice: 1, serves: "Serves 2", tag: "",
  },
  {
    id: "dal-makhani", cat: "main", name: "Dal Makhani",
    desc: "Whole black urad simmered overnight on low coal, finished with butter and a spoon of cream.",
    price: 219, offer: 179, veg: true, spice: 1, serves: "Serves 2", tag: "",
  },
  {
    id: "paneer-butter-masala", cat: "main", name: "Paneer Butter Masala",
    desc: "Tomato-and-cashew masala with a hit of kashmiri chilli, folded with paneer cubes and butter.",
    price: 279, offer: 229, veg: true, spice: 1, serves: "Serves 2", tag: "",
  },
  {
    id: "kadai-chicken", cat: "main", name: "Kadai Chicken",
    desc: "Chicken cooked with crushed coriander, bell pepper and onion in an iron kadai. Dry, fiery, no cream.",
    price: 329, offer: 269, veg: false, spice: 3, serves: "Serves 2", tag: "",
  },
  {
    id: "mutton-rogan-josh", cat: "main", name: "Mutton Rogan Josh",
    desc: "Bone-in mutton braised for three hours with fennel, ginger and ratanjot for that deep red.",
    price: 399, offer: 329, veg: false, spice: 2, serves: "Serves 2", tag: "Chef's pick",
  },
  {
    id: "family-thali", cat: "main", name: "Dawat Family Thali",
    desc: "Two mains, dal makhani, jeera rice, four rotis, salad, achaar and dessert — packed as one table-to-go.",
    price: 649, offer: 549, veg: true, spice: 1, serves: "Serves 3–4", tag: "Feeds the table",
  },

  /* ── Biryani & rice ───────────────────────────────────── */
  {
    id: "dum-biryani", cat: "biryani", name: "Hyderabadi Dum Biryani",
    desc: "Aged basmati layered with marinated chicken and saffron, sealed and finished on slow coal. Served with mirchi ka salan and raita.",
    price: 329, offer: 279, veg: false, spice: 2, serves: "Serves 1–2", tag: "Bestseller",
  },
  {
    id: "veg-dum-biryani", cat: "biryani", name: "Veg Dum Biryani",
    desc: "Seasonal vegetables and paneer layered with kewra-scented rice, sealed on dum with fried onion and mint.",
    price: 279, offer: 229, veg: true, spice: 2, serves: "Serves 1–2", tag: "",
  },
  {
    id: "jeera-rice", cat: "biryani", name: "Jeera Rice",
    desc: "Basmati tossed with cumin cracked in ghee, finished with coriander. The right base for any gravy.",
    price: 149, offer: 125, veg: true, spice: 1, serves: "Serves 1–2", tag: "",
  },
  {
    id: "steamed-basmati", cat: "biryani", name: "Steamed Basmati",
    desc: "Aged long-grain rice, cooked in salted water and drained — plain, fluffy, no shortcuts.",
    price: 119, offer: 99, veg: true, spice: 1, serves: "Serves 1–2", tag: "",
  },

  /* ── Breads ───────────────────────────────────────────── */
  {
    id: "butter-naan", cat: "breads", name: "Butter Naan",
    desc: "Tandoor-baked, brushed with salted white butter the second it comes off the wall.",
    price: 59, offer: 49, veg: true, spice: 1, serves: "1 piece", tag: "",
  },
  {
    id: "garlic-naan", cat: "breads", name: "Garlic Naan",
    desc: "Chopped garlic and coriander pressed into the dough, baked until blistered.",
    price: 69, offer: 59, veg: true, spice: 1, serves: "1 piece", tag: "",
  },
  {
    id: "laccha-paratha", cat: "breads", name: "Laccha Paratha",
    desc: "Layered whole-wheat paratha, hand-slapped and baked on the tandoor wall. Flaky, not greasy.",
    price: 69, offer: 59, veg: true, spice: 1, serves: "1 piece", tag: "",
  },
  {
    id: "tandoori-roti", cat: "breads", name: "Tandoori Roti",
    desc: "Whole-wheat roti baked directly on the tandoor wall. Ask for it plain or buttered.",
    price: 39, offer: 32, veg: true, spice: 1, serves: "1 piece", tag: "",
  },

  /* ── Desserts ─────────────────────────────────────────── */
  {
    id: "shahi-tukda", cat: "desserts", name: "Shahi Tukda",
    desc: "Ghee-fried bread soaked in saffron rabri, topped with pistachio and a little silver leaf.",
    price: 139, offer: 115, veg: true, spice: 1, serves: "2 pieces", tag: "House special",
  },
  {
    id: "gulab-jamun", cat: "desserts", name: "Gulab Jamun",
    desc: "Khoya dumplings fried to a deep amber, resting in cardamom syrup. Served warm.",
    price: 119, offer: 99, veg: true, spice: 1, serves: "2 pieces", tag: "",
  },
  {
    id: "phirni", cat: "desserts", name: "Phirni",
    desc: "Broken rice slow-cooked in milk with saffron and green cardamom, chilled in clay bowls.",
    price: 129, offer: 105, veg: true, spice: 1, serves: "1 bowl", tag: "",
  },

  /* ── Drinks ───────────────────────────────────────────── */
  {
    id: "masala-chaas", cat: "drinks", name: "Masala Chaas",
    desc: "Churned curd with roasted cumin, curry leaf, ginger and black salt. Cold and thin.",
    price: 79, offer: 65, veg: true, spice: 1, serves: "300 ml", tag: "",
  },
  {
    id: "sweet-lassi", cat: "drinks", name: "Sweet Lassi",
    desc: "Thick set curd blended with sugar and a little cardamom, topped with malai.",
    price: 99, offer: 79, veg: true, spice: 1, serves: "300 ml", tag: "",
  },
  {
    id: "nimbu-soda", cat: "drinks", name: "Nimbu Pudina Soda",
    desc: "Fresh lime, muddled mint and black salt topped with soda. The best thing after a lollipop.",
    price: 89, offer: 69, veg: true, spice: 1, serves: "300 ml", tag: "",
  },
];

/* ── Helpers ──────────────────────────────────────────────── */
const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FLAME = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2s5 4.6 5 9a5 5 0 0 1-10 0c0-1.6.7-3 1.4-4.2C9 8.9 10 11 11.4 11.6 11 8.3 12 4.6 12 2Z" fill="currentColor"/></svg>`;

const spiceMarkup = (level) =>
  `<span class="spice" aria-hidden="true">` +
  [1, 2, 3].map((n) => `<span class="${n <= level ? "" : "off"}">${FLAME}</span>`).join("") +
  `</span><span class="sr-only">Spice ${level} of 3</span>`;

const discount = (d) => Math.round((1 - d.offer / d.price) * 100);

/* ── Render ───────────────────────────────────────────────── */
const sectionsEl = document.getElementById("menu-sections");
const pillsEl = document.getElementById("menu-toolbar-pills");
const dishById = new Map(MENU.map((d) => [d.id, d]));

function rowMarkup(d) {
  return `
    <li class="row">
      <div class="row-info">
        <p class="row-name">${esc(d.name)}${d.tag ? `<span class="row-tag">${esc(d.tag)}</span>` : ""}</p>
        <p class="row-desc">${esc(d.desc)}</p>
        <div class="row-meta">
          <span class="diet ${d.veg ? "veg" : "nonveg"}"><span class="diet-dot" aria-hidden="true"></span>${d.veg ? "Veg" : "Non-veg"}</span>
          ${spiceMarkup(d.spice)}
          <span>${esc(d.serves)}</span>
        </div>
      </div>
      <div class="row-buy">
        <div class="price-stack">
          <span class="row-offer">${rupee(d.offer)}</span>
          <span class="row-mrp"><span class="sr-only">Regular price </span>${rupee(d.price)}</span>
          <span class="off-pill">${discount(d)}% off</span>
        </div>
        <button class="row-add" type="button" data-add="${d.id}" aria-label="Add ${esc(d.name)} to order">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          <span>Add</span>
        </button>
      </div>
    </li>`;
}

function render() {
  sectionsEl.innerHTML = CATEGORIES.map((c, i) => {
    const items = MENU.filter((d) => d.cat === c.id);
    return `
      <section class="cat" id="cat-${c.id}" aria-labelledby="cat-${c.id}-title">
        <header class="cat-head">
          <span class="cat-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <div>
            <h2 id="cat-${c.id}-title">${esc(c.name)}</h2>
            <p class="cat-note">${esc(c.note)}</p>
          </div>
          <span class="cat-count">${items.length} items</span>
        </header>
        <ul class="rows">${items.map(rowMarkup).join("")}</ul>
      </section>`;
  }).join("");

  pillsEl.innerHTML =
    `<a class="menu-pill" href="#menu-sections" data-jump="top">All dishes<span>${MENU.length}</span></a>` +
    CATEGORIES.map(
      (c) =>
        `<a class="menu-pill" href="#cat-${c.id}" data-jump="${c.id}">${esc(c.name)}<span>${
          MENU.filter((d) => d.cat === c.id).length
        }</span></a>`
    ).join("");
}

/* ── Cart ─────────────────────────────────────────────────── */
const cart = new Map();
const orderBar = document.getElementById("order-bar");
const orderCount = document.getElementById("order-count");
const orderTotal = document.getElementById("order-total");
const orderSave = document.getElementById("order-save");
const orderSubmit = document.getElementById("order-submit");
const orderClear = document.getElementById("order-clear");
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

function totals() {
  let count = 0, total = 0, mrp = 0;
  cart.forEach((qty, id) => {
    const d = dishById.get(id);
    count += qty;
    total += d.offer * qty;
    mrp += d.price * qty;
  });
  return { count, total, mrp, saved: mrp - total };
}

function whatsappUrl() {
  const lines = [];
  let total = 0, mrp = 0, count = 0;
  cart.forEach((qty, id) => {
    const d = dishById.get(id);
    total += d.offer * qty;
    mrp += d.price * qty;
    count += qty;
    lines.push(`• ${qty} × ${d.name} — ${rupee(d.offer * qty)} (regular ${rupee(d.price * qty)})`);
  });

  if (!lines.length) {
    return `https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(
      `Hi ${RESTAURANT}, I'd like to place an order from the full menu.`
    )}`;
  }

  const text =
    `Hi ${RESTAURANT}, I'd like to place this order from the full menu:\n\n` +
    lines.join("\n") +
    `\n\nItems: ${count}\nOffer total: ${rupee(total)}` +
    `\nRegular total: ${rupee(mrp)} · I save ${rupee(mrp - total)}` +
    `\n\nDelivery address: `;

  return `https://wa.me/${ORDER_PHONE}?text=${encodeURIComponent(text)}`;
}

function syncCart() {
  const { count, total, saved } = totals();

  cartCount.textContent = count;
  cartBtn.hidden = count === 0;
  cartBtn.setAttribute("aria-label", `Open your order, ${count} item${count === 1 ? "" : "s"}`);

  orderBar.hidden = count === 0;
  orderCount.textContent = `${count} item${count === 1 ? "" : "s"}`;
  orderTotal.textContent = rupee(total);
  orderSave.textContent = `You save ${rupee(saved)}`;
  orderSubmit.href = whatsappUrl();
  document.body.classList.toggle("is-ordering", count > 0);
}

sectionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;
  const dish = dishById.get(btn.dataset.add);
  if (!dish) return;

  cart.set(dish.id, (cart.get(dish.id) || 0) + 1);
  syncCart();

  btn.classList.add("added");
  const label = btn.querySelector("span");
  const original = label.textContent;
  label.textContent = "Added ✓";
  setTimeout(() => {
    btn.classList.remove("added");
    label.textContent = original;
  }, 1400);

  const { count } = totals();
  showToast(`${dish.name} added — ${count} item${count === 1 ? "" : "s"} · ${rupee(totals().total)}`);
});

cartBtn.addEventListener("click", () => {
  window.open(whatsappUrl(), "_blank", "noopener");
});

orderClear.addEventListener("click", () => {
  cart.clear();
  syncCart();
  showToast("Order cleared");
});

/* ── WhatsApp links ───────────────────────────────────────── */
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

/* ── Toolbar: active section ──────────────────────────────── */
const pills = [...pillsEl.querySelectorAll("[data-jump]")];
const catSections = [...document.querySelectorAll(".cat")];

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id.replace("cat-", "");
        pills.forEach((p) => {
          if (p.dataset.jump === id) p.setAttribute("aria-current", "true");
          else p.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-160px 0px -60% 0px", threshold: 0 }
  );
  catSections.forEach((s) => spy.observe(s));
}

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
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
render();
syncCart();

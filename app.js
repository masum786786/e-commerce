"use strict";
/* Jeans Bazar — static storefront. Cart/orders persist in localStorage.
   NOTE: No real payment gateway is connected (no merchant credentials).
   UPI/Card are payment-method selections; order confirmation is generated
   client-side. Cash on Delivery is fully usable. See README.md. */

const WAIST = ["28", "30", "32", "34", "36", "38"];
const APPAREL = ["S", "M", "L", "XL", "XXL"];

const PRODUCTS = [
  // Jeans
  { id: 1, name: "Dark Indigo Slim Fit Stretch Jeans", cat: "Jeans", price: 1299, mrp: 2499, rating: 4.6, reviews: 2841, badge: "Bestseller", sizes: WAIST, note: "98% cotton, 2% elastane • Slim fit • Mid-rise", desc: "Our signature dark-indigo slim jeans with comfortable stretch denim that moves with you all day. Fade-resistant wash, reinforced stitching and a clean tapered leg that pairs with everything.", img: "https://rukmini1.flixcart.com/image/1500/1500/k687wy80/jean/e/v/v/30-10046867-roadster-original-imafzq25vhg3q7jv.jpeg?q=90" },
  { id: 2, name: "Classic Blue Regular Fit Jeans", cat: "Jeans", price: 999, mrp: 1999, rating: 4.4, reviews: 1923, sizes: WAIST, note: "100% cotton denim • Regular fit • 5-pocket", desc: "Everyday classic blue jeans in sturdy cotton denim. Regular straight fit with classic 5-pocket styling — the one pair every wardrobe needs.", img: "https://1947clothing.com/cdn/shop/products/b_215686e8-9b92-42ea-a43e-ffe9cc2fe60e.jpg?v=1645521640&width=1346" },
  { id: 3, name: "Light Wash Tapered Fit Jeans", cat: "Jeans", price: 1199, mrp: 2299, rating: 4.5, reviews: 1456, sizes: WAIST, note: "Cotton-blend stretch • Tapered fit • Ankle length", desc: "Fresh light-wash denim with a modern tapered leg. Soft hand-feel, breathable fabric and ankle-length cut that looks great with sneakers.", img: "https://mensclubcollection.com/cdn/shop/files/1F3A8056.jpg?v=1784467732" },
  { id: 4, name: "Mid Blue Comfort Stretch Jeans", cat: "Jeans", price: 1499, mrp: 2799, rating: 4.7, reviews: 987, badge: "Premium", sizes: WAIST, note: "Premium stretch denim • Comfort fit • No-fade wash", desc: "Premium mid-blue jeans with extra comfort stretch and a no-fade wash that stays rich wash after wash. Smart enough for office casuals, tough enough for daily wear.", img: "https://cdn.shopify.com/s/files/1/0755/9177/8578/files/Front_6f57a495-1689-4694-8fe7-cd675ca21ebb.jpg?v=1689083586&width=640&height=800&crop=center" },
  // T-Shirt (full sleeve)
  { id: 5, name: "Heather Grey Full Sleeve T-Shirt", cat: "T-Shirt", price: 649, mrp: 1299, rating: 4.5, reviews: 2210, badge: "Bestseller", sizes: APPAREL, note: "180 GSM cotton • Full sleeve • Round neck", desc: "Soft heather-grey full sleeve tee in breathable 180 GSM cotton. Pre-shrunk, bio-washed fabric that keeps its shape and colour.", img: "https://friskers.in/cdn/shop/products/Q_New-04_2.jpg?v=1682137850&width=1946" },
  { id: 6, name: "Classic White Full Sleeve T-Shirt", cat: "T-Shirt", price: 599, mrp: 1199, rating: 4.4, reviews: 1765, sizes: APPAREL, note: "100% combed cotton • Full sleeve • Regular fit", desc: "Crisp white full sleeve t-shirt — layer it under a jacket or wear it solo with jeans. Combed cotton for a smooth, premium feel.", img: "https://images.bewakoof.com/original/men-s-white-t-shirt-1093-1655746837-2.jpg" },
  { id: 7, name: "Jet Black Full Sleeve T-Shirt", cat: "T-Shirt", price: 699, mrp: 1399, rating: 4.6, reviews: 3102, sizes: APPAREL, note: "Cotton-rich blend • Full sleeve • Slim fit", desc: "Jet-black full sleeve tee with a sharp slim fit. Colour-lock dye so the black stays black, wash after wash.", img: "https://www.lazychunks.com/cdn/shop/products/123_2048x2048.jpg?v=1592222690" },
  { id: 8, name: "Royal Blue Full Sleeve T-Shirt", cat: "T-Shirt", price: 649, mrp: 1249, rating: 4.3, reviews: 864, sizes: APPAREL, note: "180 GSM cotton • Full sleeve • Round neck", desc: "Bold royal-blue full sleeve t-shirt in soft cotton. A statement basic that lifts any casual outfit instantly.", img: "https://www.mjcollections.pk/cdn/shop/files/WhatsAppImage2024-10-20at10.34.12AM_2.jpg?v=1738498493" },
  // Trouser
  { id: 9, name: "Charcoal Grey Formal Trouser", cat: "Trouser", price: 1099, mrp: 2199, rating: 4.6, reviews: 1533, badge: "Bestseller", sizes: WAIST, note: "Poly-viscose blend • Slim fit • Wrinkle resistant", desc: "Sharp charcoal formal trouser with wrinkle-resistant fabric and a clean flat-front finish. Perfect for office, meetings and occasions.", img: "https://cantabilshop.com/cdn/shop/files/MTRF00193E_CHARCOAL_4.jpg?v=1757065250&width=1445" },
  { id: 10, name: "Slate Grey Stretch Trouser", cat: "Trouser", price: 999, mrp: 1899, rating: 4.4, reviews: 1108, sizes: WAIST, note: "Stretch twill • Regular fit • All-day comfort", desc: "Slate-grey trouser in stretch twill that flexes as you move. Smart look, pyjama-level comfort — ideal for long workdays.", img: "https://www.subtract.in/cdn/shop/files/SUBFT004-CHARCOALGREY-32_1_3cf42e89-99b2-42cf-824d-5ac05033d6f9.jpg?v=1788264732&width=1080" },
  { id: 11, name: "Black Pleated Formal Trouser", cat: "Trouser", price: 1199, mrp: 2399, rating: 4.5, reviews: 742, sizes: WAIST, note: "Premium suiting fabric • Pleated front • Regular fit", desc: "Classic black pleated trouser in premium suiting fabric. Timeless formal styling with a comfortable regular fit.", img: "https://canoetrends.com/cdn/shop/files/CANOE07391.jpg?v=1736841489" },
  { id: 12, name: "Onyx Black Micro-Check Trouser", cat: "Trouser", price: 1299, mrp: 2599, rating: 4.7, reviews: 519, badge: "Premium", sizes: WAIST, note: "Micro-check weave • Slim fit • Stretch waistband", desc: "Premium onyx-black trouser with a subtle micro-check weave and stretch waistband. Boardroom-ready with all-day ease.", img: "https://ivyn.in/cdn/shop/files/ivyn-onyx-black-micro-check-stretch-trouser-02-front.jpg?v=1787908339&width=1200" },
  // Underwear
  { id: 13, name: "Maroon Cotton Trunk (Pack of 2)", cat: "Underwear", price: 449, mrp: 899, rating: 4.5, reviews: 4230, badge: "Bestseller", sizes: APPAREL, note: "Combed cotton • Anti-microbial • Soft waistband", desc: "Pack of 2 maroon cotton trunks with anti-microbial finish and a soft, mark-free waistband. Breathable comfort for all-day wear.", img: "https://vilanapparels.com/cdn/shop/products/0A0A1188_790d7fdd-7709-4fd5-ac33-7a4830bc1337.jpg?v=1687263853&width=1946" },
  { id: 14, name: "Black Regular Fit Trunk (Pack of 3)", cat: "Underwear", price: 499, mrp: 999, rating: 4.6, reviews: 3654, sizes: APPAREL, note: "Cotton-modal blend • Regular fit • Tag-free", desc: "Pack of 3 black trunks in a soft cotton-modal blend. Tag-free design, contoured pouch and durable elastic that holds its grip.", img: "https://cdn.shopify.com/s/files/1/0569/0284/4581/files/Regular_Fit_Trunk_In_Black_New_Bofi-IWPM0016Z1JA22FA-image3.jpg?v=1687875665" },
  { id: 15, name: "Navy Blue Cotton Trunk (Pack of 2)", cat: "Underwear", price: 399, mrp: 799, rating: 4.4, reviews: 2876, sizes: APPAREL, note: "100% cotton • Breathable • Elastic waistband", desc: "Pack of 2 navy cotton trunks. Pure breathable cotton with a snug, supportive fit — an everyday essential done right.", img: "https://www.vstar.in/media/catalog/product/n/a/navy1a_1_2.jpg?width=800&auto=webp&quality=90&format=pjpg&fit=cover" },
  { id: 16, name: "Grey Boxer Brief (Pack of 2)", cat: "Underwear", price: 479, mrp: 949, rating: 4.5, reviews: 1987, sizes: APPAREL, note: "Cotton-spandex • Boxer brief • Anti-ride-up", desc: "Pack of 2 grey boxer briefs with cotton-spandex stretch and anti-ride-up legs. Stays in place whether you are at work or working out.", img: "https://trimsx.com/cdn/shop/files/15-11272.jpg?v=1743661884" },
  // Ganji
  { id: 17, name: "White Cotton Ganji Vest (Pack of 3)", cat: "Ganji", price: 349, mrp: 699, rating: 4.6, reviews: 5120, badge: "Bestseller", sizes: APPAREL, note: "100% combed cotton • Sweat absorbent • Round neck", desc: "Pack of 3 classic white ganji vests in combed cotton. Highly sweat-absorbent, soft on skin and perfect under shirts or on their own at home.", img: "https://rukminim2.flixcart.com/image/800/1070/kdga1zk0/vest/z/p/m/85-225560-kothari-ganji-original-imafuc7qxyjrj6e3.jpeg?q=90" },
  { id: 18, name: "Premium White Sleeveless Vest", cat: "Ganji", price: 299, mrp: 599, rating: 4.5, reviews: 2345, sizes: APPAREL, note: "Ribbed cotton • Sleeveless • Snug fit", desc: "Premium ribbed-cotton sleeveless vest with a snug, body-hugging fit. Extra-long length so it stays tucked in all day.", img: "https://vip.in/cdn/shop/files/8907965092885_1_a246b0d6-6371-49e2-ac79-b470d6252b56.jpg?v=1740548399&width=1080" },
  { id: 19, name: "White Gym Tank Ganji", cat: "Ganji", price: 399, mrp: 799, rating: 4.4, reviews: 1320, sizes: APPAREL, note: "Cotton blend • Deep armhole • Gym fit", desc: "White gym tank ganji with deep armholes for full range of motion. Breathable cotton blend built for workouts and summer days.", img: "https://images.bewakoof.com/original/men-s-white-cotton-vest-482486-1648033969-1.jpg" },
  { id: 20, name: "Everyday Cotton Vest (Pack of 2)", cat: "Ganji", price: 249, mrp: 499, rating: 4.3, reviews: 2980, sizes: APPAREL, note: "Soft cotton • Regular fit • Value pack", desc: "Value pack of 2 everyday cotton vests. Soft, durable and shrink-controlled — the budget-friendly essential every drawer needs.", img: "https://cdn.shopify.com/s/files/1/0601/4838/3949/files/men_vest.jpg?v=1747127809" },
  // Half T-Shirt
  { id: 21, name: "Black Half Sleeve Round Neck T-Shirt", cat: "Half T-Shirt", price: 499, mrp: 999, rating: 4.6, reviews: 3890, badge: "Bestseller", sizes: APPAREL, note: "180 GSM cotton • Half sleeve • Regular fit", desc: "The perfect black half-sleeve tee in 180 GSM bio-washed cotton. Goes with jeans, trousers, shorts — everything.", img: "https://semanticstore.com/cdn/shop/products/Black-1_2000x.jpg?v=1641239872" },
  { id: 22, name: "Navy Blue Half Sleeve T-Shirt", cat: "Half T-Shirt", price: 449, mrp: 899, rating: 4.5, reviews: 2456, sizes: APPAREL, note: "Combed cotton • Half sleeve • Pre-shrunk", desc: "Navy half-sleeve t-shirt in pre-shrunk combed cotton. Clean solid colour, comfortable regular fit, zero fuss.", img: "https://www.proone.co.in/storage/uploads/proone/product/Ne7ZcOcggiMrJBDMU53x8reEEvB6g6iTLkf9DyxP.jpg" },
  { id: 23, name: "Olive Green Oversized Half T-Shirt", cat: "Half T-Shirt", price: 599, mrp: 1199, rating: 4.4, reviews: 1678, badge: "Trending", sizes: APPAREL, note: "240 GSM heavy cotton • Oversized fit • Drop shoulder", desc: "Street-style olive oversized tee in heavy 240 GSM cotton with drop shoulders. The trending fit, done in premium fabric.", img: "https://m.media-amazon.com/images/I/61n5gcWkz0L.jpg" },
  { id: 24, name: "Teal Half Sleeve Cotton T-Shirt", cat: "Half T-Shirt", price: 399, mrp: 799, rating: 4.3, reviews: 987, sizes: APPAREL, note: "Soft cotton • Half sleeve • Slim fit", desc: "Fresh teal half-sleeve tee in soft breathable cotton. Slim modern fit at a price that makes stocking up easy.", img: "https://vilanapparels.com/cdn/shop/files/4M6A9174_17a64e8a-b8cc-48fb-855e-2cd5e4caae9f.jpg?v=1702857974&width=1680" },
];

const CATEGORIES = ["All", "Jeans", "T-Shirt", "Trouser", "Underwear", "Ganji", "Half T-Shirt"];
const FREE_DELIVERY_ABOVE = 999;
const DELIVERY_FEE = 79;
const COUPONS = { JEANS10: 0.10 };

function calcTotals(items, couponCode) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const rate = COUPONS[(couponCode || "").trim().toUpperCase()] || 0;
  const discount = Math.round(subtotal * rate);
  const delivery = items.length === 0 || subtotal - discount >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
function discountPct(p) { return Math.round((1 - p.price / p.mrp) * 100); }
function inr(n) { return "₹" + n.toLocaleString("en-IN"); }
function defaultSize(p) { return p.sizes.includes("32") ? "32" : "M"; }

if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUCTS, CATEGORIES, calcTotals, discountPct };
}

/* ---------- Browser app ---------- */
if (typeof document !== "undefined") {
  const $ = (s) => document.querySelector(s);
  const store = {
    get(k, fallback) { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  let activeCat = "All";
  let searchQuery = "";
  let sortBy = "popular";
  let cart = store.get("jb_cart", []);
  let wishlist = new Set(store.get("jb_wishlist", []));
  let coupon = store.get("jb_coupon", "");
  const cardSize = {}; // productId -> selected size on card
  let quick = { id: null, size: null, qty: 1 };
  let toastTimer;

  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  /* Categories nav + cards + footer */
  function renderCats() {
    $("#catNav").innerHTML = CATEGORIES.map((c) =>
      `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${c}">${c === "All" ? "All Products" : c}</button>`).join("");
    $("#catCards").innerHTML = CATEGORIES.slice(1).map((c) => {
      const first = PRODUCTS.find((p) => p.cat === c);
      const min = Math.min(...PRODUCTS.filter((p) => p.cat === c).map((p) => p.price));
      return `<button class="cat-card" data-cat="${c}">
        <img src="${first.img}" alt="Model wearing ${c}" loading="lazy">
        <strong>${c}</strong><span>From ${inr(min)}</span></button>`;
    }).join("");
    $("#footerCats").innerHTML = CATEGORIES.slice(1).map((c) =>
      `<li><button class="cat-link" data-cat="${c}">${c}</button></li>`).join("");
    document.querySelectorAll("[data-cat]").forEach((el) =>
      el.addEventListener("click", () => setCategory(el.dataset.cat, true)));
    document.querySelectorAll("[data-cat-link]").forEach((el) =>
      el.addEventListener("click", () => setCategory(el.dataset.catLink, true)));
  }

  function setCategory(cat, scroll) {
    activeCat = cat;
    renderCats();
    renderGrid();
    if (scroll) $("#products").scrollIntoView({ behavior: "smooth" });
  }

  /* Product grid */
  function visibleProducts() {
    let list = PRODUCTS.filter((p) =>
      (activeCat === "All" || p.cat === activeCat) &&
      (p.name + " " + p.cat + " " + p.note).toLowerCase().includes(searchQuery.toLowerCase()));
    const sorted = [...list];
    if (sortBy === "price-low") sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === "discount") sorted.sort((a, b) => discountPct(b) - discountPct(a));
    else if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    else sorted.sort((a, b) => b.reviews - a.reviews);
    return sorted;
  }

  function sizePills(p, selected, attr) {
    return p.sizes.map((s) =>
      `<button class="pill ${s === selected ? "selected" : ""}" ${attr}="${p.id}" data-size="${s}" aria-pressed="${s === selected}">${s}</button>`).join("");
  }

  function renderGrid() {
    const list = visibleProducts();
    $("#gridTitle").textContent = activeCat === "All" ? "All Products" : activeCat;
    $("#resultCount").textContent = `${list.length} product${list.length === 1 ? "" : "s"}` +
      (searchQuery ? ` for “${searchQuery}”` : "");
    $("#emptyState").hidden = list.length > 0;
    $("#productGrid").innerHTML = list.map((p) => {
      const sel = cardSize[p.id] || defaultSize(p);
      const wished = wishlist.has(p.id);
      return `<article class="card">
        <div class="card-img-wrap" style="position:relative">
          <button class="card-img" data-quick="${p.id}" aria-label="View ${p.name}">
            <img src="${p.img}" alt="Model wearing ${p.name}" loading="lazy">
          </button>
          <span class="badge">${discountPct(p)}% OFF</span>
          ${p.badge ? `<span class="badge best">${p.badge}</span>` : ""}
          <button class="wish-btn ${wished ? "active" : ""}" data-wish="${p.id}" aria-label="${wished ? "Remove from" : "Add to"} wishlist">${wished ? "♥" : "♡"}</button>
        </div>
        <div class="card-body">
          <span class="card-cat">${p.cat}</span>
          <button class="card-name" data-quick="${p.id}">${p.name}</button>
          <p class="rating">★ ${p.rating} <span>(${p.reviews.toLocaleString("en-IN")} reviews)</span></p>
          <p class="card-note">${p.note}</p>
          <p class="price-row"><span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${discountPct(p)}% off</span></p>
          <span class="size-label">Size${p.sizes[0] === "28" ? " (Waist inch)" : ""}</span>
          <div class="size-pills">${sizePills(p, sel, "data-card-size")}</div>
          <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </article>`;
    }).join("");

    document.querySelectorAll("[data-card-size]").forEach((b) =>
      b.addEventListener("click", () => { cardSize[b.dataset.cardSize] = b.dataset.size; renderGrid(); }));
    document.querySelectorAll("[data-add]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = byId(+b.dataset.add);
        addToCart(p.id, cardSize[p.id] || defaultSize(p), 1);
      }));
    document.querySelectorAll("[data-quick]").forEach((b) =>
      b.addEventListener("click", () => openQuick(+b.dataset.quick)));
    document.querySelectorAll("[data-wish]").forEach((b) =>
      b.addEventListener("click", () => toggleWish(+b.dataset.wish)));
  }

  function toggleWish(id) {
    if (wishlist.has(id)) { wishlist.delete(id); toast("Removed from wishlist"); }
    else { wishlist.add(id); toast("♥ Added to wishlist"); }
    store.set("jb_wishlist", [...wishlist]);
    renderCounts();
    renderGrid();
  }

  /* Cart */
  function saveCart() { store.set("jb_cart", cart); store.set("jb_coupon", coupon); }
  function cartDetailed() {
    return cart.map((i) => ({ ...i, product: byId(i.id), price: byId(i.id).price })).filter((i) => i.product);
  }
  function addToCart(id, size, qty, openDrawer = true) {
    const found = cart.find((i) => i.id === id && i.size === size);
    if (found) found.qty += qty; else cart.push({ id, size, qty });
    saveCart(); renderCart(); renderCounts();
    toast(`🛒 ${byId(id).name} (Size ${size}) added to cart`);
    if (openDrawer) openCart();
  }
  function renderCounts() {
    const n = cart.reduce((s, i) => s + i.qty, 0);
    const cc = $("#cartCount"); cc.textContent = n; cc.hidden = n === 0;
    const wc = $("#wishlistCount"); wc.textContent = wishlist.size; wc.hidden = wishlist.size === 0;
    $("#drawerCount").textContent = n ? `(${n} item${n === 1 ? "" : "s"})` : "";
  }
  function totalsHtml(t) {
    return `<div><dt>Subtotal</dt><dd>${inr(t.subtotal)}</dd></div>
      ${t.discount ? `<div><dt>Coupon discount (JEANS10)</dt><dd class="discount">− ${inr(t.discount)}</dd></div>` : ""}
      <div><dt>Delivery</dt><dd class="${t.delivery === 0 ? "free" : ""}">${t.delivery === 0 ? "FREE" : inr(t.delivery)}</dd></div>
      <div class="grand"><dt>Total</dt><dd>${inr(t.total)}</dd></div>`;
  }
  function renderCart() {
    const items = cartDetailed();
    const t = calcTotals(items, coupon);
    const box = $("#cartItems");
    if (!items.length) {
      box.innerHTML = `<div class="cart-empty">🛒<br><strong>Your cart is empty</strong><br>Add some jeans, tees or essentials to get started.</div>`;
    } else {
      box.innerHTML = items.map((i, idx) => `<div class="cart-item">
        <img src="${i.product.img}" alt="Model wearing ${i.product.name}">
        <div>
          <h4>${i.product.name}</h4>
          <p class="meta">Size: <strong>${i.size}</strong> • ${inr(i.price)} each</p>
          <div class="qty-ctrl">
            <button data-dec="${idx}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-inc="${idx}" aria-label="Increase quantity">+</button>
          </div>
          <br><button class="remove-btn" data-remove="${idx}">Remove</button>
        </div>
        <span class="line-price">${inr(i.price * i.qty)}</span>
      </div>`).join("");
      box.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => { cart[+b.dataset.inc].qty++; saveCart(); renderCart(); renderCounts(); }));
      box.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.dec; cart[i].qty--; if (cart[i].qty < 1) cart.splice(i, 1);
        saveCart(); renderCart(); renderCounts();
      }));
      box.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => { cart.splice(+b.dataset.remove, 1); saveCart(); renderCart(); renderCounts(); }));
    }
    const afterDiscount = t.subtotal - t.discount;
    const ship = $("#freeShip");
    if (!items.length) { ship.textContent = "🚚 Free delivery on orders over ₹999"; ship.classList.remove("done"); }
    else if (t.delivery === 0) { ship.textContent = "🎉 You unlocked FREE delivery!"; ship.classList.add("done"); }
    else { ship.textContent = `Add ${inr(FREE_DELIVERY_ABOVE - afterDiscount)} more for FREE delivery`; ship.classList.remove("done"); }
    $("#cartTotals").innerHTML = totalsHtml(t);
    $("#checkoutBtn").disabled = !items.length;
    $("#checkoutBtn").style.opacity = items.length ? "1" : ".5";
    if (coupon && COUPONS[coupon]) {
      $("#couponInput").value = coupon;
      $("#couponMsg").textContent = "✓ JEANS10 applied — 10% off";
      $("#couponMsg").className = "coupon-msg ok";
    }
  }

  function openCart() {
    renderCart();
    $("#cartDrawer").classList.add("open");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
    $("#overlay").hidden = false;
  }
  function closeCart() {
    $("#cartDrawer").classList.remove("open");
    $("#cartDrawer").setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
  }

  /* Quick view */
  function sizeChartHtml(p) {
    if (p.sizes[0] === "28") {
      return `<table><tr><th>Waist (inch)</th><th>Waist (cm)</th><th>Length (inch)</th></tr>` +
        p.sizes.map((s) => `<tr><td>${s}</td><td>${Math.round(s * 2.54)}</td><td>40–42</td></tr>`).join("") + `</table>`;
    }
    const rows = { S: [91, 66], M: [96, 69], L: [102, 71], XL: [107, 74], XXL: [112, 76] };
    return `<table><tr><th>Size</th><th>Chest/Waist (cm)</th><th>Length (cm)</th></tr>` +
      p.sizes.map((s) => `<tr><td>${s}</td><td>${rows[s][0]}</td><td>${rows[s][1]}</td></tr>`).join("") + `</table>`;
  }
  function openQuick(id) {
    const p = byId(id);
    quick = { id, size: cardSize[id] || defaultSize(p), qty: 1 };
    $("#quickImg").src = p.img;
    $("#quickImg").alt = `Model wearing ${p.name}`;
    $("#quickCat").textContent = p.cat;
    $("#quickName").textContent = p.name;
    $("#quickRating").innerHTML = `★ ${p.rating} <span>(${p.reviews.toLocaleString("en-IN")} reviews)</span>`;
    $("#quickPrice").innerHTML = `<span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${discountPct(p)}% off</span>`;
    $("#quickDesc").textContent = p.desc + " (" + p.note + ")";
    $("#sizeChart").innerHTML = sizeChartHtml(p);
    renderQuickSizes();
    $("#quickQty").textContent = quick.qty;
    $("#quickModal").hidden = false;
  }
  function renderQuickSizes() {
    const p = byId(quick.id);
    $("#quickSizes").innerHTML = sizePills(p, quick.size, "data-quick-size");
    document.querySelectorAll("[data-quick-size]").forEach((b) =>
      b.addEventListener("click", () => { quick.size = b.dataset.size; renderQuickSizes(); }));
  }

  /* Checkout + order */
  function openCheckout() {
    if (!cart.length) { toast("Your cart is empty"); return; }
    closeCart();
    $("#checkoutTotals").innerHTML = totalsHtml(calcTotals(cartDetailed(), coupon));
    $("#checkoutModal").hidden = false;
  }
  function setErr(input, msg) {
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    field.querySelector(".err").textContent = msg || "";
    return !msg;
  }
  function placeOrder(e) {
    e.preventDefault();
    const name = $("#fName"), phone = $("#fPhone"), email = $("#fEmail"),
      address = $("#fAddress"), city = $("#fCity"), state = $("#fState"), pin = $("#fPin");
    let ok = true;
    ok = setErr(name, name.value.trim().length >= 3 ? "" : "Please enter your full name") && ok;
    ok = setErr(phone, /^[6-9]\d{9}$/.test(phone.value.trim()) ? "" : "Enter a valid 10-digit mobile number") && ok;
    ok = setErr(email, !email.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Enter a valid email") && ok;
    ok = setErr(address, address.value.trim().length >= 10 ? "" : "Please enter your full address") && ok;
    ok = setErr(city, city.value.trim() ? "" : "City is required") && ok;
    ok = setErr(state, state.value.trim() ? "" : "State is required") && ok;
    ok = setErr(pin, /^\d{6}$/.test(pin.value.trim()) ? "" : "Enter a valid 6-digit pincode") && ok;
    if (!ok) { toast("Please fix the highlighted fields"); return; }

    const items = cartDetailed();
    const t = calcTotals(items, coupon);
    const pay = document.querySelector('input[name="pay"]:checked').value;
    const orderId = "JB" + Date.now().toString().slice(-8);
    const eta = new Date(Date.now() + 5 * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const order = {
      orderId, date: new Date().toISOString(), eta, payment: pay, totals: t,
      customer: { name: name.value.trim(), phone: phone.value.trim(), email: email.value.trim(), address: address.value.trim(), city: city.value.trim(), state: state.value.trim(), pin: pin.value.trim() },
      items: items.map((i) => ({ id: i.id, name: i.product.name, size: i.size, qty: i.qty, price: i.price })),
    };
    store.set("jb_last_order", order);
    cart = []; coupon = ""; saveCart(); renderCart(); renderCounts();
    $("#couponInput").value = ""; $("#couponMsg").textContent = "";
    $("#checkoutModal").hidden = true;
    $("#successText").innerHTML = `Dhanyavaad, <strong>${order.customer.name}</strong>! Your order is confirmed.` +
      (pay === "Cash on Delivery" ? ` Please keep <strong>${inr(t.total)}</strong> ready at delivery.` : ` Payment method selected: <strong>${pay}</strong>.`);
    $("#orderSummary").innerHTML =
      `<strong>Order ID:</strong> ${orderId}<br>` +
      order.items.map((i) => `• ${i.name} — Size ${i.size} × ${i.qty} — ${inr(i.price * i.qty)}`).join("<br>") +
      `<br><strong>Total:</strong> ${inr(t.total)} (${pay})` +
      `<br><strong>Deliver to:</strong> ${order.customer.address}, ${order.customer.city}, ${order.customer.state} — ${order.customer.pin}` +
      `<br><strong>Estimated delivery:</strong> by ${eta}`;
    $("#successModal").hidden = false;
  }

  /* Events */
  $("#searchInput").addEventListener("input", (e) => { searchQuery = e.target.value.trim(); renderGrid(); });
  $("#sortSelect").addEventListener("change", (e) => { sortBy = e.target.value; renderGrid(); });
  $("#cartBtn").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#continueBtn").addEventListener("click", closeCart);
  $("#wishlistBtn").addEventListener("click", () =>
    toast(wishlist.size ? `♥ ${wishlist.size} item(s) in your wishlist` : "Your wishlist is empty — tap ♡ on any product"));
  $("#applyCoupon").addEventListener("click", () => {
    const code = $("#couponInput").value.trim().toUpperCase();
    const msg = $("#couponMsg");
    if (COUPONS[code]) { coupon = code; msg.textContent = "✓ JEANS10 applied — 10% off"; msg.className = "coupon-msg ok"; }
    else { coupon = ""; msg.textContent = "Invalid coupon code"; msg.className = "coupon-msg bad"; }
    saveCart(); renderCart();
    if (COUPONS[code]) { $("#couponMsg").textContent = "✓ JEANS10 applied — 10% off"; $("#couponMsg").className = "coupon-msg ok"; }
  });
  $("#checkoutBtn").addEventListener("click", openCheckout);
  $("#checkoutForm").addEventListener("submit", placeOrder);
  $("#quickMinus").addEventListener("click", () => { quick.qty = Math.max(1, quick.qty - 1); $("#quickQty").textContent = quick.qty; });
  $("#quickPlus").addEventListener("click", () => { quick.qty = Math.min(10, quick.qty + 1); $("#quickQty").textContent = quick.qty; });
  $("#quickAdd").addEventListener("click", () => { $("#quickModal").hidden = true; addToCart(quick.id, quick.size, quick.qty); });
  $("#quickBuy").addEventListener("click", () => { $("#quickModal").hidden = true; addToCart(quick.id, quick.size, quick.qty, false); openCheckout(); });
  document.querySelectorAll("[data-close]").forEach((b) =>
    b.addEventListener("click", () => { b.closest(".modal").hidden = true; }));
  document.querySelectorAll(".modal").forEach((m) =>
    m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeCart(); document.querySelectorAll(".modal").forEach((m) => { m.hidden = true; }); }
  });

  renderCats();
  renderGrid();
  renderCart();
  renderCounts();
}

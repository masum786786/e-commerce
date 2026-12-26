# 👖 Jeans Bazar — Men's E-Commerce Website

A complete, attractive, fully responsive e-commerce storefront for **Jeans Bazar** —
men's jeans, t-shirts, half t-shirts, trousers, ganji (vests) and underwear.

Plain static **HTML + CSS + JavaScript** — no build step, no dependencies.
Deploy anywhere: Vercel, GitHub Pages, Netlify, or any static host.

## Features

- **24 products** — 4 each in Jeans, T-Shirt (full sleeve), Trouser, Underwear, Ganji, Half T-Shirt
- Every product shows a **model wearing the garment**, price in ₹, MRP strike-through,
  discount %, rating, fabric/fit note
- **Sizes** on every product: waist 28–38 for jeans/trousers, S–XXL for tops/innerwear,
  with a size chart (inch + cm) in quick view
- Category filter chips + category cards, live **search**, **sort** (price, discount, rating)
- **Wishlist** heart toggle (saved in browser)
- **Quick view** modal: bigger image, size selector, quantity, size chart, Add to Cart / Buy Now
- **Cart drawer**: quantity +/−, remove, subtotal, delivery (FREE above ₹999, else ₹79),
  coupon **JEANS10 = 10% off**, grand total — persisted in `localStorage`
- **Checkout form** with validation (10-digit mobile, 6-digit pincode, address, city, state)
- **Order placed** screen with generated order ID (e.g. `JB12345678`), full summary and
  estimated delivery date; last order saved in `localStorage`
- Toast notifications, trust strip (COD, 7-day returns, free delivery, secure checkout)
- Mobile-first responsive design — no horizontal overflow at 390px or desktop
- Accessibility basics: labels, focus states, alt text, real buttons

## ⚠️ Payments — important

**No real payment gateway is connected yet** (no merchant credentials were provided).
Cash on Delivery is fully usable end-to-end. UPI / Card are payment-method selections in
the UI; the order confirmation is generated client-side and **no money is collected online**.

To accept live online payments, connect a gateway such as **Razorpay** (or Cashfree/PayU):
create a merchant account, get the API keys, and add a small backend/serverless function to
create orders and verify payment signatures. Never put secret keys in this static code.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

- **Vercel:** import this repo → framework preset "Other" → deploy (no build command).
- **GitHub Pages:** Settings → Pages → deploy from branch `main`, root folder.

## Structure

```
index.html   Page structure (header, hero, grid, cart drawer, modals, footer)
styles.css   Denim-inspired responsive design system
app.js       Product catalog (24 items), cart/checkout/order logic
README.md    This file
```

Product images are remote catalog photos (model-wearing) loaded from their source CDNs.
Replace them with your own product photography before commercial launch, and update
prices, contact details and policies in `index.html` / `app.js` as needed.

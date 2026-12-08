# Brothers Bakery — Official Website

A responsive, static website for **Brothers Bakery**, a 100% vegetarian neighbourhood bakery in **Bagga Marh, R.S. Pura, Jammu, Jammu and Kashmir, India**, built with semantic HTML5, CSS3, and Vanilla JavaScript for free deployment on GitHub Pages.

---

## Business Profile (Verified Details)

- **Business Name:** Brothers Bakery
- **Location:** Bagga Marh, R.S. Pura, Jammu, Jammu and Kashmir, India
- **Contact Numbers:** `9858198105` / `9622083570`
- **Opening Hours:** Every day, 6:00 AM – 10:00 PM
- **Positioning:** 100% Vegetarian
- **Service Model:** Walk-in and Takeaway (no home delivery)
- **Instagram:** [@brothersbakers91](https://www.instagram.com/brothersbakers91/)

---

## Folder Structure

```text
brothers-bakery/
├── index.html                           # Main semantic single-page website
├── css/
│   └── style.css                        # Warm cream/beige/caramel/cocoa design system
├── js/
│   ├── config.js                        # Centralised settings, WhatsApp config, images & menu data
│   └── script.js                        # Navigation, menu filters, lightbox, reveals & parallax
├── assets/
│   ├── icons/
│   │   └── veg-mark.svg                 # 100% Vegetarian emblem
│   └── images/
│       ├── brothers-bakery-logo.jpg     # Official Instagram profile logo (@brothersbakers91)
│       ├── store-bakery-interior.jpg    # Authentic store counter & signage (cropped/enhanced)
│       ├── store-black-forest-pastry.jpg# Authentic counter Black Forest pastries
│       ├── store-fruit-pastries.jpg     # Authentic counter pineapple & strawberry pastries
│       ├── store-cream-rolls.jpg        # Authentic counter flaky cream rolls
│       ├── store-chocolate-dry-cakes.jpg# Authentic counter chocolate dry cakes & biscuit jars
│       ├── store-vanilla-dry-cakes.jpg  # Authentic counter vanilla tutti-frutti cakes & jars
│       ├── store-cookies-assortment.jpg # Authentic three-tier cookie & biscuit showcase
│       ├── store-butter-jeera-cookies.jpg# Authentic jeera & butter rosette biscuit trays
│       ├── store-puff-palmiers.jpg      # Authentic puff patties & palmier heart biscuits
│       ├── store-custom-cake-counter.jpg# Authentic in-store custom cake & counter signage
│       ├── hero-celebration-cake.jpg    # Temporary stock celebration cake (Wikimedia Commons)
│       ├── cake-birthday-cream.jpg      # Temporary stock celebration cake (Pexels)
│       └── cake-black-forest.jpg        # Temporary stock celebration cake (Wikimedia Commons)
└── README.md                            # Documentation, asset status & deployment guide
```

---

## Customisation & Content Replacement Guide

All configurable business data and content are centralised in `js/config.js`:

1. **Confirming the Primary WhatsApp Number:**
   Open `js/config.js` and edit `business.whatsappNumber` (currently `'919858198105'`). Change to `'919622083570'` if the second number is the primary WhatsApp account. All WhatsApp buttons automatically update.
2. **Updating the Menu & Adding Verified Prices:**
   In `js/config.js`, update the `menuItems` array. Each item has `price: null` by default so no unverified prices are displayed; setting `price: '₹...'` automatically displays the price pill on that card.
3. **Replacing Remaining Stock Cake Photographs:**
   - Replace `hero-celebration-cake.jpg`, `cake-birthday-cream.jpg`, or `cake-black-forest.jpg` inside `assets/images/` with real store celebration cake photographs (keeping the same filename) or update `js/config.js`.
   - **Official Logo (`assets/images/brothers-bakery-logo.jpg`):** Retrieved from `@brothersbakers91` public Instagram metadata (`150 × 150` px). Swap with the high-resolution master file whenever available.

---

## Asset Attribution & Replacement Status

| Asset Filename | Status | Source |
|---|---|---|
| `brothers-bakery-logo.jpg` | **Official Brand Logo** (150×150 from Instagram) | [@brothersbakers91](https://www.instagram.com/brothersbakers91/) |
| `store-*.jpg` (10 images) | **Authentic Store & Counter Photos** (cropped & warm-balanced) | Provided by Brothers Bakery owner |
| `hero-celebration-cake.jpg` | Temporary Stock Substitute (Celebration Cake) | Wikimedia Commons |
| `cake-birthday-cream.jpg` | Temporary Stock Substitute (Celebration Cake) | Pexels |
| `cake-black-forest.jpg` | Temporary Stock Substitute (Celebration Cake) | Wikimedia Commons |

---

## Remaining Business Details to Confirm Before Public Launch

1. **Primary WhatsApp Number:** Confirm whether `9858198105` or `9622083570` should receive WhatsApp enquiries.
2. **Verified Menu Pricing:** Add confirmed prices in `js/config.js` if you want prices shown on product cards.
3. **Additional Celebration Cake Photos & High-Res Logo:** Optionally replace the 3 temporary celebration cake stock photos and the `150 × 150` logo file with high-resolution originals.

---

## Running Locally & Deploying to GitHub Pages

### Run Locally
- **Direct Open:** Double-click `index.html` to open in any modern browser.
- **Local Static Server (recommended):**
  ```bash
  npx serve .
  ```
  or using Python:
  ```bash
  python -m http.server 8080
  ```

### Deploy Free on GitHub Pages
1. Push the contents of this folder to the `main` branch of a GitHub repository.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

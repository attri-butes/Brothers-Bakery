/**
 * Brothers Bakery — Centralised Configuration & Asset Map
 * ---------------------------------------------------------------------------
 * Edit this file to update contact details, switch the primary WhatsApp
 * number, swap image paths, or populate verified menu pricing.
 *
 * All paths are relative so the project works seamlessly on GitHub Pages
 * and when moved to any folder or repository.
 */

window.BROTHERS_BAKERY_CONFIG = {
  business: {
    name: 'Brothers Bakery',
    tagline: '100% Vegetarian Bakery',
    instagramHandle: '@brothersbakers91',
    instagramUrl: 'https://www.instagram.com/brothersbakers91/',
    addressLine: 'Bagga Marh, R.S. Pura, Jammu, Jammu and Kashmir, India',
    shortLocation: 'Bagga Marh, R.S. Pura, Jammu',
    hoursText: 'Every day, 6:00 AM – 10:00 PM',
    openHour24: 6,
    closeHour24: 22,
    serviceModel: 'Walk-in & Takeaway',

    /*
     * Contact Numbers (verified business numbers)
     * Update `whatsappNumber` below (country code 91 + 10-digit mobile, no '+')
     * if you prefer enquiries to go to the second number instead.
     */
    phones: [
      { display: '9858198105', tel: '+919858198105', isPrimaryWhatsApp: true },
      { display: '9622083570', tel: '+919622083570', isPrimaryWhatsApp: false }
    ],
    whatsappNumber: '919858198105',

    // Reliable Google Maps location search link (no fabricated coordinates)
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Brothers+Bakery+Bagga+Marh+R.S.+Pura+Jammu+and+Kashmir+India',

    whatsappMessages: {
      general:
        'Hello Brothers Bakery! I would like to enquire about your products.',
      customCake:
        'Hello Brothers Bakery! I would like to enquire about a customised cake. Could you please share the available options?',
      productPrefix:
        'Hello Brothers Bakery! I would like to enquire about availability for: '
    }
  },

  /*
   * Centralised Image Assets
   * -------------------------------------------------------------------------
   * `logo` uses the official Brothers Bakery profile logo from @brothersbakers91.
   * `aboutDisplay` and `store-*` assets are authentic photographs from the
   * Brothers Bakery store counter (`isStock: false`), warmly cropped and
   * colour-balanced for the site.
   * Items marked `isStock: true` remain temporary celebration-cake substitutes
   * until replaced with additional store cake photos.
   */
  assets: {
    logo: {
      src: 'assets/images/brothers-bakery-logo.jpg',
      alt: 'Brothers Bakery official logo',
      isStock: false
    },
    heroCake: {
      src: 'assets/images/hero-celebration-cake.jpg',
      alt: 'Cream-frosted celebration cake decorated with delicate blossoms on a glass cake stand',
      isStock: true
    },
    aboutDisplay: {
      src: 'assets/images/store-bakery-interior.jpg',
      alt: 'Inside Brothers Bakery counter with branded biscuit jars and Fresh and Delicious wall display',
      isStock: false
    },
    specialityBirthday: {
      src: 'assets/images/cake-birthday-cream.jpg',
      alt: 'Cream-frosted birthday celebration cake with piped borders',
      isStock: true
    },
    specialityBlackForest: {
      src: 'assets/images/cake-black-forest.jpg',
      alt: 'Layered chocolate sponge cake with whipped cream, chocolate shavings, and cherries',
      isStock: true
    },
    specialityFloral: {
      src: 'assets/images/hero-celebration-cake.jpg',
      alt: 'Celebration cake finished with smooth white cream and floral accents',
      isStock: true
    }
  },

  /*
   * Menu Showcase Items
   * -------------------------------------------------------------------------
   * `price` is intentionally `null` so no unverified prices are displayed.
   * Set e.g. `price: '₹450'` once the owner confirms exact pricing.
   */
  menuItems: [
    {
      id: 'cake-chocolate-dry',
      category: 'cakes',
      categoryLabel: 'Cakes',
      name: 'Chocolate Tutti-Frutti Dry Cake',
      description:
        'Individually wrapped rich cocoa sponge dry cakes dotted with colourful tutti-frutti — ready to pick up from the counter.',
      image: 'assets/images/store-chocolate-dry-cakes.jpg',
      alt: 'Wrapped chocolate tutti-frutti dry cakes arranged on the Brothers Bakery counter',
      price: null,
      isStock: false
    },
    {
      id: 'cake-vanilla-dry',
      category: 'cakes',
      categoryLabel: 'Cakes',
      name: 'Vanilla Tutti-Frutti Dry Cake',
      description:
        'Golden vanilla sponge dry cakes topped with bright tutti-frutti, packed for easy family snacking and takeaway.',
      image: 'assets/images/store-vanilla-dry-cakes.jpg',
      alt: 'Golden vanilla tutti-frutti dry cakes displayed with Brothers Bakery cookie jars',
      price: null,
      isStock: false
    },
    {
      id: 'cake-classic-celebration',
      category: 'cakes',
      categoryLabel: 'Cakes',
      name: 'Custom Celebration Cakes',
      description:
        '100% vegetarian cream celebration cakes for birthdays and family occasions — enquire in store or on WhatsApp for available options.',
      image: 'assets/images/cake-birthday-cream.jpg',
      alt: 'Cream-frosted celebration cake with decorative piped borders',
      price: null,
      isStock: true
    },
    {
      id: 'pastry-black-forest',
      category: 'pastries',
      categoryLabel: 'Pastries',
      name: 'Black Forest Cream Pastry',
      description:
        'Soft chocolate sponge layered with whipped cream, dark chocolate shavings, and a classic cherry on top.',
      image: 'assets/images/store-black-forest-pastry.jpg',
      alt: 'Rows of Black Forest cream pastries topped with chocolate shavings and cherries in display',
      price: null,
      isStock: false
    },
    {
      id: 'pastry-fruit-glaze',
      category: 'pastries',
      categoryLabel: 'Pastries',
      name: 'Pineapple & Strawberry Pastries',
      description:
        'Light cream pastry slices finished with bright pineapple or berry-red glaze swirls from our chilled display.',
      image: 'assets/images/store-fruit-pastries.jpg',
      alt: 'Pineapple yellow and strawberry red glazed cream pastries on display trays',
      price: null,
      isStock: false
    },
    {
      id: 'pastry-cream-rolls',
      category: 'pastries',
      categoryLabel: 'Pastries',
      name: 'Crispy Cream Rolls',
      description:
        'Golden flaky pastry cones generously piped with sweet whipped cream and tutti-frutti.',
      image: 'assets/images/store-cream-rolls.jpg',
      alt: 'Tray of golden flaky cream rolls filled with whipped cream and tutti-frutti',
      price: null,
      isStock: false
    },
    {
      id: 'special-assorted-cookies',
      category: 'specials',
      categoryLabel: 'Bakery Specials',
      name: 'Coconut, Choc-Chip & Butter Cookies',
      description:
        'Counter trays of coconut crunch, chocolate chip, piped butter swirls, and melt-in-the-mouth bakery biscuits.',
      image: 'assets/images/store-cookies-assortment.jpg',
      alt: 'Three-tier display of coconut, choc-chip, and butter cookies at Brothers Bakery',
      price: null,
      isStock: false
    },
    {
      id: 'special-jeera-rosette',
      category: 'specials',
      categoryLabel: 'Bakery Specials',
      name: 'Jeera & Rosette Tea Biscuits',
      description:
        'Crisp savoury jeera biscuits alongside golden butter rosette cookies — classic companions for evening chai.',
      image: 'assets/images/store-butter-jeera-cookies.jpg',
      alt: 'Trays of jeera biscuits and golden rosette cookies in the Brothers Bakery showcase',
      price: null,
      isStock: false
    },
    {
      id: 'special-puff-palmiers',
      category: 'specials',
      categoryLabel: 'Bakery Specials',
      name: 'Puff Patties & Heart Palmiers',
      description:
        'Flaky savoury puff patties and crisp sugar-glazed heart palmier biscuits straight from the display case.',
      image: 'assets/images/store-puff-palmiers.jpg',
      alt: 'Flaky puff patties and heart-shaped palmier biscuits in the glass display',
      price: null,
      isStock: false
    }
  ],

  /*
   * Gallery Showcase Items (Authentic Brothers Bakery Store Photographs)
   * -------------------------------------------------------------------------
   */
  galleryItems: [
    {
      src: 'assets/images/store-bakery-interior.jpg',
      alt: 'Inside Brothers Bakery counter with official logo and packaged cookie jars',
      title: 'Inside Brothers Bakery',
      caption: 'Our Bagga Marh counter featuring packaged cookie jars and daily bakery favourites.'
    },
    {
      src: 'assets/images/store-black-forest-pastry.jpg',
      alt: 'Chilled tray of Black Forest pastries with chocolate curls and cherries',
      title: 'Black Forest Pastries',
      caption: 'Chilled pastry trays topped with whipped cream, chocolate shavings, and cherries.'
    },
    {
      src: 'assets/images/store-fruit-pastries.jpg',
      alt: 'Pineapple and strawberry cream pastries in the glass showcase',
      title: 'Pineapple & Strawberry Pastries',
      caption: 'Colourful fruit-glazed cream pastries ready for walk-in takeaway.'
    },
    {
      src: 'assets/images/store-cream-rolls.jpg',
      alt: 'Golden flaky cream rolls piped with cream and tutti-frutti',
      title: 'Flaky Cream Rolls',
      caption: 'Crisp layered pastry rolls filled with sweet cream and tutti-frutti.'
    },
    {
      src: 'assets/images/store-vanilla-dry-cakes.jpg',
      alt: 'Vanilla tutti-frutti dry cakes in foil packs on the glass counter',
      title: 'Vanilla Tutti-Frutti Cakes',
      caption: 'Individually packed golden dry cakes alongside labelled bakery biscuit jars.'
    },
    {
      src: 'assets/images/store-chocolate-dry-cakes.jpg',
      alt: 'Chocolate tutti-frutti dry cakes arranged on the counter',
      title: 'Chocolate Dry Cakes',
      caption: 'Rich cocoa tutti-frutti dry cakes packed fresh for convenient takeaway.'
    },
    {
      src: 'assets/images/store-cookies-assortment.jpg',
      alt: 'Multi-tier bakery showcase filled with assorted cookies and biscuits',
      title: 'Assorted Bakery Cookies',
      caption: 'Coconut, choc-chip, and piped butter biscuits displayed across three counter tiers.'
    },
    {
      src: 'assets/images/store-butter-jeera-cookies.jpg',
      alt: 'Jeera biscuits and golden rosette cookies in the counter display',
      title: 'Jeera & Rosette Biscuits',
      caption: 'Crispy jeera and butter rosette biscuits — ideal tea-time takeaway picks.'
    },
    {
      src: 'assets/images/store-puff-palmiers.jpg',
      alt: 'Golden puff patties and heart-shaped palmiers in the bakery case',
      title: 'Puff Patties & Palmiers',
      caption: 'Flaky bakery patties and classic striped palmier heart biscuits.'
    },
    {
      src: 'assets/images/store-custom-cake-counter.jpg',
      alt: 'Custom themed celebration cake on the Brothers Bakery store counter',
      title: 'In-Store Custom Cake',
      caption: 'A custom celebration cake at our Bagga Marh counter — message us on WhatsApp to enquire.'
    }
  ]
};

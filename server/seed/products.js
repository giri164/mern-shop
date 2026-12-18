const products = [
  {
    "name": "Nova X5 Smartphone",
    "brand": "Nova",
    "category": "Mobiles",
    "price": 18999,
    "mrp": 24899,
    "stock": 40,
    "image": "https://picsum.photos/seed/novax5/600/600",
    "description": "6.5\" AMOLED display, 128GB storage, 5000mAh battery, 50MP camera.",
    "highlights": [
      "6.5\" AMOLED 120Hz display",
      "128 GB storage, 8 GB RAM",
      "50 MP triple camera",
      "5000 mAh battery with 33W charging"
    ],
    "tags": [
      "Bestseller"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.5,
    "numReviews": 125
  },
  {
    "name": "Pixelon 8 Pro",
    "brand": "Pixelon",
    "category": "Mobiles",
    "price": 54999,
    "mrp": 63799,
    "stock": 15,
    "image": "https://picsum.photos/seed/pixelon8/600/600",
    "description": "Flagship phone with 256GB storage, 120Hz display and triple camera.",
    "highlights": [
      "6.7\" LTPO display",
      "256 GB storage",
      "Pro triple camera with 5x zoom",
      "7 years of updates"
    ],
    "tags": [
      "Trending"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4,
    "numReviews": 1302
  },
  {
    "name": "AeroBook 14 Laptop",
    "brand": "Aero",
    "category": "Laptops",
    "price": 62999,
    "mrp": 80099,
    "stock": 10,
    "image": "https://picsum.photos/seed/aerobook/600/600",
    "description": "14\" thin and light laptop, 16GB RAM, 512GB SSD, 12h battery.",
    "highlights": [
      "14\" 2.8K display",
      "16 GB RAM, 512 GB SSD",
      "12-hour battery",
      "Weighs just 1.2 kg"
    ],
    "tags": [
      "New"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.4,
    "numReviews": 1078
  },
  {
    "name": "Corewise 15 Laptop",
    "brand": "Corewise",
    "category": "Laptops",
    "price": 45999,
    "mrp": 59799,
    "stock": 12,
    "image": "https://picsum.photos/seed/corewise/600/600",
    "description": "15.6\" FHD laptop, 8GB RAM, 512GB SSD, ideal for students.",
    "highlights": [
      "15.6\" Full HD display",
      "8 GB RAM, 512 GB SSD",
      "Backlit keyboard",
      "Ideal for students"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.5,
    "numReviews": 1999
  },
  {
    "name": "Shutter Z50 Mirrorless Camera",
    "brand": "Shutter",
    "category": "Cameras",
    "price": 72999,
    "mrp": 86199,
    "stock": 5,
    "image": "https://picsum.photos/seed/shutterz50/600/600",
    "description": "24MP mirrorless camera with 4K video and 18-55mm kit lens.",
    "highlights": [
      "24 MP APS-C sensor",
      "4K 30p video",
      "18-55 mm kit lens",
      "Flip-out touchscreen"
    ],
    "tags": [
      "Bestseller"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.6,
    "numReviews": 1276
  },
  {
    "name": "GoWild ActionCam 4K",
    "brand": "GoWild",
    "category": "Cameras",
    "price": 14999,
    "mrp": 20999,
    "stock": 1,
    "image": "https://picsum.photos/seed/actioncam/600/600",
    "description": "Waterproof 4K action camera with image stabilisation. Limited stock!",
    "highlights": [
      "4K 60fps video",
      "Waterproof to 10 m",
      "HyperSmooth stabilisation",
      "Voice control"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.7,
    "numReviews": 1994
  },
  {
    "name": "Clean Code Basics",
    "brand": "TechPress",
    "category": "Books",
    "price": 499,
    "mrp": 699,
    "stock": 100,
    "image": "https://picsum.photos/seed/cleancode/600/600",
    "description": "A beginner-friendly guide to writing readable code.",
    "highlights": [
      "Paperback, 280 pages",
      "Beginner friendly",
      "Real-world examples",
      "Exercises in every chapter"
    ],
    "tags": [
      "Bestseller"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.4,
    "numReviews": 743
  },
  {
    "name": "The Art of System Design",
    "brand": "TechPress",
    "category": "Books",
    "price": 799,
    "mrp": 999,
    "stock": 2,
    "image": "https://picsum.photos/seed/sysdesign/600/600",
    "description": "Learn to design scalable systems step by step. Limited stock!",
    "highlights": [
      "Paperback, 420 pages",
      "Scalability patterns",
      "Interview case studies",
      "Diagrams throughout"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.4,
    "numReviews": 608
  },
  {
    "name": "Pulse Smartwatch 2",
    "brand": "Pulse",
    "category": "Watches",
    "price": 4999,
    "mrp": 7999,
    "stock": 30,
    "image": "https://picsum.photos/seed/pulse2/600/600",
    "description": "Heart rate, SpO2, sleep tracking and 7-day battery.",
    "highlights": [
      "1.43\" AMOLED display",
      "Heart rate and SpO2",
      "7-day battery",
      "Bluetooth calling"
    ],
    "tags": [
      "Trending"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.3,
    "numReviews": 485
  },
  {
    "name": "Classic Steel Analog Watch",
    "brand": "Timecraft",
    "category": "Watches",
    "price": 2999,
    "mrp": 4499,
    "stock": 20,
    "image": "https://picsum.photos/seed/steelwatch/600/600",
    "description": "Stainless steel analog watch, water resistant 50m.",
    "highlights": [
      "Stainless-steel case",
      "Water resistant to 50 m",
      "Japanese quartz movement",
      "2-year warranty"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.4,
    "numReviews": 1260
  },
  {
    "name": "Cotton Crew T-Shirt",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 499,
    "mrp": 899,
    "stock": 150,
    "image": "https://picsum.photos/seed/tshirt/600/600",
    "description": "100% cotton, regular fit, unisex.",
    "highlights": [
      "100% combed cotton",
      "Regular fit",
      "Unisex",
      "Machine wash"
    ],
    "tags": [
      "Bestseller"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4,
    "numReviews": 1981
  },
  {
    "name": "Slim Fit Denim Jacket",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 1999,
    "mrp": 3499,
    "stock": 25,
    "image": "https://picsum.photos/seed/denim/600/600",
    "description": "Classic blue denim jacket, slim fit.",
    "highlights": [
      "Mid-wash denim",
      "Slim fit",
      "Button closure",
      "Two chest pockets"
    ],
    "tags": [
      "New"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.5,
    "numReviews": 1248
  },
  {
    "name": "Hooded Sweatshirt",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 1299,
    "mrp": 2099,
    "stock": 40,
    "image": "https://picsum.photos/seed/hoodie/600/600",
    "description": "Warm fleece hoodie with front pocket.",
    "highlights": [
      "Brushed fleece",
      "Kangaroo pocket",
      "Ribbed cuffs",
      "Unisex fit"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.6,
    "numReviews": 1245
  },
  {
    "name": "StrideRun Running Shoes",
    "brand": "Stride",
    "category": "Shoes",
    "price": 2999,
    "mrp": 4499,
    "stock": 35,
    "image": "https://picsum.photos/seed/striderun/600/600",
    "description": "Lightweight cushioned shoes for daily running.",
    "highlights": [
      "Responsive foam midsole",
      "Breathable mesh upper",
      "Rubber grip outsole",
      "260 g per shoe"
    ],
    "tags": [
      "Trending"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.2,
    "numReviews": 1257
  },
  {
    "name": "Leather Formal Shoes",
    "brand": "Oxford & Co",
    "category": "Shoes",
    "price": 3499,
    "mrp": 5099,
    "stock": 18,
    "image": "https://picsum.photos/seed/formal/600/600",
    "description": "Genuine leather formal shoes for office wear.",
    "highlights": [
      "Genuine leather",
      "Cushioned insole",
      "Hand-finished",
      "Derby lace-up"
    ],
    "tags": [],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4.3,
    "numReviews": 2254
  },
  {
    "name": "Stride Limited Edition Sneakers",
    "brand": "Stride",
    "category": "Shoes",
    "price": 8999,
    "mrp": 10799,
    "stock": 1,
    "image": "https://picsum.photos/seed/sneakers/600/600",
    "description": "Only one pair left! Used for the stock race test.",
    "highlights": [
      "Limited run",
      "Premium suede",
      "Collector box",
      "Numbered tag"
    ],
    "tags": [
      "New"
    ],
    "howToUse": "",
    "ingredients": "",
    "variants": [],
    "rating": 4,
    "numReviews": 2518
  },
  {
    "name": "Velvet Matte Lipstick",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 649,
    "mrp": 899,
    "stock": 159,
    "image": "/shopnest-products/beauty/velvet-matte-lipstick.svg",
    "description": "Velvet Matte Lipstick by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "4.2 g pack",
      "Rich colour payoff in one swipe",
      "Comfortable, non-drying formula",
      "Transfer-resistant for up to 8 hours"
    ],
    "howToUse": "Exfoliate and prep lips with balm. Line with a lip pencil, then glide on from the centre outwards. Blot and reapply for deeper colour.",
    "ingredients": "Ricinus Communis (Castor) Seed Oil, Candelilla Wax, Shea Butter, Vitamin E, Iron Oxides.",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "VELV-1-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 16
      },
      {
        "sku": "VELV-1-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 46
      },
      {
        "sku": "VELV-1-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 38
      },
      {
        "sku": "VELV-1-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 33
      },
      {
        "sku": "VELV-1-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 0
      },
      {
        "sku": "VELV-1-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 26
      }
    ],
    "rating": 4.8,
    "numReviews": 700
  },
  {
    "name": "Liquid Lip Stain 12H",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 549,
    "mrp": 799,
    "stock": 149,
    "image": "/shopnest-products/beauty/liquid-lip-stain-12h.svg",
    "description": "Liquid Lip Stain 12H by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "6 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [
      {
        "sku": "VELV-2-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 37
      },
      {
        "sku": "VELV-2-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 36
      },
      {
        "sku": "VELV-2-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 39
      },
      {
        "sku": "VELV-2-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 23
      },
      {
        "sku": "VELV-2-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 0
      },
      {
        "sku": "VELV-2-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 14
      }
    ],
    "rating": 4.5,
    "numReviews": 2832
  },
  {
    "name": "Creamy Satin Lipstick",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 799,
    "mrp": 999,
    "stock": 178,
    "image": "/shopnest-products/beauty/creamy-satin-lipstick.svg",
    "description": "Creamy Satin Lipstick by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "3.8 g pack",
      "Rich colour payoff in one swipe",
      "Comfortable, non-drying formula",
      "Transfer-resistant for up to 8 hours"
    ],
    "howToUse": "Exfoliate and prep lips with balm. Line with a lip pencil, then glide on from the centre outwards. Blot and reapply for deeper colour.",
    "ingredients": "Ricinus Communis (Castor) Seed Oil, Candelilla Wax, Shea Butter, Vitamin E, Iron Oxides.",
    "tags": [
      "Vegan"
    ],
    "variants": [
      {
        "sku": "AURE-3-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 34
      },
      {
        "sku": "AURE-3-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 41
      },
      {
        "sku": "AURE-3-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 46
      },
      {
        "sku": "AURE-3-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 17
      },
      {
        "sku": "AURE-3-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 0
      },
      {
        "sku": "AURE-3-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 40
      }
    ],
    "rating": 4,
    "numReviews": 445
  },
  {
    "name": "Intense Kohl Kajal",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 249,
    "mrp": 349,
    "stock": 94,
    "image": "/shopnest-products/beauty/intense-kohl-kajal.svg",
    "description": "Intense Kohl Kajal by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "0.35 g pack",
      "Smudge-proof and waterproof",
      "Ophthalmologically tested",
      "Glides on without tugging"
    ],
    "howToUse": "Sharpen before use. Apply along the waterline or lash line, then smudge with the tip for a softer look.",
    "ingredients": "Cyclopentasiloxane, Synthetic Wax, Hydrogenated Castor Oil, Carbon Black, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1937
  },
  {
    "name": "Lash Lift Volume Mascara",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 499,
    "mrp": 699,
    "stock": 55,
    "image": "/shopnest-products/beauty/lash-lift-volume-mascara.svg",
    "description": "Lash Lift Volume Mascara by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "9 ml pack",
      "Volumising wand lifts every lash",
      "Clump-free, flake-free wear",
      "Removes easily with warm water"
    ],
    "howToUse": "Wiggle the wand from the root of the lashes to the tips. Build up with a second coat while still wet.",
    "ingredients": "Aqua, Beeswax, Acacia Senegal Gum, Panthenol, Iron Oxides.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 529
  },
  {
    "name": "Skin Tint Serum Foundation",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 1199,
    "mrp": 1499,
    "stock": 98,
    "image": "/shopnest-products/beauty/skin-tint-serum-foundation.svg",
    "description": "Skin Tint Serum Foundation by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "30 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [
      {
        "sku": "AURE-6-1",
        "name": "Ivory 110",
        "color": "#f1d3b5",
        "size": "",
        "stock": 17
      },
      {
        "sku": "AURE-6-2",
        "name": "Sand 220",
        "color": "#ddb28c",
        "size": "",
        "stock": 25
      },
      {
        "sku": "AURE-6-3",
        "name": "Honey 330",
        "color": "#c48c5f",
        "size": "",
        "stock": 21
      },
      {
        "sku": "AURE-6-4",
        "name": "Caramel 440",
        "color": "#a26a42",
        "size": "",
        "stock": 35
      },
      {
        "sku": "AURE-6-5",
        "name": "Mocha 550",
        "color": "#7a4b2b",
        "size": "",
        "stock": 0
      }
    ],
    "rating": 4.7,
    "numReviews": 715
  },
  {
    "name": "Soft Focus Compact Powder",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 599,
    "mrp": 799,
    "stock": 78,
    "image": "/shopnest-products/beauty/soft-focus-compact-powder.svg",
    "description": "Soft Focus Compact Powder by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "9 g pack",
      "Silky, blendable powder",
      "Controls shine for hours",
      "Includes mirror and puff"
    ],
    "howToUse": "Swirl a brush or puff over the pan, tap off excess and sweep over the face to set or add colour.",
    "ingredients": "Talc, Mica, Silica, Dimethicone, Zinc Stearate, Iron Oxides.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-7-1",
        "name": "Ivory 110",
        "color": "#f1d3b5",
        "size": "",
        "stock": 8
      },
      {
        "sku": "AURE-7-2",
        "name": "Sand 220",
        "color": "#ddb28c",
        "size": "",
        "stock": 27
      },
      {
        "sku": "AURE-7-3",
        "name": "Honey 330",
        "color": "#c48c5f",
        "size": "",
        "stock": 16
      },
      {
        "sku": "AURE-7-4",
        "name": "Caramel 440",
        "color": "#a26a42",
        "size": "",
        "stock": 27
      },
      {
        "sku": "AURE-7-5",
        "name": "Mocha 550",
        "color": "#7a4b2b",
        "size": "",
        "stock": 0
      }
    ],
    "rating": 4.8,
    "numReviews": 3690
  },
  {
    "name": "Sunset Glow Eyeshadow Palette",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 1299,
    "mrp": 1799,
    "stock": 95,
    "image": "/shopnest-products/beauty/sunset-glow-eyeshadow-palette.svg",
    "description": "Sunset Glow Eyeshadow Palette by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "8 x 1.2 g pack",
      "8 highly pigmented shades",
      "Mix of matte and shimmer finishes",
      "Long-wearing and crease-resistant"
    ],
    "howToUse": "Use matte shades to build depth in the crease, then press shimmers onto the lid with a fingertip.",
    "ingredients": "Mica, Talc, Magnesium Stearate, Dimethicone, Caprylic Triglyceride.",
    "tags": [
      "Bestseller",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 4153
  },
  {
    "name": "Cocoa Nudes Eyeshadow Palette",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 999,
    "mrp": 1399,
    "stock": 50,
    "image": "/shopnest-products/beauty/cocoa-nudes-eyeshadow-palette.svg",
    "description": "Cocoa Nudes Eyeshadow Palette by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "8 x 1.2 g pack",
      "8 highly pigmented shades",
      "Mix of matte and shimmer finishes",
      "Long-wearing and crease-resistant"
    ],
    "howToUse": "Use matte shades to build depth in the crease, then press shimmers onto the lid with a fingertip.",
    "ingredients": "Mica, Talc, Magnesium Stearate, Dimethicone, Caprylic Triglyceride.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 3305
  },
  {
    "name": "Peach Flush Blush",
    "brand": "Rosewild",
    "category": "Makeup",
    "price": 449,
    "mrp": 599,
    "stock": 47,
    "image": "/shopnest-products/beauty/peach-flush-blush.svg",
    "description": "Peach Flush Blush by Rosewild delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "5 g pack",
      "Silky, blendable powder",
      "Controls shine for hours",
      "Includes mirror and puff"
    ],
    "howToUse": "Swirl a brush or puff over the pan, tap off excess and sweep over the face to set or add colour.",
    "ingredients": "Talc, Mica, Silica, Dimethicone, Zinc Stearate, Iron Oxides.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 842
  },
  {
    "name": "Gel Shine Nail Lacquer",
    "brand": "Polishé",
    "category": "Makeup",
    "price": 199,
    "mrp": 299,
    "stock": 125,
    "image": "/shopnest-products/beauty/gel-shine-nail-lacquer.svg",
    "description": "Gel Shine Nail Lacquer by Polishé delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "10 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "POLI-11-1",
        "name": "Lilac Haze",
        "color": "#b39ddb",
        "size": "",
        "stock": 43
      },
      {
        "sku": "POLI-11-2",
        "name": "Cherry Pop",
        "color": "#c2183b",
        "size": "",
        "stock": 24
      },
      {
        "sku": "POLI-11-3",
        "name": "Mint Fizz",
        "color": "#8fd3b6",
        "size": "",
        "stock": 15
      },
      {
        "sku": "POLI-11-4",
        "name": "Midnight",
        "color": "#1c1b3a",
        "size": "",
        "stock": 10
      },
      {
        "sku": "POLI-11-5",
        "name": "Blush Pink",
        "color": "#f2b5c4",
        "size": "",
        "stock": 0
      },
      {
        "sku": "POLI-11-6",
        "name": "Gold Dust",
        "color": "#c9a24d",
        "size": "",
        "stock": 33
      }
    ],
    "rating": 4.7,
    "numReviews": 1710
  },
  {
    "name": "Quick Dry Nail Colour",
    "brand": "Polishé",
    "category": "Makeup",
    "price": 149,
    "mrp": 199,
    "stock": 120,
    "image": "/shopnest-products/beauty/quick-dry-nail-colour.svg",
    "description": "Quick Dry Nail Colour by Polishé delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "8 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [],
    "variants": [
      {
        "sku": "POLI-12-1",
        "name": "Lilac Haze",
        "color": "#b39ddb",
        "size": "",
        "stock": 16
      },
      {
        "sku": "POLI-12-2",
        "name": "Cherry Pop",
        "color": "#c2183b",
        "size": "",
        "stock": 21
      },
      {
        "sku": "POLI-12-3",
        "name": "Mint Fizz",
        "color": "#8fd3b6",
        "size": "",
        "stock": 30
      },
      {
        "sku": "POLI-12-4",
        "name": "Midnight",
        "color": "#1c1b3a",
        "size": "",
        "stock": 39
      },
      {
        "sku": "POLI-12-5",
        "name": "Blush Pink",
        "color": "#f2b5c4",
        "size": "",
        "stock": 0
      },
      {
        "sku": "POLI-12-6",
        "name": "Gold Dust",
        "color": "#c9a24d",
        "size": "",
        "stock": 14
      }
    ],
    "rating": 4,
    "numReviews": 1384
  },
  {
    "name": "Precision Liquid Eyeliner",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 349,
    "mrp": 499,
    "stock": 18,
    "image": "/shopnest-products/beauty/precision-liquid-eyeliner.svg",
    "description": "Precision Liquid Eyeliner by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "4 ml pack",
      "Volumising wand lifts every lash",
      "Clump-free, flake-free wear",
      "Removes easily with warm water"
    ],
    "howToUse": "Wiggle the wand from the root of the lashes to the tips. Build up with a second coat while still wet.",
    "ingredients": "Aqua, Beeswax, Acacia Senegal Gum, Panthenol, Iron Oxides.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 4091
  },
  {
    "name": "Brow Sculpt Pencil",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 299,
    "mrp": 399,
    "stock": 119,
    "image": "/shopnest-products/beauty/brow-sculpt-pencil.svg",
    "description": "Brow Sculpt Pencil by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "0.3 g pack",
      "Smudge-proof and waterproof",
      "Ophthalmologically tested",
      "Glides on without tugging"
    ],
    "howToUse": "Sharpen before use. Apply along the waterline or lash line, then smudge with the tip for a softer look.",
    "ingredients": "Cyclopentasiloxane, Synthetic Wax, Hydrogenated Castor Oil, Carbon Black, Vitamin E.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2892
  },
  {
    "name": "Tinted Lip Balm SPF 15",
    "brand": "Rosewild",
    "category": "Makeup",
    "price": 199,
    "mrp": 249,
    "stock": 53,
    "image": "/shopnest-products/beauty/tinted-lip-balm-spf-15.svg",
    "description": "Tinted Lip Balm SPF 15 by Rosewild delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "4.5 g pack",
      "Smudge-proof and waterproof",
      "Ophthalmologically tested",
      "Glides on without tugging"
    ],
    "howToUse": "Sharpen before use. Apply along the waterline or lash line, then smudge with the tip for a softer look.",
    "ingredients": "Cyclopentasiloxane, Synthetic Wax, Hydrogenated Castor Oil, Carbon Black, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 205
  },
  {
    "name": "HD Setting Spray",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 699,
    "mrp": 899,
    "stock": 105,
    "image": "/shopnest-products/beauty/hd-setting-spray.svg",
    "description": "HD Setting Spray by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "100 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 4149
  },
  {
    "name": "10% Niacinamide Face Serum",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 599,
    "mrp": 699,
    "stock": 12,
    "image": "/shopnest-products/beauty/10-niacinamide-face-serum.svg",
    "description": "10% Niacinamide Face Serum by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2840
  },
  {
    "name": "Vitamin C Glow Serum",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 749,
    "mrp": 999,
    "stock": 38,
    "image": "/shopnest-products/beauty/vitamin-c-glow-serum.svg",
    "description": "Vitamin C Glow Serum by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Trending",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 39
  },
  {
    "name": "2% Salicylic Acid Serum",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 549,
    "mrp": 649,
    "stock": 76,
    "image": "/shopnest-products/beauty/2-salicylic-acid-serum.svg",
    "description": "2% Salicylic Acid Serum by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 1692
  },
  {
    "name": "Ceramide Barrier Moisturiser",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 499,
    "mrp": 599,
    "stock": 82,
    "image": "/shopnest-products/beauty/ceramide-barrier-moisturiser.svg",
    "description": "Ceramide Barrier Moisturiser by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 2294
  },
  {
    "name": "Oil-Free Gel Moisturiser",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 399,
    "mrp": 499,
    "stock": 102,
    "image": "/shopnest-products/beauty/oil-free-gel-moisturiser.svg",
    "description": "Oil-Free Gel Moisturiser by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "75 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 1239
  },
  {
    "name": "Gentle Foaming Face Wash",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 299,
    "mrp": 349,
    "stock": 39,
    "image": "/shopnest-products/beauty/gentle-foaming-face-wash.svg",
    "description": "Gentle Foaming Face Wash by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1182
  },
  {
    "name": "SPF 50 Invisible Sunscreen",
    "brand": "Sunveil",
    "category": "Skincare",
    "price": 549,
    "mrp": 699,
    "stock": 91,
    "image": "/shopnest-products/beauty/spf-50-invisible-sunscreen.svg",
    "description": "SPF 50 Invisible Sunscreen by Sunveil is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 79
  },
  {
    "name": "Matte Finish Sunscreen Gel",
    "brand": "Sunveil",
    "category": "Skincare",
    "price": 449,
    "mrp": 549,
    "stock": 78,
    "image": "/shopnest-products/beauty/matte-finish-sunscreen-gel.svg",
    "description": "Matte Finish Sunscreen Gel by Sunveil is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 308
  },
  {
    "name": "Rice Water Brightening Toner",
    "brand": "Kesar & Co",
    "category": "Skincare",
    "price": 399,
    "mrp": 499,
    "stock": 116,
    "image": "/shopnest-products/beauty/rice-water-brightening-toner.svg",
    "description": "Rice Water Brightening Toner by Kesar & Co is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "150 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 34
  },
  {
    "name": "Kumkumadi Night Face Oil",
    "brand": "Kesar & Co",
    "category": "Skincare",
    "price": 899,
    "mrp": 1199,
    "stock": 49,
    "image": "/shopnest-products/beauty/kumkumadi-night-face-oil.svg",
    "description": "Kumkumadi Night Face Oil by Kesar & Co is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "20 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 3051
  },
  {
    "name": "Retinol Night Repair Cream",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 799,
    "mrp": 999,
    "stock": 35,
    "image": "/shopnest-products/beauty/retinol-night-repair-cream.svg",
    "description": "Retinol Night Repair Cream by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 2989
  },
  {
    "name": "Under-Eye Caffeine Cream",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 449,
    "mrp": 599,
    "stock": 93,
    "image": "/shopnest-products/beauty/under-eye-caffeine-cream.svg",
    "description": "Under-Eye Caffeine Cream by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "20 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 3515
  },
  {
    "name": "Hydrating Sheet Mask Pack of 5",
    "brand": "Glowmint",
    "category": "Skincare",
    "price": 499,
    "mrp": 750,
    "stock": 11,
    "image": "/shopnest-products/beauty/hydrating-sheet-mask-pack-of-5.svg",
    "description": "Hydrating Sheet Mask Pack of 5 by Glowmint is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "5 x 25 ml pack",
      "Soaked in 25 ml of essence",
      "Instant hydration and glow",
      "Biodegradable cellulose sheet"
    ],
    "howToUse": "Apply the sheet to cleansed skin. Leave for 15 to 20 minutes, remove and pat in the remaining essence.",
    "ingredients": "Aqua, Glycerin, Butylene Glycol, Fruit Extracts, Sodium Hyaluronate.",
    "tags": [],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2282
  },
  {
    "name": "Brightening Sheet Mask",
    "brand": "Glowmint",
    "category": "Skincare",
    "price": 99,
    "mrp": 150,
    "stock": 104,
    "image": "/shopnest-products/beauty/brightening-sheet-mask.svg",
    "description": "Brightening Sheet Mask by Glowmint is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "25 ml pack",
      "Soaked in 25 ml of essence",
      "Instant hydration and glow",
      "Biodegradable cellulose sheet"
    ],
    "howToUse": "Apply the sheet to cleansed skin. Leave for 15 to 20 minutes, remove and pat in the remaining essence.",
    "ingredients": "Aqua, Glycerin, Butylene Glycol, Fruit Extracts, Sodium Hyaluronate.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 2466
  },
  {
    "name": "Clay Detox Face Mask",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 349,
    "mrp": 449,
    "stock": 5,
    "image": "/shopnest-products/beauty/clay-detox-face-mask.svg",
    "description": "Clay Detox Face Mask by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "100 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 801
  },
  {
    "name": "Micellar Cleansing Water",
    "brand": "Glowmint",
    "category": "Skincare",
    "price": 349,
    "mrp": 449,
    "stock": 97,
    "image": "/shopnest-products/beauty/micellar-cleansing-water.svg",
    "description": "Micellar Cleansing Water by Glowmint is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 1934
  },
  {
    "name": "Argan Repair Shampoo",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 449,
    "mrp": 599,
    "stock": 40,
    "image": "/shopnest-products/beauty/argan-repair-shampoo.svg",
    "description": "Argan Repair Shampoo by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "300 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Bestseller",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 2258
  },
  {
    "name": "Argan Repair Conditioner",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 449,
    "mrp": 599,
    "stock": 22,
    "image": "/shopnest-products/beauty/argan-repair-conditioner.svg",
    "description": "Argan Repair Conditioner by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2340
  },
  {
    "name": "Onion Hair Growth Oil",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 349,
    "mrp": 449,
    "stock": 14,
    "image": "/shopnest-products/beauty/onion-hair-growth-oil.svg",
    "description": "Onion Hair Growth Oil by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "100 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Trending",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1385
  },
  {
    "name": "Bhringraj Ayurvedic Hair Oil",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 299,
    "mrp": 399,
    "stock": 109,
    "image": "/shopnest-products/beauty/bhringraj-ayurvedic-hair-oil.svg",
    "description": "Bhringraj Ayurvedic Hair Oil by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 1547
  },
  {
    "name": "Keratin Smooth Hair Mask",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 599,
    "mrp": 799,
    "stock": 43,
    "image": "/shopnest-products/beauty/keratin-smooth-hair-mask.svg",
    "description": "Keratin Smooth Hair Mask by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 4090
  },
  {
    "name": "Frizz Control Hair Serum",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 399,
    "mrp": 499,
    "stock": 43,
    "image": "/shopnest-products/beauty/frizz-control-hair-serum.svg",
    "description": "Frizz Control Hair Serum by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "50 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1220
  },
  {
    "name": "Anti-Dandruff Scalp Shampoo",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 399,
    "mrp": 499,
    "stock": 110,
    "image": "/shopnest-products/beauty/anti-dandruff-scalp-shampoo.svg",
    "description": "Anti-Dandruff Scalp Shampoo by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 2758
  },
  {
    "name": "Rosemary Scalp Tonic",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 499,
    "mrp": 649,
    "stock": 66,
    "image": "/shopnest-products/beauty/rosemary-scalp-tonic.svg",
    "description": "Rosemary Scalp Tonic by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "60 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 4061
  },
  {
    "name": "Heat Protect Spray",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 449,
    "mrp": 599,
    "stock": 5,
    "image": "/shopnest-products/beauty/heat-protect-spray.svg",
    "description": "Heat Protect Spray by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2092
  },
  {
    "name": "Curl Defining Cream",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 399,
    "mrp": 499,
    "stock": 61,
    "image": "/shopnest-products/beauty/curl-defining-cream.svg",
    "description": "Curl Defining Cream by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 98
  },
  {
    "name": "Sea Salt Texture Spray",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 449,
    "mrp": 549,
    "stock": 98,
    "image": "/shopnest-products/beauty/sea-salt-texture-spray.svg",
    "description": "Sea Salt Texture Spray by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1834
  },
  {
    "name": "Dry Shampoo Refresh",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 399,
    "mrp": 499,
    "stock": 58,
    "image": "/shopnest-products/beauty/dry-shampoo-refresh.svg",
    "description": "Dry Shampoo Refresh by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 2478
  },
  {
    "name": "Hibiscus Hair Pack",
    "brand": "Kesar & Co",
    "category": "Haircare",
    "price": 299,
    "mrp": 399,
    "stock": 84,
    "image": "/shopnest-products/beauty/hibiscus-hair-pack.svg",
    "description": "Hibiscus Hair Pack by Kesar & Co strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2018
  },
  {
    "name": "Coconut Milk Leave-In",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 349,
    "mrp": 449,
    "stock": 95,
    "image": "/shopnest-products/beauty/coconut-milk-leave-in.svg",
    "description": "Coconut Milk Leave-In by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1323
  },
  {
    "name": "Bond Repair Pre-Shampoo",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 899,
    "mrp": 1199,
    "stock": 106,
    "image": "/shopnest-products/beauty/bond-repair-pre-shampoo.svg",
    "description": "Bond Repair Pre-Shampoo by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "100 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1721
  },
  {
    "name": "Silk Protein Hair Serum",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 499,
    "mrp": 599,
    "stock": 103,
    "image": "/shopnest-products/beauty/silk-protein-hair-serum.svg",
    "description": "Silk Protein Hair Serum by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "50 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1232
  },
  {
    "name": "Midnight Oud Eau de Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 2499,
    "mrp": 3499,
    "stock": 72,
    "image": "/shopnest-products/beauty/midnight-oud-eau-de-parfum.svg",
    "description": "Midnight Oud Eau de Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "NOIR-49-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1499,
        "stock": 31
      },
      {
        "sku": "NOIR-49-S2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2499,
        "stock": 26
      },
      {
        "sku": "NOIR-49-S3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 3369,
        "stock": 15
      }
    ],
    "rating": 4.1,
    "numReviews": 2178
  },
  {
    "name": "Rose Petal Eau de Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 1799,
    "mrp": 2499,
    "stock": 97,
    "image": "/shopnest-products/beauty/rose-petal-eau-de-parfum.svg",
    "description": "Rose Petal Eau de Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "Trending",
      "Vegan"
    ],
    "variants": [
      {
        "sku": "NOIR-50-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1079,
        "stock": 35
      },
      {
        "sku": "NOIR-50-S2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1799,
        "stock": 28
      },
      {
        "sku": "NOIR-50-S3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 3059,
        "stock": 34
      }
    ],
    "rating": 4.5,
    "numReviews": 2862
  },
  {
    "name": "Citrus Breeze Eau de Toilette",
    "brand": "Aurelle",
    "category": "Fragrance",
    "price": 1299,
    "mrp": 1799,
    "stock": 34,
    "image": "/shopnest-products/beauty/citrus-breeze-eau-de-toilette.svg",
    "description": "Citrus Breeze Eau de Toilette by Aurelle is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-51-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 779,
        "stock": 17
      },
      {
        "sku": "AURE-51-S2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 1299,
        "stock": 11
      },
      {
        "sku": "AURE-51-S3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 1749,
        "stock": 6
      }
    ],
    "rating": 4.6,
    "numReviews": 3958
  },
  {
    "name": "Vanilla Musk Body Mist",
    "brand": "Rosewild",
    "category": "Fragrance",
    "price": 399,
    "mrp": 499,
    "stock": 113,
    "image": "/shopnest-products/beauty/vanilla-musk-body-mist.svg",
    "description": "Vanilla Musk Body Mist by Rosewild is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2607
  },
  {
    "name": "Ocean Drift Body Mist",
    "brand": "Ocean Salt",
    "category": "Fragrance",
    "price": 399,
    "mrp": 499,
    "stock": 85,
    "image": "/shopnest-products/beauty/ocean-drift-body-mist.svg",
    "description": "Ocean Drift Body Mist by Ocean Salt is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1523
  },
  {
    "name": "Sandalwood Attar Roll-On",
    "brand": "Kesar & Co",
    "category": "Fragrance",
    "price": 599,
    "mrp": 799,
    "stock": 6,
    "image": "/shopnest-products/beauty/sandalwood-attar-roll-on.svg",
    "description": "Sandalwood Attar Roll-On by Kesar & Co is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "8 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2464
  },
  {
    "name": "Jasmine Night Eau de Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 1999,
    "mrp": 2799,
    "stock": 41,
    "image": "/shopnest-products/beauty/jasmine-night-eau-de-parfum.svg",
    "description": "Jasmine Night Eau de Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "NOIR-55-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1199,
        "stock": 27
      },
      {
        "sku": "NOIR-55-S2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1999,
        "stock": 8
      },
      {
        "sku": "NOIR-55-S3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 3399,
        "stock": 6
      }
    ],
    "rating": 4.2,
    "numReviews": 2806
  },
  {
    "name": "Amber Woods for Him",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 2299,
    "mrp": 2999,
    "stock": 67,
    "image": "/shopnest-products/beauty/amber-woods-for-him.svg",
    "description": "Amber Woods for Him by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "NOIR-56-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1379,
        "stock": 19
      },
      {
        "sku": "NOIR-56-S2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2299,
        "stock": 32
      },
      {
        "sku": "NOIR-56-S3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 3099,
        "stock": 16
      }
    ],
    "rating": 4.5,
    "numReviews": 4085
  },
  {
    "name": "Blue Aqua Deodorant",
    "brand": "Urban Beard",
    "category": "Fragrance",
    "price": 249,
    "mrp": 299,
    "stock": 17,
    "image": "/shopnest-products/beauty/blue-aqua-deodorant.svg",
    "description": "Blue Aqua Deodorant by Urban Beard is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 3857
  },
  {
    "name": "Peony Blush Body Mist",
    "brand": "Rosewild",
    "category": "Fragrance",
    "price": 449,
    "mrp": 549,
    "stock": 22,
    "image": "/shopnest-products/beauty/peony-blush-body-mist.svg",
    "description": "Peony Blush Body Mist by Rosewild is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1112
  },
  {
    "name": "Saffron Royale Attar",
    "brand": "Kesar & Co",
    "category": "Fragrance",
    "price": 899,
    "mrp": 1199,
    "stock": 64,
    "image": "/shopnest-products/beauty/saffron-royale-attar.svg",
    "description": "Saffron Royale Attar by Kesar & Co is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "6 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2714
  },
  {
    "name": "White Tea Eau de Toilette",
    "brand": "Aurelle",
    "category": "Fragrance",
    "price": 1199,
    "mrp": 1599,
    "stock": 53,
    "image": "/shopnest-products/beauty/white-tea-eau-de-toilette.svg",
    "description": "White Tea Eau de Toilette by Aurelle is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-60-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 719,
        "stock": 19
      },
      {
        "sku": "AURE-60-S2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1199,
        "stock": 23
      },
      {
        "sku": "AURE-60-S3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2039,
        "stock": 11
      }
    ],
    "rating": 4.3,
    "numReviews": 3978
  },
  {
    "name": "Leather & Spice Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 2799,
    "mrp": 3999,
    "stock": 71,
    "image": "/shopnest-products/beauty/leather-and-spice-parfum.svg",
    "description": "Leather & Spice Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "NOIR-61-S1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1679,
        "stock": 21
      },
      {
        "sku": "NOIR-61-S2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2799,
        "stock": 35
      },
      {
        "sku": "NOIR-61-S3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 3779,
        "stock": 15
      }
    ],
    "rating": 4.2,
    "numReviews": 3194
  },
  {
    "name": "Pocket Perfume Trio",
    "brand": "Rosewild",
    "category": "Fragrance",
    "price": 599,
    "mrp": 899,
    "stock": 104,
    "image": "/shopnest-products/beauty/pocket-perfume-trio.svg",
    "description": "Pocket Perfume Trio by Rosewild is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "3 x 10 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3206
  },
  {
    "name": "Mogra Bloom Body Mist",
    "brand": "Kesar & Co",
    "category": "Fragrance",
    "price": 349,
    "mrp": 449,
    "stock": 119,
    "image": "/shopnest-products/beauty/mogra-bloom-body-mist.svg",
    "description": "Mogra Bloom Body Mist by Kesar & Co is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 2350
  },
  {
    "name": "Lavender Calm Pillow Mist",
    "brand": "Glowmint",
    "category": "Fragrance",
    "price": 499,
    "mrp": 649,
    "stock": 41,
    "image": "/shopnest-products/beauty/lavender-calm-pillow-mist.svg",
    "description": "Lavender Calm Pillow Mist by Glowmint is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2289
  },
  {
    "name": "Shea Butter Body Lotion",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 449,
    "mrp": 599,
    "stock": 73,
    "image": "/shopnest-products/beauty/shea-butter-body-lotion.svg",
    "description": "Shea Butter Body Lotion by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "400 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 1843
  },
  {
    "name": "Coffee Body Scrub",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 399,
    "mrp": 499,
    "stock": 41,
    "image": "/shopnest-products/beauty/coffee-body-scrub.svg",
    "description": "Coffee Body Scrub by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 2694
  },
  {
    "name": "Strawberry Shower Gel",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 299,
    "mrp": 349,
    "stock": 29,
    "image": "/shopnest-products/beauty/strawberry-shower-gel.svg",
    "description": "Strawberry Shower Gel by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "250 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3054
  },
  {
    "name": "Charcoal Detox Soap",
    "brand": "Ocean Salt",
    "category": "Bath & Body",
    "price": 149,
    "mrp": 199,
    "stock": 121,
    "image": "/shopnest-products/beauty/charcoal-detox-soap.svg",
    "description": "Charcoal Detox Soap by Ocean Salt turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "125 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [],
    "variants": [],
    "rating": 4.7,
    "numReviews": 1333
  },
  {
    "name": "Turmeric Glow Soap",
    "brand": "Kesar & Co",
    "category": "Bath & Body",
    "price": 149,
    "mrp": 199,
    "stock": 29,
    "image": "/shopnest-products/beauty/turmeric-glow-soap.svg",
    "description": "Turmeric Glow Soap by Kesar & Co turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "125 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3923
  },
  {
    "name": "Lavender Bath Salts",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 499,
    "mrp": 649,
    "stock": 21,
    "image": "/shopnest-products/beauty/lavender-bath-salts.svg",
    "description": "Lavender Bath Salts by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "300 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 166
  },
  {
    "name": "Cocoa Butter Body Butter",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 549,
    "mrp": 699,
    "stock": 104,
    "image": "/shopnest-products/beauty/cocoa-butter-body-butter.svg",
    "description": "Cocoa Butter Body Butter by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 3513
  },
  {
    "name": "Hand Cream Trio",
    "brand": "Dewdrop Botanics",
    "category": "Bath & Body",
    "price": 499,
    "mrp": 699,
    "stock": 40,
    "image": "/shopnest-products/beauty/hand-cream-trio.svg",
    "description": "Hand Cream Trio by Dewdrop Botanics turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "3 x 30 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1207
  },
  {
    "name": "Ubtan Body Polish",
    "brand": "Kesar & Co",
    "category": "Bath & Body",
    "price": 399,
    "mrp": 499,
    "stock": 23,
    "image": "/shopnest-products/beauty/ubtan-body-polish.svg",
    "description": "Ubtan Body Polish by Kesar & Co turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "150 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 130
  },
  {
    "name": "Aloe Vera Soothing Gel",
    "brand": "Dewdrop Botanics",
    "category": "Bath & Body",
    "price": 249,
    "mrp": 299,
    "stock": 36,
    "image": "/shopnest-products/beauty/aloe-vera-soothing-gel.svg",
    "description": "Aloe Vera Soothing Gel by Dewdrop Botanics turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1136
  },
  {
    "name": "Sandal Saffron Soap",
    "brand": "Kesar & Co",
    "category": "Bath & Body",
    "price": 179,
    "mrp": 229,
    "stock": 80,
    "image": "/shopnest-products/beauty/sandal-saffron-soap.svg",
    "description": "Sandal Saffron Soap by Kesar & Co turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "125 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1407
  },
  {
    "name": "Mango Body Wash",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 349,
    "mrp": 399,
    "stock": 46,
    "image": "/shopnest-products/beauty/mango-body-wash.svg",
    "description": "Mango Body Wash by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "300 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 2875
  },
  {
    "name": "Foot Repair Cream",
    "brand": "Dewdrop Botanics",
    "category": "Bath & Body",
    "price": 249,
    "mrp": 299,
    "stock": 119,
    "image": "/shopnest-products/beauty/foot-repair-cream.svg",
    "description": "Foot Repair Cream by Dewdrop Botanics turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "100 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 3689
  },
  {
    "name": "Nourishing Lip Scrub",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 249,
    "mrp": 349,
    "stock": 87,
    "image": "/shopnest-products/beauty/nourishing-lip-scrub.svg",
    "description": "Nourishing Lip Scrub by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "15 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 3291
  },
  {
    "name": "Rose Glycerine Soap",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 129,
    "mrp": 179,
    "stock": 111,
    "image": "/shopnest-products/beauty/rose-glycerine-soap.svg",
    "description": "Rose Glycerine Soap by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "100 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2041
  },
  {
    "name": "Bath & Body Gift Set",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 999,
    "mrp": 1499,
    "stock": 59,
    "image": "/shopnest-products/beauty/bath-and-body-gift-set.svg",
    "description": "Bath & Body Gift Set by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "4 pieces pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 2911
  },
  {
    "name": "Beard Growth Oil",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 349,
    "mrp": 499,
    "stock": 105,
    "image": "/shopnest-products/beauty/beard-growth-oil.svg",
    "description": "Beard Growth Oil by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2229
  },
  {
    "name": "Charcoal Face Wash for Men",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 36,
    "image": "/shopnest-products/beauty/charcoal-face-wash-for-men.svg",
    "description": "Charcoal Face Wash for Men by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 3047
  },
  {
    "name": "Cordless Beard Trimmer Pro",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 1499,
    "mrp": 2299,
    "stock": 26,
    "image": "/shopnest-products/beauty/cordless-beard-trimmer-pro.svg",
    "description": "Cordless Beard Trimmer Pro by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "1 unit pack",
      "Stainless-steel precision blades",
      "90 minutes of cordless runtime",
      "Washable head, 20 length settings"
    ],
    "howToUse": "Charge fully before first use. Glide against the direction of hair growth with the comb attached.",
    "ingredients": "Not applicable.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 3441
  },
  {
    "name": "Matte Hair Clay",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 399,
    "mrp": 499,
    "stock": 24,
    "image": "/shopnest-products/beauty/matte-hair-clay.svg",
    "description": "Matte Hair Clay by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "75 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 805
  },
  {
    "name": "Shaving Foam Sensitive",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 199,
    "mrp": 249,
    "stock": 114,
    "image": "/shopnest-products/beauty/shaving-foam-sensitive.svg",
    "description": "Shaving Foam Sensitive by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "200 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 167
  },
  {
    "name": "After Shave Balm",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 299,
    "mrp": 349,
    "stock": 51,
    "image": "/shopnest-products/beauty/after-shave-balm.svg",
    "description": "After Shave Balm by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 1781
  },
  {
    "name": "Beard Wash & Softener",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 299,
    "mrp": 399,
    "stock": 113,
    "image": "/shopnest-products/beauty/beard-wash-and-softener.svg",
    "description": "Beard Wash & Softener by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 3983
  },
  {
    "name": "Oil Control Moisturiser for Men",
    "brand": "MinimaSkin",
    "category": "Men's Grooming",
    "price": 349,
    "mrp": 449,
    "stock": 30,
    "image": "/shopnest-products/beauty/oil-control-moisturiser-for-men.svg",
    "description": "Oil Control Moisturiser for Men by MinimaSkin is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "80 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 469
  },
  {
    "name": "Body Trimmer Waterproof",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 1799,
    "mrp": 2599,
    "stock": 34,
    "image": "/shopnest-products/beauty/body-trimmer-waterproof.svg",
    "description": "Body Trimmer Waterproof by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "1 unit pack",
      "Stainless-steel precision blades",
      "90 minutes of cordless runtime",
      "Washable head, 20 length settings"
    ],
    "howToUse": "Charge fully before first use. Glide against the direction of hair growth with the comb attached.",
    "ingredients": "Not applicable.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 902
  },
  {
    "name": "Hair Styling Wax",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 299,
    "mrp": 399,
    "stock": 57,
    "image": "/shopnest-products/beauty/hair-styling-wax.svg",
    "description": "Hair Styling Wax by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 40
  },
  {
    "name": "Sport Deodorant",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 39,
    "image": "/shopnest-products/beauty/sport-deodorant.svg",
    "description": "Sport Deodorant by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2566
  },
  {
    "name": "De-Tan Face Scrub for Men",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 98,
    "image": "/shopnest-products/beauty/de-tan-face-scrub-for-men.svg",
    "description": "De-Tan Face Scrub for Men by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1370
  },
  {
    "name": "Grooming Kit for Men",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 999,
    "mrp": 1599,
    "stock": 52,
    "image": "/shopnest-products/beauty/grooming-kit-for-men.svg",
    "description": "Grooming Kit for Men by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "5 pieces pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 1075
  },
  {
    "name": "Moustache Wax",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 199,
    "mrp": 249,
    "stock": 27,
    "image": "/shopnest-products/beauty/moustache-wax.svg",
    "description": "Moustache Wax by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "25 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 455
  },
  {
    "name": "Anti-Hairfall Shampoo for Men",
    "brand": "Hairloom",
    "category": "Men's Grooming",
    "price": 349,
    "mrp": 449,
    "stock": 52,
    "image": "/shopnest-products/beauty/anti-hairfall-shampoo-for-men.svg",
    "description": "Anti-Hairfall Shampoo for Men by Hairloom is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2032
  },
  {
    "name": "Cooling Talc",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 199,
    "mrp": 249,
    "stock": 73,
    "image": "/shopnest-products/beauty/cooling-talc.svg",
    "description": "Cooling Talc by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "300 g pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 87
  },
  {
    "name": "Biotin Hair Gummies",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 599,
    "mrp": 799,
    "stock": 9,
    "image": "/shopnest-products/beauty/biotin-hair-gummies.svg",
    "description": "Biotin Hair Gummies by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "30 gummies pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3759
  },
  {
    "name": "Marine Collagen Powder",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 1299,
    "mrp": 1699,
    "stock": 59,
    "image": "/shopnest-products/beauty/marine-collagen-powder.svg",
    "description": "Marine Collagen Powder by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "200 g pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2382
  },
  {
    "name": "Multivitamin for Women",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 499,
    "mrp": 699,
    "stock": 92,
    "image": "/shopnest-products/beauty/multivitamin-for-women.svg",
    "description": "Multivitamin for Women by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 tablets pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1228
  },
  {
    "name": "Whey Protein Chocolate",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 2299,
    "mrp": 2999,
    "stock": 81,
    "image": "/shopnest-products/beauty/whey-protein-chocolate.svg",
    "description": "Whey Protein Chocolate by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "1 kg pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1789
  },
  {
    "name": "Ashwagandha Calm Capsules",
    "brand": "Tulsi Roots",
    "category": "Wellness",
    "price": 399,
    "mrp": 549,
    "stock": 40,
    "image": "/shopnest-products/beauty/ashwagandha-calm-capsules.svg",
    "description": "Ashwagandha Calm Capsules by Tulsi Roots supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 capsules pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 2456
  },
  {
    "name": "Tulsi Green Tea",
    "brand": "Tulsi Roots",
    "category": "Wellness",
    "price": 199,
    "mrp": 249,
    "stock": 112,
    "image": "/shopnest-products/beauty/tulsi-green-tea.svg",
    "description": "Tulsi Green Tea by Tulsi Roots supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "25 bags pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 4072
  },
  {
    "name": "Apple Cider Vinegar",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 399,
    "mrp": 499,
    "stock": 51,
    "image": "/shopnest-products/beauty/apple-cider-vinegar.svg",
    "description": "Apple Cider Vinegar by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "500 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 267
  },
  {
    "name": "Omega-3 Fish Oil",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 699,
    "mrp": 899,
    "stock": 18,
    "image": "/shopnest-products/beauty/omega-3-fish-oil.svg",
    "description": "Omega-3 Fish Oil by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 softgels pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 575
  },
  {
    "name": "Vitamin D3 + K2 Drops",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 449,
    "mrp": 599,
    "stock": 54,
    "image": "/shopnest-products/beauty/vitamin-d3-k2-drops.svg",
    "description": "Vitamin D3 + K2 Drops by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 891
  },
  {
    "name": "Plant Protein Vanilla",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 1499,
    "mrp": 1999,
    "stock": 36,
    "image": "/shopnest-products/beauty/plant-protein-vanilla.svg",
    "description": "Plant Protein Vanilla by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "500 g pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 3792
  },
  {
    "name": "Electrolyte Hydration Mix",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 299,
    "mrp": 399,
    "stock": 116,
    "image": "/shopnest-products/beauty/electrolyte-hydration-mix.svg",
    "description": "Electrolyte Hydration Mix by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "10 sachets pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1061
  },
  {
    "name": "Chamomile Sleep Tea",
    "brand": "Glowmint",
    "category": "Wellness",
    "price": 249,
    "mrp": 299,
    "stock": 20,
    "image": "/shopnest-products/beauty/chamomile-sleep-tea.svg",
    "description": "Chamomile Sleep Tea by Glowmint supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "20 bags pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 2913
  },
  {
    "name": "Probiotic Gut Health",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 649,
    "mrp": 849,
    "stock": 38,
    "image": "/shopnest-products/beauty/probiotic-gut-health.svg",
    "description": "Probiotic Gut Health by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "30 capsules pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 381
  },
  {
    "name": "Turmeric Curcumin Tablets",
    "brand": "Tulsi Roots",
    "category": "Wellness",
    "price": 449,
    "mrp": 599,
    "stock": 36,
    "image": "/shopnest-products/beauty/turmeric-curcumin-tablets.svg",
    "description": "Turmeric Curcumin Tablets by Tulsi Roots supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 tablets pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3184
  },
  {
    "name": "Herbal Kadha Mix",
    "brand": "Kesar & Co",
    "category": "Wellness",
    "price": 199,
    "mrp": 249,
    "stock": 30,
    "image": "/shopnest-products/beauty/herbal-kadha-mix.svg",
    "description": "Herbal Kadha Mix by Kesar & Co supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "100 g pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 3557
  },
  {
    "name": "Aroma Diffuser Oil Set",
    "brand": "Glowmint",
    "category": "Wellness",
    "price": 799,
    "mrp": 1199,
    "stock": 119,
    "image": "/shopnest-products/beauty/aroma-diffuser-oil-set.svg",
    "description": "Aroma Diffuser Oil Set by Glowmint supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "6 x 10 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1511
  },
  {
    "name": "Orbit 5G Smartphone",
    "brand": "Orbit",
    "category": "Mobiles",
    "price": 14999,
    "mrp": 19999,
    "stock": 60,
    "image": "/shopnest-products/beauty/orbit-5g-smartphone.svg",
    "description": "Orbit 5G Smartphone by Orbit pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "128 GB",
      "Fast 5G connectivity",
      "All-day battery",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "ORBI-113-G1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 14999,
        "stock": 28
      },
      {
        "sku": "ORBI-113-G2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 17699,
        "stock": 32
      }
    ],
    "rating": 4.3,
    "numReviews": 3962
  },
  {
    "name": "Zenith Fold Lite",
    "brand": "Zenith",
    "category": "Mobiles",
    "price": 64999,
    "mrp": 79999,
    "stock": 55,
    "image": "/shopnest-products/beauty/zenith-fold-lite.svg",
    "description": "Zenith Fold Lite by Zenith pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "256 GB",
      "Fast 5G connectivity",
      "All-day battery",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "ZENI-114-G1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 64999,
        "stock": 32
      },
      {
        "sku": "ZENI-114-G2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 76699,
        "stock": 23
      }
    ],
    "rating": 4,
    "numReviews": 2591
  },
  {
    "name": "Nova Neo 12",
    "brand": "Nova",
    "category": "Mobiles",
    "price": 11999,
    "mrp": 15999,
    "stock": 36,
    "image": "/shopnest-products/beauty/nova-neo-12.svg",
    "description": "Nova Neo 12 by Nova pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "128 GB",
      "Fast 5G connectivity",
      "All-day battery",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Vegan"
    ],
    "variants": [
      {
        "sku": "NOVA-115-G1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 11999,
        "stock": 13
      },
      {
        "sku": "NOVA-115-G2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 14199,
        "stock": 23
      }
    ],
    "rating": 4,
    "numReviews": 1343
  },
  {
    "name": "Pixelon 8a",
    "brand": "Pixelon",
    "category": "Mobiles",
    "price": 34999,
    "mrp": 39999,
    "stock": 56,
    "image": "/shopnest-products/beauty/pixelon-8a.svg",
    "description": "Pixelon 8a by Pixelon pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "128 GB",
      "Fast 5G connectivity",
      "All-day battery",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending",
      "Vegan"
    ],
    "variants": [
      {
        "sku": "PIXE-116-G1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 34999,
        "stock": 21
      },
      {
        "sku": "PIXE-116-G2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 41299,
        "stock": 35
      }
    ],
    "rating": 4.6,
    "numReviews": 3520
  },
  {
    "name": "VoltMax 20000 mAh Power Bank",
    "brand": "VoltMax",
    "category": "Mobiles",
    "price": 1499,
    "mrp": 2499,
    "stock": 20,
    "image": "/shopnest-products/beauty/voltmax-20000-mah-power-bank.svg",
    "description": "VoltMax 20000 mAh Power Bank by VoltMax pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "20000 mAh",
      "Fast charging on USB-C",
      "Charges two devices at once",
      "Multi-layer safety protection"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2618
  },
  {
    "name": "VoltMax 10000 mAh Slim Power Bank",
    "brand": "VoltMax",
    "category": "Mobiles",
    "price": 899,
    "mrp": 1499,
    "stock": 65,
    "image": "/shopnest-products/beauty/voltmax-10000-mah-slim-power-bank.svg",
    "description": "VoltMax 10000 mAh Slim Power Bank by VoltMax pairs a smooth display with a long-lasting battery and a camera that shines in every light.",
    "highlights": [
      "10000 mAh",
      "Fast charging on USB-C",
      "Charges two devices at once",
      "Multi-layer safety protection"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 872
  },
  {
    "name": "AeroBook 13 Air",
    "brand": "Aero",
    "category": "Laptops",
    "price": 74999,
    "mrp": 89999,
    "stock": 54,
    "image": "/shopnest-products/beauty/aerobook-13-air.svg",
    "description": "AeroBook 13 Air by Aero is fast, light and built to keep up with work, study and play all day.",
    "highlights": [
      "16 GB · 512 GB",
      "Full HD or better display",
      "Fast SSD storage",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 603
  },
  {
    "name": "Corewise 14 Student Edition",
    "brand": "Corewise",
    "category": "Laptops",
    "price": 32999,
    "mrp": 41999,
    "stock": 66,
    "image": "/shopnest-products/beauty/corewise-14-student-edition.svg",
    "description": "Corewise 14 Student Edition by Corewise is fast, light and built to keep up with work, study and play all day.",
    "highlights": [
      "8 GB · 256 GB",
      "Full HD or better display",
      "Fast SSD storage",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2167
  },
  {
    "name": "Titan G15 Gaming Laptop",
    "brand": "Titan",
    "category": "Laptops",
    "price": 89999,
    "mrp": 109999,
    "stock": 23,
    "image": "/shopnest-products/beauty/titan-g15-gaming-laptop.svg",
    "description": "Titan G15 Gaming Laptop by Titan is fast, light and built to keep up with work, study and play all day.",
    "highlights": [
      "16 GB · 1 TB",
      "Full HD or better display",
      "Fast SSD storage",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 923
  },
  {
    "name": "Corewise 16 Creator",
    "brand": "Corewise",
    "category": "Laptops",
    "price": 119999,
    "mrp": 139999,
    "stock": 73,
    "image": "/shopnest-products/beauty/corewise-16-creator.svg",
    "description": "Corewise 16 Creator by Corewise is fast, light and built to keep up with work, study and play all day.",
    "highlights": [
      "32 GB · 1 TB",
      "Full HD or better display",
      "Fast SSD storage",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 770
  },
  {
    "name": "AeroBook Flip 14",
    "brand": "Aero",
    "category": "Laptops",
    "price": 58999,
    "mrp": 69999,
    "stock": 90,
    "image": "/shopnest-products/beauty/aerobook-flip-14.svg",
    "description": "AeroBook Flip 14 by Aero is fast, light and built to keep up with work, study and play all day.",
    "highlights": [
      "16 GB · 512 GB",
      "Full HD or better display",
      "Fast SSD storage",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 4006
  },
  {
    "name": "Shutter Z30 Vlog Camera",
    "brand": "Shutter",
    "category": "Cameras",
    "price": 54999,
    "mrp": 64999,
    "stock": 63,
    "image": "/shopnest-products/beauty/shutter-z30-vlog-camera.svg",
    "description": "Shutter Z30 Vlog Camera by Shutter makes it easy to capture sharp photos and smooth video wherever you go.",
    "highlights": [
      "Body + 16-50 mm",
      "Sharp, detailed photos",
      "Easy Wi-Fi sharing",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1530
  },
  {
    "name": "Shutter Z90 Pro Body",
    "brand": "Shutter",
    "category": "Cameras",
    "price": 139999,
    "mrp": 159999,
    "stock": 74,
    "image": "/shopnest-products/beauty/shutter-z90-pro-body.svg",
    "description": "Shutter Z90 Pro Body by Shutter makes it easy to capture sharp photos and smooth video wherever you go.",
    "highlights": [
      "Body only",
      "Sharp, detailed photos",
      "Easy Wi-Fi sharing",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 1962
  },
  {
    "name": "Instaprint Mini Camera",
    "brand": "Snapjoy",
    "category": "Cameras",
    "price": 5999,
    "mrp": 7999,
    "stock": 67,
    "image": "/shopnest-products/beauty/instaprint-mini-camera.svg",
    "description": "Instaprint Mini Camera by Snapjoy makes it easy to capture sharp photos and smooth video wherever you go.",
    "highlights": [
      "With 10 prints",
      "Sharp, detailed photos",
      "Easy Wi-Fi sharing",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 3115
  },
  {
    "name": "GoWild ActionCam Lite",
    "brand": "GoWild",
    "category": "Cameras",
    "price": 8999,
    "mrp": 12999,
    "stock": 86,
    "image": "/shopnest-products/beauty/gowild-actioncam-lite.svg",
    "description": "GoWild ActionCam Lite by GoWild makes it easy to capture sharp photos and smooth video wherever you go.",
    "highlights": [
      "4K 30fps",
      "Sharp, detailed photos",
      "Easy Wi-Fi sharing",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1704
  },
  {
    "name": "Retro Film Point & Shoot",
    "brand": "Snapjoy",
    "category": "Cameras",
    "price": 3499,
    "mrp": 4499,
    "stock": 108,
    "image": "/shopnest-products/beauty/retro-film-point-and-shoot.svg",
    "description": "Retro Film Point & Shoot by Snapjoy makes it easy to capture sharp photos and smooth video wherever you go.",
    "highlights": [
      "35 mm film",
      "Sharp, detailed photos",
      "Easy Wi-Fi sharing",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 227
  },
  {
    "name": "JavaScript from Zero",
    "brand": "TechPress",
    "category": "Books",
    "price": 549,
    "mrp": 699,
    "stock": 108,
    "image": "/shopnest-products/beauty/javascript-from-zero.svg",
    "description": "JavaScript from Zero, published by TechPress. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Paperback · 320 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 1257
  },
  {
    "name": "React in Practice",
    "brand": "TechPress",
    "category": "Books",
    "price": 649,
    "mrp": 899,
    "stock": 96,
    "image": "/shopnest-products/beauty/react-in-practice.svg",
    "description": "React in Practice, published by TechPress. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Paperback · 380 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 2249
  },
  {
    "name": "Data Structures Made Simple",
    "brand": "TechPress",
    "category": "Books",
    "price": 599,
    "mrp": 799,
    "stock": 14,
    "image": "/shopnest-products/beauty/data-structures-made-simple.svg",
    "description": "Data Structures Made Simple, published by TechPress. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Paperback · 450 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 2357
  },
  {
    "name": "The Mindful Morning",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 299,
    "mrp": 399,
    "stock": 83,
    "image": "/shopnest-products/beauty/the-mindful-morning.svg",
    "description": "The Mindful Morning, published by Lotus Reads. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Paperback · 220 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 202
  },
  {
    "name": "Stories from the Ghats",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 449,
    "mrp": 599,
    "stock": 91,
    "image": "/shopnest-products/beauty/stories-from-the-ghats.svg",
    "description": "Stories from the Ghats, published by Lotus Reads. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Hardcover · 260 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 3184
  },
  {
    "name": "Money Habits for Beginners",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 349,
    "mrp": 499,
    "stock": 46,
    "image": "/shopnest-products/beauty/money-habits-for-beginners.svg",
    "description": "Money Habits for Beginners, published by Lotus Reads. A clear, engaging read you will keep coming back to.",
    "highlights": [
      "Paperback · 240 pages",
      "Printed on acid-free paper",
      "Easy-to-follow chapters",
      "Ships in protective packaging"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1432
  },
  {
    "name": "Pulse Active 3 Smartwatch",
    "brand": "Pulse",
    "category": "Watches",
    "price": 3499,
    "mrp": 6999,
    "stock": 53,
    "image": "/shopnest-products/beauty/pulse-active-3-smartwatch.svg",
    "description": "Pulse Active 3 Smartwatch by Pulse combines everyday style with the features you actually use.",
    "highlights": [
      "1.96\" AMOLED",
      "Water resistant",
      "Long battery life",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 3527
  },
  {
    "name": "Pulse Round Pro",
    "brand": "Pulse",
    "category": "Watches",
    "price": 5999,
    "mrp": 8999,
    "stock": 102,
    "image": "/shopnest-products/beauty/pulse-round-pro.svg",
    "description": "Pulse Round Pro by Pulse combines everyday style with the features you actually use.",
    "highlights": [
      "1.43\" AMOLED",
      "Water resistant",
      "Long battery life",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1892
  },
  {
    "name": "Timecraft Heritage Chronograph",
    "brand": "Timecraft",
    "category": "Watches",
    "price": 6499,
    "mrp": 8999,
    "stock": 60,
    "image": "/shopnest-products/beauty/timecraft-heritage-chronograph.svg",
    "description": "Timecraft Heritage Chronograph by Timecraft combines everyday style with the features you actually use.",
    "highlights": [
      "42 mm",
      "Water resistant",
      "Long battery life",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2590
  },
  {
    "name": "Timecraft Minimal Mesh",
    "brand": "Timecraft",
    "category": "Watches",
    "price": 2499,
    "mrp": 3999,
    "stock": 65,
    "image": "/shopnest-products/beauty/timecraft-minimal-mesh.svg",
    "description": "Timecraft Minimal Mesh by Timecraft combines everyday style with the features you actually use.",
    "highlights": [
      "38 mm",
      "Water resistant",
      "Long battery life",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 96
  },
  {
    "name": "Pulse Kids GPS Watch",
    "brand": "Pulse",
    "category": "Watches",
    "price": 2999,
    "mrp": 4499,
    "stock": 118,
    "image": "/shopnest-products/beauty/pulse-kids-gps-watch.svg",
    "description": "Pulse Kids GPS Watch by Pulse combines everyday style with the features you actually use.",
    "highlights": [
      "1.4\" display",
      "Water resistant",
      "Long battery life",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 3320
  },
  {
    "name": "Oversized Graphic Tee",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 599,
    "mrp": 999,
    "stock": 80,
    "image": "/shopnest-products/beauty/oversized-graphic-tee.svg",
    "description": "Oversized Graphic Tee by UrbanWeave. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "100% cotton",
      "Soft, breathable fabric",
      "True-to-size fit",
      "Colourfast dyes"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "URBA-140-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 27
      },
      {
        "sku": "URBA-140-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 23
      },
      {
        "sku": "URBA-140-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 21
      },
      {
        "sku": "URBA-140-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 9
      },
      {
        "sku": "URBA-140-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 3.9,
    "numReviews": 1849
  },
  {
    "name": "Linen Blend Shirt",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 1299,
    "mrp": 1999,
    "stock": 79,
    "image": "/shopnest-products/beauty/linen-blend-shirt.svg",
    "description": "Linen Blend Shirt by UrbanWeave. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "Linen blend",
      "Soft, breathable fabric",
      "True-to-size fit",
      "Colourfast dyes"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "URBA-141-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 16
      },
      {
        "sku": "URBA-141-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 20
      },
      {
        "sku": "URBA-141-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 23
      },
      {
        "sku": "URBA-141-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 20
      },
      {
        "sku": "URBA-141-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.1,
    "numReviews": 1073
  },
  {
    "name": "Pastel Lounge Hoodie",
    "brand": "Cozyloom",
    "category": "Apparel",
    "price": 1499,
    "mrp": 2499,
    "stock": 89,
    "image": "/shopnest-products/beauty/pastel-lounge-hoodie.svg",
    "description": "Pastel Lounge Hoodie by Cozyloom. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "Fleece",
      "Soft, breathable fabric",
      "True-to-size fit",
      "Colourfast dyes"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "New",
      "Vegan"
    ],
    "variants": [
      {
        "sku": "COZY-142-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 21
      },
      {
        "sku": "COZY-142-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 17
      },
      {
        "sku": "COZY-142-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 22
      },
      {
        "sku": "COZY-142-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 29
      },
      {
        "sku": "COZY-142-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.4,
    "numReviews": 3231
  },
  {
    "name": "Classic Polo T-Shirt",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 799,
    "mrp": 1299,
    "stock": 63,
    "image": "/shopnest-products/beauty/classic-polo-t-shirt.svg",
    "description": "Classic Polo T-Shirt by UrbanWeave. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "Pique cotton",
      "Soft, breathable fabric",
      "True-to-size fit",
      "Colourfast dyes"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "URBA-143-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 14
      },
      {
        "sku": "URBA-143-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 30
      },
      {
        "sku": "URBA-143-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 13
      },
      {
        "sku": "URBA-143-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 6
      },
      {
        "sku": "URBA-143-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.8,
    "numReviews": 3689
  },
  {
    "name": "Everyday Tote Bag",
    "brand": "Cozyloom",
    "category": "Apparel",
    "price": 999,
    "mrp": 1499,
    "stock": 31,
    "image": "/shopnest-products/beauty/everyday-tote-bag.svg",
    "description": "Everyday Tote Bag by Cozyloom. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "Canvas",
      "Roomy main compartment",
      "Sturdy stitched handles",
      "Inner zip pocket"
    ],
    "howToUse": "Spot clean with a soft damp cloth.",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2000
  },
  {
    "name": "Vegan Leather Handbag",
    "brand": "Maison Lila",
    "category": "Apparel",
    "price": 2499,
    "mrp": 3999,
    "stock": 101,
    "image": "/shopnest-products/beauty/vegan-leather-handbag.svg",
    "description": "Vegan Leather Handbag by Maison Lila. Comfortable, easy to style and made to last wash after wash.",
    "highlights": [
      "Vegan leather",
      "Roomy main compartment",
      "Sturdy stitched handles",
      "Inner zip pocket"
    ],
    "howToUse": "Spot clean with a soft damp cloth.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 2080
  },
  {
    "name": "AirFlow Knit Sneakers",
    "brand": "Stride",
    "category": "Shoes",
    "price": 2799,
    "mrp": 4499,
    "stock": 52,
    "image": "/shopnest-products/beauty/airflow-knit-sneakers.svg",
    "description": "AirFlow Knit Sneakers by Stride. Light, supportive and comfortable from morning to night.",
    "highlights": [
      "Knit upper",
      "Cushioned, all-day comfort",
      "Durable grip outsole",
      "Breathable upper"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "STRI-146-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 10
      },
      {
        "sku": "STRI-146-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 29
      },
      {
        "sku": "STRI-146-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 7
      },
      {
        "sku": "STRI-146-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 6
      },
      {
        "sku": "STRI-146-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.5,
    "numReviews": 1454
  },
  {
    "name": "Court Classic White Sneakers",
    "brand": "Stride",
    "category": "Shoes",
    "price": 3299,
    "mrp": 4999,
    "stock": 79,
    "image": "/shopnest-products/beauty/court-classic-white-sneakers.svg",
    "description": "Court Classic White Sneakers by Stride. Light, supportive and comfortable from morning to night.",
    "highlights": [
      "Leather",
      "Cushioned, all-day comfort",
      "Durable grip outsole",
      "Breathable upper"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "STRI-147-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 15
      },
      {
        "sku": "STRI-147-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 20
      },
      {
        "sku": "STRI-147-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 15
      },
      {
        "sku": "STRI-147-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 29
      },
      {
        "sku": "STRI-147-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.6,
    "numReviews": 1108
  },
  {
    "name": "TrailGrip Hiking Shoes",
    "brand": "Stride",
    "category": "Shoes",
    "price": 3999,
    "mrp": 5999,
    "stock": 78,
    "image": "/shopnest-products/beauty/trailgrip-hiking-shoes.svg",
    "description": "TrailGrip Hiking Shoes by Stride. Light, supportive and comfortable from morning to night.",
    "highlights": [
      "Waterproof",
      "Cushioned, all-day comfort",
      "Durable grip outsole",
      "Breathable upper"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "STRI-148-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 27
      },
      {
        "sku": "STRI-148-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 18
      },
      {
        "sku": "STRI-148-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 27
      },
      {
        "sku": "STRI-148-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 6
      },
      {
        "sku": "STRI-148-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.7,
    "numReviews": 1744
  },
  {
    "name": "Pastel Chunky Sneakers",
    "brand": "Maison Lila",
    "category": "Shoes",
    "price": 2499,
    "mrp": 3999,
    "stock": 75,
    "image": "/shopnest-products/beauty/pastel-chunky-sneakers.svg",
    "description": "Pastel Chunky Sneakers by Maison Lila. Light, supportive and comfortable from morning to night.",
    "highlights": [
      "Mesh",
      "Cushioned, all-day comfort",
      "Durable grip outsole",
      "Breathable upper"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "MAIS-149-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 23
      },
      {
        "sku": "MAIS-149-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 8
      },
      {
        "sku": "MAIS-149-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 19
      },
      {
        "sku": "MAIS-149-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 25
      },
      {
        "sku": "MAIS-149-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.2,
    "numReviews": 3889
  },
  {
    "name": "SprintX Racing Shoes",
    "brand": "Stride",
    "category": "Shoes",
    "price": 7999,
    "mrp": 10999,
    "stock": 96,
    "image": "/shopnest-products/beauty/sprintx-racing-shoes.svg",
    "description": "SprintX Racing Shoes by Stride. Light, supportive and comfortable from morning to night.",
    "highlights": [
      "Carbon plate",
      "Cushioned, all-day comfort",
      "Durable grip outsole",
      "Breathable upper"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "STRI-150-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 19
      },
      {
        "sku": "STRI-150-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 33
      },
      {
        "sku": "STRI-150-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 33
      },
      {
        "sku": "STRI-150-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 11
      },
      {
        "sku": "STRI-150-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.2,
    "numReviews": 1635
  },
  {
    "name": "BassBeat ANC Headphones",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 4999,
    "mrp": 7999,
    "stock": 100,
    "image": "/shopnest-products/beauty/bassbeat-anc-headphones.svg",
    "description": "BassBeat ANC Headphones by BassBeat delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "Over-ear",
      "Up to 40 hours of playback",
      "Fast charging over USB-C",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 3957
  },
  {
    "name": "BassBeat Studio Wireless",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 7999,
    "mrp": 11999,
    "stock": 84,
    "image": "/shopnest-products/beauty/bassbeat-studio-wireless.svg",
    "description": "BassBeat Studio Wireless by BassBeat delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "Over-ear",
      "Up to 40 hours of playback",
      "Fast charging over USB-C",
      "1-year brand warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 561
  },
  {
    "name": "Echo Buds Pro",
    "brand": "Echo",
    "category": "Audio",
    "price": 2999,
    "mrp": 4999,
    "stock": 20,
    "image": "/shopnest-products/beauty/echo-buds-pro.svg",
    "description": "Echo Buds Pro by Echo delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "In-ear ANC",
      "Up to 30 hours with the case",
      "Low-latency game mode",
      "Touch controls"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending",
      "Vegan"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 3966
  },
  {
    "name": "Echo Buds Lite",
    "brand": "Echo",
    "category": "Audio",
    "price": 1299,
    "mrp": 2499,
    "stock": 76,
    "image": "/shopnest-products/beauty/echo-buds-lite.svg",
    "description": "Echo Buds Lite by Echo delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "In-ear",
      "Up to 30 hours with the case",
      "Low-latency game mode",
      "Touch controls"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 4184
  },
  {
    "name": "Echo Buds Sport",
    "brand": "Echo",
    "category": "Audio",
    "price": 1799,
    "mrp": 2999,
    "stock": 121,
    "image": "/shopnest-products/beauty/echo-buds-sport.svg",
    "description": "Echo Buds Sport by Echo delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "In-ear, IPX5",
      "Up to 30 hours with the case",
      "Low-latency game mode",
      "Touch controls"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 3786
  },
  {
    "name": "BoomCube Portable Speaker",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 2499,
    "mrp": 3999,
    "stock": 64,
    "image": "/shopnest-products/beauty/boomcube-portable-speaker.svg",
    "description": "BoomCube Portable Speaker by BassBeat delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "20 W",
      "Rich, room-filling sound",
      "IPX6 splash resistant",
      "Pair two for stereo"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 2756
  },
  {
    "name": "BoomCube Mini Speaker",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 1499,
    "mrp": 2499,
    "stock": 20,
    "image": "/shopnest-products/beauty/boomcube-mini-speaker.svg",
    "description": "BoomCube Mini Speaker by BassBeat delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "10 W",
      "Rich, room-filling sound",
      "IPX6 splash resistant",
      "Pair two for stereo"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 3306
  },
  {
    "name": "PartyTower 60W Speaker",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 6999,
    "mrp": 9999,
    "stock": 48,
    "image": "/shopnest-products/beauty/partytower-60w-speaker.svg",
    "description": "PartyTower 60W Speaker by BassBeat delivers deep bass and crisp vocals, with a battery that lasts all week.",
    "highlights": [
      "60 W",
      "Rich, room-filling sound",
      "IPX6 splash resistant",
      "Pair two for stereo"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 3868
  },
  {
    "name": "Orbit Max 5G",
    "brand": "Orbit",
    "category": "Mobiles",
    "price": 19999,
    "mrp": 25999,
    "stock": 24,
    "image": "/shopnest-products/beauty/orbit-max-5g.svg",
    "description": "Orbit Max 5G by Orbit. 6.7\" 120Hz display, 256GB storage and a 6000mAh battery built for all-day 5G.",
    "highlights": [
      "6.7\" FHD+ 120Hz display",
      "8 GB RAM, 256 GB storage",
      "6000 mAh battery, 45W charging",
      "64 MP AI camera"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "ORBI-9059-1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 14999,
        "stock": 24
      },
      {
        "sku": "ORBI-9059-2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 17699,
        "stock": 0
      }
    ],
    "rating": 4.5,
    "numReviews": 2099
  },
  {
    "name": "Nova Neo 12 Lite",
    "brand": "Nova",
    "category": "Mobiles",
    "price": 9499,
    "mrp": 12999,
    "stock": 89,
    "image": "/shopnest-products/beauty/nova-neo-12-lite.svg",
    "description": "Nova Neo 12 Lite by Nova. Smooth 90Hz display and a big battery at a friendly price.",
    "highlights": [
      "6.5\" HD+ 90Hz display",
      "4 GB RAM, 128 GB storage",
      "5000 mAh battery",
      "Dual SIM 4G"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "NOVA-6584-1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 11999,
        "stock": 56
      },
      {
        "sku": "NOVA-6584-2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 14199,
        "stock": 33
      }
    ],
    "rating": 4.2,
    "numReviews": 224
  },
  {
    "name": "Pixelon 9a",
    "brand": "Pixelon",
    "category": "Mobiles",
    "price": 39999,
    "mrp": 45999,
    "stock": 117,
    "image": "/shopnest-products/beauty/pixelon-9a.svg",
    "description": "Pixelon 9a by Pixelon. Clean software, a brilliant camera and seven years of updates.",
    "highlights": [
      "6.3\" OLED 120Hz",
      "8 GB RAM, 128 GB storage",
      "Night-sight dual camera",
      "7 years of updates"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "PIXE-8594-1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 34999,
        "stock": 58
      },
      {
        "sku": "PIXE-8594-2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 41299,
        "stock": 59
      }
    ],
    "rating": 4.8,
    "numReviews": 434
  },
  {
    "name": "Zenith Flip Mini",
    "brand": "Zenith",
    "category": "Mobiles",
    "price": 49999,
    "mrp": 59999,
    "stock": 47,
    "image": "/shopnest-products/beauty/zenith-flip-mini.svg",
    "description": "Zenith Flip Mini by Zenith. A pocket-size foldable with a handy cover screen.",
    "highlights": [
      "6.7\" foldable AMOLED",
      "3.4\" cover screen",
      "8 GB RAM, 256 GB storage",
      "IPX4 splash resistance"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Limited"
    ],
    "variants": [
      {
        "sku": "ZENI-1675-1",
        "name": "128 GB",
        "size": "128 GB",
        "color": "",
        "price": 64999,
        "stock": 28
      },
      {
        "sku": "ZENI-1675-2",
        "name": "256 GB",
        "size": "256 GB",
        "color": "",
        "price": 76699,
        "stock": 19
      }
    ],
    "rating": 4.1,
    "numReviews": 115
  },
  {
    "name": "VoltMax 30000 mAh Power Bank",
    "brand": "VoltMax",
    "category": "Mobiles",
    "price": 2199,
    "mrp": 3499,
    "stock": 8,
    "image": "/shopnest-products/beauty/voltmax-30000-mah-power-bank.svg",
    "description": "VoltMax 30000 mAh Power Bank by VoltMax. Charge three devices at once with 65W fast charging.",
    "highlights": [
      "30000 mAh capacity",
      "65W USB-C PD",
      "3 ports",
      "Charges a laptop too"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 1020
  },
  {
    "name": "VoltMax MagSnap 5000",
    "brand": "VoltMax",
    "category": "Mobiles",
    "price": 1299,
    "mrp": 1999,
    "stock": 18,
    "image": "/shopnest-products/beauty/voltmax-magsnap-5000.svg",
    "description": "VoltMax MagSnap 5000 by VoltMax. Snaps onto your phone for wireless top-ups on the go.",
    "highlights": [
      "5000 mAh magnetic pack",
      "15W wireless charging",
      "Pocket-thin design",
      "USB-C input/output"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1930
  },
  {
    "name": "AeroBook 13 Air Plus",
    "brand": "Aero",
    "category": "Laptops",
    "price": 84999,
    "mrp": 96999,
    "stock": 71,
    "image": "/shopnest-products/beauty/aerobook-13-air-plus.svg",
    "description": "AeroBook 13 Air Plus by Aero. Featherweight 13\" laptop with an OLED display and all-day battery.",
    "highlights": [
      "13.3\" 2.8K OLED display",
      "16 GB RAM, 1 TB SSD",
      "18-hour battery",
      "1.1 kg magnesium body"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.9,
    "numReviews": 903
  },
  {
    "name": "Corewise 14 Lite",
    "brand": "Corewise",
    "category": "Laptops",
    "price": 27999,
    "mrp": 34999,
    "stock": 41,
    "image": "/shopnest-products/beauty/corewise-14-lite.svg",
    "description": "Corewise 14 Lite by Corewise. Reliable everyday laptop for classes, coding and streaming.",
    "highlights": [
      "14\" Full HD anti-glare",
      "8 GB RAM, 512 GB SSD",
      "Backlit keyboard",
      "Fast charge 50% in 30 min"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 253
  },
  {
    "name": "Titan G17 Gaming Laptop",
    "brand": "Titan",
    "category": "Laptops",
    "price": 124999,
    "mrp": 149999,
    "stock": 109,
    "image": "/shopnest-products/beauty/titan-g17-gaming-laptop.svg",
    "description": "Titan G17 Gaming Laptop by Titan. 17\" 240Hz esports laptop with RTX-class graphics and vapour-chamber cooling.",
    "highlights": [
      "17.3\" QHD 240Hz display",
      "32 GB RAM, 1 TB SSD",
      "8 GB dedicated graphics",
      "Per-key RGB keyboard"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1701
  },
  {
    "name": "AeroBook Flip 13",
    "brand": "Aero",
    "category": "Laptops",
    "price": 52999,
    "mrp": 62999,
    "stock": 138,
    "image": "/shopnest-products/beauty/aerobook-flip-13.svg",
    "description": "AeroBook Flip 13 by Aero. 2-in-1 touchscreen laptop with a stylus for notes and sketches.",
    "highlights": [
      "13.3\" FHD touch, 360° hinge",
      "16 GB RAM, 512 GB SSD",
      "Active stylus included",
      "Fingerprint login"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 590
  },
  {
    "name": "Corewise 16 Studio",
    "brand": "Corewise",
    "category": "Laptops",
    "price": 139999,
    "mrp": 159999,
    "stock": 95,
    "image": "/shopnest-products/beauty/corewise-16-studio.svg",
    "description": "Corewise 16 Studio by Corewise. Colour-accurate 16\" workstation for editors and 3D artists.",
    "highlights": [
      "16\" 3.2K 120Hz, 100% DCI-P3",
      "32 GB RAM, 2 TB SSD",
      "12 GB creator graphics",
      "Thunderbolt 4 ports"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Limited"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1667
  },
  {
    "name": "Shutter Z30 II Vlog Kit",
    "brand": "Shutter",
    "category": "Cameras",
    "price": 62999,
    "mrp": 71999,
    "stock": 85,
    "image": "/shopnest-products/beauty/shutter-z30-ii-vlog-kit.svg",
    "description": "Shutter Z30 II Vlog Kit by Shutter. Vlogging kit with a flip screen, mic and grip tripod.",
    "highlights": [
      "21 MP APS-C sensor",
      "4K 60p video",
      "Shotgun mic + grip tripod",
      "Face & eye autofocus"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 777
  },
  {
    "name": "Instaprint Square",
    "brand": "Snapjoy",
    "category": "Cameras",
    "price": 7499,
    "mrp": 8999,
    "stock": 76,
    "image": "/shopnest-products/beauty/instaprint-square.svg",
    "description": "Instaprint Square by Snapjoy. Prints square photos in seconds for parties and journals.",
    "highlights": [
      "Square instant prints",
      "Selfie mirror",
      "Built-in flash",
      "Comes with 10 sheets"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1388
  },
  {
    "name": "GoWild ActionCam 5K",
    "brand": "GoWild",
    "category": "Cameras",
    "price": 19999,
    "mrp": 24999,
    "stock": 116,
    "image": "/shopnest-products/beauty/gowild-actioncam-5k.svg",
    "description": "GoWild ActionCam 5K by GoWild. Rugged 5K action camera with horizon lock stabilisation.",
    "highlights": [
      "5.3K 60fps video",
      "Waterproof to 10 m",
      "Horizon-lock stabilisation",
      "Front selfie screen"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 3.8,
    "numReviews": 2188
  },
  {
    "name": "Retro Half-Frame Camera",
    "brand": "Snapjoy",
    "category": "Cameras",
    "price": 4299,
    "mrp": 5299,
    "stock": 65,
    "image": "/shopnest-products/beauty/retro-half-frame-camera.svg",
    "description": "Retro Half-Frame Camera by Snapjoy. Doubles the shots on every roll with charming half-frame film.",
    "highlights": [
      "Half-frame 35mm film",
      "72 shots per roll",
      "Built-in flash",
      "Lightweight 120 g"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 977
  },
  {
    "name": "Shutter Z70 Body",
    "brand": "Shutter",
    "category": "Cameras",
    "price": 99999,
    "mrp": 114999,
    "stock": 105,
    "image": "/shopnest-products/beauty/shutter-z70-body.svg",
    "description": "Shutter Z70 Body by Shutter. Weather-sealed hybrid camera for travel and events.",
    "highlights": [
      "33 MP full-frame sensor",
      "In-body stabilisation",
      "4K 60p 10-bit",
      "Dual card slots"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.7,
    "numReviews": 1297
  },
  {
    "name": "GoWild Kids Cam",
    "brand": "GoWild",
    "category": "Cameras",
    "price": 2999,
    "mrp": 3999,
    "stock": 79,
    "image": "/shopnest-products/beauty/gowild-kids-cam.svg",
    "description": "GoWild Kids Cam by GoWild. Shock-proof first camera for little explorers.",
    "highlights": [
      "1080p video & photos",
      "Drop-proof silicone case",
      "Fun photo frames",
      "Up to 2 hours battery"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 811
  },
  {
    "name": "TypeScript Step by Step",
    "brand": "TechPress",
    "category": "Books",
    "price": 599,
    "mrp": 799,
    "stock": 89,
    "image": "/shopnest-products/beauty/typescript-step-by-step.svg",
    "description": "TypeScript Step by Step by TechPress. A friendly guide to writing safer JavaScript with types.",
    "highlights": [
      "Paperback, 340 pages",
      "Hands-on exercises",
      "Beginner friendly",
      "Covers React + Node setups"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1821
  },
  {
    "name": "Node.js APIs in Action",
    "brand": "TechPress",
    "category": "Books",
    "price": 699,
    "mrp": 899,
    "stock": 24,
    "image": "/shopnest-products/beauty/node-js-apis-in-action.svg",
    "description": "Node.js APIs in Action by TechPress. Build and ship REST APIs with Express, MongoDB and tests.",
    "highlights": [
      "Paperback, 380 pages",
      "Real project walkthrough",
      "Testing & deployment",
      "Source code online"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2436
  },
  {
    "name": "Algorithms for Interviews",
    "brand": "TechPress",
    "category": "Books",
    "price": 649,
    "mrp": 849,
    "stock": 122,
    "image": "/shopnest-products/beauty/algorithms-for-interviews.svg",
    "description": "Algorithms for Interviews by TechPress. Patterns and practice problems to crack coding interviews.",
    "highlights": [
      "Paperback, 410 pages",
      "150+ solved problems",
      "Time-complexity cheat sheets",
      "Mock interview plans"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 2214
  },
  {
    "name": "Small Wins Daily",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 349,
    "mrp": 449,
    "stock": 24,
    "image": "/shopnest-products/beauty/small-wins-daily.svg",
    "description": "Small Wins Daily by Lotus Reads. Tiny habits that add up to a calmer, more focused life.",
    "highlights": [
      "Paperback, 240 pages",
      "Habit trackers inside",
      "Short daily chapters",
      "Great gift"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 56
  },
  {
    "name": "Monsoon Letters",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 399,
    "mrp": 499,
    "stock": 137,
    "image": "/shopnest-products/beauty/monsoon-letters.svg",
    "description": "Monsoon Letters by Lotus Reads. A warm collection of short stories set in coastal India.",
    "highlights": [
      "Paperback, 280 pages",
      "12 short stories",
      "Book club favourite",
      "Illustrated chapter openers"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 789
  },
  {
    "name": "Investing in Plain English",
    "brand": "Lotus Reads",
    "category": "Books",
    "price": 449,
    "mrp": 599,
    "stock": 113,
    "image": "/shopnest-products/beauty/investing-in-plain-english.svg",
    "description": "Investing in Plain English by Lotus Reads. Understand mutual funds, SIPs and saving goals without jargon.",
    "highlights": [
      "Paperback, 260 pages",
      "Worked examples in ₹",
      "Goal-planning templates",
      "No jargon"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2305
  },
  {
    "name": "Pulse Active 4 Smartwatch",
    "brand": "Pulse",
    "category": "Watches",
    "price": 3999,
    "mrp": 5999,
    "stock": 142,
    "image": "/shopnest-products/beauty/pulse-active-4-smartwatch.svg",
    "description": "Pulse Active 4 Smartwatch by Pulse. AMOLED fitness watch with SpO2, sleep tracking and calling.",
    "highlights": [
      "1.96\" AMOLED display",
      "Bluetooth calling",
      "100+ sports modes",
      "10-day battery"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 454
  },
  {
    "name": "Pulse Round Classic",
    "brand": "Pulse",
    "category": "Watches",
    "price": 4999,
    "mrp": 6999,
    "stock": 98,
    "image": "/shopnest-products/beauty/pulse-round-classic.svg",
    "description": "Pulse Round Classic by Pulse. Round smartwatch with a stainless steel bezel and leather strap.",
    "highlights": [
      "1.43\" round AMOLED",
      "Stainless steel bezel",
      "Heart-rate & SpO2",
      "7-day battery"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1370
  },
  {
    "name": "Timecraft Navigator Chrono",
    "brand": "Timecraft",
    "category": "Watches",
    "price": 7499,
    "mrp": 9999,
    "stock": 12,
    "image": "/shopnest-products/beauty/timecraft-navigator-chrono.svg",
    "description": "Timecraft Navigator Chrono by Timecraft. Sporty chronograph with luminous hands and a sapphire-coated glass.",
    "highlights": [
      "42 mm steel case",
      "Chronograph & date",
      "Luminous hands",
      "50 m water resistant"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Limited"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 2024
  },
  {
    "name": "Timecraft Slim Rose Gold",
    "brand": "Timecraft",
    "category": "Watches",
    "price": 2799,
    "mrp": 3999,
    "stock": 14,
    "image": "/shopnest-products/beauty/timecraft-slim-rose-gold.svg",
    "description": "Timecraft Slim Rose Gold by Timecraft. Ultra-slim dress watch with a rose-gold mesh strap.",
    "highlights": [
      "36 mm slim case",
      "Rose-gold mesh strap",
      "Sunray dial",
      "2-year warranty"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1066
  },
  {
    "name": "Pulse Kids 4G Watch",
    "brand": "Pulse",
    "category": "Watches",
    "price": 4499,
    "mrp": 5999,
    "stock": 131,
    "image": "/shopnest-products/beauty/pulse-kids-4g-watch.svg",
    "description": "Pulse Kids 4G Watch by Pulse. Video calls, live location and SOS to keep kids connected.",
    "highlights": [
      "4G video calling",
      "Live GPS location",
      "SOS button",
      "Class mode"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.9,
    "numReviews": 2223
  },
  {
    "name": "Pulse Fit Band 5",
    "brand": "Pulse",
    "category": "Watches",
    "price": 1999,
    "mrp": 2999,
    "stock": 47,
    "image": "/shopnest-products/beauty/pulse-fit-band-5.svg",
    "description": "Pulse Fit Band 5 by Pulse. Slim fitness band with steps, sleep and stress tracking.",
    "highlights": [
      "1.1\" AMOLED",
      "Sleep & stress tracking",
      "14-day battery",
      "5 ATM water resistant"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 4.9,
    "numReviews": 2319
  },
  {
    "name": "Oversized Sunset Tee",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 649,
    "mrp": 999,
    "stock": 86,
    "image": "/shopnest-products/beauty/oversized-sunset-tee.svg",
    "description": "Oversized Sunset Tee by UrbanWeave. Heavyweight cotton oversized tee with a retro sunset print.",
    "highlights": [
      "240 GSM cotton",
      "Drop-shoulder fit",
      "Screen-printed graphic",
      "Pre-shrunk"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "URBA-4978-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 54
      },
      {
        "sku": "URBA-4978-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 32
      },
      {
        "sku": "URBA-4978-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 0
      },
      {
        "sku": "URBA-4978-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 0
      },
      {
        "sku": "URBA-4978-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.4,
    "numReviews": 2218
  },
  {
    "name": "Mandarin Collar Linen Shirt",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 1399,
    "mrp": 1999,
    "stock": 217,
    "image": "/shopnest-products/beauty/mandarin-collar-linen-shirt.svg",
    "description": "Mandarin Collar Linen Shirt by UrbanWeave. Breathable linen-blend shirt with a clean mandarin collar.",
    "highlights": [
      "Linen-cotton blend",
      "Mandarin collar",
      "Relaxed fit",
      "Machine washable"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "URBA-8782-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 55
      },
      {
        "sku": "URBA-8782-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 32
      },
      {
        "sku": "URBA-8782-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 46
      },
      {
        "sku": "URBA-8782-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 53
      },
      {
        "sku": "URBA-8782-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 31
      }
    ],
    "rating": 4.4,
    "numReviews": 622
  },
  {
    "name": "Cloud Knit Co-ord Set",
    "brand": "Cozyloom",
    "category": "Apparel",
    "price": 1999,
    "mrp": 2799,
    "stock": 216,
    "image": "/shopnest-products/beauty/cloud-knit-co-ord-set.svg",
    "description": "Cloud Knit Co-ord Set by Cozyloom. Matching sweatshirt and joggers in a super-soft knit.",
    "highlights": [
      "Brushed fleece inside",
      "Sweatshirt + joggers",
      "Relaxed fit",
      "Unisex sizing"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "COZY-4106-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 36
      },
      {
        "sku": "COZY-4106-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 48
      },
      {
        "sku": "COZY-4106-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 54
      },
      {
        "sku": "COZY-4106-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 32
      },
      {
        "sku": "COZY-4106-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 46
      }
    ],
    "rating": 4.8,
    "numReviews": 746
  },
  {
    "name": "Piqué Sport Polo",
    "brand": "UrbanWeave",
    "category": "Apparel",
    "price": 899,
    "mrp": 1299,
    "stock": 182,
    "image": "/shopnest-products/beauty/piqu-sport-polo.svg",
    "description": "Piqué Sport Polo by UrbanWeave. Moisture-wicking piqué polo for the course or the office.",
    "highlights": [
      "Cotton-poly piqué",
      "Quick-dry fabric",
      "Ribbed collar",
      "Regular fit"
    ],
    "howToUse": "Machine wash cold with similar colours. Do not bleach. Dry in shade.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "URBA-4985-1",
        "name": "S",
        "size": "S",
        "color": "",
        "stock": 56
      },
      {
        "sku": "URBA-4985-2",
        "name": "M",
        "size": "M",
        "color": "",
        "stock": 33
      },
      {
        "sku": "URBA-4985-3",
        "name": "L",
        "size": "L",
        "color": "",
        "stock": 46
      },
      {
        "sku": "URBA-4985-4",
        "name": "XL",
        "size": "XL",
        "color": "",
        "stock": 28
      },
      {
        "sku": "URBA-4985-5",
        "name": "XXL",
        "size": "XXL",
        "color": "",
        "stock": 19
      }
    ],
    "rating": 3.9,
    "numReviews": 2225
  },
  {
    "name": "Canvas Laptop Tote",
    "brand": "Cozyloom",
    "category": "Apparel",
    "price": 1199,
    "mrp": 1599,
    "stock": 125,
    "image": "/shopnest-products/beauty/canvas-laptop-tote.svg",
    "description": "Canvas Laptop Tote by Cozyloom. Sturdy canvas tote with a padded 15\" laptop sleeve.",
    "highlights": [
      "Heavy-duty canvas",
      "Padded laptop sleeve",
      "Zip top",
      "Inner pockets"
    ],
    "howToUse": "Spot clean with a soft damp cloth.",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 537
  },
  {
    "name": "Quilted Sling Bag",
    "brand": "Maison Lila",
    "category": "Apparel",
    "price": 1899,
    "mrp": 2799,
    "stock": 42,
    "image": "/shopnest-products/beauty/quilted-sling-bag.svg",
    "description": "Quilted Sling Bag by Maison Lila. Quilted vegan-leather sling with a chain strap.",
    "highlights": [
      "Vegan leather",
      "Chain + leather strap",
      "Magnetic flap",
      "Fits a phone & wallet"
    ],
    "howToUse": "Spot clean with a soft damp cloth.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 254
  },
  {
    "name": "AirFlow Knit 2",
    "brand": "Stride",
    "category": "Shoes",
    "price": 3199,
    "mrp": 4499,
    "stock": 130,
    "image": "/shopnest-products/beauty/airflow-knit-2.svg",
    "description": "AirFlow Knit 2 by Stride. Lighter knit upper and a bouncier foam midsole.",
    "highlights": [
      "Breathable knit upper",
      "Responsive foam",
      "Slip-on collar",
      "Weighs 240 g"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "STRI-1431-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 17
      },
      {
        "sku": "STRI-1431-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 13
      },
      {
        "sku": "STRI-1431-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 36
      },
      {
        "sku": "STRI-1431-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 23
      },
      {
        "sku": "STRI-1431-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 41
      }
    ],
    "rating": 4.9,
    "numReviews": 471
  },
  {
    "name": "Court Classic Retro",
    "brand": "Stride",
    "category": "Shoes",
    "price": 3499,
    "mrp": 4999,
    "stock": 98,
    "image": "/shopnest-products/beauty/court-classic-retro.svg",
    "description": "Court Classic Retro by Stride. Retro court sneaker with a gum sole and suede accents.",
    "highlights": [
      "Leather & suede upper",
      "Gum rubber sole",
      "Padded collar",
      "Everyday comfort"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [
      {
        "sku": "STRI-9852-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 23
      },
      {
        "sku": "STRI-9852-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 16
      },
      {
        "sku": "STRI-9852-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 13
      },
      {
        "sku": "STRI-9852-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 11
      },
      {
        "sku": "STRI-9852-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 35
      }
    ],
    "rating": 4.6,
    "numReviews": 1692
  },
  {
    "name": "TrailGrip Mid Waterproof",
    "brand": "Stride",
    "category": "Shoes",
    "price": 4999,
    "mrp": 6499,
    "stock": 200,
    "image": "/shopnest-products/beauty/trailgrip-mid-waterproof.svg",
    "description": "TrailGrip Mid Waterproof by Stride. Mid-cut waterproof hiker for monsoon trails.",
    "highlights": [
      "Waterproof membrane",
      "Lugged grip outsole",
      "Ankle support",
      "Toe guard"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "STRI-6540-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 45
      },
      {
        "sku": "STRI-6540-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 52
      },
      {
        "sku": "STRI-6540-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 31
      },
      {
        "sku": "STRI-6540-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 45
      },
      {
        "sku": "STRI-6540-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 27
      }
    ],
    "rating": 4.6,
    "numReviews": 1980
  },
  {
    "name": "Cloudstep Platform Sneakers",
    "brand": "Maison Lila",
    "category": "Shoes",
    "price": 2799,
    "mrp": 3999,
    "stock": 195,
    "image": "/shopnest-products/beauty/cloudstep-platform-sneakers.svg",
    "description": "Cloudstep Platform Sneakers by Maison Lila. Cushioned platform sneakers in soft pastel tones.",
    "highlights": [
      "4 cm platform",
      "Memory-foam insole",
      "Lightweight EVA",
      "Lace-up"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "MAIS-6961-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 50
      },
      {
        "sku": "MAIS-6961-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 55
      },
      {
        "sku": "MAIS-6961-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 57
      },
      {
        "sku": "MAIS-6961-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 33
      },
      {
        "sku": "MAIS-6961-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 0
      }
    ],
    "rating": 4.7,
    "numReviews": 2401
  },
  {
    "name": "SprintX Daily Trainer",
    "brand": "Stride",
    "category": "Shoes",
    "price": 4499,
    "mrp": 5999,
    "stock": 97,
    "image": "/shopnest-products/beauty/sprintx-daily-trainer.svg",
    "description": "SprintX Daily Trainer by Stride. Cushioned daily trainer for 5K to half-marathon training.",
    "highlights": [
      "Dual-density foam",
      "Engineered mesh",
      "Reflective details",
      "8 mm drop"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [],
    "variants": [
      {
        "sku": "STRI-9901-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 35
      },
      {
        "sku": "STRI-9901-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 0
      },
      {
        "sku": "STRI-9901-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 0
      },
      {
        "sku": "STRI-9901-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 38
      },
      {
        "sku": "STRI-9901-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 24
      }
    ],
    "rating": 4.7,
    "numReviews": 1741
  },
  {
    "name": "StrideRun Kids Velcro",
    "brand": "Stride",
    "category": "Shoes",
    "price": 1499,
    "mrp": 1999,
    "stock": 185,
    "image": "/shopnest-products/beauty/striderun-kids-velcro.svg",
    "description": "StrideRun Kids Velcro by Stride. Easy-on velcro runners for active kids.",
    "highlights": [
      "Velcro straps",
      "Non-marking sole",
      "Breathable mesh",
      "Light-up heel"
    ],
    "howToUse": "Wipe with a damp cloth. Air dry away from direct heat.",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "STRI-9441-1",
        "name": "UK 6",
        "size": "UK 6",
        "color": "",
        "stock": 20
      },
      {
        "sku": "STRI-9441-2",
        "name": "UK 7",
        "size": "UK 7",
        "color": "",
        "stock": 40
      },
      {
        "sku": "STRI-9441-3",
        "name": "UK 8",
        "size": "UK 8",
        "color": "",
        "stock": 50
      },
      {
        "sku": "STRI-9441-4",
        "name": "UK 9",
        "size": "UK 9",
        "color": "",
        "stock": 30
      },
      {
        "sku": "STRI-9441-5",
        "name": "UK 10",
        "size": "UK 10",
        "color": "",
        "stock": 45
      }
    ],
    "rating": 4.3,
    "numReviews": 681
  },
  {
    "name": "BassBeat ANC Max",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 9999,
    "mrp": 13999,
    "stock": 46,
    "image": "/shopnest-products/beauty/bassbeat-anc-max.svg",
    "description": "BassBeat ANC Max by BassBeat. Premium over-ear headphones with adaptive noise cancelling and spatial audio.",
    "highlights": [
      "Adaptive ANC",
      "60-hour battery",
      "Spatial audio",
      "Multipoint pairing"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Limited"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2398
  },
  {
    "name": "Echo Buds Pro 2",
    "brand": "Echo",
    "category": "Audio",
    "price": 3999,
    "mrp": 5999,
    "stock": 65,
    "image": "/shopnest-products/beauty/echo-buds-pro-2.svg",
    "description": "Echo Buds Pro 2 by Echo. Smarter ANC, clearer calls and wireless charging.",
    "highlights": [
      "Hybrid ANC, 45 dB",
      "6-mic call clarity",
      "Wireless charging case",
      "IP55"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2077
  },
  {
    "name": "Echo Buds Neo",
    "brand": "Echo",
    "category": "Audio",
    "price": 999,
    "mrp": 1999,
    "stock": 106,
    "image": "/shopnest-products/beauty/echo-buds-neo.svg",
    "description": "Echo Buds Neo by Echo. Everyday earbuds with punchy bass and 40-hour playback.",
    "highlights": [
      "13 mm drivers",
      "40 hours with case",
      "Fast charge",
      "IPX4"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 118
  },
  {
    "name": "BoomCube Go",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 1999,
    "mrp": 2999,
    "stock": 137,
    "image": "/shopnest-products/beauty/boomcube-go.svg",
    "description": "BoomCube Go by BassBeat. Rugged speaker that floats and clips onto your bag.",
    "highlights": [
      "20W sound",
      "IP67 waterproof & floats",
      "12-hour battery",
      "Strap clip"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1769
  },
  {
    "name": "SoundBar 2.1 Cinema",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 8999,
    "mrp": 12999,
    "stock": 121,
    "image": "/shopnest-products/beauty/soundbar-2-1-cinema.svg",
    "description": "SoundBar 2.1 Cinema by BassBeat. 2.1-channel soundbar with a wireless subwoofer for movie nights.",
    "highlights": [
      "160W total output",
      "Wireless subwoofer",
      "HDMI ARC & optical",
      "Dialogue enhance mode"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 633
  },
  {
    "name": "BassBeat Kids Headphones",
    "brand": "BassBeat",
    "category": "Audio",
    "price": 1299,
    "mrp": 1799,
    "stock": 8,
    "image": "/shopnest-products/beauty/bassbeat-kids-headphones.svg",
    "description": "BassBeat Kids Headphones by BassBeat. Volume-limited headphones sized for kids.",
    "highlights": [
      "85 dB volume limit",
      "Soft cushioned ear cups",
      "Foldable",
      "20-hour battery"
    ],
    "howToUse": "",
    "ingredients": "",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 540
  },
  {
    "name": "Velvet Matte Lip Crayon",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 549,
    "mrp": 799,
    "stock": 281,
    "image": "/shopnest-products/beauty/velvet-matte-lip-crayon.svg",
    "description": "Velvet Matte Lip Crayon by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "4.2 g pack",
      "Rich colour payoff in one swipe",
      "Comfortable, non-drying formula",
      "Transfer-resistant for up to 8 hours"
    ],
    "howToUse": "Exfoliate and prep lips with balm. Line with a lip pencil, then glide on from the centre outwards. Blot and reapply for deeper colour.",
    "ingredients": "Ricinus Communis (Castor) Seed Oil, Candelilla Wax, Shea Butter, Vitamin E, Iron Oxides.",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "VELV-5523-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 40
      },
      {
        "sku": "VELV-5523-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 50
      },
      {
        "sku": "VELV-5523-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 55
      },
      {
        "sku": "VELV-5523-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 57
      },
      {
        "sku": "VELV-5523-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 33
      },
      {
        "sku": "VELV-5523-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 46
      }
    ],
    "rating": 4.9,
    "numReviews": 1563
  },
  {
    "name": "Glass Shine Lip Gloss",
    "brand": "Lumora",
    "category": "Makeup",
    "price": 449,
    "mrp": 599,
    "stock": 266,
    "image": "/shopnest-products/beauty/glass-shine-lip-gloss.svg",
    "description": "Glass Shine Lip Gloss by Lumora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "3.8 g pack",
      "Rich colour payoff in one swipe",
      "Comfortable, non-drying formula",
      "Transfer-resistant for up to 8 hours"
    ],
    "howToUse": "Exfoliate and prep lips with balm. Line with a lip pencil, then glide on from the centre outwards. Blot and reapply for deeper colour.",
    "ingredients": "Ricinus Communis (Castor) Seed Oil, Candelilla Wax, Shea Butter, Vitamin E, Iron Oxides.",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "LUMO-5069-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 27
      },
      {
        "sku": "LUMO-5069-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 43
      },
      {
        "sku": "LUMO-5069-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 51
      },
      {
        "sku": "LUMO-5069-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 55
      },
      {
        "sku": "LUMO-5069-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 57
      },
      {
        "sku": "LUMO-5069-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 33
      }
    ],
    "rating": 3.9,
    "numReviews": 2309
  },
  {
    "name": "Liquid Matte Lip Duo",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 699,
    "mrp": 999,
    "stock": 183,
    "image": "/shopnest-products/beauty/liquid-matte-lip-duo.svg",
    "description": "Liquid Matte Lip Duo by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "6 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [],
    "variants": [
      {
        "sku": "VELV-3237-1",
        "name": "Ruby Crush",
        "color": "#a3122e",
        "size": "",
        "stock": 19
      },
      {
        "sku": "VELV-3237-2",
        "name": "Nude Latte",
        "color": "#b9826a",
        "size": "",
        "stock": 14
      },
      {
        "sku": "VELV-3237-3",
        "name": "Berry Wine",
        "color": "#6d1638",
        "size": "",
        "stock": 12
      },
      {
        "sku": "VELV-3237-4",
        "name": "Coral Pop",
        "color": "#e4574c",
        "size": "",
        "stock": 36
      },
      {
        "sku": "VELV-3237-5",
        "name": "Mauve Muse",
        "color": "#9b5a6e",
        "size": "",
        "stock": 48
      },
      {
        "sku": "VELV-3237-6",
        "name": "Brick Chic",
        "color": "#8e3b2a",
        "size": "",
        "stock": 54
      }
    ],
    "rating": 4.3,
    "numReviews": 1677
  },
  {
    "name": "Smudge-Proof Kohl Duo",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 399,
    "mrp": 499,
    "stock": 77,
    "image": "/shopnest-products/beauty/smudge-proof-kohl-duo.svg",
    "description": "Smudge-Proof Kohl Duo by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "0.35 g pack",
      "Smudge-proof and waterproof",
      "Ophthalmologically tested",
      "Glides on without tugging"
    ],
    "howToUse": "Sharpen before use. Apply along the waterline or lash line, then smudge with the tip for a softer look.",
    "ingredients": "Cyclopentasiloxane, Synthetic Wax, Hydrogenated Castor Oil, Carbon Black, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 329
  },
  {
    "name": "Waterproof Curl Mascara",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 549,
    "mrp": 699,
    "stock": 56,
    "image": "/shopnest-products/beauty/waterproof-curl-mascara.svg",
    "description": "Waterproof Curl Mascara by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "9 ml pack",
      "Volumising wand lifts every lash",
      "Clump-free, flake-free wear",
      "Removes easily with warm water"
    ],
    "howToUse": "Wiggle the wand from the root of the lashes to the tips. Build up with a second coat while still wet.",
    "ingredients": "Aqua, Beeswax, Acacia Senegal Gum, Panthenol, Iron Oxides.",
    "tags": [],
    "variants": [],
    "rating": 3.8,
    "numReviews": 268
  },
  {
    "name": "Hydra Glow Foundation",
    "brand": "Lumora",
    "category": "Makeup",
    "price": 999,
    "mrp": 1299,
    "stock": 241,
    "image": "/shopnest-products/beauty/hydra-glow-foundation.svg",
    "description": "Hydra Glow Foundation by Lumora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "30 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "LUMO-9977-1",
        "name": "Ivory 110",
        "color": "#f1d3b5",
        "size": "",
        "stock": 54
      },
      {
        "sku": "LUMO-9977-2",
        "name": "Sand 220",
        "color": "#ddb28c",
        "size": "",
        "stock": 32
      },
      {
        "sku": "LUMO-9977-3",
        "name": "Honey 330",
        "color": "#c48c5f",
        "size": "",
        "stock": 46
      },
      {
        "sku": "LUMO-9977-4",
        "name": "Caramel 440",
        "color": "#a26a42",
        "size": "",
        "stock": 53
      },
      {
        "sku": "LUMO-9977-5",
        "name": "Mocha 550",
        "color": "#7a4b2b",
        "size": "",
        "stock": 56
      }
    ],
    "rating": 3.9,
    "numReviews": 617
  },
  {
    "name": "Blur Matte Loose Powder",
    "brand": "Aurelle",
    "category": "Makeup",
    "price": 649,
    "mrp": 849,
    "stock": 161,
    "image": "/shopnest-products/beauty/blur-matte-loose-powder.svg",
    "description": "Blur Matte Loose Powder by Aurelle delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "9 g pack",
      "Silky, blendable powder",
      "Controls shine for hours",
      "Includes mirror and puff"
    ],
    "howToUse": "Swirl a brush or puff over the pan, tap off excess and sweep over the face to set or add colour.",
    "ingredients": "Talc, Mica, Silica, Dimethicone, Zinc Stearate, Iron Oxides.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-5588-1",
        "name": "Ivory 110",
        "color": "#f1d3b5",
        "size": "",
        "stock": 57
      },
      {
        "sku": "AURE-5588-2",
        "name": "Sand 220",
        "color": "#ddb28c",
        "size": "",
        "stock": 33
      },
      {
        "sku": "AURE-5588-3",
        "name": "Honey 330",
        "color": "#c48c5f",
        "size": "",
        "stock": 21
      },
      {
        "sku": "AURE-5588-4",
        "name": "Caramel 440",
        "color": "#a26a42",
        "size": "",
        "stock": 0
      },
      {
        "sku": "AURE-5588-5",
        "name": "Mocha 550",
        "color": "#7a4b2b",
        "size": "",
        "stock": 50
      }
    ],
    "rating": 4.2,
    "numReviews": 1028
  },
  {
    "name": "Rose Gold Eyeshadow Palette",
    "brand": "Velvetta",
    "category": "Makeup",
    "price": 1199,
    "mrp": 1599,
    "stock": 50,
    "image": "/shopnest-products/beauty/rose-gold-eyeshadow-palette.svg",
    "description": "Rose Gold Eyeshadow Palette by Velvetta delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "8 x 1.2 g pack",
      "8 highly pigmented shades",
      "Mix of matte and shimmer finishes",
      "Long-wearing and crease-resistant"
    ],
    "howToUse": "Use matte shades to build depth in the crease, then press shimmers onto the lid with a fingertip.",
    "ingredients": "Mica, Talc, Magnesium Stearate, Dimethicone, Caprylic Triglyceride.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 222
  },
  {
    "name": "Berry Cheek Tint",
    "brand": "Rosewild",
    "category": "Makeup",
    "price": 399,
    "mrp": 549,
    "stock": 26,
    "image": "/shopnest-products/beauty/berry-cheek-tint.svg",
    "description": "Berry Cheek Tint by Rosewild delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "5 g pack",
      "Silky, blendable powder",
      "Controls shine for hours",
      "Includes mirror and puff"
    ],
    "howToUse": "Swirl a brush or puff over the pan, tap off excess and sweep over the face to set or add colour.",
    "ingredients": "Talc, Mica, Silica, Dimethicone, Zinc Stearate, Iron Oxides.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 1998
  },
  {
    "name": "Glitter Top Coat",
    "brand": "Polishé",
    "category": "Makeup",
    "price": 179,
    "mrp": 249,
    "stock": 241,
    "image": "/shopnest-products/beauty/glitter-top-coat.svg",
    "description": "Glitter Top Coat by Polishé delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "10 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [],
    "variants": [
      {
        "sku": "POLI-8856-1",
        "name": "Lilac Haze",
        "color": "#b39ddb",
        "size": "",
        "stock": 24
      },
      {
        "sku": "POLI-8856-2",
        "name": "Cherry Pop",
        "color": "#c2183b",
        "size": "",
        "stock": 42
      },
      {
        "sku": "POLI-8856-3",
        "name": "Mint Fizz",
        "color": "#8fd3b6",
        "size": "",
        "stock": 26
      },
      {
        "sku": "POLI-8856-4",
        "name": "Midnight",
        "color": "#1c1b3a",
        "size": "",
        "stock": 43
      },
      {
        "sku": "POLI-8856-5",
        "name": "Blush Pink",
        "color": "#f2b5c4",
        "size": "",
        "stock": 51
      },
      {
        "sku": "POLI-8856-6",
        "name": "Gold Dust",
        "color": "#c9a24d",
        "size": "",
        "stock": 55
      }
    ],
    "rating": 4.6,
    "numReviews": 1896
  },
  {
    "name": "Felt-Tip Wing Liner",
    "brand": "Kohlora",
    "category": "Makeup",
    "price": 399,
    "mrp": 499,
    "stock": 121,
    "image": "/shopnest-products/beauty/felt-tip-wing-liner.svg",
    "description": "Felt-Tip Wing Liner by Kohlora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "4 ml pack",
      "Volumising wand lifts every lash",
      "Clump-free, flake-free wear",
      "Removes easily with warm water"
    ],
    "howToUse": "Wiggle the wand from the root of the lashes to the tips. Build up with a second coat while still wet.",
    "ingredients": "Aqua, Beeswax, Acacia Senegal Gum, Panthenol, Iron Oxides.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 1333
  },
  {
    "name": "Dewy Primer Mist",
    "brand": "Lumora",
    "category": "Makeup",
    "price": 599,
    "mrp": 799,
    "stock": 20,
    "image": "/shopnest-products/beauty/dewy-primer-mist.svg",
    "description": "Dewy Primer Mist by Lumora delivers bold, true-to-swatch colour with a comfortable feel that lasts all day. Cruelty-free and made for every Indian skin tone.",
    "highlights": [
      "100 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 1212
  },
  {
    "name": "Vitamin C 15% Booster",
    "brand": "Glowveda",
    "category": "Skincare",
    "price": 849,
    "mrp": 1099,
    "stock": 83,
    "image": "/shopnest-products/beauty/vitamin-c-15-booster.svg",
    "description": "Vitamin C 15% Booster by Glowveda is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1255
  },
  {
    "name": "Hyaluronic Acid 2% Serum",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 549,
    "mrp": 649,
    "stock": 107,
    "image": "/shopnest-products/beauty/hyaluronic-acid-2-serum.svg",
    "description": "Hyaluronic Acid 2% Serum by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.9,
    "numReviews": 879
  },
  {
    "name": "AHA BHA Peeling Solution",
    "brand": "MinimaSkin",
    "category": "Skincare",
    "price": 649,
    "mrp": 749,
    "stock": 33,
    "image": "/shopnest-products/beauty/aha-bha-peeling-solution.svg",
    "description": "AHA BHA Peeling Solution by MinimaSkin is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1325
  },
  {
    "name": "Peptide Firming Cream",
    "brand": "Glowveda",
    "category": "Skincare",
    "price": 899,
    "mrp": 1199,
    "stock": 64,
    "image": "/shopnest-products/beauty/peptide-firming-cream.svg",
    "description": "Peptide Firming Cream by Glowveda is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1976
  },
  {
    "name": "Watermelon Glow Gel",
    "brand": "Dewdrop Botanics",
    "category": "Skincare",
    "price": 449,
    "mrp": 599,
    "stock": 72,
    "image": "/shopnest-products/beauty/watermelon-glow-gel.svg",
    "description": "Watermelon Glow Gel by Dewdrop Botanics is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "75 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 2304
  },
  {
    "name": "Rice Water Face Wash",
    "brand": "Glowveda",
    "category": "Skincare",
    "price": 349,
    "mrp": 449,
    "stock": 21,
    "image": "/shopnest-products/beauty/rice-water-face-wash.svg",
    "description": "Rice Water Face Wash by Glowveda is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 513
  },
  {
    "name": "Tinted Sunscreen SPF 50",
    "brand": "Sunveil",
    "category": "Skincare",
    "price": 649,
    "mrp": 799,
    "stock": 45,
    "image": "/shopnest-products/beauty/tinted-sunscreen-spf-50.svg",
    "description": "Tinted Sunscreen SPF 50 by Sunveil is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 577
  },
  {
    "name": "Kids Mineral Sunscreen",
    "brand": "Sunveil",
    "category": "Skincare",
    "price": 499,
    "mrp": 599,
    "stock": 122,
    "image": "/shopnest-products/beauty/kids-mineral-sunscreen.svg",
    "description": "Kids Mineral Sunscreen by Sunveil is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 414
  },
  {
    "name": "Rose Water Hydrating Toner",
    "brand": "Kesar & Co",
    "category": "Skincare",
    "price": 299,
    "mrp": 399,
    "stock": 73,
    "image": "/shopnest-products/beauty/rose-water-hydrating-toner.svg",
    "description": "Rose Water Hydrating Toner by Kesar & Co is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "150 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 325
  },
  {
    "name": "Bakuchiol Night Serum",
    "brand": "Glowveda",
    "category": "Skincare",
    "price": 799,
    "mrp": 999,
    "stock": 109,
    "image": "/shopnest-products/beauty/bakuchiol-night-serum.svg",
    "description": "Bakuchiol Night Serum by Glowveda is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "50 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1001
  },
  {
    "name": "Multani Mitti Face Pack",
    "brand": "Kesar & Co",
    "category": "Skincare",
    "price": 249,
    "mrp": 349,
    "stock": 138,
    "image": "/shopnest-products/beauty/multani-mitti-face-pack.svg",
    "description": "Multani Mitti Face Pack by Kesar & Co is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "100 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 470
  },
  {
    "name": "Cleansing Balm Melt",
    "brand": "Glowmint",
    "category": "Skincare",
    "price": 599,
    "mrp": 799,
    "stock": 129,
    "image": "/shopnest-products/beauty/cleansing-balm-melt.svg",
    "description": "Cleansing Balm Melt by Glowmint is a dermatologist-tested formula made for Indian weather. It works gently, layers well in any routine and suits sensitive skin.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 761
  },
  {
    "name": "Rice Protein Shampoo",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 499,
    "mrp": 649,
    "stock": 66,
    "image": "/shopnest-products/beauty/rice-protein-shampoo.svg",
    "description": "Rice Protein Shampoo by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "300 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1178
  },
  {
    "name": "Rice Protein Conditioner",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 499,
    "mrp": 649,
    "stock": 123,
    "image": "/shopnest-products/beauty/rice-protein-conditioner.svg",
    "description": "Rice Protein Conditioner by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.9,
    "numReviews": 915
  },
  {
    "name": "Red Onion Shampoo",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 349,
    "mrp": 449,
    "stock": 42,
    "image": "/shopnest-products/beauty/red-onion-shampoo.svg",
    "description": "Red Onion Shampoo by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "100 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1994
  },
  {
    "name": "Amla Shikakai Hair Oil",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 279,
    "mrp": 349,
    "stock": 87,
    "image": "/shopnest-products/beauty/amla-shikakai-hair-oil.svg",
    "description": "Amla Shikakai Hair Oil by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 539
  },
  {
    "name": "Banana Nourish Hair Mask",
    "brand": "Neemara",
    "category": "Haircare",
    "price": 449,
    "mrp": 599,
    "stock": 30,
    "image": "/shopnest-products/beauty/banana-nourish-hair-mask.svg",
    "description": "Banana Nourish Hair Mask by Neemara strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 2302
  },
  {
    "name": "Argan Shine Serum",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 449,
    "mrp": 599,
    "stock": 99,
    "image": "/shopnest-products/beauty/argan-shine-serum.svg",
    "description": "Argan Shine Serum by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "50 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 2311
  },
  {
    "name": "Tea Tree Scalp Scrub",
    "brand": "Neemara",
    "category": "Haircare",
    "price": 549,
    "mrp": 699,
    "stock": 93,
    "image": "/shopnest-products/beauty/tea-tree-scalp-scrub.svg",
    "description": "Tea Tree Scalp Scrub by Neemara strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 2305
  },
  {
    "name": "Redensyl Hair Serum",
    "brand": "Hairloom",
    "category": "Haircare",
    "price": 799,
    "mrp": 999,
    "stock": 39,
    "image": "/shopnest-products/beauty/redensyl-hair-serum.svg",
    "description": "Redensyl Hair Serum by Hairloom strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "60 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1871
  },
  {
    "name": "Volume Root Lift Spray",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 499,
    "mrp": 649,
    "stock": 143,
    "image": "/shopnest-products/beauty/volume-root-lift-spray.svg",
    "description": "Volume Root Lift Spray by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1375
  },
  {
    "name": "Curl Refresh Mousse",
    "brand": "Ocean Salt",
    "category": "Haircare",
    "price": 549,
    "mrp": 699,
    "stock": 100,
    "image": "/shopnest-products/beauty/curl-refresh-mousse.svg",
    "description": "Curl Refresh Mousse by Ocean Salt strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 972
  },
  {
    "name": "Methi Hair Pack",
    "brand": "Neemara",
    "category": "Haircare",
    "price": 249,
    "mrp": 349,
    "stock": 89,
    "image": "/shopnest-products/beauty/methi-hair-pack.svg",
    "description": "Methi Hair Pack by Neemara strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "150 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1781
  },
  {
    "name": "Hair Growth Tonic Drops",
    "brand": "Tulsi Roots",
    "category": "Haircare",
    "price": 599,
    "mrp": 749,
    "stock": 91,
    "image": "/shopnest-products/beauty/hair-growth-tonic-drops.svg",
    "description": "Hair Growth Tonic Drops by Tulsi Roots strengthens and nourishes hair from root to tip. Made without harsh sulphates or parabens, so it is safe for regular use.",
    "highlights": [
      "200 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2423
  },
  {
    "name": "Pink Pepper Eau de Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 1899,
    "mrp": 2499,
    "stock": 106,
    "image": "/shopnest-products/beauty/pink-pepper-eau-de-parfum.svg",
    "description": "Pink Pepper Eau de Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "New"
    ],
    "variants": [
      {
        "sku": "NOIR-3234-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1079,
        "stock": 18
      },
      {
        "sku": "NOIR-3234-2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1799,
        "stock": 39
      },
      {
        "sku": "NOIR-3234-3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 3059,
        "stock": 49
      }
    ],
    "rating": 4,
    "numReviews": 2274
  },
  {
    "name": "Smoky Vetiver Parfum",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 2599,
    "mrp": 3299,
    "stock": 58,
    "image": "/shopnest-products/beauty/smoky-vetiver-parfum.svg",
    "description": "Smoky Vetiver Parfum by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "Limited"
    ],
    "variants": [
      {
        "sku": "NOIR-3866-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1499,
        "stock": 26
      },
      {
        "sku": "NOIR-3866-2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2499,
        "stock": 18
      },
      {
        "sku": "NOIR-3866-3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 3369,
        "stock": 14
      }
    ],
    "rating": 4.8,
    "numReviews": 1706
  },
  {
    "name": "Green Fig Eau de Toilette",
    "brand": "Aurelle",
    "category": "Fragrance",
    "price": 1399,
    "mrp": 1799,
    "stock": 23,
    "image": "/shopnest-products/beauty/green-fig-eau-de-toilette.svg",
    "description": "Green Fig Eau de Toilette by Aurelle is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-5214-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 779,
        "stock": 0
      },
      {
        "sku": "AURE-5214-2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 1299,
        "stock": 0
      },
      {
        "sku": "AURE-5214-3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 1749,
        "stock": 23
      }
    ],
    "rating": 4,
    "numReviews": 1854
  },
  {
    "name": "Coconut Cream Body Mist",
    "brand": "Rosewild",
    "category": "Fragrance",
    "price": 399,
    "mrp": 499,
    "stock": 43,
    "image": "/shopnest-products/beauty/coconut-cream-body-mist.svg",
    "description": "Coconut Cream Body Mist by Rosewild is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1235
  },
  {
    "name": "Aqua Mint Body Mist",
    "brand": "Ocean Salt",
    "category": "Fragrance",
    "price": 399,
    "mrp": 499,
    "stock": 94,
    "image": "/shopnest-products/beauty/aqua-mint-body-mist.svg",
    "description": "Aqua Mint Body Mist by Ocean Salt is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.8,
    "numReviews": 2306
  },
  {
    "name": "Rose Attar Roll-On",
    "brand": "Kesar & Co",
    "category": "Fragrance",
    "price": 549,
    "mrp": 699,
    "stock": 131,
    "image": "/shopnest-products/beauty/rose-attar-roll-on.svg",
    "description": "Rose Attar Roll-On by Kesar & Co is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "8 ml pack",
      "Glossy gel-like finish",
      "Chip-resistant for up to 7 days",
      "10-toxin-free formula"
    ],
    "howToUse": "Apply on clean, dry nails. Paint one thin coat, let it dry for two minutes, then add a second coat.",
    "ingredients": "Butyl Acetate, Ethyl Acetate, Nitrocellulose, Isopropyl Alcohol, Pigments.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1823
  },
  {
    "name": "Tuberose Eau de Parfum",
    "brand": "Petalique",
    "category": "Fragrance",
    "price": 1699,
    "mrp": 2199,
    "stock": 88,
    "image": "/shopnest-products/beauty/tuberose-eau-de-parfum.svg",
    "description": "Tuberose Eau de Parfum by Petalique is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [
      "Trending"
    ],
    "variants": [
      {
        "sku": "PETA-4319-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1199,
        "stock": 39
      },
      {
        "sku": "PETA-4319-2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1999,
        "stock": 49
      },
      {
        "sku": "PETA-4319-3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 3399,
        "stock": 0
      }
    ],
    "rating": 4.5,
    "numReviews": 1559
  },
  {
    "name": "Cedar & Tobacco for Him",
    "brand": "Noir Atelier",
    "category": "Fragrance",
    "price": 2399,
    "mrp": 2999,
    "stock": 111,
    "image": "/shopnest-products/beauty/cedar-and-tobacco-for-him.svg",
    "description": "Cedar & Tobacco for Him by Noir Atelier is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "100 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "NOIR-1988-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 1379,
        "stock": 57
      },
      {
        "sku": "NOIR-1988-2",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2299,
        "stock": 33
      },
      {
        "sku": "NOIR-1988-3",
        "name": "150 ml",
        "size": "150 ml",
        "color": "",
        "price": 3099,
        "stock": 21
      }
    ],
    "rating": 4.2,
    "numReviews": 1028
  },
  {
    "name": "Fresh Citrus Deodorant",
    "brand": "Urban Beard",
    "category": "Fragrance",
    "price": 249,
    "mrp": 299,
    "stock": 125,
    "image": "/shopnest-products/beauty/fresh-citrus-deodorant.svg",
    "description": "Fresh Citrus Deodorant by Urban Beard is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1617
  },
  {
    "name": "Cherry Blossom Body Mist",
    "brand": "Petalique",
    "category": "Fragrance",
    "price": 449,
    "mrp": 549,
    "stock": 146,
    "image": "/shopnest-products/beauty/cherry-blossom-body-mist.svg",
    "description": "Cherry Blossom Body Mist by Petalique is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4,
    "numReviews": 198
  },
  {
    "name": "Neroli Sky Eau de Toilette",
    "brand": "Aurelle",
    "category": "Fragrance",
    "price": 1299,
    "mrp": 1599,
    "stock": 58,
    "image": "/shopnest-products/beauty/neroli-sky-eau-de-toilette.svg",
    "description": "Neroli Sky Eau de Toilette by Aurelle is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "50 ml pack",
      "Long-lasting eau de parfum",
      "Hand-finished glass bottle",
      "Layered top, heart and base notes"
    ],
    "howToUse": "Spray 15 cm away on pulse points: wrists, neck and behind the ears. Do not rub.",
    "ingredients": "Alcohol Denat., Parfum, Aqua, Limonene, Linalool.",
    "tags": [],
    "variants": [
      {
        "sku": "AURE-7039-1",
        "name": "30 ml",
        "size": "30 ml",
        "color": "",
        "price": 719,
        "stock": 19
      },
      {
        "sku": "AURE-7039-2",
        "name": "50 ml",
        "size": "50 ml",
        "color": "",
        "price": 1199,
        "stock": 39
      },
      {
        "sku": "AURE-7039-3",
        "name": "100 ml",
        "size": "100 ml",
        "color": "",
        "price": 2039,
        "stock": 0
      }
    ],
    "rating": 4.1,
    "numReviews": 1879
  },
  {
    "name": "Mini Discovery Set of 5",
    "brand": "Petalique",
    "category": "Fragrance",
    "price": 799,
    "mrp": 999,
    "stock": 112,
    "image": "/shopnest-products/beauty/mini-discovery-set-of-5.svg",
    "description": "Mini Discovery Set of 5 by Petalique is a long-lasting scent crafted with layered notes that evolve through the day. A signature you will want to wear daily.",
    "highlights": [
      "3 x 10 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.2,
    "numReviews": 1604
  },
  {
    "name": "Cocoa Shea Body Lotion",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 449,
    "mrp": 549,
    "stock": 136,
    "image": "/shopnest-products/beauty/cocoa-shea-body-lotion.svg",
    "description": "Cocoa Shea Body Lotion by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "400 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [],
    "variants": [],
    "rating": 4.2,
    "numReviews": 428
  },
  {
    "name": "Walnut Body Scrub",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 349,
    "mrp": 449,
    "stock": 15,
    "image": "/shopnest-products/beauty/walnut-body-scrub.svg",
    "description": "Walnut Body Scrub by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 647
  },
  {
    "name": "Blueberry Shower Gel",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 299,
    "mrp": 399,
    "stock": 59,
    "image": "/shopnest-products/beauty/blueberry-shower-gel.svg",
    "description": "Blueberry Shower Gel by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "250 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1291
  },
  {
    "name": "Neem Tulsi Soap",
    "brand": "Neemara",
    "category": "Bath & Body",
    "price": 129,
    "mrp": 169,
    "stock": 64,
    "image": "/shopnest-products/beauty/neem-tulsi-soap.svg",
    "description": "Neem Tulsi Soap by Neemara turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "125 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 876
  },
  {
    "name": "Kesar Haldi Soap",
    "brand": "Kesar & Co",
    "category": "Bath & Body",
    "price": 179,
    "mrp": 219,
    "stock": 120,
    "image": "/shopnest-products/beauty/kesar-haldi-soap.svg",
    "description": "Kesar Haldi Soap by Kesar & Co turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "125 g pack",
      "Cold-processed, handmade bar",
      "Rich in natural glycerine",
      "Gentle enough for daily use"
    ],
    "howToUse": "Lather between wet palms, massage over skin and rinse. Store on a dry soap dish.",
    "ingredients": "Saponified Coconut Oil, Olive Oil, Shea Butter, Essential Oils, Botanical Extracts.",
    "tags": [],
    "variants": [],
    "rating": 3.8,
    "numReviews": 1432
  },
  {
    "name": "Eucalyptus Bath Soak",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 549,
    "mrp": 699,
    "stock": 63,
    "image": "/shopnest-products/beauty/eucalyptus-bath-soak.svg",
    "description": "Eucalyptus Bath Soak by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "300 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1855
  },
  {
    "name": "Mango Body Butter",
    "brand": "Rosewild",
    "category": "Bath & Body",
    "price": 549,
    "mrp": 699,
    "stock": 49,
    "image": "/shopnest-products/beauty/mango-body-butter.svg",
    "description": "Mango Body Butter by Rosewild turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 3.9,
    "numReviews": 641
  },
  {
    "name": "Lip & Hand Care Kit",
    "brand": "Dewdrop Botanics",
    "category": "Bath & Body",
    "price": 599,
    "mrp": 799,
    "stock": 54,
    "image": "/shopnest-products/beauty/lip-and-hand-care-kit.svg",
    "description": "Lip & Hand Care Kit by Dewdrop Botanics turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "3 x 30 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1906
  },
  {
    "name": "Chandan Body Polish",
    "brand": "Kesar & Co",
    "category": "Bath & Body",
    "price": 449,
    "mrp": 549,
    "stock": 39,
    "image": "/shopnest-products/beauty/chandan-body-polish.svg",
    "description": "Chandan Body Polish by Kesar & Co turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "150 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2351
  },
  {
    "name": "Cucumber Cooling Gel",
    "brand": "Dewdrop Botanics",
    "category": "Bath & Body",
    "price": 249,
    "mrp": 299,
    "stock": 128,
    "image": "/shopnest-products/beauty/cucumber-cooling-gel.svg",
    "description": "Cucumber Cooling Gel by Dewdrop Botanics turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "200 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 3.8,
    "numReviews": 1660
  },
  {
    "name": "Lemongrass Body Wash",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 349,
    "mrp": 449,
    "stock": 11,
    "image": "/shopnest-products/beauty/lemongrass-body-wash.svg",
    "description": "Lemongrass Body Wash by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "300 ml pack",
      "Lightweight, breathable texture",
      "Dermatologically tested",
      "Suitable for all skin types"
    ],
    "howToUse": "Dispense one to two pumps. Blend into skin with fingertips, a brush or a damp sponge.",
    "ingredients": "Aqua, Glycerin, Niacinamide, Hyaluronic Acid, Squalane, Tocopherol.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1903
  },
  {
    "name": "Spa Night Gift Box",
    "brand": "Glowmint",
    "category": "Bath & Body",
    "price": 1299,
    "mrp": 1699,
    "stock": 142,
    "image": "/shopnest-products/beauty/spa-night-gift-box.svg",
    "description": "Spa Night Gift Box by Glowmint turns your daily bath into a spa moment. Gentle on skin, rich in natural actives and lovely to use.",
    "highlights": [
      "4 pieces pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Limited"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1454
  },
  {
    "name": "Beard Balm Sandalwood",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 349,
    "mrp": 449,
    "stock": 93,
    "image": "/shopnest-products/beauty/beard-balm-sandalwood.svg",
    "description": "Beard Balm Sandalwood by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "30 ml pack",
      "High-strength actives",
      "Fast-absorbing, non-greasy",
      "Fragrance-free and vegan"
    ],
    "howToUse": "Apply 3 to 4 drops on clean skin or hair. Gently press in until absorbed. Use morning and night.",
    "ingredients": "Aqua, Propanediol, Niacinamide, Sodium Hyaluronate, Panthenol, Allantoin.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1485
  },
  {
    "name": "Coffee Face Wash for Men",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 100,
    "image": "/shopnest-products/beauty/coffee-face-wash-for-men.svg",
    "description": "Coffee Face Wash for Men by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 3.8,
    "numReviews": 892
  },
  {
    "name": "Precision Nose Trimmer",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 799,
    "mrp": 1199,
    "stock": 56,
    "image": "/shopnest-products/beauty/precision-nose-trimmer.svg",
    "description": "Precision Nose Trimmer by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "1 unit pack",
      "Stainless-steel precision blades",
      "90 minutes of cordless runtime",
      "Washable head, 20 length settings"
    ],
    "howToUse": "Charge fully before first use. Glide against the direction of hair growth with the comb attached.",
    "ingredients": "Not applicable.",
    "tags": [],
    "variants": [],
    "rating": 4.6,
    "numReviews": 1308
  },
  {
    "name": "Strong Hold Hair Gel",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 63,
    "image": "/shopnest-products/beauty/strong-hold-hair-gel.svg",
    "description": "Strong Hold Hair Gel by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "75 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.9,
    "numReviews": 855
  },
  {
    "name": "Shave Gel Aloe",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 143,
    "image": "/shopnest-products/beauty/shave-gel-aloe.svg",
    "description": "Shave Gel Aloe by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "200 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 1735
  },
  {
    "name": "Cooling After Shave Lotion",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 299,
    "mrp": 349,
    "stock": 138,
    "image": "/shopnest-products/beauty/cooling-after-shave-lotion.svg",
    "description": "Cooling After Shave Lotion by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 ml pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1750
  },
  {
    "name": "SPF 30 Face Moisturiser for Men",
    "brand": "MinimaSkin",
    "category": "Men's Grooming",
    "price": 399,
    "mrp": 499,
    "stock": 53,
    "image": "/shopnest-products/beauty/spf-30-face-moisturiser-for-men.svg",
    "description": "SPF 30 Face Moisturiser for Men by MinimaSkin is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "80 g pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.3,
    "numReviews": 1125
  },
  {
    "name": "All-in-One Grooming Kit 12-in-1",
    "brand": "GroomTech",
    "category": "Men's Grooming",
    "price": 2499,
    "mrp": 3499,
    "stock": 50,
    "image": "/shopnest-products/beauty/all-in-one-grooming-kit-12-in-1.svg",
    "description": "All-in-One Grooming Kit 12-in-1 by GroomTech is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "1 unit pack",
      "Stainless-steel precision blades",
      "90 minutes of cordless runtime",
      "Washable head, 20 length settings"
    ],
    "howToUse": "Charge fully before first use. Glide against the direction of hair growth with the comb attached.",
    "ingredients": "Not applicable.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.8,
    "numReviews": 1442
  },
  {
    "name": "Ice Fresh Deodorant",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 249,
    "mrp": 299,
    "stock": 100,
    "image": "/shopnest-products/beauty/ice-fresh-deodorant.svg",
    "description": "Ice Fresh Deodorant by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "150 ml pack",
      "48-hour odour protection",
      "Quick-dry, no white marks",
      "Fresh, long-lasting fragrance"
    ],
    "howToUse": "Shake well. Spray from 15 cm onto underarms or body. Avoid the eyes.",
    "ingredients": "Butane, Isobutane, Alcohol Denat., Parfum, Triethyl Citrate.",
    "tags": [],
    "variants": [],
    "rating": 3.8,
    "numReviews": 1672
  },
  {
    "name": "Charcoal Peel-Off Mask",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 299,
    "mrp": 399,
    "stock": 42,
    "image": "/shopnest-products/beauty/charcoal-peel-off-mask.svg",
    "description": "Charcoal Peel-Off Mask by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "100 g pack",
      "Gentle, pH-balanced formula",
      "Soap-free and sulphate-free",
      "Clinically tested on Indian skin"
    ],
    "howToUse": "Squeeze a pea-sized amount. Massage onto damp skin for 30 seconds, then rinse or leave on as directed.",
    "ingredients": "Aqua, Glycerin, Coco-Glucoside, Salicylic Acid, Aloe Barbadensis Leaf Juice.",
    "tags": [],
    "variants": [],
    "rating": 4.4,
    "numReviews": 874
  },
  {
    "name": "Travel Grooming Pouch",
    "brand": "Urban Beard",
    "category": "Men's Grooming",
    "price": 799,
    "mrp": 999,
    "stock": 102,
    "image": "/shopnest-products/beauty/travel-grooming-pouch.svg",
    "description": "Travel Grooming Pouch by Urban Beard is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "5 pieces pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.4,
    "numReviews": 1954
  },
  {
    "name": "Caffeine Shampoo for Men",
    "brand": "Hairloom",
    "category": "Men's Grooming",
    "price": 399,
    "mrp": 499,
    "stock": 142,
    "image": "/shopnest-products/beauty/caffeine-shampoo-for-men.svg",
    "description": "Caffeine Shampoo for Men by Hairloom is built for everyday grooming. Effective, fuss-free and tested for Indian skin and hair.",
    "highlights": [
      "250 ml pack",
      "Sulphate-free cleansing",
      "With natural botanical extracts",
      "Safe for colour-treated hair"
    ],
    "howToUse": "Apply to wet hair or skin, massage into a rich lather and rinse thoroughly. Use 2 to 3 times a week.",
    "ingredients": "Aqua, Decyl Glucoside, Glycerin, Argan Oil, Hydrolysed Keratin, Panthenol.",
    "tags": [],
    "variants": [],
    "rating": 4,
    "numReviews": 1494
  },
  {
    "name": "Apple Cider Vinegar Gummies",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 649,
    "mrp": 799,
    "stock": 17,
    "image": "/shopnest-products/beauty/apple-cider-vinegar-gummies.svg",
    "description": "Apple Cider Vinegar Gummies by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "30 gummies pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.7,
    "numReviews": 349
  },
  {
    "name": "Glow Collagen Drink Mix",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 999,
    "mrp": 1299,
    "stock": 31,
    "image": "/shopnest-products/beauty/glow-collagen-drink-mix.svg",
    "description": "Glow Collagen Drink Mix by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "200 g pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.5,
    "numReviews": 1763
  },
  {
    "name": "Multivitamin for Men",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 499,
    "mrp": 649,
    "stock": 103,
    "image": "/shopnest-products/beauty/multivitamin-for-men.svg",
    "description": "Multivitamin for Men by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 tablets pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 4.9,
    "numReviews": 135
  },
  {
    "name": "Whey Protein Cold Coffee",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 2399,
    "mrp": 2999,
    "stock": 143,
    "image": "/shopnest-products/beauty/whey-protein-cold-coffee.svg",
    "description": "Whey Protein Cold Coffee by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "1 kg pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [],
    "variants": [],
    "rating": 4.5,
    "numReviews": 2015
  },
  {
    "name": "Shatavari Women's Wellness",
    "brand": "Tulsi Roots",
    "category": "Wellness",
    "price": 449,
    "mrp": 549,
    "stock": 115,
    "image": "/shopnest-products/beauty/shatavari-women-s-wellness.svg",
    "description": "Shatavari Women's Wellness by Tulsi Roots supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 capsules pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.1,
    "numReviews": 2287
  },
  {
    "name": "Masala Chai Blend",
    "brand": "Tulsi Roots",
    "category": "Wellness",
    "price": 249,
    "mrp": 299,
    "stock": 40,
    "image": "/shopnest-products/beauty/masala-chai-blend.svg",
    "description": "Masala Chai Blend by Tulsi Roots supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "25 bags pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Bestseller"
    ],
    "variants": [],
    "rating": 3.8,
    "numReviews": 2152
  },
  {
    "name": "Vegan Omega-3 Algae Oil",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 999,
    "mrp": 1199,
    "stock": 19,
    "image": "/shopnest-products/beauty/vegan-omega-3-algae-oil.svg",
    "description": "Vegan Omega-3 Algae Oil by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "60 softgels pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [
      "Vegan"
    ],
    "variants": [],
    "rating": 4.1,
    "numReviews": 511
  },
  {
    "name": "Plant Protein Mocha",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 1599,
    "mrp": 1999,
    "stock": 49,
    "image": "/shopnest-products/beauty/plant-protein-mocha.svg",
    "description": "Plant Protein Mocha by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "500 g pack",
      "Lab-tested for purity",
      "No artificial colours",
      "Made in an FSSAI-certified facility"
    ],
    "howToUse": "Take one serving daily with water or milk, or as advised by your healthcare provider.",
    "ingredients": "See label for the full list of ingredients and nutritional values.",
    "tags": [],
    "variants": [],
    "rating": 3.9,
    "numReviews": 1481
  },
  {
    "name": "Pre-Workout Energy Mix",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 899,
    "mrp": 1199,
    "stock": 28,
    "image": "/shopnest-products/beauty/pre-workout-energy-mix.svg",
    "description": "Pre-Workout Energy Mix by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "10 sachets pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "New"
    ],
    "variants": [],
    "rating": 4.6,
    "numReviews": 480
  },
  {
    "name": "Melatonin Sleep Gummies",
    "brand": "Glowmint",
    "category": "Wellness",
    "price": 549,
    "mrp": 699,
    "stock": 28,
    "image": "/shopnest-products/beauty/melatonin-sleep-gummies.svg",
    "description": "Melatonin Sleep Gummies by Glowmint supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "20 bags pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [],
    "variants": [],
    "rating": 4.2,
    "numReviews": 140
  },
  {
    "name": "Digestive Enzyme Capsules",
    "brand": "VitaNest",
    "category": "Wellness",
    "price": 549,
    "mrp": 699,
    "stock": 83,
    "image": "/shopnest-products/beauty/digestive-enzyme-capsules.svg",
    "description": "Digestive Enzyme Capsules by VitaNest supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "30 capsules pack",
      "Deep, long-lasting nourishment",
      "Rich yet non-sticky texture",
      "Free from parabens and mineral oil"
    ],
    "howToUse": "Scoop a small amount with clean fingers. Warm between palms and massage in with upward strokes.",
    "ingredients": "Aqua, Shea Butter, Ceramide NP, Glycerin, Cocoa Seed Butter, Vitamin E.",
    "tags": [],
    "variants": [],
    "rating": 4.9,
    "numReviews": 795
  },
  {
    "name": "Ultrasonic Aroma Diffuser",
    "brand": "Glowmint",
    "category": "Wellness",
    "price": 1499,
    "mrp": 1999,
    "stock": 63,
    "image": "/shopnest-products/beauty/ultrasonic-aroma-diffuser.svg",
    "description": "Ultrasonic Aroma Diffuser by Glowmint supports your everyday wellness with quality-tested ingredients. Always follow the recommended dose on the label.",
    "highlights": [
      "6 x 10 ml pack",
      "Made with whole-leaf ingredients",
      "No added sugar or preservatives",
      "Rich in natural antioxidants"
    ],
    "howToUse": "Steep one bag in hot water for 3 minutes, or take as directed on the pack.",
    "ingredients": "Green Tea, Tulsi, Ginger, Lemongrass, Natural Flavours.",
    "tags": [
      "Trending"
    ],
    "variants": [],
    "rating": 4.9,
    "numReviews": 735
  }
];

module.exports = products;

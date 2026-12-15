const img = (key) => `https://picsum.photos/seed/${key}/600/600`;

module.exports = [
  { name: 'Nova X5 Smartphone', brand: 'Nova', category: 'Mobiles', price: 18999, stock: 40, image: img('novax5'), description: '6.5" AMOLED display, 128GB storage, 5000mAh battery, 50MP camera.' },
  { name: 'Pixelon 8 Pro', brand: 'Pixelon', category: 'Mobiles', price: 54999, stock: 15, image: img('pixelon8'), description: 'Flagship phone with 256GB storage, 120Hz display and triple camera.' },
  { name: 'AeroBook 14 Laptop', brand: 'Aero', category: 'Laptops', price: 62999, stock: 10, image: img('aerobook'), description: '14" thin and light laptop, 16GB RAM, 512GB SSD, 12h battery.' },
  { name: 'Corewise 15 Laptop', brand: 'Corewise', category: 'Laptops', price: 45999, stock: 12, image: img('corewise'), description: '15.6" FHD laptop, 8GB RAM, 512GB SSD, ideal for students.' },
  { name: 'Shutter Z50 Mirrorless Camera', brand: 'Shutter', category: 'Cameras', price: 72999, stock: 5, image: img('shutterz50'), description: '24MP mirrorless camera with 4K video and 18-55mm kit lens.' },
  { name: 'GoWild ActionCam 4K', brand: 'GoWild', category: 'Cameras', price: 14999, stock: 1, image: img('actioncam'), description: 'Waterproof 4K action camera with image stabilisation. Limited stock!' },
  { name: 'Clean Code Basics', brand: 'TechPress', category: 'Books', price: 499, stock: 100, image: img('cleancode'), description: 'A beginner-friendly guide to writing readable code.' },
  { name: 'The Art of System Design', brand: 'TechPress', category: 'Books', price: 799, stock: 2, image: img('sysdesign'), description: 'Learn to design scalable systems step by step. Limited stock!' },
  { name: 'Pulse Smartwatch 2', brand: 'Pulse', category: 'Watches', price: 4999, stock: 30, image: img('pulse2'), description: 'Heart rate, SpO2, sleep tracking and 7-day battery.' },
  { name: 'Classic Steel Analog Watch', brand: 'Timecraft', category: 'Watches', price: 2999, stock: 20, image: img('steelwatch'), description: 'Stainless steel analog watch, water resistant 50m.' },
  { name: 'Cotton Crew T-Shirt', brand: 'UrbanWeave', category: 'Apparel', price: 499, stock: 150, image: img('tshirt'), description: '100% cotton, regular fit, unisex.' },
  { name: 'Slim Fit Denim Jacket', brand: 'UrbanWeave', category: 'Apparel', price: 1999, stock: 25, image: img('denim'), description: 'Classic blue denim jacket, slim fit.' },
  { name: 'Hooded Sweatshirt', brand: 'UrbanWeave', category: 'Apparel', price: 1299, stock: 40, image: img('hoodie'), description: 'Warm fleece hoodie with front pocket.' },
  { name: 'StrideRun Running Shoes', brand: 'Stride', category: 'Shoes', price: 2999, stock: 35, image: img('striderun'), description: 'Lightweight cushioned shoes for daily running.' },
  { name: 'Leather Formal Shoes', brand: 'Oxford & Co', category: 'Shoes', price: 3499, stock: 18, image: img('formal'), description: 'Genuine leather formal shoes for office wear.' },
  { name: 'Stride Limited Edition Sneakers', brand: 'Stride', category: 'Shoes', price: 8999, stock: 1, image: img('sneakers'), description: 'Only one pair left! Used for the stock race test.' },
];

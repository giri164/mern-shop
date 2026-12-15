const photos = {
  "Nova X5 Smartphone": "nova-x5-smartphone.webp",
  "Pixelon 8 Pro": "pixelon-8-pro.webp",
  "AeroBook 14 Laptop": "aerobook-14-laptop.webp",
  "Corewise 15 Laptop": "corewise-15-laptop.webp",
  "Shutter Z50 Mirrorless Camera": "shutter-z50-mirrorless-camera.webp",
  "GoWild ActionCam 4K": "gowild-actioncam-4k.webp",
  "Clean Code Basics": "clean-code-basics.webp",
  "The Art of System Design": "the-art-of-system-design.webp",
  "Pulse Smartwatch 2": "pulse-smartwatch-2.webp",
  "Classic Steel Analog Watch": "classic-steel-analog-watch.webp",
  "Cotton Crew T-Shirt": "cotton-crew-t-shirt.webp",
  "Slim Fit Denim Jacket": "slim-fit-denim-jacket.webp",
  "Hooded Sweatshirt": "hooded-sweatshirt.webp",
  "StrideRun Running Shoes": "striderun-running-shoes.webp",
  "Leather Formal Shoes": "leather-formal-shoes.webp",
  "Stride Limited Edition Sneakers": "stride-limited-edition-sneakers.webp"
}
export function productPhoto(product) {
  const url = product.image || product.images?.[0] || ''
  const file = photos[product.name?.trim()]
  if (!file || (url && !/^(?:https?:)?\/\/(?:www\.)?picsum\.photos(?:\/|$)/i.test(url))) return url
  return import.meta.env.BASE_URL + 'shopnest-products/' + file
}

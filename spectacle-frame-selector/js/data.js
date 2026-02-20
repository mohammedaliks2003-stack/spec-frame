/* ══════════════════════════════════════════════
   DATA.JS — Frame Dataset
   ══════════════════════════════════════════════ */

/**
 * Each frame object contains:
 * - id: unique identifier
 * - name: display name
 * - brand: manufacturer brand
 * - shape: frame shape (round, square, rectangle, aviator, cat-eye, wayfarer, oval, rimless)
 * - faceShape: array of recommended face shapes
 * - price: price in ₹
 * - material: frame material
 * - gender: men | women | unisex
 * - color: primary color
 * - image: path to product image
 * - rating: 1–5 star rating
 * - description: short product description
 */

const frames = [
  {
    id: 1,
    name: "Classic Noir",
    brand: "Oakley",
    shape: "rectangle",
    faceShape: ["round", "oval"],
    price: 2499,
    material: "acetate",
    gender: "unisex",
    color: "Black",
    image: "",
    rating: 4.5,
    description: "Timeless rectangular silhouette in premium acetate. Lightweight yet durable, perfect for daily wear."
  },
  {
    id: 2,
    name: "Aurora Round",
    brand: "Ray-Ban",
    shape: "round",
    faceShape: ["square", "diamond", "heart"],
    price: 3299,
    material: "metal",
    gender: "unisex",
    color: "Gold",
    image: "",
    rating: 4.8,
    description: "Iconic round frames with gold-plated metal. Adjustable nose pads for all-day comfort."
  },
  {
    id: 3,
    name: "Velocity Sport",
    brand: "Nike",
    shape: "rectangle",
    faceShape: ["oval", "round"],
    price: 1899,
    material: "tr90",
    gender: "men",
    color: "Matte Black",
    image: "",
    rating: 4.3,
    description: "Ultra-flexible TR-90 sport frames designed for active lifestyles. Sweat-resistant grip."
  },
  {
    id: 4,
    name: "Rosé Cat-Eye",
    brand: "Vogue",
    shape: "cat-eye",
    faceShape: ["round", "oval", "diamond"],
    price: 2899,
    material: "acetate",
    gender: "women",
    color: "Rose Gold",
    image: "",
    rating: 4.7,
    description: "Elegant cat-eye silhouette in blush acetate with rose gold accents. Statement elegance."
  },
  {
    id: 5,
    name: "Titan Pro",
    brand: "Silhouette",
    shape: "rimless",
    faceShape: ["square", "heart", "oval"],
    price: 5999,
    material: "titanium",
    gender: "unisex",
    color: "Silver",
    image: "",
    rating: 4.9,
    description: "Featherweight rimless titanium frames. Nearly invisible design with superior strength."
  },
  {
    id: 6,
    name: "Woody Vintage",
    brand: "Shady Rays",
    shape: "wayfarer",
    faceShape: ["oval", "heart", "diamond"],
    price: 3499,
    material: "wood",
    gender: "unisex",
    color: "Walnut",
    image: "",
    rating: 4.4,
    description: "Handcrafted walnut wood wayfarer with spring hinges. Each pair has unique grain patterns."
  },
  {
    id: 7,
    name: "Sky Aviator",
    brand: "Ray-Ban",
    shape: "aviator",
    faceShape: ["oval", "square", "heart"],
    price: 4199,
    material: "metal",
    gender: "men",
    color: "Gunmetal",
    image: "",
    rating: 4.6,
    description: "Classic teardrop aviator in brushed gunmetal. Double bridge design with comfort temples."
  },
  {
    id: 8,
    name: "Petal Oval",
    brand: "Miu Miu",
    shape: "oval",
    faceShape: ["square", "diamond", "heart"],
    price: 6499,
    material: "acetate",
    gender: "women",
    color: "Tortoise",
    image: "",
    rating: 4.8,
    description: "Luxurious oval frames in hand-polished tortoise acetate. Italian craftsmanship at its finest."
  },
  {
    id: 9,
    name: "Edge Square",
    brand: "Oakley",
    shape: "square",
    faceShape: ["round", "oval"],
    price: 2199,
    material: "tr90",
    gender: "men",
    color: "Navy Blue",
    image: "",
    rating: 4.2,
    description: "Bold square frames in flexible TR-90. Rubberized temples for secure fit during action."
  },
  {
    id: 10,
    name: "Crystal Clear",
    brand: "Warby Parker",
    shape: "round",
    faceShape: ["square", "diamond", "heart"],
    price: 1599,
    material: "acetate",
    gender: "unisex",
    color: "Crystal",
    image: "",
    rating: 4.5,
    description: "Transparent round frames in crystal-clear acetate. Modern minimalism meets retro charm."
  },
  {
    id: 11,
    name: "Luxe Butterfly",
    brand: "Dolce & Gabbana",
    shape: "cat-eye",
    faceShape: ["round", "oval", "square"],
    price: 7999,
    material: "acetate",
    gender: "women",
    color: "Burgundy",
    image: "",
    rating: 4.9,
    description: "Dramatic oversized butterfly cat-eye in deep burgundy. Gold logo detailing on temples."
  },
  {
    id: 12,
    name: "Urban Wayfarer",
    brand: "Ray-Ban",
    shape: "wayfarer",
    faceShape: ["oval", "round", "heart"],
    price: 3799,
    material: "acetate",
    gender: "unisex",
    color: "Havana",
    image: "",
    rating: 4.7,
    description: "The original wayfarer reimagined. Havana pattern with bio-based acetate construction."
  },
  {
    id: 13,
    name: "Flex Titanium",
    brand: "Lindberg",
    shape: "rectangle",
    faceShape: ["round", "oval", "diamond"],
    price: 8499,
    material: "titanium",
    gender: "unisex",
    color: "Charcoal",
    image: "",
    rating: 5.0,
    description: "Ultra-premium Danish titanium frames. Screwless design, weighs only 1.9 grams."
  },
  {
    id: 14,
    name: "Bamboo Natural",
    brand: "Proof",
    shape: "wayfarer",
    faceShape: ["oval", "square", "heart"],
    price: 2799,
    material: "wood",
    gender: "unisex",
    color: "Natural Bamboo",
    image: "",
    rating: 4.3,
    description: "Eco-friendly bamboo frames with stainless steel spring hinges. Sustainable style."
  },
  {
    id: 15,
    name: "Metro Round",
    brand: "Persol",
    shape: "round",
    faceShape: ["square", "diamond"],
    price: 4599,
    material: "acetate",
    gender: "men",
    color: "Forest Green",
    image: "",
    rating: 4.6,
    description: "Heritage Italian round frames in forest green. Iconic silver arrow hinge detail."
  },
  {
    id: 16,
    name: "Aero Rimless",
    brand: "Silhouette",
    shape: "rimless",
    faceShape: ["square", "round", "oval", "heart"],
    price: 4999,
    material: "titanium",
    gender: "women",
    color: "Rose",
    image: "",
    rating: 4.7,
    description: "Elegant rimless design with rosy titanium temples. Virtually weightless sophistication."
  }
];

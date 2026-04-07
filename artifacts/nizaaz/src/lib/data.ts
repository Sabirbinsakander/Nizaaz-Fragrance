import { Product } from "./cart-context";

export const products: Product[] = [
  // Attars
  {
    id: "attar-1",
    name: "Rose Oud",
    description: "Pure Damask rose intertwined with aged, smoky oud. A classic Middle Eastern profile that develops beautifully on the skin.",
    category: "attar",
    price: 180,
    image: "/images/products/attar-1.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Damask Rose", "Aged Oud", "Sandalwood", "Amber"]
  },
  {
    id: "attar-2",
    name: "Amber Musk",
    description: "Warm amber resin melting into a clean, enveloping white musk. Deeply comforting and intimate.",
    category: "attar",
    price: 220,
    image: "/images/products/attar-2.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Amber Resin", "White Musk", "Vanilla", "Patchouli"]
  },
  {
    id: "attar-3",
    name: "Jasmine Saffron",
    description: "Night-blooming jasmine illuminated by the golden spice of premium saffron.",
    category: "attar",
    price: 260,
    image: "/images/products/attar-3.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Night-Blooming Jasmine", "Saffron", "Cedarwood"]
  },
  {
    id: "attar-4",
    name: "Sandalwood Reserve",
    description: "Mysore sandalwood aged for 12 years. Creamy, woody, and meditative.",
    category: "attar",
    price: 320,
    image: "/images/products/attar-4.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Aged Mysore Sandalwood", "Cardamom", "Musk"]
  },
  {
    id: "attar-5",
    name: "Black Oud",
    description: "Dark, primal, and unapologetic. Smoked oud from Assam, India.",
    category: "attar",
    price: 380,
    image: "/images/products/attar-1.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Assam Oud", "Leather", "Incense", "Black Pepper"]
  },
  {
    id: "attar-6",
    name: "Kesar Attar",
    description: "Pure saffron distillate. The most precious spice in the world, captured in oil.",
    category: "attar",
    price: 450,
    image: "/images/products/attar-2.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Kashmiri Saffron", "Rose Water", "Sandalwood Base"]
  },
  {
    id: "attar-7",
    name: "Bakhoor Blend",
    description: "Inspired by traditional bakhoor burning. Smoky, woody, and rich with history.",
    category: "attar",
    price: 190,
    image: "/images/products/attar-3.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["Oud Wood", "Frankincense", "Myrrh", "Rose"]
  },
  {
    id: "attar-8",
    name: "Silver Musk",
    description: "A sheer, crystal-clean white musk. Ethereal and elegant.",
    category: "attar",
    price: 140,
    image: "/images/products/attar-4.png",
    sizes: ["3ml", "6ml", "12ml"],
    notes: ["White Musk", "Bergamot", "Lily of the Valley"]
  },

  // Perfumes
  {
    id: "perfume-1",
    name: "Nizaaz Noir",
    description: "A dark oriental masterpiece. Bright bergamot descends into a heart of oud and rests on warm amber.",
    category: "perfume",
    price: 340,
    image: "/images/products/perfume-1.png",
    sizes: ["50ml", "100ml"],
    notes: ["Bergamot", "Oud", "Amber", "Labdanum"]
  },
  {
    id: "perfume-2",
    name: "Saffron Dreams",
    description: "A golden aura of saffron and rose floating over a creamy sandalwood base.",
    category: "perfume",
    price: 280,
    image: "/images/products/perfume-2.png",
    sizes: ["50ml", "100ml"],
    notes: ["Saffron", "Turkish Rose", "Sandalwood", "Vanilla"]
  },
  {
    id: "perfume-3",
    name: "Oud Royale",
    description: "A majestic interpretation of oud. Premium oud accord balanced with dry cedar and spices.",
    category: "perfume",
    price: 420,
    image: "/images/products/perfume-3.png",
    sizes: ["50ml", "100ml"],
    notes: ["Oud Accord", "Cedarwood", "Nutmeg", "Patchouli"]
  },
  {
    id: "perfume-4",
    name: "Arabian Nights",
    description: "A hypnotic blend of burning incense, sweet myrrh, and rich vanilla.",
    category: "perfume",
    price: 310,
    image: "/images/products/perfume-4.png",
    sizes: ["50ml", "100ml"],
    notes: ["Incense", "Myrrh", "Vanilla", "Benzoin"]
  },
  {
    id: "perfume-5",
    name: "Desert Rose",
    description: "A blooming Damask rose surrounded by dry desert woods and warm spices.",
    category: "perfume",
    price: 265,
    image: "/images/products/perfume-1.png",
    sizes: ["50ml", "100ml"],
    notes: ["Damask Rose", "Guaiac Wood", "Clove", "Musk"]
  },
  {
    id: "perfume-6",
    name: "Midnight Musk",
    description: "A sophisticated skin musk veiled in powdery iris and smooth cedarwood.",
    category: "perfume",
    price: 295,
    image: "/images/products/perfume-2.png",
    sizes: ["50ml", "100ml"],
    notes: ["Skin Musk", "Iris Pallida", "Cedarwood", "Ambrette"]
  },
  {
    id: "perfume-7",
    name: "Golden Amber",
    description: "Liquid gold. Warm, glowing amber sweetened with tonka bean and vanilla absolute.",
    category: "perfume",
    price: 255,
    image: "/images/products/perfume-3.png",
    sizes: ["50ml", "100ml"],
    notes: ["Amber", "Tonka Bean", "Vanilla Absolute", "Coriander"]
  },
  {
    id: "perfume-8",
    name: "Vetiver Gris",
    description: "Smoky vetiver roots washed in grey amber and a touch of sea salt. Earthy and atmospheric.",
    category: "perfume",
    price: 345,
    image: "/images/products/perfume-4.png",
    sizes: ["50ml", "100ml"],
    notes: ["Haitian Vetiver", "Grey Amber", "Sea Salt", "Grapefruit"]
  }
];

export const getProductsByCategory = (category: "attar" | "perfume") => {
  return products.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
  return products.find(p => p.id === id);
};

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for any frontend origin (Vercel, Localhost, etc.)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Catalog Data
const CATEGORIES = {
  DAIRY: "Dairy & Alternatives",
  PRODUCE: "Fresh Produce",
  BAKERY: "Bakery & Bread",
  BEVERAGES: "Beverages",
  SNACKS: "Snacks & Sweets",
  PANTRY: "Pantry & Staples",
  MEAT: "Meat & Seafood",
  HOUSEHOLD: "Household & Cleaning",
  FROZEN: "Frozen Foods"
};

const CATALOG_PRODUCTS = [
  { id: "p1", name: "Whole Milk", category: CATEGORIES.DAIRY, price: 3.99, unit: "gal", organic: false, substitutes: ["Almond Milk", "Oat Milk", "Soy Milk"] },
  { id: "p2", name: "Almond Milk (Unsweetened)", category: CATEGORIES.DAIRY, price: 4.49, unit: "carton", organic: true, substitutes: ["Oat Milk", "Whole Milk"] },
  { id: "p3", name: "Greek Yogurt (Vanilla)", category: CATEGORIES.DAIRY, price: 5.29, unit: "tub", organic: true, substitutes: ["Coconut Yogurt", "Cottage Cheese"] },
  { id: "p4", name: "Cheddar Cheese Block", category: CATEGORIES.DAIRY, price: 4.19, unit: "pack", organic: false, substitutes: ["Vegan Cheese", "Swiss Cheese"] },
  { id: "p5", name: "Salted Butter", category: CATEGORIES.DAIRY, price: 3.79, unit: "pack", organic: false, substitutes: ["Olive Oil Butter", "Ghee"] },
  { id: "p6", name: "Organic Honeycrisp Apples", category: CATEGORIES.PRODUCE, price: 4.99, unit: "bag", organic: true, seasonal: "Fall", substitutes: ["Fuji Apples", "Organic Pears"] },
  { id: "p7", name: "Bananas", category: CATEGORIES.PRODUCE, price: 1.49, unit: "bunch", organic: false, substitutes: ["Plantains", "Apples"] },
  { id: "p8", name: "Fresh Strawberries", category: CATEGORIES.PRODUCE, price: 3.99, unit: "pack", organic: true, seasonal: "Summer", onSale: true, substitutes: ["Blueberries", "Raspberries"] },
  { id: "p9", name: "Avocados", category: CATEGORIES.PRODUCE, price: 3.49, unit: "mesh bag", organic: true, substitutes: ["Guacamole", "Hummus"] },
  { id: "p10", name: "Baby Spinach", category: CATEGORIES.PRODUCE, price: 2.99, unit: "tub", organic: true, substitutes: ["Kale", "Arugula"] },
  { id: "p11", name: "Sweet Tomatoes", category: CATEGORIES.PRODUCE, price: 2.79, unit: "pack", organic: false, seasonal: "Summer", substitutes: ["Cherry Tomatoes"] },
  { id: "p12", name: "Whole Wheat Bread", category: CATEGORIES.BAKERY, price: 3.29, unit: "loaf", organic: false, substitutes: ["Multigrain Bread", "Gluten-Free Bread"] },
  { id: "p13", name: "Artisan Sourdough", category: CATEGORIES.BAKERY, price: 4.99, unit: "loaf", organic: true, substitutes: ["French Baguette"] },
  { id: "p14", name: "Butter Croissants", category: CATEGORIES.BAKERY, price: 3.89, unit: "4-pack", organic: false, substitutes: ["Brioche Buns"] },
  { id: "p15", name: "Natural Spring Water", category: CATEGORIES.BEVERAGES, price: 4.99, unit: "24-pack", organic: false, substitutes: ["Sparkling Water"] },
  { id: "p16", name: "Cold Brew Coffee", category: CATEGORIES.BEVERAGES, price: 5.49, unit: "bottle", organic: true, substitutes: ["Matcha Tea", "Iced Black Tea"] },
  { id: "p17", name: "100% Orange Juice", category: CATEGORIES.BEVERAGES, price: 3.79, unit: "bottle", organic: false, substitutes: ["Grapefruit Juice", "Apple Juice"] },
  { id: "p18", name: "Extra Virgin Olive Oil", category: CATEGORIES.PANTRY, price: 8.99, unit: "bottle", organic: true, substitutes: ["Avocado Oil", "Coconut Oil"] },
  { id: "p19", name: "Organic Brown Rice", category: CATEGORIES.PANTRY, price: 2.99, unit: "bag", organic: true, substitutes: ["Quinoa", "Jasmine Rice"] },
  { id: "p20", name: "Penne Pasta", category: CATEGORIES.PANTRY, price: 1.89, unit: "box", organic: false, substitutes: ["Chickpea Pasta", "Whole Wheat Pasta"] },
  { id: "p21", name: "Tomato Basil Pasta Sauce", category: CATEGORIES.PANTRY, price: 3.49, unit: "jar", organic: true, substitutes: ["Marinara Sauce"] },
  { id: "p22", name: "Dark Chocolate 70%", category: CATEGORIES.SNACKS, price: 2.99, unit: "bar", organic: true, onSale: true, substitutes: ["Milk Chocolate", "Dried Fruit"] },
  { id: "p23", name: "Roasted Almonds", category: CATEGORIES.SNACKS, price: 6.49, unit: "bag", organic: true, substitutes: ["Cashews", "Mixed Nuts"] },
  { id: "p24", name: "Organic Tortilla Chips", category: CATEGORIES.SNACKS, price: 3.29, unit: "bag", organic: true, substitutes: ["Pita Chips", "Potato Chips"] },
  { id: "p25", name: "Organic Chicken Breast", category: CATEGORIES.MEAT, price: 9.99, unit: "pack", organic: true, substitutes: ["Tofu", "Turkey Breast"] },
  { id: "p26", name: "Wild Atlantic Salmon", category: CATEGORIES.MEAT, price: 12.99, unit: "fillet", organic: true, seasonal: "Spring", substitutes: ["Cod Fillet", "Trout"] },
  { id: "p27", name: "Eco Paper Towels", category: CATEGORIES.HOUSEHOLD, price: 6.99, unit: "6-pack", organic: false, substitutes: ["Microfiber Cloths"] },
  { id: "p28", name: "Natural Dish Soap", category: CATEGORIES.HOUSEHOLD, price: 3.49, unit: "bottle", organic: true, substitutes: ["All-Purpose Cleaner"] }
];

// Helper: NLP Rule Engine
const NUMBER_WORDS = {
  "one": 1, "a": 1, "an": 1, "two": 2, "three": 3, "four": 4, "five": 5,
  "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10, "dozen": 12,
  "un": 1, "une": 1, "deux": 2, "trois": 3, "quatre": 4, "cinq": 5,
  "uno": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5,
  "ein": 1, "zwei": 2, "drei": 3, "vier": 4, "f\u00fcnf": 5,
  "ek": 1, "do": 2, "teen": 3
};

const UNITS = ["bottle", "bottles", "bag", "bags", "pack", "packs", "box", "boxes", "carton", "cartons", "gal", "gallon", "kg", "lb", "lbs", "bunch", "bunches", "tub", "tubs", "jar", "jars", "loaf", "loaves"];

function autoCategorizeItem(name) {
  const n = (name || "").toLowerCase();
  if (/milk|cheese|yogurt|butter|cream|dairy|leche|lait|k\u00e4se/i.test(n)) return CATEGORIES.DAIRY;
  if (/apple|banana|strawberry|berry|spinach|avocado|tomato|fruit|vegetable|produce|manzana|pomme|apfel/i.test(n)) return CATEGORIES.PRODUCE;
  if (/bread|croissant|baguette|sourdough|bakery|pan|brot|pain/i.test(n)) return CATEGORIES.BAKERY;
  if (/water|juice|coffee|tea|soda|drink|beverage|boisson|wasser|caf\u00e9/i.test(n)) return CATEGORIES.BEVERAGES;
  if (/chip|nut|almond|chocolate|candy|snack|cookie/i.test(n)) return CATEGORIES.SNACKS;
  if (/oil|rice|pasta|sauce|sugar|flour|salt|pepper|honey|pantry/i.test(n)) return CATEGORIES.PANTRY;
  if (/chicken|beef|salmon|fish|turkey|steak|pork|meat|seafood/i.test(n)) return CATEGORIES.MEAT;
  if (/soap|towel|paper|cleaner|detergent|household/i.test(n)) return CATEGORIES.HOUSEHOLD;
  return CATEGORIES.PANTRY;
}

function estimateDefaultPrice(category) {
  switch (category) {
    case CATEGORIES.MEAT: return 9.99;
    case CATEGORIES.HOUSEHOLD: return 5.99;
    case CATEGORIES.DAIRY: return 4.29;
    case CATEGORIES.BEVERAGES: return 3.99;
    case CATEGORIES.PRODUCE: return 3.49;
    case CATEGORIES.SNACKS: return 3.29;
    default: return 2.99;
  }
}

function findBestCatalogMatch(query) {
  if (!query) return null;
  const q = query.toLowerCase();
  for (const prod of CATALOG_PRODUCTS) {
    const prodName = prod.name.toLowerCase();
    if (prodName === q || prodName.includes(q) || q.includes(prodName)) {
      return prod;
    }
  }
  return null;
}

function parseVoiceCommand(text, currentLang = "en-US") {
  if (!text || typeof text !== "string") {
    return { intent: "UNKNOWN", confidence: 0, text: "" };
  }

  const rawText = text.trim();
  const lowerText = rawText.toLowerCase();

  let maxPrice = null;
  const priceRegex = /(?:under|less than|below|baixo de|menos de|sous|unter|costing under|\$)\s*(\d+(?:\.\d+)?)\s*(?:dollars|\$|\u20ac)?/i;
  const priceMatch = lowerText.match(priceRegex);
  if (priceMatch && priceMatch[1]) {
    maxPrice = parseFloat(priceMatch[1]);
  }

  const isOrganicRequested = lowerText.includes("organic") || lowerText.includes("biologique") || lowerText.includes("org\u00e1nico");

  if (/clear (all|completed|list)|delete all|empty list|limpiar lista|effacer la liste/i.test(lowerText)) {
    return {
      intent: "CLEAR",
      target: lowerText.includes("completed") ? "COMPLETED" : "ALL",
      rawText
    };
  }

  if (/substitute|alternative|replace|sustituto|remplacer|ersatz/i.test(lowerText)) {
    const itemMatch = lowerText.replace(/.*(?:substitute|alternative|replace|sustituto|remplacer|for|por|pour)\s+/i, "").trim();
    return {
      intent: "SUBSTITUTE",
      itemName: itemMatch || "milk",
      rawText
    };
  }

  const removeRegex = /(?:remove|delete|drop|eliminate|quitar|eliminar|supprimer|entfernen|\u0939\u0924\u093e\u090f\u0902)\s+(?:from my list\s+)?(.+)/i;
  if (removeRegex.test(lowerText)) {
    const match = lowerText.match(removeRegex);
    let targetItem = match ? match[1].replace(/from my list|from list|de mi lista|de la liste/gi, "").trim() : "";
    return {
      intent: "REMOVE",
      itemName: targetItem,
      rawText
    };
  }

  const searchRegex = /(?:find|search|show|look for|buscar|chercher|suchen|\u0916\u094b\u091c\u0947\u0902)\s+(.+)/i;
  if (searchRegex.test(lowerText) && !lowerText.startsWith("add") && !lowerText.startsWith("buy")) {
    const match = lowerText.match(searchRegex);
    let query = match ? match[1].trim() : "";
    return {
      intent: "SEARCH",
      query,
      maxPrice,
      isOrganic: isOrganicRequested,
      rawText
    };
  }

  let quantity = 1;
  let unit = "pcs";
  let cleanText = lowerText
    .replace(/(?:add|i need|i want to buy|buy|put|please add|a\u00f1adir|necesito|comprar|ajouter|achete|f\u00fcge|ich brauche|\u091c\u094b\u0921\u093c\u0947\u0902)\s+/gi, "")
    .replace(/(?:to my list|to list|on my list|in my cart|a mi lista|\u00e0 ma liste)/gi, "")
    .trim();

  const qtyDigitMatch = cleanText.match(/^(\d+)\s*(.*)/);
  if (qtyDigitMatch) {
    quantity = parseInt(qtyDigitMatch[1], 10);
    cleanText = qtyDigitMatch[2].trim();
  } else {
    const words = cleanText.split(" ");
    if (words.length > 0 && NUMBER_WORDS[words[0]]) {
      quantity = NUMBER_WORDS[words[0]];
      cleanText = words.slice(1).join(" ").trim();
    }
  }

  const unitMatch = cleanText.match(new RegExp(`^(?:of\\s+)?(${UNITS.join("|")})\\s+(?:of\\s+)?(.+)`, "i"));
  if (unitMatch) {
    unit = unitMatch[1];
    cleanText = unitMatch[2].trim();
  }

  cleanText = cleanText.replace(/under \$?\d+(?:\.\d+)?(?: dollars)?/gi, "").trim();

  const matchedProduct = findBestCatalogMatch(cleanText);
  const category = matchedProduct ? matchedProduct.category : autoCategorizeItem(cleanText);
  const price = matchedProduct ? matchedProduct.price : (maxPrice || estimateDefaultPrice(category));
  const finalName = matchedProduct ? matchedProduct.name : (cleanText ? cleanText.charAt(0).toUpperCase() + cleanText.slice(1) : "Item");

  return {
    intent: "ADD",
    item: {
      id: "item_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
      name: finalName,
      quantity,
      unit,
      category,
      price,
      maxPrice,
      organic: isOrganicRequested || (matchedProduct ? matchedProduct.organic : false),
      completed: false,
      addedAt: new Date().toISOString()
    },
    rawText
  };
}

// In-Memory Cart Store (for multi-client session or demo persistence)
let savedCart = [];

// ================= API Endpoints =================

// 1. Health Check Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Unthinkable Voice Assistant Backend",
    version: "1.0.0",
    author: "Payal",
    timestamp: new Date().toISOString()
  });
});

// 2. NLP Parse Command Endpoint
app.post("/api/nlp/parse", (req, res) => {
  const { text, lang = "en-US" } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required for NLP parsing" });
  }

  const result = parseVoiceCommand(text, lang);
  res.json(result);
});

// 3. Catalog Products & Categories Endpoint
app.get("/api/catalog", (req, res) => {
  const { search, category, maxPrice, organic } = req.query;
  let products = [...CATALOG_PRODUCTS];

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (category && category !== "All") {
    products = products.filter(p => p.category === category);
  }
  if (maxPrice) {
    const priceLimit = parseFloat(maxPrice);
    if (!isNaN(priceLimit)) {
      products = products.filter(p => p.price <= priceLimit);
    }
  }
  if (organic === "true") {
    products = products.filter(p => p.organic === true);
  }

  res.json({
    categories: Object.values(CATEGORIES),
    count: products.length,
    products
  });
});

// 4. Recommendations & Substitutes Endpoint
app.get("/api/recommendations", (req, res) => {
  const lowStock = [
    { id: "rec_1", name: "Whole Milk", category: CATEGORIES.DAIRY, reason: "Frequently bought every 4 days", price: 3.99 },
    { id: "rec_2", name: "Whole Wheat Bread", category: CATEGORIES.BAKERY, reason: "Predicted low stock", price: 3.29 },
    { id: "rec_3", name: "Bananas", category: CATEGORIES.PRODUCE, reason: "Weekly staple", price: 1.49 }
  ];

  const seasonalDeals = CATALOG_PRODUCTS
    .filter(p => p.onSale || p.seasonal)
    .map(p => ({
      ...p,
      discount: p.onSale ? "20% OFF" : "Seasonal Peak",
      dealPrice: (p.price * 0.8).toFixed(2)
    }));

  res.json({
    lowStock,
    seasonalDeals
  });
});

app.post("/api/recommendations/substitute", (req, res) => {
  const { itemName } = req.body;
  if (!itemName) {
    return res.status(400).json({ error: "itemName is required" });
  }

  const matched = findBestCatalogMatch(itemName);
  const substitutes = matched && matched.substitutes ? matched.substitutes : ["Almond Milk", "Oat Milk", "Organic Tofu", "Greek Yogurt"];

  res.json({
    target: itemName,
    substitutes
  });
});

// 5. Cart Sync Endpoints
app.get("/api/cart", (req, res) => {
  res.json({ items: savedCart });
});

app.post("/api/cart", (req, res) => {
  const { items } = req.body;
  if (Array.isArray(items)) {
    savedCart = items;
  }
  res.json({ success: true, count: savedCart.length });
});

app.listen(PORT, () => {
  console.log(`Unthinkable Voice Assistant Backend running on port ${PORT}`);
});

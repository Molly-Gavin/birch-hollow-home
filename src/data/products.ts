// "import type" brings in only the type, not real code.
// This project's settings require "import type" for types.
import type { Product } from "../types";

// Product[] means "a list of Products".
// If any item is missing a field or has the wrong kind of value, VS Code underlines it in red.
export const products: Product[] = [
  {
    id: "maple-ridge-throw",
    name: "Maple Ridge Wool Throw",
    description: "A heavy wool throw in deep red plaid, sized for the couch.",
    priceInCents: 8900,
    category: "Blankets",
    inStock: true,
  },
  {
    id: "lakeside-fleece-blanket",
    name: "Lakeside Fleece Blanket",
    description: "Soft, light fleece in lake blue. Machine washable.",
    priceInCents: 4500,
    category: "Blankets",
    inStock: true,
  },
  {
    id: "stoneware-mug",
    name: "Stoneware Mug",
    description: "A hand glazed 14 ounce mug that keeps coffee warm longer.",
    priceInCents: 2400,
    category: "Kitchen",
    inStock: true,
  },
  {
    id: "maple-cutting-board",
    name: "Maple Cutting Board",
    description: "Solid maple board with a juice groove around the edge.",
    priceInCents: 5200,
    category: "Kitchen",
    inStock: false, // sold out, so we can test how the site handles it later
  },
  {
    id: "balsam-fir-candle",
    name: "Balsam Fir Candle",
    description: "Soy candle that smells like a walk in the woods. Burns about 40 hours.",
    priceInCents: 2200,
    category: "Candles",
    inStock: true,
  },
  {
    id: "sugarhouse-candle",
    name: "Sugarhouse Candle",
    description: "Warm maple and vanilla scent in a reusable glass jar.",
    priceInCents: 2200,
    category: "Candles",
    inStock: true,
  },
];
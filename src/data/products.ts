import type { Product } from "../types";

// Importing a photo gives back its file location as text.
// Vite also checks the file exists, so a typo in a name shows an error right away.
import mapleRidgeThrowImage from "../assets/products/maple-ridge-throw.jpg";
import lakesideFleeceBlanketImage from "../assets/products/blue-lakeside-blanket.jpg";
import stonewareMugImage from "../assets/products/stoneware-mug.jpg";
import mapleCuttingBoardImage from "../assets/products/maple-cutting-board.jpg";
import balsamFirCandleImage from "../assets/products/balsam-fir-candle.jpg";
import sugarhouseCandleImage from "../assets/products/sugarhouse-candle.jpg";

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
    image: mapleRidgeThrowImage,
    imageAlt: "Red plaid wool blanket",
  },
  {
    id: "lakeside-fleece-blanket",
    name: "Lakeside Fleece Blanket",
    description: "Soft, light fleece in lake blue. Machine washable.",
    priceInCents: 4500,
    category: "Blankets",
    inStock: true,
    image: lakesideFleeceBlanketImage,
    imageAlt: "Folded blue fleece blanket",
  },
  {
    id: "stoneware-mug",
    name: "Stoneware Mug",
    description: "A hand glazed 14 ounce mug that keeps coffee warm longer.",
    priceInCents: 2400,
    category: "Kitchen",
    inStock: true,
    image: stonewareMugImage,
    imageAlt: "Ceramic mug of coffee",
  },
  {
    id: "maple-cutting-board",
    name: "Maple Cutting Board",
    description: "Solid maple board with a juice groove around the edge.",
    priceInCents: 5200,
    category: "Kitchen",
    inStock: false, // sold out, so we can test how the site handles it
    image: mapleCuttingBoardImage,
    imageAlt: "Wooden cutting board on a kitchen counter",
  },
  {
    id: "balsam-fir-candle",
    name: "Balsam Fir Candle",
    description: "Soy candle that smells like a walk in the woods. Burns about 40 hours.",
    priceInCents: 2200,
    category: "Candles",
    inStock: true,
    image: balsamFirCandleImage,
    imageAlt: "Lit candle with pine branches",
  },
  {
    id: "sugarhouse-candle",
    name: "Sugarhouse Candle",
    description: "Warm maple and vanilla scent in a reusable glass jar.",
    priceInCents: 2200,
    category: "Candles",
    inStock: true,
    image: sugarhouseCandleImage,
    imageAlt: "Lit candle in a glass jar",
  },
];
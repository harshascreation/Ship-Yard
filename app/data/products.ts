
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Running sneakers for everyday adventures.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "Lightweight sneakers with a comfortable foam sole.",
    specs: ["Knit upper", "Foam sole", "Lightweight design"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with clear sound.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Compact wireless earbuds for music and calls.",
    specs: ["Wireless audio", "USB-C case", "8-hour battery"],
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "A smart watch for your daily routine.",
    price: 159,
    category: "Wearables",
    emoji: "⌚",
    accent: "#45b8a8",
    description: "A smart watch with activity tracking and notifications.",
    specs: ["Activity tracking", "Heart-rate sensor", "Water resistant"],
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Portable sound wherever you go.",
    price: 99,
    category: "Audio",
    emoji: "🔊",
    accent: "#f0a34a",
    description: "A portable speaker with rich sound and wireless connectivity.",
    specs: ["Bluetooth", "Portable design", "Rechargeable battery"],
  },
  {
    id: "pixel-lamp",
    name: "Pixel Lamp",
    tagline: "A creative light for your workspace.",
    price: 49,
    category: "Gadgets",
    emoji: "💡",
    accent: "#e879a8",
    description: "A colorful desk lamp designed for modern workspaces.",
    specs: ["Adjustable brightness", "Color modes", "USB powered"],
  },
  {
    id: "cloud-pack",
    name: "Cloud Pack",
    tagline: "A lightweight backpack for everyday carry.",
    price: 79,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#7c9db8",
    description: "A practical backpack with space for your daily essentials.",
    specs: ["Laptop compartment", "Multiple pockets", "Lightweight fabric"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

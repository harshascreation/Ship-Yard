
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Move freely. Go further.",
    price: 129,
    category: "Footwear",
    emoji: "👟",
    accent: "#dbeafe",
    description:
      "Wave Runner is designed for everyday movement, combining comfort and a clean design for your daily adventures.",
    specs: [
      "Lightweight construction",
      "Breathable upper",
      "Comfortable cushioning",
      "Flexible sole",
    ],
    image: "/products/wave-runner.svg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Your sound. Your world.",
    price: 79,
    category: "Audio",
    emoji: "🎧",
    accent: "#fce7f3",
    description:
      "Pulse Buds deliver clear sound in a compact design, making them suitable for music, calls, and everyday listening.",
    specs: [
      "Wireless connectivity",
      "Compact charging case",
      "Touch controls",
      "Comfortable fit",
    ],
    image: "/products/pulse-buds.svg",
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "A smarter way to stay connected.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ede9fe",
    description:
      "Nova Watch brings useful everyday features to your wrist with a modern design and an easy-to-read display.",
    specs: [
      "Digital display",
      "Activity tracking",
      "Customizable watch faces",
      "Water-resistant design",
    ],
    image: "/products/nova-watch.svg",
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Big sound. Small space.",
    price: 99,
    category: "Audio",
    emoji: "🔊",
    accent: "#ffedd5",
    description:
      "Orbit Speaker brings your favorite audio to life with a portable design that fits easily into your space.",
    specs: [
      "Portable design",
      "Wireless connectivity",
      "Rechargeable battery",
      "Clear audio output",
    ],
    image: "/products/orbit-speaker.svg",
  },
  {
    id: "pixel-lamp",
    name: "Pixel Lamp",
    tagline: "Light up your ideas.",
    price: 59,
    category: "Gadgets",
    emoji: "💡",
    accent: "#fef9c3",
    description:
      "Pixel Lamp adds a modern touch to your desk with adjustable lighting for studying, working, or relaxing.",
    specs: [
      "Adjustable brightness",
      "Modern desk design",
      "Energy-efficient lighting",
      "Simple controls",
    ],
    image: "/products/pixel-lamp.svg",
  },
  {
    id: "cloud-pack",
    name: "Cloud Pack",
    tagline: "Carry your day with ease.",
    price: 89,
    category: "Accessories",
    emoji: "🎒",
    accent: "#dcfce7",
    description:
      "Cloud Pack is a practical everyday backpack designed to keep your essentials organized while you're on the move.",
    specs: [
      "Multiple storage compartments",
      "Padded shoulder straps",
      "Lightweight material",
      "Everyday carry design",
    ],
    image: "/products/cloud-pack.svg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductImagePath(image: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${image}`;
}
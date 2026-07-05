export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  spec: string;
  badge?: "sale" | "new" | "hot";
  rating: number;
  accent: string; // gradient accent for the product visual
};

export const formatSom = (value: number) =>
  new Intl.NumberFormat("uz-UZ").format(value) + " so'm";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Computers", href: "#computers" },
  { label: "Accessories", href: "#accessories" },
  { label: "Components", href: "#components" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const categories = [
  { id: "gaming-pc", name: "Gaming PC", icon: "Cpu", count: 214 },
  { id: "office-pc", name: "Office PC", icon: "Monitor", count: 132 },
  { id: "components", name: "Components", icon: "MemoryStick", count: 940 },
  { id: "monitors", name: "Monitors", icon: "ScanLine", count: 156 },
  { id: "mouse", name: "Mouse", icon: "Mouse", count: 268 },
  { id: "keyboard", name: "Keyboard", icon: "Keyboard", count: 241 },
  { id: "headset", name: "Headset", icon: "Headphones", count: 187 },
  { id: "laptop", name: "Laptop", icon: "Laptop", count: 174 },
] as const;

export const products: Product[] = [
  {
    id: "p1",
    name: "ROG Strix Vengeance i9 RTX 4080",
    category: "Gaming PC",
    price: 42500000,
    oldPrice: 48900000,
    spec: "i9-14900K · RTX 4080 · 32GB DDR5",
    badge: "sale",
    rating: 4.9,
    accent: "from-red-600/40 via-red-500/10 to-transparent",
  },
  {
    id: "p2",
    name: "Admin Prime Ryzen 9 RTX 4070 Ti",
    category: "Gaming PC",
    price: 31900000,
    spec: "Ryzen 9 7900X · RTX 4070 Ti · 32GB",
    badge: "hot",
    rating: 4.8,
    accent: "from-orange-500/30 via-red-500/10 to-transparent",
  },
  {
    id: "p3",
    name: "ASUS ROG Swift 27\" 240Hz OLED",
    category: "Monitors",
    price: 12800000,
    oldPrice: 14500000,
    spec: "2560x1440 · 240Hz · 0.03ms",
    badge: "sale",
    rating: 4.9,
    accent: "from-red-500/30 via-fuchsia-500/10 to-transparent",
  },
  {
    id: "p4",
    name: "Redragon Kumara K552 RGB",
    category: "Keyboard",
    price: 620000,
    spec: "Mexanik · Blue Switch · RGB",
    badge: "new",
    rating: 4.6,
    accent: "from-red-500/25 via-white/5 to-transparent",
  },
  {
    id: "p5",
    name: "Logitech G Pro X Superlight",
    category: "Mouse",
    price: 1450000,
    oldPrice: 1690000,
    spec: "63g · HERO 25K · Wireless",
    badge: "sale",
    rating: 4.9,
    accent: "from-white/10 via-red-500/10 to-transparent",
  },
  {
    id: "p6",
    name: "HyperX Cloud Alpha Wireless",
    category: "Headset",
    price: 1980000,
    spec: "300h batareya · DTS 7.1",
    rating: 4.7,
    accent: "from-red-600/30 via-black/10 to-transparent",
  },
  {
    id: "p7",
    name: "MSI MAG Codex Ryzen 7 RTX 4060",
    category: "Gaming PC",
    price: 24900000,
    oldPrice: 27200000,
    spec: "Ryzen 7 5700X · RTX 4060 · 16GB",
    badge: "sale",
    rating: 4.7,
    accent: "from-red-500/30 via-orange-400/10 to-transparent",
  },
  {
    id: "p8",
    name: "Gigabyte AORUS Elite RTX 4070",
    category: "Components",
    price: 8600000,
    spec: "12GB GDDR6X · WINDFORCE",
    badge: "new",
    rating: 4.8,
    accent: "from-red-500/25 via-zinc-400/10 to-transparent",
  },
];

export const brands = [
  "ASUS",
  "MSI",
  "Gigabyte",
  "Rapoo",
  "Aula",
  "Havit",
  "Redragon",
  "Logitech",
];

export const stats = [
  { value: "5000+", label: "Mahsulotlar" },
  { value: "2700+", label: "Mamnun mijozlar" },
  { value: "5", label: "Yillik tajriba" },
  { value: "24/7", label: "Tezkor yetkazib berish" },
];

export const testimonials = [
  {
    name: "Jasur Rahimov",
    role: "Gamer, Toshkent",
    quote:
      "Kompyuterimni ADMIN PC'da yig'dirdim — sifat va tezlik ajoyib. RGB yig'ilishi ham juda toza bo'ldi.",
    rating: 5,
  },
  {
    name: "Malika Yusupova",
    role: "Dizayner, Samarqand",
    quote:
      "Monitor va grafik planshetni shu yerdan oldim. Yetkazib berish tez, narxlar bozordagidan arzon edi.",
    rating: 5,
  },
  {
    name: "Otabek Nurmatov",
    role: "IT-mutaxassis",
    quote:
      "Ofis uchun 15 ta kompyuter buyurtma qildik. Xizmat darajasi va kafolat shartlari juda professional.",
    rating: 5,
  },
];

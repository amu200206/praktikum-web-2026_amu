import {
  Award,
  Bean,
  Clock,
  Coffee,
  Flame,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  PackageCheck,
  Phone,
  Send,
  Sprout,
  Star,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  origin: string;
  roast: "Light" | "Medium" | "Medium-Dark" | "Dark";
  notes: string[];
  weight: string;
  price: string;
  badge?: string;
  bestFor: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ContactChannel = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
};

const whatsappNumber = "6281234567890";

export function waLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const brand = {
  name: "Kopi Lereng",
  suffix: ".id",
  tagline: "Kopi single origin dari lereng Gunung Arjuno",
  whatsapp: waLink("Halo Kopi Lereng, saya ingin memesan kopi."),
} as const;

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Produk", href: "#produk" },
  { label: "Cerita", href: "#cerita" },
  { label: "Kontak", href: "#kontak" },
];

export const heroStats: Stat[] = [
  { value: "1.200 mdpl", label: "Ketinggian kebun" },
  { value: "12", label: "Petani mitra" },
  { value: "4,9/5", label: "Rating pelanggan" },
];

export const features: Feature[] = [
  {
    icon: Leaf,
    title: "Petik merah selektif",
    description:
      "Hanya cherry yang matang sempurna yang dipetik. Sisanya dibiarkan matang di pohon, bukan dipaksa panen.",
  },
  {
    icon: Flame,
    title: "Sangrai batch kecil",
    description:
      "Maksimal 5 kg per sangrai, dipantau manual supaya profil rasa tiap varian tetap konsisten.",
  },
  {
    icon: Handshake,
    title: "Langsung dari petani",
    description:
      "Kami membeli dengan harga di atas tengkulak dan membayar tunai setiap kali panen selesai.",
  },
  {
    icon: PackageCheck,
    title: "Kemas setelah pesanan",
    description:
      "Kemasan berkatup satu arah, diberi label tanggal sangrai, dan dikirim maksimal 3 hari setelah roasting.",
  },
];

export const products: Product[] = [
  {
    slug: "lereng-arjuno",
    name: "Lereng Arjuno",
    origin: "Arabika · 1.200 mdpl",
    roast: "Medium",
    notes: ["Jeruk manis", "Gula aren", "Teh hitam"],
    weight: "200 g",
    price: "Rp 85.000",
    badge: "Paling dicari",
    bestFor: "V60 & Aeropress",
  },
  {
    slug: "robusta-gading",
    name: "Robusta Gading",
    origin: "Robusta · 900 mdpl",
    roast: "Dark",
    notes: ["Cokelat pekat", "Tembakau manis", "Kacang"],
    weight: "200 g",
    price: "Rp 70.000",
    badge: "Favorit",
    bestFor: "Espresso & tubruk",
  },
  {
    slug: "house-blend-1200",
    name: "House Blend 1200",
    origin: "Blend · Arabika & Robusta",
    roast: "Medium-Dark",
    notes: ["Karamel", "Kacang sangrai", "Madu"],
    weight: "250 g",
    price: "Rp 78.000",
    bestFor: "Latte & cold brew",
  },
  {
    slug: "cold-brew-botol",
    name: "Cold Brew Botol",
    origin: "Seduh dingin 18 jam",
    roast: "Medium",
    notes: ["Manis anggur", "Cokelat susu"],
    weight: "330 ml",
    price: "Rp 35.000",
    badge: "Baru",
    bestFor: "Diminum dingin",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Petik & sortir",
    description:
      "Cherry dipetik tangan pagi hari, lalu direndam dan disortir untuk membuang buah yang mengambang.",
    icon: Sprout,
  },
  {
    step: "02",
    title: "Sangrai & resting",
    description:
      "Disangrai dalam batch kecil, lalu didiamkan 5–7 hari agar gas keluar dan rasa lebih bulat.",
    icon: Flame,
  },
  {
    step: "03",
    title: "Kemas & kirim",
    description:
      "Dikemas dengan katup satu arah dan tanggal sangrai, lalu dikirim ke seluruh Indonesia.",
    icon: PackageCheck,
  },
];

export const contactChannels: ContactChannel[] = [
  {
    icon: MapPin,
    label: "Roastery",
    value: "Jl. Raya Arjuno No. 27, Batu, Jawa Timur",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+62 812-3456-7890",
    href: brand.whatsapp,
  },
  {
    icon: Mail,
    label: "Email",
    value: "halo@kopilereng.id",
    href: "mailto:halo@kopilereng.id",
  },
  {
    icon: Clock,
    label: "Jam buka",
    value: "Senin–Sabtu, 08.00–18.00 WIB",
  },
];

export const socialLinks = [
  { label: "WhatsApp", href: brand.whatsapp, icon: MessageCircle },
  { label: "Katalog digital", href: "#produk", icon: Coffee },
  { label: "Kirim pesan", href: "#kontak", icon: Send },
] as const;

export const highlights = [
  { icon: Mountain, text: "Ditaman di lereng Arjuno" },
  { icon: Star, text: "Rating 4,9 dari 320+ ulasan" },
  { icon: Award, text: "Juara 2 Festival Kopi Jawa Timur 2025" },
  { icon: Bean, text: "Selalu ada tanggal sangrai di kemasan" },
] as const;

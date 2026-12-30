import productsJson from './products.json';
import amethystImg from '../assets/images/amethyst.jpg';
import clearQuartzImg from '../assets/images/clear-quartz.jpg';
import roseQuartzImg from '../assets/images/rose-quartz.jpg';
import tigersEyeImg from '../assets/images/tigers-eye.jpg';
import citrineImg from '../assets/images/citrine.jpg';
import blackObsidianImg from '../assets/images/black-obsidian.jpg';

// Replace with your real Sri Lanka WhatsApp Business number (no + sign)
export const WHATSAPP_NUMBER = '94770000000';

export const PRICES = {
  '8mm': 1750,
  '10mm': 2750,
};

export const DELIVERY_ZONES = [
  {
    id: 'colombo',
    label: 'Colombo & Suburbs',
    shortLabel: 'Colombo',
    fee: 350,
    eta: '1–2 working days',
    note: 'Same-day courier available for orders before 11 AM',
  },
  {
    id: 'islandwide',
    label: 'Islandwide Courier',
    shortLabel: 'Islandwide',
    fee: 450,
    eta: '2–4 working days',
    note: 'Tracked doorstep delivery across all 25 districts',
  },
];

const IMAGE_MAP = {
  'src/assets/images/amethyst.jpg': amethystImg,
  'src/assets/images/clear-quartz.jpg': clearQuartzImg,
  'src/assets/images/rose-quartz.jpg': roseQuartzImg,
  'src/assets/images/tigers-eye.jpg': tigersEyeImg,
  'src/assets/images/citrine.jpg': citrineImg,
  'src/assets/images/black-obsidian.jpg': blackObsidianImg,
};

export const PRODUCTS = productsJson.map((item) => ({
  ...item,
  imageSrc: IMAGE_MAP[item.image] || item.image,
}));

export const BULK_TIERS = [
  {
    range: '10 – 24 Malas',
    description: 'Ideal for small retreats & family Dana offerings',
    badge: '10% Off',
    badgeClass: 'bg-gold-soft text-[#8E6F36]',
    note: '8mm from LKR 1,575 each',
  },
  {
    range: '25 – 49 Malas',
    description: 'Popular for temples, yoga studios & events',
    badge: '18% Off',
    badgeClass: 'bg-sage/10 text-sage',
    note: '8mm from LKR 1,435 each',
  },
  {
    range: '50+ Malas',
    description: 'Resellers, wholesalers & monastery programs',
    badge: 'Custom Quote',
    badgeClass: 'bg-charcoal text-linen',
    note: 'Priority dispatch & custom pouches',
  },
];

export const FAQS = [
  {
    question: 'How do I order without a credit or debit card?',
    answer:
      'Simply select your mala stone, bead size (8mm or 10mm), and quantity on this page, then tap Order on WhatsApp. You can confirm your delivery address via chat and pay via Cash on Delivery (COD) or local bank transfer.',
  },
  {
    question: 'Are the crystals genuine natural stones?',
    answer:
      'Yes. Every mala is made from real natural crystal beads—noticeably cool to the touch with authentic weight and unique internal inclusions. Unlike dyed glass or plastic, no two beads are perfectly identical.',
  },
  {
    question: 'How long does islandwide delivery take and what is the fee?',
    answer:
      'Colombo & Suburbs delivery is LKR 350 (1–2 working days; same-day courier is available on request for orders before 11 AM). Islandwide tracked courier across all 25 districts is LKR 450 (2–4 working days). Combine multiple malas in one Order Bag to pay delivery only once.',
  },
  {
    question: 'Do you offer gift pouches for temple offerings?',
    answer:
      'Every single mala arrives neatly placed inside a soft linen drawstring pouch at no extra charge—ready for personal practice, thoughtful gifting, or respectful temple offerings.',
  },
];

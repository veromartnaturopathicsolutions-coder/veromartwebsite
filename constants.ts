
import { Service, Product, NavItem, Testimonial } from './types';

export const COMPANY_INFO = {
  name: "Veromart Naturopathic Clinic",
  address: "34 Faulks Road, Aba by Nwachukwu, Abia State",
  phone: "+2348060972911",
  whatsapp: "+2349157894011",
  email: "Veromartherbalclinic@gmail.com",
  hours: "Mon–Sat: 8am–5pm",
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Detoxification Therapy',
    slug: 'detoxification-therapy',
    shortDescription: 'Flushes out toxins, cleanses the liver, balances the hormones, and improves energy.',
    fullDescription: 'Flushes out toxins, cleanses the liver, balances the hormones, and improves energy.',
    image: 'https://i.ibb.co/Nd5NFDqT/Veromart-Naturopathic-Solutions-12-1.jpg'
  },
  {
    id: 's2',
    title: 'Juice Therapy',
    slug: 'juice-therapy',
    shortDescription: 'Healing juices made from fruits, roots, herbs, and vegetables to nourish your cells.',
    fullDescription: 'Healing juices made from fruits, roots, herbs, and vegetables to nourish your cells.',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 's3',
    title: 'Hydrotherapy',
    slug: 'hydrotherapy',
    shortDescription: 'Water-based therapy to relieve pain, improve circulation, calm inflammation.',
    fullDescription: 'Water-based therapy to relieve pain, improve circulation, calm inflammation.',
    image: 'https://i.ibb.co/CK97X1JQ/Veromart-Naturopathic-Solutions-13-1.jpg'
  },
  {
    id: 's4',
    title: 'Massage Therapy',
    slug: 'massage-therapy',
    shortDescription: 'Releases tension, improves blood flow, reduces stress, boosts lymphatic drainage.',
    fullDescription: 'Releases tension, improves blood flow, reduces stress, boosts lymphatic drainage.',
    image: 'https://i.ibb.co/5W5FcJhS/Veromart-Naturopathic-Solutions-10.jpg'
  },
  {
    id: 's5',
    title: 'Steaming Therapy',
    slug: 'steaming-therapy',
    shortDescription: 'Herbal steam for infection, fertility, detox, fibroid support, and womb cleansing.',
    fullDescription: 'Herbal steam for infection, fertility, detox, fibroid support, and womb cleansing.',
    image: 'https://i.ibb.co/0R7Lkgpk/Veromart-Naturopathic-Solutions-11.jpg'
  },
  {
    id: 's6',
    title: 'Iridology',
    slug: 'iridology',
    shortDescription: 'Eye analysis to understand internal health imbalances.',
    fullDescription: 'Eye analysis to understand internal health imbalances.',
    image: 'https://i.ibb.co/CZRMhKx/Veromart-Naturopathic-Solutions-14-1.jpg'
  },
  {
    id: 's7',
    title: 'Energy Healing',
    slug: 'energy-healing',
    shortDescription: 'Restores life-force energy, reduces stress, improves mental & emotional wellness.',
    fullDescription: 'Restores life-force energy, reduces stress, improves mental & emotional wellness.',
    image: 'https://i.ibb.co/bgTKKRtT/Veromart-Naturopathic-Solutions-15-1.jpg'
  },
  {
    id: 's8',
    title: 'Acupuncture',
    slug: 'acupuncture',
    shortDescription: 'Relieves pain, balances hormones, improves fertility, restores wellness.',
    fullDescription: 'Relieves pain, balances hormones, improves fertility, restores wellness.',
    image: 'https://i.ibb.co/8DKyzPPh/Veromart-Naturopathic-Solutions-16-1.jpg'
  },
  {
    id: 's9',
    title: 'Cupping Therapy',
    slug: 'cupping-therapy',
    shortDescription: 'Enhances circulation, clears stagnation, relieves back pain and inflammation.',
    fullDescription: 'Enhances circulation, clears stagnation, relieves back pain and inflammation.',
    image: 'https://i.ibb.co/4nsybRV9/Veromart-Naturopathic-Solutions-17-1.jpg'
  },
  {
    id: 's10',
    title: 'Womb Care Therapy',
    slug: 'womb-care-therapy',
    shortDescription: 'Supports fertility, regulates menstruation, cleanses the womb, and restores hormones.',
    fullDescription: 'Supports fertility, regulates menstruation, cleanses the womb, and restores hormones.',
    image: 'https://i.ibb.co/4RZK48D4/Veromart-Naturopathic-Solutions-18-1.jpg'
  },
  {
    id: 's11',
    title: 'Men’s Vitality Therapy',
    slug: 'mens-vitality-therapy',
    shortDescription: 'Boosts libido, energy, stamina, and reproductive strength naturally.',
    fullDescription: 'Boosts libido, energy, stamina, and reproductive strength naturally.',
    image: 'https://i.ibb.co/XkvDKcxt/Veromart-Naturopathic-Solutions-19-1.jpg'
  },
  {
    id: 's12',
    title: 'Natural Herbal Consultation',
    slug: 'natural-herbal-consultation',
    shortDescription: 'Get a personalized healing plan tailored to your body and your health goals.',
    fullDescription: 'Get a personalized healing plan tailored to your body and your health goals.',
    image: 'https://i.ibb.co/DHyX0LXR/Veromart-Naturopathic-Solutions-20.jpg'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p0',
    name: 'Poke-Infused Castor Oil',
    price: '₦15,000',
    description: 'Say Goodbye to Fibroid Pain, Swollen Nodes & Skin Issues — Naturally!',
    image: 'https://i.ibb.co/dwrDPrdY/Whats-App-Image-2025-12-07-at-2-52-23-PM.jpg'
  },
  {
    id: 'p1',
    name: 'Vital Boost Drink',
    price: '₦1,000',
    description: 'Healing drinks for energy, skin glow, blood building, detox, and vitality.',
    image: 'https://i.ibb.co/993FNKRh/Veromart-Naturopathic-Solutions-3-1.jpg'
  },
  {
    id: 'p2',
    name: 'Beet-Rust Juice',
    price: '₦2,000',
    description: 'A powerful blood-building blend rich in iron and antioxidants for optimal liver health.',
    image: 'https://i.ibb.co/tVbJRNv/Whats-App-Image-2025-12-03-at-8-25-50-AM.jpg'
  },
  {
    id: 'p3',
    name: 'Glow-Up Juice',
    price: '₦2,000',
    description: 'Promotes radiant skin, fights aging, and boosts collagen production naturally.',
    image: 'https://i.ibb.co/Q30LCNqF/Whats-App-Image-2025-12-03-at-8-25-40-AM-1.jpg'
  },
  {
    id: 'p4',
    name: 'Sparkling Tropical Bliss',
    price: '₦1,000',
    description: 'A refreshing, hydrating blend of tropical fruits to energize your day.',
    image: 'https://i.ibb.co/Q71J1Vfk/Whats-App-Image-2025-12-03-at-8-25-52-AM.jpg'
  },
  {
    id: 'p5',
    name: 'Womb Awakener Tonic',
    price: '₦10,000',
    description: '1000ml herbal tonic for fertility support, womb cleansing, and hormonal balance.',
    image: 'https://i.ibb.co/Y6vNRvD/Whats-App-Image-2025-12-03-at-8-25-41-AM.jpg'
  },
  {
    id: 'p6',
    name: 'Vitex Capsule',
    price: '₦9,500',
    description: 'Natural support for hormonal balance, menstrual cycle regulation, and women\'s reproductive wellness.',
    image: 'https://i.ibb.co/Q73t5Xgz/Whats-App-Image-2025-12-04-at-4-17-48-PM.jpg'
  },
  {
    id: 'p7',
    name: 'Cinnamon Capsule',
    price: '₦8,500',
    description: 'Supports healthy blood sugar levels, boosts metabolism, and provides powerful antioxidant protection.',
    image: 'https://i.ibb.co/PszmcZyV/Whats-App-Image-2025-12-04-at-4-18-13-PM.jpg'
  },
  {
    id: 'p8',
    name: 'Sickle Cell Set',
    price: '₦31,000',
    description: 'A comprehensive natural support set designed to boost blood health and immunity for warriors.',
    image: 'https://i.ibb.co/zhRXdxNY/Whats-App-Image-2025-12-04-at-4-18-31-PM.jpg'
  },
  {
    id: 'p9',
    name: 'Pure Natural Honey',
    price: '₦10,000',
    description: '100% pure, unadulterated natural honey for immune support, skin health, and natural sweetening.',
    image: 'https://i.ibb.co/Y4BnyHF2/Whats-App-Image-2025-12-05-at-8-13-58-AM.jpg'
  },
  {
    id: 'p10',
    name: 'Malaria, Typhoid and Hepatitis Set',
    price: '₦21,500',
    description: 'A comprehensive herbal set designed to clear chronic infections and restore liver function.',
    image: 'https://i.ibb.co/WWNTJbzH/Whats-App-Image-2025-12-05-at-8-12-52-AM.jpg'
  },
  {
    id: 'p11',
    name: 'Infection Flusher Set',
    price: '₦28,000',
    description: 'A potent herbal combination to flush out stubborn infections and detoxify the system.',
    image: 'https://i.ibb.co/Tqpv6fPM/Whats-App-Image-2025-12-05-at-8-12-24-AM.jpg'
  },
  {
    id: 'p12',
    name: 'Ovarian Cyst Set',
    price: '₦31,500',
    description: 'A specialized herbal formulation designed to support ovarian health and naturally dissolve cysts.',
    image: 'https://i.ibb.co/99q6DP91/Whats-App-Image-2025-12-05-at-8-11-50-AM.jpg'
  },
  {
    id: 'p13',
    name: 'Cholesterol Care Set',
    price: '₦27,500',
    description: 'A targeted natural solution to manage cholesterol levels and support cardiovascular health.',
    image: 'https://i.ibb.co/fGX6p77D/Veromart-Naturopathic-Solutions-21-1.jpg'
  },
  {
    id: 'p14',
    name: 'Dental Care Set',
    price: '₦14,500',
    description: 'A complete natural oral hygiene set to strengthen teeth, gums, and maintain fresh breath.',
    image: 'https://i.ibb.co/yBp9RDcw/Whats-App-Image-2025-12-05-at-8-11-45-AM-1.jpg'
  },
  {
    id: 'p15',
    name: 'Eye Care Set',
    price: '₦18,000',
    description: 'A natural herbal formulation to support vision health, reduce strain, and promote clarity.',
    image: 'https://i.ibb.co/KcpSBGg3/Whats-App-Image-2025-12-05-at-8-10-49-AM.jpg'
  },
  {
    id: 'p16',
    name: 'Diabetes Set',
    price: '₦40,000',
    description: 'A comprehensive herbal set to help regulate blood sugar levels and support pancreatic health.',
    image: 'https://i.ibb.co/gFTKVP10/Whats-App-Image-2025-12-05-at-8-10-26-AM.jpg'
  },
  {
    id: 'p17',
    name: 'Fibroid Shrinking Kit',
    price: '₦85,000',
    description: 'A powerful natural kit designed to shrink fibroids, reduce heavy bleeding, and restore uterine health.',
    image: 'https://i.ibb.co/99hb2XGx/Whats-App-Image-2025-12-05-at-8-09-36-AM.jpg'
  },
  {
    id: 'p18',
    name: 'Hormone Balancing Kit',
    price: '₦28,500',
    description: 'A comprehensive natural kit to regulate hormones, reduce symptoms of imbalance, and restore reproductive health.',
    image: 'https://i.ibb.co/C39W05sL/Whats-App-Image-2025-12-04-at-4-34-21-PM.jpg'
  },
  {
    id: 'p19',
    name: 'Healthy Swallow',
    price: '₦8,000',
    description: 'A nutritious, low-carb swallow alternative for healthy digestion and blood sugar management.',
    image: 'https://i.ibb.co/wrwQmdkc/Whats-App-Image-2025-12-05-at-8-15-59-AM.jpg'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "Real healing. Real transformation. Your body can recover — and we help it do exactly that.",
    author: "Satisfied Client"
  },
  {
    text: "Your health is your greatest wealth. Take the natural path to healing with Veromart today.",
    author: "Veromart Philosophy"
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Our Products', path: '/products' },
  { label: 'Contact', path: '/contact' },
];

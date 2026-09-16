import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import {
  CheckCircle2, ShoppingBag, Leaf,
  MapPin, Phone, Sparkles, ArrowRight, Flame, Minus, Plus, Send,
  Flower2, Droplets, Bone, Gem, HeartPulse, RefreshCw, Waves, BadgeCheck
} from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import { NIGERIAN_STATES, getCitiesForState } from '../nigeriaLocations';

/* ---- SEO: buyer-intent JSON-LD structured data (Product + FAQ + LocalBusiness) ---- */
const PRODUCT_IMAGE = 'https://i.ibb.co/HpbHsGmZ/Poke-Infused-Castor-Oil-1.jpg';
const PRODUCT_URL = 'https://www.veromart.com.ng/poke-infused-castor-oil';

const seoSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Poke-Infused Castor Oil',
    image: [PRODUCT_IMAGE, 'https://i.ibb.co/wZ9JYJDK/Poke-Infused-Castor-Oil.jpg'],
    description: 'A powerful 100% natural herbal remedy infused with Poke Root Extract that helps shrink fibroids and ovarian cysts, clear swollen lymph nodes and nodules, relieve arthritis, joint and muscle pain, heal goiter, lipoma and various skin conditions, and support hormonal balance and detoxification.',
    brand: { '@type': 'Brand', name: 'Veromart Naturopathic Clinic' },
    category: 'Herbal Remedy',
    offers: {
      '@type': 'Offer',
      url: PRODUCT_URL,
      priceCurrency: 'NGN',
      price: '15000',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'Veromart Naturopathic Clinic',
        telephone: '+2348060972911',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '34 Faulks Road, Aba by Nwachukwu',
          addressLocality: 'Aba',
          addressRegion: 'Abia State',
          addressCountry: 'NG'
        }
      }
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is Poke-Infused Castor Oil used for?',
        acceptedAnswer: { '@type': 'Answer', text: 'Poke-Infused Castor Oil is a natural herbal remedy used to help shrink fibroids and ovarian cysts, clear swollen lymph nodes and nodules, relieve arthritis, joint and muscle pain, heal goiter, lipoma and various skin conditions, and support hormonal balance and detoxification.' }
      },
      {
        '@type': 'Question',
        name: 'How much does Poke-Infused Castor Oil cost in Nigeria?',
        acceptedAnswer: { '@type': 'Answer', text: 'Poke-Infused Castor Oil costs ₦15,000 per bottle at Veromart Naturopathic Clinic, with nationwide delivery available across Nigeria.' }
      },
      {
        '@type': 'Question',
        name: 'How do I use Poke-Infused Castor Oil?',
        acceptedAnswer: { '@type': 'Answer', text: 'Apply directly on the affected area, massage gently for deeper absorption, and use consistently for best results. It is for external use only. Your consultant at Veromart will guide you if you need personalized instructions.' }
      },
      {
        '@type': 'Question',
        name: 'Where can I buy Poke-Infused Castor Oil in Nigeria?',
        acceptedAnswer: { '@type': 'Answer', text: 'You can order online at veromart.com.ng/poke-infused-castor-oil or visit Veromart Naturopathic Clinic at 34 Faulks Road, Aba by Nwachukwu, Abia State. Call or WhatsApp +2348060972911 to order.' }
      },
      {
        '@type': 'Question',
        name: 'Is Poke-Infused Castor Oil safe?',
        acceptedAnswer: { '@type': 'Answer', text: 'Yes — it is a 100% natural, non-invasive, external-use remedy crafted by naturopathic experts at Veromart, and it works with your body, not against it.' }
      }
    ]
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    name: 'Veromart Naturopathic Clinic',
    image: PRODUCT_IMAGE,
    url: PRODUCT_URL,
    telephone: '+2348060972911',
    email: 'Veromartherbalclinic@gmail.com',
    priceRange: '₦₦',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '34 Faulks Road, Aba by Nwachukwu',
      addressLocality: 'Aba',
      addressRegion: 'Abia State',
      addressCountry: 'NG'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '17:00'
    }
  }
];

/* ---- Product-focused benefits: what this remedy is traditionally used for ---- */
const productBenefits = [
  {
    icon: Flower2,
    title: 'Fibroids & Ovarian Cysts',
    ailments: 'Fibroids · Cysts · Pelvic pressure',
    description: "Warm castor oil massaged over the lower abdomen relaxes pelvic tissue, eases cramping and takes the sting out of the inflammation that makes fibroids so painful — while the poke root infusion works on the congestion underneath."
  },
  {
    icon: Droplets,
    title: 'Swollen Lymph Nodes & Nodules',
    ailments: 'Lymph nodes · Nodules · Tonsils',
    description: "Poke root is regarded by medical herbalists as one of the finest herbs for the lymphatic system. It stimulates lymph drainage, supporting deep detoxification and easing hard, congested nodes, tonsillitis, mastitis and swollen breasts."
  },
  {
    icon: Bone,
    title: 'Arthritis, Joint & Muscle Pain',
    ailments: 'Arthritis · Rheumatism · Stiffness',
    description: "Poke root has been used for chronic rheumatism and arthritis for generations, releasing the deep stagnation herbalists link to muscle pain. Castor oil adds ricinoleic acid — a fatty acid with a proven topical anti-inflammatory effect."
  },
  {
    icon: Gem,
    title: 'Goiter, Lipoma & Glandular Lumps',
    ailments: 'Goiter · Lipoma · Swollen glands',
    description: "Classic herbal texts record poke root acting on the glandular structures — the throat, breasts and sexual system. Practitioners reach for it wherever glands are enlarged or soft lumps have developed."
  },
  {
    icon: Sparkles,
    title: 'Boils, Acne & Inflamed Skin',
    ailments: 'Boils · Acne · Rashes',
    description: "Applied straight to the skin, poke root is a traditional vulnerary: it supports wound healing and helps clear boils, acne and stubborn rashes, thanks to its documented antibacterial, antifungal and antiviral action."
  },
  {
    icon: HeartPulse,
    title: 'Menstrual Cramps & Period Pain',
    ailments: 'Cramps · Bloating · Irregular periods',
    description: "Topical castor oil is a time-honoured remedy for menstrual discomfort. The warmth relaxes the womb and improves circulation, relieving cramps, bloating and the heaviness of a congested cycle."
  },
  {
    icon: RefreshCw,
    title: 'Hormonal Balance & Detox',
    ailments: 'Hormones · Detox · Immunity',
    description: "By keeping lymph moving and supporting the body's own eliminatory pathways, this remedy helps your system clear what it no longer needs — the foundation of natural hormonal balance and stronger immunity."
  },
  {
    icon: Waves,
    title: 'Absorbs Deep, Works Gently',
    ailments: 'External use · Non-invasive',
    description: "Castor oil is the ideal carrier — thick, deeply penetrating and naturally anti-inflammatory. Massaged into the area, it drives the infused poke root into the tissue with no pills, no needles and no harsh side effects."
  }
];

const unitPrice = 15000;
const formatPrice = (amount: number): string => '₦' + amount.toLocaleString();
const easeOut = [0.22, 1, 0.36, 1] as const;

const Reveal: React.FC<{ children: React.ReactNode; delay?: number; y?: number; className?: string }> = ({
  children, delay = 0, y = 32, className
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.8, delay, ease: easeOut }}
  >
    {children}
  </motion.div>
);

const PokeOilLanding: React.FC = () => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  // Cities/towns available for the currently selected state (empty until chosen).
  const cityOptions = getCitiesForState(selectedState);

  const totalAmount = unitPrice * quantity;
  const productName = "Poke-Infused Castor Oil";
  const formImage = "https://i.ibb.co/h5XXgyK/Poke-Infused-Castor-Oil-1.png";

  const scrollToForm = () => {
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const changeQuantity = (delta: number) => {
    setQuantity((q) => Math.min(100, Math.max(1, q + delta)));
  };

  // Picking a new state clears the city so the two selects can never disagree.
  const handleStateChange = (value: string) => {
    setSelectedState(value);
    setSelectedCity('');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const formData = new FormData(e.currentTarget);
    const asText = (key: string) => String(formData.get(key) ?? '').trim();
    const street = asText('street');
    const city = selectedCity || asText('city');
    const state = selectedState || asText('state');
    const landmark = asText('landmark');
    const fullAddress = [street, city, state, landmark ? `(Landmark: ${landmark})` : ''].filter(Boolean).join(', ');
    if (!street || !city || !state) {
      setSubmitError('Please complete your delivery address — street, state and city are required.');
      return;
    }
    setIsSubmitting(true);
    const payload = {
      name: formData.get('name') as string,
      phone_number: formData.get('phone') as string,
      email: formData.get('email') as string,
      delivery_street: street,
      delivery_city: city,
      delivery_state: state,
      delivery_landmark: landmark || '',
      message:
        `New Order — ${productName}\n` +
        `Quantity: ${quantity} bottle${quantity > 1 ? 's' : ''}\n` +
        `Total: ${formatPrice(totalAmount)}\n` +
        `Delivery Address: ${fullAddress}`
    };
    try {
      const response = await fetch("https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/HOHp3Jhf", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        navigate(`/thank-you-order`);
      } else {
        setSubmitError("There was a problem placing your order. Please try again, or call us directly.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitError("There was a network error. Please try again later, or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="Buy Poke-Infused Castor Oil in Nigeria | Herbal Remedy for Fibroid Pain, Swollen Lymph Nodes & Skin"
        description="Buy Poke-Infused Castor Oil in Nigeria — a powerful natural herbal remedy that helps shrink fibroids & ovarian cysts, clear swollen lymph nodes, relieve arthritis pain & heal skin conditions. ₦15,000 with nationwide delivery. Order online from Veromart Naturopathic Clinic, Aba."
        canonical="https://www.veromart.com.ng/poke-infused-castor-oil"
        ogType="product"
        ogImage="https://i.ibb.co/HpbHsGmZ/Poke-Infused-Castor-Oil-1.jpg"
        keywords="buy poke infused castor oil, poke root castor oil Nigeria, castor oil for fibroids, castor oil to shrink fibroids naturally, castor oil for swollen lymph nodes, castor oil pack for ovarian cysts, natural remedy for fibroid pain, herbal remedy for arthritis pain Nigeria, castor oil for skin conditions, natural treatment for goiter and lipoma, buy herbal medicine online Nigeria, poke root extract benefits, castor oil for hormonal balance, detox castor oil Nigeria, Veromart castor oil, herbal clinic Aba, buy castor oil Aba, natural fibroid treatment Nigeria, lymphatic cleansing oil, where to buy poke infused castor oil in Nigeria"
        jsonLd={seoSchemas}
      />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#062E27] via-vero-dark to-[#0E6B57] text-white">
        <motion.div
          aria-hidden
          className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-vero-primary/40 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-40 -right-24 w-[32rem] h-[32rem] rounded-full bg-amber-400/25 blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-emerald-300/20 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -50, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-14">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: easeOut }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-emerald-100 font-semibold px-5 py-2 rounded-full text-sm mb-7"
              >
                <Sparkles size={16} className="text-amber-300" />
                New Powerful Remedy
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
                className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-[1.05]"
              >
                Poke-Infused{' '}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-200 bg-clip-text text-transparent">
                  Castor Oil
                </span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
                className="text-xl md:text-2xl font-semibold text-emerald-100/90 mb-6"
              >
                Say Goodbye to Fibroid Pain, Swollen Nodes &amp; Skin Issues — Naturally!
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: easeOut }}
                className="text-emerald-100/70 text-lg mb-9 leading-relaxed max-w-xl mx-auto md:mx-0"
              >
                Welcome to Veromart Naturopathic Clinic, where nature meets science to heal your body the natural way. Our Poke-Infused Castor Oil is a powerful herbal remedy crafted to help you find relief from stubborn health challenges — gently, effectively, and without harmful side effects.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: easeOut }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
              >
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={scrollToForm}
                  className="relative overflow-hidden bg-gradient-to-r from-amber-400 to-amber-300 text-emerald-950 px-9 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-[0_10px_40px_-8px_rgba(251,191,36,0.6)] group"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <ShoppingBag size={20} /> Order Now — {formatPrice(unitPrice)}
                </motion.button>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-emerald-100/90 border border-white/25 px-7 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  <Phone size={18} /> Talk to a Consultant
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: easeOut }}
              className="w-full md:w-1/2 relative"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.04, rotate: -1.5 }}
                className="relative max-w-md mx-auto cursor-pointer"
              >
                <div className="absolute -inset-6 bg-gradient-to-tr from-amber-300/40 via-emerald-300/30 to-transparent blur-2xl rounded-[2.5rem]" />
                <img
                  src="https://i.ibb.co/HpbHsGmZ/Poke-Infused-Castor-Oil-1.jpg"
                  alt="Poke-Infused Castor Oil - natural herbal remedy for fibroids, swollen lymph nodes and skin conditions by Veromart Naturopathic Clinic"
                  className="relative w-full h-auto rounded-[2rem] shadow-2xl border-4 border-white/20 object-cover"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-emerald-950 font-black text-sm shadow-xl"
                >
                  <span className="text-center leading-tight">100%<br />NATURAL</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-5 left-6 bg-white/90 backdrop-blur-md text-vero-dark px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3"
                >
                  <Flame className="text-amber-500" size={22} />
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Special Price</p>
                    <p className="font-bold text-lg leading-none">{formatPrice(unitPrice)}</p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <svg className="absolute bottom-0 left-0 w-full text-[#F7FAF8] z-10" viewBox="0 0 1440 90" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,64 C360,110 1080,0 1440,54 L1440,90 L0,90 Z" />
        </svg>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="py-20 md:py-28 bg-[#F7FAF8]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image side */}
            <Reveal>
              <div className="relative max-w-md mx-auto">
                <motion.div
                  aria-hidden
                  className="absolute -inset-6 bg-gradient-to-tr from-vero-primary/30 via-emerald-200/40 to-transparent blur-2xl rounded-[2.5rem]"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.img
                  whileHover={{ scale: 1.04, rotate: -1.5 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  src="https://i.ibb.co/wZ9JYJDK/Poke-Infused-Castor-Oil.jpg"
                  alt="Poke-Infused Castor Oil"
                  className="relative w-full h-auto rounded-[2rem] shadow-2xl border-4 border-white object-cover"
                />
              </div>
            </Reveal>

            {/* Content side */}
            <div>
              <Reveal>
                <span className="inline-block text-vero-primary font-bold tracking-widest uppercase text-sm mb-3">Proven Benefits</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-vero-dark mb-4">
                  What This Natural Remedy Helps With
                </h2>
                <p className="text-gray-600 text-lg mb-10">
                  Our herbal formula is specially infused to support your body in healing naturally. Whether you're dealing with internal pains, lumps, or inflammatory issues, this remedy is designed to help bring your body back to balance.
                </p>
              </Reveal>

              <div className="space-y-5">
                {[
                  "Shrinks Fibroids & Ovarian Cysts",
                  "Clears Swollen Lymph Nodes & Nodules",
                  "Relieves Arthritis, Joint & Muscle Pain",
                  "Heals Goiter, Lipoma & Various Skin Conditions",
                  "Supports Hormonal Balance & Detoxification"
                ].map((benefit, idx) => (
                  <Reveal key={idx} delay={idx * 0.08} y={16}>
                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="group flex items-center gap-4 p-4 bg-white rounded-2xl border border-vero-primary/10 shadow-[0_4px_24px_-8px_rgba(13,92,77,0.15)] hover:shadow-[0_16px_40px_-10px_rgba(13,92,77,0.3)] hover:border-vero-primary/30 cursor-default"
                    >
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        className="bg-gradient-to-br from-vero-primary to-vero-dark text-white p-2.5 rounded-xl shadow-md group-hover:shadow-lg transition-shadow flex-shrink-0"
                      >
                        <CheckCircle2 size={20} />
                      </motion.div>
                      <p className="text-lg font-bold text-gray-800">{benefit}</p>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= UNIQUE + PRICE ================= */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-vero-dark via-[#0A4F42] to-[#0E6B57] text-white relative overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-amber-300/15 rounded-full blur-3xl"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 w-96 h-96 bg-vero-primary/30 rounded-full blur-3xl"
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-14">
            <div className="w-full md:w-1/2">
              <Reveal>
                <span className="inline-block text-amber-300 font-bold tracking-widest uppercase text-sm mb-3">The Difference</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">What Makes Poke-Infused Castor Oil Unique?</h2>
                <p className="text-xl text-emerald-100/85 mb-8">
                  Unlike regular castor oil, this herbal blend is enriched with Poke Root Extract, a potent traditional herb known for its lymphatic-cleansing and anti-inflammatory properties.
                </p>
                <ul className="space-y-4">
                  {[
                    "Penetrates deeply into tissues",
                    "Dissolves blockages naturally",
                    "Supports healthy circulation",
                    "Encourages faster healing"
                  ].map((item, idx) => (
                    <Reveal key={idx} delay={idx * 0.08} y={16}>
                      <li className="flex items-center gap-3 group">
                        <span className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-amber-300 group-hover:text-emerald-950 transition-colors duration-300">
                          <Leaf size={17} />
                        </span>
                        <span className="text-lg text-emerald-50">{item}</span>
                      </li>
                    </Reveal>
                  ))}
                </ul>
                <Reveal delay={0.2}>
                  <p className="mt-9 font-semibold text-lg text-emerald-50 border-l-4 border-amber-300 pl-4 italic">
                    A 100% natural, external-use remedy that works with your body — not against it.
                  </p>
                </Reveal>
              </Reveal>
            </div>

            <Reveal className="w-full md:w-1/2" delay={0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="bg-white/10 backdrop-blur-xl p-10 rounded-[2rem] border border-white/20 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_24px_60px_-16px_rgba(0,0,0,0.5)] max-w-md mx-auto"
              >
                <h3 className="text-2xl font-bold mb-3 tracking-wide">Special Price</h3>
                <p className="text-6xl font-serif font-bold bg-gradient-to-r from-amber-300 to-yellow-100 bg-clip-text text-transparent mb-1">{formatPrice(unitPrice)}</p>
                <p className="text-emerald-100/70 mb-7">Only</p>
                <p className="text-xl font-medium mb-8 text-emerald-50">Affordable. Powerful. Natural.</p>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={scrollToForm}
                  className="w-full bg-gradient-to-r from-amber-400 to-amber-300 text-emerald-950 py-4 rounded-2xl font-bold text-xl shadow-[0_10px_36px_-8px_rgba(251,191,36,0.7)] flex items-center justify-center gap-2"
                >
                  Order Now <ArrowRight size={20} />
                </motion.button>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= HOW TO USE + LOCATION + CTA ================= */}
      <section className="py-20 md:py-28 bg-[#F7FAF8]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-14">
            <div>
              <Reveal>
                <h3 className="text-2xl font-serif font-bold text-vero-dark mb-6 flex items-center gap-2">
                  <MapPin className="text-vero-primary" /> Where to Get It
                </h3>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white p-8 rounded-2xl mb-10 border border-vero-primary/10 shadow-[0_4px_24px_-8px_rgba(13,92,77,0.15)]"
                >
                  <p className="font-bold text-lg mb-2 text-vero-dark">{COMPANY_INFO.name}</p>
                  <p className="text-gray-700 mb-4">{COMPANY_INFO.address}</p>
                  <div className="flex items-center gap-2 text-vero-dark font-bold">
                    <Phone size={20} />
                    <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-vero-primary transition-colors">{COMPANY_INFO.phone}</a>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">Call or WhatsApp to order.</p>
                </motion.div>
              </Reveal>

              <Reveal delay={0.1}>
                <h3 className="text-2xl font-serif font-bold text-vero-dark mb-6">How to Use</h3>
                <ul className="space-y-4">
                  {[
                    "Apply directly on affected area",
                    "Massage gently for deeper absorption",
                    "Use consistently for best results",
                    "External use only"
                  ].map((step, idx) => (
                    <motion.li
                      key={idx}
                      whileHover={{ x: 8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="flex items-start gap-4 bg-white p-4 rounded-xl border border-vero-primary/5 shadow-sm cursor-default"
                    >
                      <div className="bg-gradient-to-br from-vero-primary to-vero-dark text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-md">
                        {idx + 1}
                      </div>
                      <span className="text-gray-700 pt-1.5">{step}</span>
                    </motion.li>
                  ))}
                </ul>
                <p className="text-sm text-gray-500 mt-5 italic">
                  Your consultant at Veromart will guide you if you need personalized instructions.
                </p>
              </Reveal>
            </div>

            <div className="flex flex-col justify-center">
              <Reveal delay={0.15}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative overflow-hidden bg-gradient-to-br from-vero-dark to-vero-primary p-10 rounded-[2rem] text-center text-white shadow-[0_24px_60px_-16px_rgba(13,92,77,0.55)]"
                >
                  <motion.div
                    aria-hidden

                    className="absolute -top-20 -right-20 w-64 h-64 bg-amber-300/25 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <div className="relative z-10">
                    <h3 className="text-3xl font-serif font-bold mb-4">Ready to Experience Natural Relief?</h3>
                    <p className="text-emerald-50/90 mb-8 text-lg">
                      Click the button below to order your bottle today and start your journey to less pain, reduced swelling, and better skin health.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={scrollToForm}
                      className="relative overflow-hidden bg-gradient-to-r from-amber-400 to-amber-300 text-emerald-950 px-10 py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 w-full shadow-[0_12px_40px_-8px_rgba(251,191,36,0.7)] group"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                      Order Now — {formatPrice(unitPrice)} <ArrowRight size={22} />
                    </motion.button>
                  </div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>




      {/* ================= WHY CHOOSE THIS PRODUCT (glassmorphism) ================= */}
      <section className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-br from-[#EAF6F1] via-white to-[#FFF7E6]">
        <motion.div
          aria-hidden
          className="absolute -top-24 -left-20 w-[26rem] h-[26rem] rounded-full bg-vero-primary/25 blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute -bottom-32 -right-16 w-[30rem] h-[30rem] rounded-full bg-amber-300/35 blur-3xl"
          animate={{ x: [0, -40, 0], y: [0, -25, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-emerald-200/40 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md border border-white/70 text-vero-dark font-semibold px-5 py-2 rounded-full text-sm mb-5 shadow-[0_8px_24px_-12px_rgba(13,92,77,0.4)]">
              <BadgeCheck size={16} className="text-vero-primary" />
              Why This Bottle Works
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-vero-dark mb-5">
              Why Choose Poke-Infused Castor Oil?
            </h2>
            <p className="max-w-3xl mx-auto text-gray-600 mb-6 text-lg leading-relaxed">
              One bottle, two of nature's hardest-working healers: cold-pressed castor oil, rich in anti-inflammatory
              ricinoleic acid, deeply infused with poke root (<span className="font-semibold text-vero-dark">Phytolacca americana</span>) —
              the herb medical herbalists have trusted for over a century to move stagnant lymph, calm inflammation and soften stubborn lumps.
            </p>
            <p className="max-w-2xl mx-auto text-gray-500 text-sm mb-12">
              Traditionally used to support people living with the conditions below — always guided by our naturopathic consultants.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {productBenefits.map((benefit, idx) => (
              <Reveal key={benefit.title} delay={idx * 0.07} y={20} className="h-full">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-white/70 bg-white/55 backdrop-blur-2xl p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-20px_rgba(13,92,77,0.45)] hover:border-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_28px_60px_-24px_rgba(13,92,77,0.6)] transition-shadow duration-300"
                >
                  <span aria-hidden className="pointer-events-none absolute -top-14 -right-10 h-36 w-36 rounded-full bg-gradient-to-br from-white/80 to-transparent blur-2xl" />
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 -bottom-24 h-40 bg-gradient-to-t from-vero-primary/10 to-transparent" />

                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-vero-primary to-vero-dark text-white flex items-center justify-center shadow-lg mb-5 group-hover:scale-105 transition-transform duration-300">
                      <benefit.icon size={22} />
                    </div>

                    <h3 className="text-lg font-serif font-bold text-vero-dark mb-2 leading-snug">{benefit.title}</h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-vero-primary mb-3">{benefit.ailments}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          {/* ===== Formula highlight — glass bar ===== */}
          <Reveal delay={0.1}>
            <div className="mt-12 md:mt-16 relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 backdrop-blur-2xl p-8 md:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_30px_70px_-30px_rgba(13,92,77,0.55)]">
              <span aria-hidden className="pointer-events-none absolute -top-20 -left-10 h-48 w-48 rounded-full bg-amber-200/50 blur-3xl" />
              <span aria-hidden className="pointer-events-none absolute -bottom-24 right-0 h-52 w-52 rounded-full bg-vero-primary/20 blur-3xl" />

              <div className="relative grid md:grid-cols-3 gap-8 md:gap-10 items-center">
                <div className="md:col-span-2">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-vero-dark mb-3">
                    One bottle. Two healers. Zero guesswork.
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Poke root is a restricted herb in professional herbal practice — it must be prepared and dosed correctly, never used raw.
                    Ours is infused in-house by qualified naturopaths and blended with cold-pressed castor oil so the two work together:
                    the oil carries deep, the poke root clears. That is the difference between a herbal remedy and a real formula.
                  </p>
                  <p className="text-xs text-gray-500 mt-4 leading-relaxed">
                    Traditional naturopathic use only — not a substitute for medical diagnosis or treatment. If you are pregnant, breastfeeding
                    or on prescription medication, speak with our consultant before use.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={scrollToForm}
                    className="w-full bg-gradient-to-r from-vero-primary to-vero-dark text-white py-4 rounded-2xl font-bold shadow-[0_14px_36px_-14px_rgba(13,92,77,0.8)] flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={18} /> Order Now — {formatPrice(unitPrice)}
                  </motion.button>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="w-full text-center border border-vero-dark/20 bg-white/70 backdrop-blur-md text-vero-dark py-3.5 rounded-2xl font-semibold hover:bg-white transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone size={16} /> Talk to a Consultant
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= ORDER FORM (Privyr integrated) ================= */}
      <section id="order-form" className="py-20 md:py-28 bg-gradient-to-br from-[#062E27] via-vero-dark to-[#0E6B57] relative overflow-hidden scroll-mt-6">
        <motion.div
          aria-hidden
          className="absolute -top-24 right-0 w-[26rem] h-[26rem] bg-amber-300/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          aria-hidden
          className="absolute bottom-0 -left-24 w-96 h-96 bg-vero-primary/40 rounded-full blur-3xl"
          animate={{ scale: [1.15, 1, 1.15] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <Reveal className="text-center mb-14">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/25 text-amber-300 font-semibold px-5 py-2 rounded-full text-sm mb-5">
              <Sparkles size={16} /> Limited Stock — Order Today
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Place Your <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-200 bg-clip-text text-transparent">Order</span>
            </h2>
            <p className="text-emerald-100/80 text-lg max-w-2xl mx-auto">
              Fill the form below and our team will contact you to confirm delivery. Payment instructions are sent after confirmation.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl rounded-[2rem] border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="grid md:grid-cols-5">
                {/* Product side */}
                <div className="md:col-span-2 bg-gradient-to-br from-white/10 to-transparent p-8 md:p-10 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-white/15">
                  <motion.img
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    src={formImage}
                    alt="Poke-Infused Castor Oil bottle"
                    className="w-full max-w-[240px] rounded-2xl shadow-2xl border-4 border-white/20 mb-6"
                  />
                  <h3 className="text-xl font-serif font-bold text-white mb-1">{productName}</h3>
                  <p className="text-emerald-100/70 text-sm mb-6">100% natural · External use</p>

                  {/* Quantity stepper */}
                  <div className="flex items-center gap-4 bg-white/10 border border-white/25 rounded-full px-3 py-2 mb-5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => changeQuantity(-1)}
                      disabled={quantity <= 1}
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-amber-300 hover:text-emerald-950 disabled:opacity-40 disabled:hover:bg-white/15 disabled:hover:text-white text-white flex items-center justify-center transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </motion.button>
                    <div className="text-center min-w-[70px]">
                      <p className="text-2xl font-bold text-white leading-none">{quantity}</p>
                      <p className="text-[11px] uppercase tracking-wider text-emerald-100/70 mt-1">bottle{quantity > 1 ? 's' : ''}</p>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => changeQuantity(1)}
                      className="w-9 h-9 rounded-full bg-white/15 hover:bg-amber-300 hover:text-emerald-950 text-white flex items-center justify-center transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </motion.button>
                  </div>

                  {/* Live total */}
                  <motion.div
                    key={totalAmount}
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    className="bg-gradient-to-r from-amber-300 to-yellow-100 bg-clip-text text-transparent text-4xl font-serif font-bold"
                  >
                    {formatPrice(totalAmount)}
                  </motion.div>
                  <p className="text-emerald-100/60 text-xs mt-2">{formatPrice(unitPrice)} × {quantity} bottle{quantity > 1 ? 's' : ''}</p>
                </div>

                {/* Form side */}
                <form onSubmit={handleSubmit} className="md:col-span-3 p-8 md:p-10 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-emerald-50 mb-1.5">Full Name</label>
                      <input
                        type="text" name="name" required
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white placeholder-emerald-100/40 focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-emerald-50 mb-1.5">Phone Number</label>
                      <input
                        type="tel" name="phone" required
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white placeholder-emerald-100/40 focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                        placeholder="e.g. 0806 000 0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-emerald-50 mb-1.5">Email Address</label>
                    <input
                      type="email" name="email" required
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white placeholder-emerald-100/40 focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="order-street" className="block text-sm font-semibold text-emerald-50 mb-1.5">Street / House Address</label>
                    <input
                      id="order-street"
                      type="text" name="street" required
                      autoComplete="address-line1"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white placeholder-emerald-100/40 focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                      placeholder="House number & street name"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                      <div>
                        <label htmlFor="order-state" className="block text-sm font-semibold text-emerald-50 mb-1.5">State</label>
                        <select
                          id="order-state"
                          name="state" required
                          value={selectedState}
                          onChange={(e) => handleStateChange(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                        >
                          <option value="" className="text-gray-900">Select your state</option>
                          {NIGERIAN_STATES.map((state) => (
                            <option key={state} value={state} className="text-gray-900">{state}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="order-city" className="block text-sm font-semibold text-emerald-50 mb-1.5">City / Town</label>
                        <select
                          id="order-city"
                          name="city" required
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          disabled={!selectedState}
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="" className="text-gray-900">
                            {selectedState ? 'Select your city / town' : 'Select a state first'}
                          </option>
                          {cityOptions.map((city) => (
                            <option key={city} value={city} className="text-gray-900">{city}</option>
                          ))}
                          {selectedState && (
                            <option value="Other" className="text-gray-900">Other (describe below)</option>
                          )}
                        </select>
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="order-landmark" className="block text-sm font-semibold text-emerald-50 mb-1.5">
                        Nearest Landmark <span className="font-normal text-emerald-100/60">(optional)</span>
                      </label>
                      <input
                        id="order-landmark"
                        type="text" name="landmark"
                        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/25 text-white placeholder-emerald-100/40 focus:ring-2 focus:ring-amber-300 focus:border-amber-300 focus:outline-none transition"
                        placeholder="e.g. Near Ariaria Market"
                      />
                    </div>

                    <p className="flex items-start gap-2 text-xs text-emerald-100/70 mt-5">
                      <MapPin size={14} className="mt-0.5 flex-shrink-0 text-amber-300" />
                      We deliver nationwide across Nigeria. Your state and city let us confirm delivery time and cost before dispatch.
                    </p>
                  </div>

                  {submitError && (
                    <motion.p
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-300 bg-red-500/15 border border-red-400/30 rounded-xl px-4 py-3"
                    >
                      {submitError}
                    </motion.p>
                  )}

                  <motion.button
                    whileHover={{ scale: isSubmitting ? 1 : 1.02, y: isSubmitting ? 0 : -2 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className={`relative overflow-hidden w-full bg-gradient-to-r from-amber-400 to-amber-300 text-emerald-950 py-4 rounded-2xl font-bold text-lg shadow-[0_12px_40px_-8px_rgba(251,191,36,0.7)] flex items-center justify-center gap-2 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <Send size={19} />
                    {isSubmitting ? 'Placing Order...' : `Confirm Order — ${formatPrice(totalAmount)}`}
                  </motion.button>

                  <p className="text-xs text-emerald-100/60 text-center">
                    We respond fast during business hours (Mon–Sat: 8am–5pm).
                  </p>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default PokeOilLanding;
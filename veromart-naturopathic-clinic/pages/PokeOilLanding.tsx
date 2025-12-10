
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { CheckCircle2, ShoppingBag, X, Calculator, ShieldCheck, Heart, Leaf, MapPin, Phone, MessageCircle, Users, ZoomIn } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
};

const formatPrice = (amount: number): string => {
  return '₦' + amount.toLocaleString();
};

interface DistributorLocation {
  name: string;
  phones: string[];
}

interface RegionDistributors {
  region: string;
  locations: DistributorLocation[];
}

const DISTRIBUTORS: RegionDistributors[] = [
  { 
    region: "Abia State", 
    locations: [{ name: "Aba (Main Office)", phones: ["+2348060972911"] }] 
  },
  { 
    region: "Lagos State", 
    locations: [
      { name: "Iyana Ipaja", phones: ["+2347084460654", "+2348139209515"] },
      { name: "Oshodi", phones: ["+2348037734496"] },
      { name: "Surulere", phones: ["+2349126443495", "+2348035412915"] },
      { name: "Festac", phones: ["+2348036974019"] },
      { name: "Alaba International", phones: ["+2348066708147", "+2348035733430"] },
      { name: "Idumota/Balogun", phones: ["+2348023138119"] },
      { name: "Ojodu Berger", phones: ["+2348037633794"] }
    ]
  },
  { 
    region: "Abuja (FCT)", 
    locations: [
      { name: "Dutse", phones: ["+2349050049913"] },
      { name: "Kubwa", phones: ["+2348068091804"] },
      { name: "Lugbe", phones: ["+2348035992630"] },
      { name: "Garki", phones: ["+2349056667472"] }
    ]
  },
  { 
    region: "Rivers State (Port Harcourt)", 
    locations: [
      { name: "Aba Road", phones: ["+2348064321556"] },
      { name: "Okirika", phones: ["+2347065505373"] },
      { name: "Rumudara", phones: ["+2349053573141"] }
    ]
  },
  { 
    region: "Delta State", 
    locations: [
      { name: "Warri", phones: ["+2348123858563"] },
      { name: "Asaba", phones: ["+2347035901508", "+2349068626819"] },
      { name: "Agbor", phones: ["+2348166240856"] },
      { name: "Ughelli", phones: ["+2348035992630"] }
    ] 
  },
  { 
    region: "Edo State", 
    locations: [{ name: "Benin City", phones: ["+2347065418852", "+2349022828624"] }] 
  },
  { 
    region: "Anambra State", 
    locations: [
      { name: "Onitsha", phones: ["+2348035456758", "+2348033452546"] },
      { name: "Okija/Ihiala", phones: ["+2348122467689"] }
    ]
  },
  { 
    region: "Enugu State", 
    locations: [
      { name: "Independent Layout", phones: ["+2347069588055"] },
      { name: "New Haven", phones: ["+2348066328698"] },
      { name: "Emene", phones: ["+2347039468988"] }
    ]
  },
  { 
    region: "Ogun State", 
    locations: [
      { name: "Magboro", phones: ["+2348033157531"] },
      { name: "Sagamu", phones: ["+2348033710761"] }
    ]
  },
  { 
    region: "Oyo State", 
    locations: [{ name: "Ibadan", phones: ["+2348053721888", "+2348066925045"] }] 
  },
  { 
    region: "Akwa Ibom State", 
    locations: [
      { name: "Uyo", phones: ["+2348032485282"] },
      { name: "Eket", phones: ["+2348065233384"] }
    ]
  },
  { 
    region: "Imo State", 
    locations: [{ name: "Owerri", phones: ["+2349037435872", "+2348032359429"] }] 
  },
  { 
    region: "Cross River State", 
    locations: [{ name: "Calabar", phones: ["+2348068281205"] }] 
  },
  { 
    region: "Ekiti State", 
    locations: [{ name: "Ado Ekiti", phones: ["+2347066558233", "08023655276"] }] 
  },
  { 
    region: "Osun State", 
    locations: [{ name: "General", phones: ["+2348062177784"] }] 
  },
  { 
    region: "Benue State", 
    locations: [{ name: "General", phones: ["+2349131269638"] }] 
  }
];

const TESTIMONIAL_IMAGES = [
  "https://i.ibb.co/yBdPGJ4v/Whats-App-Image-2025-12-08-at-4-53-51-PM.jpg",
  "https://i.ibb.co/7tShdxFx/Whats-App-Image-2025-12-08-at-4-53-51-PM-1.jpg",
  "https://i.ibb.co/nMPR0J9T/Whats-App-Image-2025-12-08-at-4-53-52-PM.jpg",
  "https://i.ibb.co/2YPN59SB/Whats-App-Image-2025-12-08-at-4-55-58-PM.jpg",
  "https://i.ibb.co/bjFjRPkN/Whats-App-Image-2025-12-08-at-4-55-59-PM.jpg",
  "https://i.ibb.co/qHhkLw2/Whats-App-Image-2025-12-08-at-4-56-00-PM.jpg",
  "https://i.ibb.co/fGC1hpwS/Whats-App-Image-2025-12-08-at-4-53-48-PM.jpg",
  "https://i.ibb.co/fVwjVNjD/Whats-App-Image-2025-12-08-at-4-53-50-PM.jpg",
  "https://i.ibb.co/GQ9Rw5wW/Whats-App-Image-2025-12-08-at-4-53-50-PM-1.jpg"
];

const PokeOilLanding: React.FC = () => {
  const navigate = useNavigate();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const unitPrice = 15000;
  const totalAmount = unitPrice * quantity;
  const productName = "Poke-Infused Castor Oil";
  const productImage = "https://i.ibb.co/dwrDPrdY/Whats-App-Image-2025-12-07-at-2-52-23-PM.jpg";

  const openCheckout = () => {
    setQuantity(1);
    setIsCheckoutOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    document.body.style.overflow = 'unset';
  };

  const openImageModal = (img: string) => {
    setSelectedImage(img);
    document.body.style.overflow = 'hidden';
  };

  const closeImageModal = () => {
    setSelectedImage(null);
    if (!isCheckoutOpen) {
      document.body.style.overflow = 'unset';
    }
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const val = parseInt(e.target.value, 10);
    setQuantity(val > 0 ? val : 1);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mkgdzgyp", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        const name = formData.get('name') as string;
        closeCheckout(); 
        navigate(`/thank-you-order?name=${encodeURIComponent(name)}`);
      } else {
        alert("There was a problem placing your order. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was a network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO 
        title="Poke-Infused Castor Oil" 
        description="Say Goodbye to Fibroid Pain, Swollen Nodes & Skin Issues — Naturally! A powerful herbal remedy from Veromart Naturopathic Clinic."
      />

      {/* Hero Section */}
      <section className="bg-vero-bg py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <span className="inline-block bg-vero-primary/10 text-vero-primary font-bold px-4 py-1 rounded-full text-sm mb-6">
                ✨ New Powerful Remedy
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-vero-dark mb-6 leading-tight">
                Poke-Infused Castor Oil
              </h1>
              <h2 className="text-xl md:text-2xl font-bold text-gray-700 mb-6">
                Say Goodbye to Fibroid Pain, Swollen Nodes & Skin Issues — Naturally!
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Welcome to Veromart Naturopathic Clinic, where nature meets science to heal your body the natural way. Our Poke-Infused Castor Oil is a powerful herbal remedy crafted to help you find relief from stubborn health challenges — gently, effectively, and without harmful side effects.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={openCheckout}
                  className="bg-vero-dark text-white px-8 py-4 rounded-full font-bold hover:bg-vero-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={20} /> Order Now - ₦15,000
                </button>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <img 
                src={productImage} 
                alt="Poke-Infused Castor Oil" 
                className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-vero-dark text-center mb-4">
              ⭐ What This Natural Remedy Helps With
            </h2>
            <p className="text-gray-600 text-center text-lg mb-12">
              Our herbal formula is specially infused to support your body in healing naturally. Whether you're dealing with internal pains, lumps, or inflammatory issues, this remedy is designed to help bring your body back to balance.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Shrinks Fibroids & Ovarian Cysts",
                "Clears Swollen Lymph Nodes & Nodules",
                "Relieves Arthritis, Joint & Muscle Pain",
                "Heals Goiter, Lipoma & Various Skin Conditions",
                "Supports Hormonal Balance & Detoxification"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-4 p-6 bg-vero-bg rounded-xl border border-vero-primary/10">
                  <div className="bg-white p-2 rounded-full text-vero-primary shadow-sm">
                    <CheckCircle2 size={24} />
                  </div>
                  <p className="text-lg font-bold text-gray-800 pt-1">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Unique Selling Points */}
      <section className="py-16 bg-vero-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-vero-primary/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
               <h2 className="text-3xl md:text-4xl font-bold mb-6">🧴 What Makes Poke-Infused Castor Oil Unique?</h2>
               <p className="text-xl text-vero-light mb-8">
                 Unlike regular castor oil, this herbal blend is enriched with Poke Root Extract, a potent traditional herb known for its lymphatic-cleansing and anti-inflammatory properties.
               </p>
               <ul className="space-y-4">
                 {[
                   "Penetrates deeply into tissues",
                   "Dissolves blockages naturally",
                   "Supports healthy circulation",
                   "Encourages faster healing"
                 ].map((item, idx) => (
                   <li key={idx} className="flex items-center gap-3">
                     <Leaf className="text-vero-primary" />
                     <span className="text-lg">{item}</span>
                   </li>
                 ))}
               </ul>
               <p className="mt-8 font-semibold text-lg text-vero-accent border-l-4 border-vero-primary pl-4">
                 A 100% natural, external-use remedy that works with your body — not against it.
               </p>
            </div>
            <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center">
              <h3 className="text-2xl font-bold mb-4">Special Price</h3>
              <img 
                src="https://i.ibb.co/g5cqCp3/Veromart-Naturopathic-Solutions-1.png"
                alt="Poke-Infused Castor Oil Bottle"
                className="w-48 h-auto mx-auto mb-6 rounded-xl shadow-lg border border-white/30"
              />
              <p className="text-5xl font-bold text-vero-accent mb-2">₦15,000</p>
              <p className="text-vero-light mb-8">Only</p>
              <p className="text-xl font-medium mb-8">Affordable. Powerful. Natural.</p>
              <button 
                onClick={openCheckout}
                className="w-full bg-white text-vero-dark py-4 rounded-xl font-bold hover:bg-vero-primary hover:text-white transition-all shadow-lg text-xl"
              >
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Visual Showcase */}
      <section className="py-16 bg-vero-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/50">
            <img 
              src="https://i.ibb.co/vCP0Z1zZ/Veromart-Naturopathic-Solutions-2-1.png" 
              alt="Poke-Infused Castor Oil Product View" 
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </section>

      {/* Distributors Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-vero-primary font-bold tracking-wider uppercase text-sm mb-2 block">Available Nationwide</span>
            <h2 className="text-3xl md:text-4xl font-bold text-vero-dark mb-4">
              Trusted Distributors Near You
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Contact an authorized distributor in your location to pick up your bottle today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {DISTRIBUTORS.map((dist, idx) => (
              <div key={idx} className="bg-vero-bg rounded-xl border border-vero-primary/10 overflow-hidden hover:shadow-lg transition-all">
                <div className="bg-vero-dark text-white p-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <MapPin size={20} className="text-vero-primary" />
                    {dist.region}
                  </h3>
                </div>
                <div className="p-4 space-y-4">
                  {dist.locations.map((loc, locIdx) => (
                    <div key={locIdx} className="border-b border-gray-200 last:border-0 pb-3 last:pb-0">
                      <p className="font-bold text-gray-800 mb-2">{loc.name}</p>
                      <div className="flex flex-col gap-2">
                        {loc.phones.map((phone, pIdx) => (
                          <a 
                            key={pIdx} 
                            href={`tel:${phone}`} 
                            className="flex items-center gap-2 text-vero-primary hover:text-vero-dark transition-colors font-medium text-sm"
                          >
                            <Phone size={14} /> {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-vero-primary/10 p-6 rounded-xl text-center max-w-2xl mx-auto border border-vero-primary/20">
            <h4 className="text-lg font-bold text-vero-dark mb-2">Want to Become a Distributor?</h4>
            <p className="text-gray-700 mb-4">We are looking for partners in more locations. Join the Veromart family today.</p>
            <a 
               href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=I%20am%20interested%20in%20becoming%20a%20Veromart%20distributor`}
               className="inline-flex items-center gap-2 text-vero-primary font-bold hover:underline"
            >
              Contact Us <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* WhatsApp Group CTA */}
      <section className="bg-gradient-to-r from-[#25D366] to-[#128C7E] py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
             <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
               <Users size={32} />
             </div>
             <h2 className="text-2xl md:text-4xl font-bold mb-4">Join Our Healthy Living Community</h2>
             <p className="text-lg md:text-xl mb-8 opacity-90">
               Get exclusive health tips, free naturopathic lectures, and updates on new remedies directly on WhatsApp.
             </p>
             <a 
               href="https://chat.whatsapp.com/C1nMkIywEIzEa9rR3NBf6T?mode=ac_t"
               target="_blank"
               rel="noopener noreferrer"
               className="inline-flex items-center gap-3 bg-white text-[#128C7E] px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all shadow-lg"
             >
               <MessageCircle size={24} />
               Click to Join Group
             </a>
          </div>
        </div>
      </section>

      {/* How to Use Section (Updated Layout) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-bold text-vero-dark mb-4">📦 How to Use</h3>
              <p className="text-gray-600">Simple steps for maximum healing.</p>
            </div>
            
            <div className="bg-vero-bg rounded-2xl p-8 md:p-10 border border-vero-primary/20">
              <ul className="grid md:grid-cols-2 gap-6">
                {[
                  "Apply directly on affected area (fibroids, lumps, joints)",
                  "Massage gently for deeper absorption into tissues",
                  "Use consistently twice daily for best results",
                  "For external use only — do not ingest"
                ].map((step, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="bg-vero-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm">
                      {idx + 1}
                    </div>
                    <span className="text-gray-800 text-lg">{step}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-vero-primary/20 text-center">
                <p className="text-sm text-gray-500 italic">
                  * Your consultant at Veromart will guide you if you need personalized instructions.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <h3 className="text-2xl font-bold text-vero-dark mb-6">Ready to Experience Natural Relief?</h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Click the button below to order your bottle today and start your journey to less pain, reduced swelling, and better skin health.
              </p>
               <button 
                  onClick={openCheckout}
                  className="bg-vero-dark text-white px-8 py-5 rounded-xl font-bold hover:bg-vero-primary transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-xl flex items-center justify-center gap-3 w-full md:w-auto mx-auto"
                >
                  Order Now – ₦15,000
                </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Veromart */}
      <section className="py-16 bg-vero-bg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-vero-dark mb-8">🌱 Why Choose Veromart?</h2>
          <p className="max-w-3xl mx-auto text-gray-700 mb-10 text-lg">
            At Veromart Naturopathic Clinic, we believe in root-cause healing, using time-tested nature-based solutions supported by modern naturopathic science.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <Leaf className="text-vero-primary w-10 h-10 mx-auto mb-3" />
               <h4 className="font-bold text-gray-800">100% Natural</h4>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <ShieldCheck className="text-vero-primary w-10 h-10 mx-auto mb-3" />
               <h4 className="font-bold text-gray-800">Safe & Non-Invasive</h4>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <CheckCircle2 className="text-vero-primary w-10 h-10 mx-auto mb-3" />
               <h4 className="font-bold text-gray-800">Highly Effective</h4>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm">
               <Heart className="text-vero-primary w-10 h-10 mx-auto mb-3" />
               <h4 className="font-bold text-gray-800">Expert Guided</h4>
             </div>
          </div>
        </div>
      </section>

      {/* Real Results - WhatsApp Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-vero-primary font-bold tracking-wider uppercase text-sm mb-2 block">Real Stories</span>
            <h2 className="text-3xl md:text-4xl font-bold text-vero-dark mb-4">See What Our Customers Are Saying</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-2">
              Don't just take our word for it. Here are real conversations from happy clients who have experienced relief.
            </p>
            <p className="text-sm text-vero-primary font-semibold flex items-center justify-center gap-1">
              <ZoomIn size={16} /> Click on any image to zoom in
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIAL_IMAGES.map((img, idx) => (
              <div 
                key={idx} 
                className="bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group relative"
                onClick={() => openImageModal(img)}
              >
                <img 
                  src={img} 
                  alt={`Customer Testimonial ${idx + 1}`} 
                  className="w-full h-auto object-contain bg-white group-hover:scale-105 transition-transform duration-500" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="bg-white/90 text-vero-dark p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100 shadow-lg">
                        <ZoomIn size={24} />
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in cursor-pointer"
          onClick={closeCheckout}
        >
          <div 
            className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-slide-up relative max-h-[90vh] overflow-y-auto cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              type="button"
              onClick={closeCheckout}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-600 transition-colors bg-white rounded-full p-2 z-50 shadow-md"
              aria-label="Close checkout"
            >
              <X size={20} />
            </button>
            
            <div className="bg-vero-dark text-white p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShoppingBag size={100} />
              </div>
              <h3 className="text-xl font-bold relative z-10">Complete Your Order</h3>
              <p className="text-vero-light text-sm mt-1 relative z-10">
                {productName}
              </p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="_subject" value={`New Order: ${productName}`} />
                <input type="hidden" name="product_name" value={productName} />
                <input type="hidden" name="unit_price" value={formatPrice(unitPrice)} />
                <input type="hidden" name="calculated_total" value={formatPrice(totalAmount)} />

                <div className="flex items-center gap-4 bg-vero-bg p-4 rounded-xl mb-4 border border-vero-primary/20">
                  <img src={productImage} alt="Product" className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-bold text-vero-dark">{productName}</p>
                    <p className="text-sm text-gray-600">Unit Price: <span className="font-semibold">{formatPrice(unitPrice)}</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" name="phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none" />
                </div>

                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                     <div className="w-1/2 pr-2">
                       <label className="block text-sm font-bold text-gray-700 mb-1">Quantity</label>
                       <div className="relative">
                         <input 
                           type="number" 
                           name="quantity" 
                           min="1" 
                           max="100"
                           value={quantity}
                           onChange={handleQuantityChange}
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none font-bold text-lg"
                         />
                         <span className="absolute right-8 top-1/2 -translate-y-1/2 text-xs text-gray-400 pointer-events-none">Bottles</span>
                       </div>
                     </div>
                     <div className="w-1/2 pl-2 text-right">
                        <label className="block text-sm font-bold text-gray-700 mb-1">Total Amount</label>
                        <div className="text-2xl font-bold text-vero-primary flex items-center justify-end gap-2">
                          {formatPrice(totalAmount)}
                        </div>
                     </div>
                  </div>
                  <div className="text-xs text-gray-500 flex items-center justify-end gap-1">
                    <Calculator size={12} />
                    <span>{formatPrice(unitPrice)} x {quantity} bottle{quantity > 1 ? 's' : ''}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                  <textarea name="address" rows={2} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none"></textarea>
                </div>

                <div className="pt-2">
                   <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full bg-vero-dark text-white py-3 rounded-lg font-bold hover:bg-vero-primary transition-all shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                   >
                     <span>{isSubmitting ? 'Processing...' : 'Confirm Order'}</span>
                     {!isSubmitting && <span className="bg-white/20 px-2 py-0.5 rounded text-sm">{formatPrice(totalAmount)}</span>}
                   </button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-2">Payment instructions will be sent after order confirmation.</p>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Image Zoom Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in cursor-zoom-out"
          onClick={closeImageModal}
        >
          <button 
            type="button"
            onClick={closeImageModal}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2 z-50 backdrop-blur-md"
            aria-label="Close zoom"
          >
            <X size={32} />
          </button>
          
          <img 
            src={selectedImage} 
            alt="Testimonial Full View" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl animate-scale-up cursor-default"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default PokeOilLanding;

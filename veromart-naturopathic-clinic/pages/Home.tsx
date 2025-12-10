
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICES, TESTIMONIALS, PRODUCTS } from '../constants';
import { Product } from '../types';
import { CheckCircle2, ArrowRight, Sparkles, X, ShoppingBag, Calculator, Instagram } from 'lucide-react';

// Helper to parse "₦3,500" to 3500
const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
};

// Helper to format 3500 to "₦3,500"
const formatPrice = (amount: number): string => {
  return '₦' + amount.toLocaleString();
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  // Select the first product as the featured one (Now Poke-Infused Castor Oil)
  const featuredProduct = PRODUCTS[0];

  // Checkout State Logic (kept for flexibility, though featured product now links to landing page)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quantity, setQuantity] = useState<number>(1);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (featuredProduct) {
      const unitPrice = parsePrice(featuredProduct.price);
      setTotalAmount(unitPrice * quantity);
    }
  }, [quantity, featuredProduct]);

  const openCheckout = () => {
    setQuantity(1);
    setIsCheckoutOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    document.body.style.overflow = 'unset';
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
        closeCheckout(); // Close modal first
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
        title="Home" 
        description="Welcome to Veromart Naturopathic Clinic. We combine ancient natural wisdom with modern naturopathic science to help you regain your health naturally."
      />

      {/* Hero Section - Light Theme with Whitish Overlay */}
      <section className="relative w-full bg-white overflow-hidden group min-h-[500px] md:min-h-[80vh] flex items-center">
        {/* Background Image with Ken Burns */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://i.ibb.co/M5sg8bt1/Veromart-Naturopathic-Solutions-9-1.jpg"
            alt="Veromart Naturopathic Clinic - Where Nature Heals"
            className="w-full h-full object-cover animate-ken-burns origin-center"
          />
          {/* Transparent Whitish Overlay */}
          <div className="absolute inset-0 bg-white/85 z-10"></div>
        </div>
        
        {/* Text Content Overlay */}
        <div className="container relative z-20 px-4 mx-auto text-center flex flex-col justify-center h-full py-8 md:py-16">
           <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-vero-dark mb-2 md:mb-5 leading-tight drop-shadow-sm">
            Welcome to Veromart<br/>Naturopathic Clinic
          </h1>
          
          <h2 className="text-lg md:text-3xl font-semibold text-vero-primary mb-3 md:mb-5">
            Where Nature Heals… The Veromart Way.
          </h2>
          
          <p className="text-gray-700 text-sm md:text-lg max-w-3xl mx-auto mb-4 md:mb-8 leading-relaxed font-medium">
            At Veromart, we combine ancient natural wisdom with modern naturopathic science to help you regain your health, revive your vitality, and restore your body back to balance — naturally.
          </p>
          
          <div className="inline-block bg-vero-dark/5 backdrop-blur-sm rounded-full px-4 py-1.5 md:px-6 md:py-2 mb-6 md:mb-10 border border-vero-dark/10">
             <p className="text-gray-700 text-xs md:text-sm font-semibold">
               📍 34 Faulks Road, Aba by Nwachukwu
             </p>
          </div>

          <div className="flex items-center gap-3 md:gap-4 justify-center w-full max-w-[300px] mx-auto md:max-w-none">
            <Link 
              to="/products" 
              className="flex-1 md:flex-none w-full md:w-fit bg-vero-primary text-white px-4 py-3 md:px-8 md:py-4 rounded-full text-sm md:text-lg font-bold hover:bg-vero-dark transition-all shadow-lg transform hover:-translate-y-1 flex justify-center items-center text-center whitespace-nowrap"
            >
              Our Products
            </Link>
            <Link 
              to="/services" 
              className="flex-1 md:flex-none w-full md:w-fit bg-transparent border-2 border-vero-dark text-vero-dark px-4 py-3 md:px-8 md:py-4 rounded-full text-sm md:text-lg font-bold hover:bg-vero-dark hover:text-white transition-all shadow-lg flex justify-center items-center text-center whitespace-nowrap"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <img 
              src="https://i.ibb.co/fzpf1dF1/Veromart-1.jpg" 
              alt="Natural Healing" 
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
          <div>
            <h2 className="text-2xl md:text-4xl font-bold text-vero-dark mb-4 md:mb-6">Who We Are</h2>
            <p className="text-gray-700 mb-4 md:mb-6 text-base md:text-lg leading-relaxed">
              Veromart Naturopathic Solutions is a holistic wellness center dedicated to helping people heal naturally through herbs, nutrition, detox, energy medicine, and traditional naturopathic therapies.
            </p>
            <p className="text-gray-700 mb-6 md:mb-8 text-base md:text-lg leading-relaxed">
              We believe the body is designed to heal itself — it only needs the right natural support.
            </p>
            <div className="bg-vero-bg p-6 rounded-xl border-l-4 border-vero-primary mb-8">
              <h3 className="font-bold text-vero-dark text-lg md:text-xl mb-2">Our Mission</h3>
              <p className="text-gray-700 text-sm md:text-base">To restore health, revive hope, and bring healing to families using the safest, most effective natural methods.</p>
            </div>
            <Link to="/about" className="text-vero-primary font-bold hover:text-vero-dark underline">Learn more about us</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-vero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-vero-dark mb-4">Why Choose Veromart?</h2>
            <div className="w-24 h-1 bg-vero-primary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              "100% natural, root-cause healing",
              "Personalized therapies tailored to your body",
              "Experienced naturopathic practitioners",
              "Gentle but powerful herbal medicine",
              "Safe, non-invasive therapies",
              "Testimony-backed healing results"
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 p-5 md:p-6 bg-white rounded-xl hover:shadow-md transition-shadow">
                <CheckCircle2 className="text-vero-primary flex-shrink-0" size={24} />
                <p className="text-base md:text-lg font-medium text-gray-800">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview - WITH IMAGES - LIMITED TO 6 */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-vero-dark mb-4">Our Natural Healing Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">Comprehensive holistic care designed to restore balance to your body.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {SERVICES.slice(0, 6).map(service => (
              <Link 
                key={service.id} 
                to={`/services/${service.slug}`}
                className="group relative bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col h-full overflow-hidden"
              >
                {/* Image Section */}
                <div className="relative w-full h-56 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-vero-dark/10 group-hover:bg-vero-primary/20 transition-colors duration-300"></div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-vero-primary transition-colors">{service.title}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 flex-grow">{service.shortDescription}</p>
                  
                  <div className="flex items-center text-vero-primary text-sm font-bold mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    Learn More <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/services" className="inline-flex items-center gap-2 bg-vero-dark text-white px-8 py-3 rounded-full font-bold hover:bg-vero-primary transition-all shadow-md hover:shadow-lg">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Healing Gallery Section */}
      <section className="py-16 md:py-20 bg-vero-bg">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
             <span className="text-vero-primary font-bold tracking-wider uppercase text-xs md:text-sm mb-2 block">A Glimpse of Wellness</span>
             <h2 className="text-2xl md:text-4xl font-bold text-vero-dark">Moments of Natural Healing</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {[
              "https://i.ibb.co/vxMgLv7z/Veromart-Naturopathic-Solutions-4-1.jpg",
              "https://i.ibb.co/vxMgLv7z/Veromart-Naturopathic-Solutions-4-1.jpg",
              "https://i.ibb.co/Y4FZmBDz/Veromart-Naturopathic-Solutions-5.jpg",
              "https://i.ibb.co/ZpGHTypM/Veromart-Naturopathic-Solutions-6.jpg",
              "https://i.ibb.co/XfpHnMpJ/Veromart-Naturopathic-Solutions-7.jpg",
              "https://i.ibb.co/n8KTS42B/Veromart-Naturopathic-Solutions-8.jpg"
            ].map((imgUrl, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-md aspect-[4/3] cursor-pointer">
                <img 
                  src={imgUrl} 
                  alt={`Veromart Gallery ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-vero-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white transform scale-0 group-hover:scale-100 transition-transform duration-300">
                     <Instagram size={24} />
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Section */}
      <section className="py-16 md:py-24 bg-vero-accent overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-vero-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-vero-dark/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            {/* Image Container - Full width/height, no cropping */}
            <div className="w-full md:w-1/2 relative group">
              <img 
                src={featuredProduct.image} 
                alt={featuredProduct.name}
                className="relative rounded-2xl shadow-2xl w-full h-auto object-contain transform transition-transform duration-500 group-hover:-translate-y-2"
              />
            </div>

            <div className="w-full md:w-1/2 text-center md:text-left">
              <span className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-white text-vero-primary font-bold text-sm mb-6 border border-vero-primary/20 shadow-sm">
                <Sparkles size={16} /> Latest Powerful Remedy
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-vero-dark mb-4">
                {featuredProduct.name}
              </h2>
              <p className="text-2xl font-bold text-vero-primary mb-6">
                {featuredProduct.price}
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                {featuredProduct.description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  to="/poke-infused-castor-oil"
                  className="bg-vero-dark text-white px-8 py-4 rounded-full font-bold hover:bg-vero-primary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center"
                >
                  Learn More
                </Link>
                <Link 
                  to="/products" 
                  className="bg-transparent text-vero-dark border-2 border-vero-dark px-8 py-4 rounded-full font-bold hover:bg-vero-dark hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  View All Products <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-vero-dark text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold mb-8 md:mb-12">What Our Clients Say</h2>
          <div className="space-y-6 md:space-y-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-vero-primary/20 p-6 md:p-8 rounded-2xl backdrop-blur-sm">
                <p className="text-lg md:text-2xl italic mb-4 md:mb-6">"{t.text}"</p>
                <p className="font-semibold text-vero-light text-sm md:text-base">— {t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Checkout Popout Modal (Local) */}
      {/* Kept here in case we want to use it for other products later, 
          but currently 'Learn More' links to the landing page, so this won't be triggered by the main button. 
      */}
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
                {featuredProduct.name}
              </p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hidden fields for order context */}
                <input type="hidden" name="_subject" value={`New Juice Order: ${featuredProduct.name}`} />
                <input type="hidden" name="product_name" value={featuredProduct.name} />
                <input type="hidden" name="unit_price" value={featuredProduct.price} />
                <input type="hidden" name="calculated_total" value={formatPrice(totalAmount)} />

                {/* Product Summary */}
                <div className="flex items-center gap-4 bg-vero-bg p-4 rounded-xl mb-4 border border-vero-primary/20">
                  <img src={featuredProduct.image} alt="Product" className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-bold text-vero-dark">{featuredProduct.name}</p>
                    <p className="text-sm text-gray-600">Unit Price: <span className="font-semibold">{featuredProduct.price}</span></p>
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

                {/* Dynamic Quantity & Total Section */}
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
                    <span>{featuredProduct.price} x {quantity} bottle{quantity > 1 ? 's' : ''}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                  <textarea name="address" rows={2} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vero-primary focus:outline-none"></textarea>
                </div>

                <div className="pt-2">
                   <button type="submit" disabled={isSubmitting} className={`w-full bg-vero-dark text-white py-3 rounded-lg font-bold hover:bg-vero-primary transition-all shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}>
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
    </>
  );
};

export default Home;

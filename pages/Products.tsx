import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { X, ShoppingBag, Calculator } from 'lucide-react';

// Helper to parse "₦3,500" to 3500
const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
};

// Helper to format 3500 to "₦3,500"
const formatPrice = (amount: number): string => {
  return '₦' + amount.toLocaleString();
};

const Products: React.FC = () => {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update total whenever quantity or product changes
  useEffect(() => {
    if (selectedProduct) {
      const unitPrice = parsePrice(selectedProduct.price);
      setTotalAmount(unitPrice * quantity);
    }
  }, [quantity, selectedProduct]);

  const openCheckout = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1); // Reset quantity to 1
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  };

  const closeCheckout = () => {
    setSelectedProduct(null);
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
        title="Our Products" 
        description="Order our healing juices: Vital Boost, Beet-Rust, Glow-Up, and Sparkling Tropical Bliss."
      />

      <div className="bg-vero-bg py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-vero-dark mb-6">Our Products</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Healing drinks for energy, skin glow, blood building, detox, and vitality.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col">
                <div className="overflow-hidden h-64 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-vero-dark mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-vero-primary">{product.price}</span>
                    <button 
                      onClick={() => openCheckout(product)}
                      className="bg-vero-dark text-white px-4 py-2 rounded-lg font-semibold hover:bg-vero-primary transition-colors text-sm shadow-md"
                    >
                      ORDER NOW
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checkout Popout Modal */}
      {selectedProduct && (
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
                {selectedProduct.name}
              </p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Hidden fields for order context */}
                <input type="hidden" name="_subject" value={`New Juice Order: ${selectedProduct.name}`} />
                <input type="hidden" name="product_name" value={selectedProduct.name} />
                <input type="hidden" name="unit_price" value={selectedProduct.price} />
                <input type="hidden" name="calculated_total" value={formatPrice(totalAmount)} />

                {/* Product Summary */}
                <div className="flex items-center gap-4 bg-vero-bg p-4 rounded-xl mb-4 border border-vero-primary/20">
                  <img src={selectedProduct.image} alt="Product" className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-bold text-vero-dark">{selectedProduct.name}</p>
                    <p className="text-sm text-gray-600">Unit Price: <span className="font-semibold">{selectedProduct.price}</span></p>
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
                    <span>{selectedProduct.price} x {quantity} bottle{quantity > 1 ? 's' : ''}</span>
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
    </>
  );
};

export default Products;
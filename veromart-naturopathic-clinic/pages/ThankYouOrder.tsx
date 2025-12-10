import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { ShoppingBag } from 'lucide-react';

const ThankYouOrder: React.FC = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name');
  
  // Extract first name for a friendlier message if a full name is provided
  const firstName = name ? name.split(' ')[0] : '';

  return (
    <>
      <SEO title="Order Received" description="Thank you for your order." />
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-vero-bg px-4 py-16 text-center">
        <div className="bg-white p-6 rounded-full mb-6 shadow-md animate-slide-up">
           <ShoppingBag size={60} className="text-vero-primary" />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-vero-dark mb-4">
          Order Placed Successfully{firstName ? `, ${firstName}` : ''}!
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-lg">
          Your healing order has been recorded. We will contact you shortly via phone or WhatsApp to arrange payment and delivery.
        </p>
        <Link to="/products" className="bg-vero-dark text-white px-8 py-3 rounded-full font-bold hover:bg-vero-primary transition-colors shadow-lg">
          Continue Shopping
        </Link>
      </div>
    </>
  );
};

export default ThankYouOrder;
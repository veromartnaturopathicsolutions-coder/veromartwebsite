import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import { CheckCircle } from 'lucide-react';

const ThankYouBooking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const name = searchParams.get('name');

  return (
    <>
      <SEO title="Booking Received" description="Thank you for booking with Veromart." />
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-vero-bg px-4 py-16 text-center">
        <CheckCircle size={80} className="text-vero-primary mb-6 animate-slide-up" />
        <h1 className="text-3xl md:text-5xl font-bold text-vero-dark mb-4">
          Request Received{name ? `, ${name}` : ''}!
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-lg">
          Thank you for choosing Veromart. We have received your booking request. Our team will contact you shortly to confirm your appointment time.
        </p>
        <Link to="/" className="bg-vero-dark text-white px-8 py-3 rounded-full font-bold hover:bg-vero-primary transition-colors shadow-lg">
          Return Home
        </Link>
      </div>
    </>
  );
};

export default ThankYouBooking;
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICES } from '../constants';

const BookAppointment: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const preSelectedServiceSlug = queryParams.get('service');
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("https://formspree.io/f/mrbnlbjd", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        const firstName = formData.get('firstName') as string;
        form.reset();
        navigate(`/thank-you-booking?name=${encodeURIComponent(firstName)}`);
      } else {
        alert("There was a problem submitting your booking. Please try again.");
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
        title="Book Appointment" 
        description="Schedule your natural healing session with Veromart Naturopathic Clinic."
      />

      <div className="bg-vero-bg min-h-screen py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-vero-dark mb-4">Book Your Session</h1>
            <p className="text-gray-600">Take the first step towards restoring your health naturally.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-vero-primary">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Removed _next input as we handle navigation manually */}
              <input type="hidden" name="_subject" value="New Appointment Request - Veromart" />

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input type="text" name="firstName" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input type="text" name="lastName" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input type="email" name="email" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" name="phone" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Service</label>
                <select 
                  name="service" 
                  defaultValue={preSelectedServiceSlug || ""}
                  required 
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="" disabled>-- Choose a Therapy --</option>
                  {SERVICES.map(service => (
                    <option key={service.id} value={service.slug}>{service.title}</option>
                  ))}
                  <option value="general-consultation">General Consultation (Unsure)</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                  <input type="date" name="date" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time</label>
                  <select name="time" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all bg-white">
                    <option>Morning (8am - 12pm)</option>
                    <option>Afternoon (12pm - 4pm)</option>
                    <option>Evening (4pm - 5pm)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Health Concerns / Notes</label>
                <textarea name="message" rows={4} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary focus:border-transparent outline-none transition-all" placeholder="Briefly describe your reason for visiting..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full bg-vero-dark text-white text-lg font-bold py-4 rounded-lg hover:bg-vero-primary transition-all shadow-lg transform hover:-translate-y-0.5 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Submitting...' : 'Confirm Booking Request'}
              </button>
              
              <p className="text-center text-xs text-gray-500 mt-4">
                We will contact you shortly to confirm your appointment time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookAppointment;
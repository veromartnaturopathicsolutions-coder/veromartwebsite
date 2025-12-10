import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <>
      <SEO 
        title="Our Natural Healing Services" 
        description="Explore our range of natural therapies including Juice Therapy, Detoxification, Hydrotherapy, and more."
      />

      <div className="bg-vero-bg py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-vero-dark mb-6">Our Natural Healing Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience healing that is gentle, deep, and lasting.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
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
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-vero-primary transition-colors">{service.title}</h2>
                  
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed text-base">
                    {service.shortDescription}
                  </p>
                  
                  <div className="inline-flex items-center text-vero-primary font-bold transition-all mt-auto group-hover:translate-x-2">
                    Read More <ArrowRight size={18} className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-vero-primary/10 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-vero-dark mb-6">Not sure which therapy is right for you?</h2>
          <p className="text-lg text-gray-700 mb-8">Get a personalized healing plan tailored to your body and your health goals.</p>
          <Link 
            to="/book" 
            className="bg-vero-dark text-white px-8 py-3 rounded-full font-bold hover:bg-vero-primary transition-colors shadow-lg"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
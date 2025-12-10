import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { SERVICES } from '../constants';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === slug);

  if (!service) {
    return <Navigate to="/404" replace />;
  }

  return (
    <>
      <SEO 
        title={service.title} 
        description={service.shortDescription}
      />

      <div className="bg-vero-bg py-12">
        <div className="container mx-auto px-4">
          <Link to="/services" className="inline-flex items-center text-gray-500 hover:text-vero-dark mb-6 transition-colors">
            <ArrowLeft size={20} className="mr-2" /> Back to Services
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <img 
              src={service.image} 
              alt={service.title} 
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover shadow-md border-2 border-white"
            />
            <h1 className="text-3xl md:text-5xl font-bold text-vero-dark text-center md:text-left">{service.title}</h1>
          </div>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <div className="prose prose-lg text-gray-700">
              <p className="text-2xl leading-relaxed mb-8 text-vero-dark font-medium">
                {service.fullDescription}
              </p>
              
              <div className="bg-vero-bg p-8 rounded-2xl mb-8">
                <h3 className="text-xl font-bold text-vero-dark mb-4">Benefits of {service.title}</h3>
                <ul className="space-y-3">
                   {/* Simulating bullet points based on description content since we don't have separate lists for each */}
                   <li className="flex items-start gap-3">
                      <CheckCircle className="text-vero-primary mt-1" size={20} />
                      <span>Natural, safe, and effective healing.</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <CheckCircle className="text-vero-primary mt-1" size={20} />
                      <span>Addresses the root cause of discomfort.</span>
                   </li>
                   <li className="flex items-start gap-3">
                      <CheckCircle className="text-vero-primary mt-1" size={20} />
                      <span>Restores body balance and vitality.</span>
                   </li>
                </ul>
              </div>

              <p>
                At Veromart, our {service.title.toLowerCase()} sessions are conducted by experienced practitioners in a calm, healing environment. We ensure that every session is tailored to your specific health needs.
              </p>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-vero-dark mb-6">Ready to heal?</h3>
              <p className="text-gray-600 mb-8">Book your {service.title} session today and start your journey to better health.</p>
              
              <Link 
                to={`/book?service=${service.slug}`}
                className="block w-full text-center bg-vero-dark text-white py-4 rounded-lg font-bold hover:bg-vero-primary transition-all mb-4"
              >
                Book This Service
              </Link>
              
              <div className="text-center text-sm text-gray-500">
                <p>Or call us directly:</p>
                <a href="tel:+2348060972911" className="font-bold text-vero-dark hover:underline">+234 806 097 2911</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
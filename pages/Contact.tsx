import React from 'react';
import SEO from '../components/SEO';
import { COMPANY_INFO } from '../constants';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <>
      <SEO 
        title="Contact Us" 
        description="Get in touch with Veromart Naturopathic Clinic. Call, WhatsApp, or visit us in Aba, Abia State."
      />

      <div className="bg-vero-bg py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-vero-dark mb-6">Get In Touch With Us</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? Need help? Want to book a session?
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold text-vero-dark mb-6">Veromart Naturopathic Clinic</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-vero-bg p-3 rounded-full text-vero-dark">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">{COMPANY_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-vero-bg p-3 rounded-full text-vero-dark">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone / WhatsApp</p>
                      <p className="text-gray-600">{COMPANY_INFO.phone}</p>
                      <p className="text-gray-600">{COMPANY_INFO.whatsapp}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-vero-bg p-3 rounded-full text-vero-dark">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="text-gray-600 hover:text-vero-primary">{COMPANY_INFO.email}</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-vero-bg p-3 rounded-full text-vero-dark">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Opening Hours</p>
                      <p className="text-gray-600">{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-vero-dark text-white p-8 rounded-2xl text-center">
                <p className="text-xl font-medium mb-2">"You deserve natural healing.</p>
                <p className="text-xl font-medium">We’re here to help you through every step."</p>
              </div>
            </div>

            {/* Simple Contact Form */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h2 className="text-2xl font-bold text-vero-dark mb-6">Send a Message</h2>
              <form 
                action="https://formspree.io/f/xblnklwe" 
                method="POST" 
                className="space-y-4"
              >
                <input type="hidden" name="_subject" value="General Inquiry - Veromart Contact Page" />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" name="name" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary outline-none" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" name="email" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea name="message" rows={5} required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-vero-primary outline-none"></textarea>
                </div>

                <button type="submit" className="w-full bg-vero-primary text-white font-bold py-3 rounded-lg hover:bg-vero-dark transition-colors">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
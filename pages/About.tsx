import React from 'react';
import SEO from '../components/SEO';
import { COMPANY_INFO } from '../constants';
import { Target, Heart, Leaf, ShieldCheck, BookOpen, Search } from 'lucide-react';

const About: React.FC = () => {
  return (
    <>
      <SEO 
        title="About Us" 
        description="Learn about Veromart Naturopathic Clinic, our mission, philosophy, and approach to natural healing."
      />

      <div className="bg-vero-bg py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-vero-dark mb-6">Who We Are</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veromart Naturopathic Solutions is a holistic wellness center dedicated to helping people heal naturally.
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          
          {/* Intro Section with Image 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16 max-w-6xl mx-auto">
            <div className="w-full md:w-1/2 prose prose-lg text-gray-700">
              <p className="text-xl leading-relaxed">
                We focus on herbs, nutrition, detox, energy medicine, and traditional naturopathic therapies. 
                <span className="font-bold text-vero-dark"> We believe the body is designed to heal itself — it only needs the right natural support.</span>
              </p>
              <p className="text-lg leading-relaxed mt-4">
                Our approach is rooted in the understanding that true health comes from balance. By addressing the root cause of illness rather than just suppressing symptoms, we empower our clients to achieve lasting wellness.
              </p>
            </div>
            <div className="w-full md:w-1/2">
              <img 
                src="https://i.ibb.co/1tDhNjcm/Veromart-Naturopathic-Solutions-2-1.jpg" 
                alt="Veromart Clinic Interior" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500" 
              />
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-vero-bg p-8 rounded-2xl border border-vero-primary/10 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="text-vero-primary" size={32} />
                  <h3 className="text-2xl font-bold text-vero-dark m-0">Mission</h3>
                </div>
                <p className="text-gray-700">To restore health, revive hope, and bring healing to families using the safest, most effective natural methods.</p>
              </div>
              <div className="bg-vero-bg p-8 rounded-2xl border border-vero-primary/10 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="text-vero-primary" size={32} />
                  <h3 className="text-2xl font-bold text-vero-dark m-0">Philosophy</h3>
                </div>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Nature heals.</li>
                  <li>The root cause matters.</li>
                  <li>Every client is unique.</li>
                  <li>True healing must be gentle.</li>
                  <li>Body, mind, & spirit harmony.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Image 2 Banner */}
          <div className="mb-16 max-w-5xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 md:h-96 group">
              <img 
                src="https://i.ibb.co/M5sg8bt1/Veromart-Naturopathic-Solutions-9-1.jpg" 
                alt="Natural Healing Herbs" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white text-xl md:text-2xl font-bold max-w-2xl">
                  "Nature itself is the best physician."
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-vero-dark mb-8 text-center md:text-left">What Makes Veromart Different</h3>
            <div className="space-y-4 mb-16">
               {[
                 { icon: Search, text: "We don’t treat symptoms — we treat the root cause." },
                 { icon: Leaf, text: "We combine traditional herbs with modern naturopathic science." },
                 { icon: ShieldCheck, text: "Our therapies are safe, non-toxic, and highly effective." },
                 { icon: BookOpen, text: "We educate our clients, not just treat them." },
                 { icon: Heart, text: "We offer a family-friendly healing environment." }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                   <div className="bg-vero-primary/10 p-2 rounded-full mt-1 shrink-0">
                     <item.icon className="text-vero-dark" size={20} />
                   </div>
                   <p className="text-lg text-gray-800">{item.text}</p>
                 </div>
               ))}
            </div>
            
            <div className="bg-vero-dark text-white p-8 md:p-12 rounded-3xl text-center shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-vero-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Visit Us</h3>
                <p className="text-xl mb-6 opacity-90">📍 {COMPANY_INFO.address}</p>
                <p className="italic text-lg text-vero-light mb-8">You are warmly welcome to experience natural healing the Veromart way.</p>
                <a 
                  href="/contact" 
                  className="inline-block bg-white text-vero-dark px-8 py-3 rounded-full font-bold hover:bg-vero-primary hover:text-white transition-all shadow-lg"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
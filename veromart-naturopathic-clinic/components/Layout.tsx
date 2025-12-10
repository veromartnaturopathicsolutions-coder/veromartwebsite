import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Facebook, Instagram, Twitter } from 'lucide-react';
import { NAV_ITEMS, COMPANY_INFO } from '../constants';
import ScrollToTop from './ScrollToTop';

const Layout: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 relative">
      <ScrollToTop />
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-vero-light">
        <div className="container mx-auto px-4 py-2 md:py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
            <img 
              src="https://i.ibb.co/Xk4s8vnt/Veromart.png" 
              alt="Veromart Logo" 
              className="h-10 md:h-14 w-auto object-contain" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-vero-primary ${
                  location.pathname === item.path ? 'text-vero-dark font-bold' : 'text-gray-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/book"
              className="bg-vero-dark text-white px-6 py-2 rounded-full font-semibold hover:bg-vero-primary transition-all shadow-md transform hover:-translate-y-0.5"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-vero-dark p-2 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen md:h-auto">
            <nav className="flex flex-col p-4 space-y-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-lg font-medium py-2 px-4 rounded-lg hover:bg-vero-bg ${
                    location.pathname === item.path ? 'text-vero-dark bg-vero-bg' : 'text-gray-600'
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/book"
                className="bg-vero-dark text-white text-center py-3 rounded-lg font-semibold"
                onClick={closeMenu}
              >
                Book Appointment
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-vero-dark text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <img 
                  src="https://i.ibb.co/Xk4s8vnt/Veromart.png" 
                  alt="Veromart Logo" 
                  className="h-12 w-auto object-contain brightness-0 invert" 
                />
              </div>
              <p className="text-vero-light mb-6 leading-relaxed">
                Restoring health, reviving hope, and bringing healing to families using the safest, most effective natural methods.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-white hover:text-vero-primary transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-white hover:text-vero-primary transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-white hover:text-vero-primary transition-colors"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 border-b border-vero-primary inline-block pb-2">Quick Links</h4>
              <ul className="space-y-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-vero-light hover:text-white transition-colors flex items-center gap-2">
                      <span className="text-vero-primary">›</span> {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/book" className="text-vero-light hover:text-white transition-colors flex items-center gap-2">
                    <span className="text-vero-primary">›</span> Book Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/poke-infused-castor-oil" className="text-vero-light hover:text-white transition-colors flex items-center gap-2">
                    <span className="text-vero-primary">›</span> Poke-Infused Castor Oil
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-6 border-b border-vero-primary inline-block pb-2">Contact Us</h4>
              <div className="space-y-4 text-vero-light">
                <p className="flex items-start gap-3">
                  <span className="mt-1 text-vero-primary">📍</span>
                  {COMPANY_INFO.address}
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-vero-primary"><Phone size={18} /></span>
                  {COMPANY_INFO.phone}
                </p>
                 <p className="flex items-center gap-3">
                  <span className="text-vero-primary">✉️</span>
                  {COMPANY_INFO.email}
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-vero-primary">⏰</span>
                  {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-vero-primary/30 pt-8 text-center text-vero-light text-sm">
            <p>&copy; {new Date().getFullYear()} Veromart Naturopathic Clinic. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/2349157894011?text=Hello%20Veromart%20I%20am%20interested%20in%20your%20services%20and%20products"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          className="w-8 h-8"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

    </div>
  );
};

export default Layout;

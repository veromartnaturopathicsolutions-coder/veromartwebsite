
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Products from './pages/Products';
import Contact from './pages/Contact';
import BookAppointment from './pages/BookAppointment';
import ThankYouBooking from './pages/ThankYouBooking';
import ThankYouOrder from './pages/ThankYouOrder';
import NotFound from './pages/NotFound';
import PokeOilLanding from './pages/PokeOilLanding';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book" element={<BookAppointment />} />
          <Route path="thank-you-booking" element={<ThankYouBooking />} />
          <Route path="thank-you-order" element={<ThankYouOrder />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        {/* Standalone landing page — no site header/footer (Privyr integration) */}
        <Route path="poke-infused-castor-oil" element={<PokeOilLanding />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

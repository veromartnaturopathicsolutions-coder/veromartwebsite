import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound: React.FC = () => {
  return (
    <>
      <SEO title="Page Not Found" description="The page you are looking for does not exist." />
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4 py-16 text-center">
        <h1 className="text-6xl font-bold text-vero-light mb-4">404</h1>
        <h2 className="text-2xl font-bold text-vero-dark mb-6">Page Not Found</h2>
        <p className="text-gray-600 mb-8">The natural path seems to have led you astray.</p>
        <Link to="/" className="bg-vero-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-vero-dark transition-colors">
          Back to Safety
        </Link>
      </div>
    </>
  );
};

export default NotFound;
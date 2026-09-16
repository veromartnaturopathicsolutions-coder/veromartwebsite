import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  jsonLd?: object | object[];
}

const SEO: React.FC<SEOProps> = ({ title, description, canonical, keywords, ogImage, ogType = 'website', jsonLd }) => {
  const siteTitle = "Veromart Naturopathic Clinic";
  const fullTitle = `${title} | ${siteTitle}`;
  const schemaArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:image" content={ogImage || 'https://i.ibb.co/HpbHsGmZ/Poke-Infused-Castor-Oil-1.jpg'} />
      <meta property="og:image:alt" content={`${title} - Veromart Naturopathic Clinic`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage || 'https://i.ibb.co/HpbHsGmZ/Poke-Infused-Castor-Oil-1.jpg'} />
      {canonical && <link rel="canonical" href={canonical} />}
      {schemaArray.map((schema, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  );
};

export default SEO;
import type { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Testimonial {
  text: string;
  author: string;
}
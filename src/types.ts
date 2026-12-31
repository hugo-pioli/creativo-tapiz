export interface Product {
  id: string;
  name: string;
  category: 'Respaldos' | 'Tapizados' | 'Puffs';
  price: string;
  description: string;
  image: string;
  sizes: string[];
  fabrics: string[];
}

export interface SiteConfig {
  brandName: string;
  instagram: string;
  whatsapp: string; // Formato internacional sin +, ej: 59899123456
  email: string;
  adminPassword: string;
}

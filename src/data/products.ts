import { Product, SiteConfig } from '../types';

export const DEFAULT_CONFIG: SiteConfig = {
  brandName: 'Creativo Tapiz',
  instagram: 'creativotapiz',
  whatsapp: '59899000000',
  email: 'contacto@creativotapiz.com.uy',
  adminPassword: 'admin123',
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Respaldo Capitoné Clásico',
    category: 'Respaldos',
    price: '$8.900',
    description: 'Respaldo tapizado a mano con botones forrados y espuma de alta densidad.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    sizes: ['1 Plaza', '2 Plazas', 'Queen', 'King'],
    fabrics: ['Pana antimanchas', 'Lino', 'Cuero ecológico'],
  },
  {
    id: '2',
    name: 'Respaldo Bastones Verticales',
    category: 'Respaldos',
    price: '$7.500',
    description: 'Diseño moderno de paneles verticales acolchados, ideal para dormitorios minimalistas.',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
    sizes: ['1 Plaza', '2 Plazas', 'Queen', 'King'],
    fabrics: ['Pana antimanchas', 'Bouclé', 'Lino'],
  },
  {
    id: '3',
    name: 'Retapizado de Sillón',
    category: 'Tapizados',
    price: 'A cotizar',
    description: 'Renovación completa de espuma, cinchas y tela para sillones, sillas y poltronas.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    sizes: ['1 Cuerpo', '2 Cuerpos', '3 Cuerpos', 'A medida'],
    fabrics: ['Pana antimanchas', 'Chenille', 'Lino', 'Cuero ecológico'],
  },
  {
    id: '4',
    name: 'Puff Pie de Cama',
    category: 'Puffs',
    price: '$5.200',
    description: 'Banqueta tapizada firme con terminaciones a medida para combinar con tu respaldo.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    sizes: ['80 cm', '120 cm', '140 cm', 'A medida'],
    fabrics: ['Pana antimanchas', 'Lino', 'Bouclé'],
  },
];

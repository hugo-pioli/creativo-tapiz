import { CatalogModel, DecorativeItem, InfoItem, SiteConfig } from '../types';

export const DEFAULT_CONFIG: SiteConfig = {
  brandName: 'Creativo Tapiz',
  instagram: 'creativotapiz',
  whatsapp: '59899160534',
  whatsappDisplay: '099 160 534',
  email: 'contacto@creativotapiz.com.uy',
  heroTitle: 'Respaldos para sommier tapizados en telas Easy Clean',
  heroSubtitle: 'Color a elección',
};

export const INITIAL_MODELS: CatalogModel[] = [
  {
    id: 'liso',
    sortOrder: 1,
    title: 'Liso minimalista y Botones',
    navLabel: 'Liso y Botones',
    description:
      'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
    note: 'Tapizado Easy Clean',
    images: [
      { src: '/img/liso.webp', alt: 'Liso minimalista', caption: 'Liso minimalista' },
      { src: '/img/botones.webp', alt: 'Botones', caption: 'Botones' },
    ],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$3.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$4.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$5.990' },
      { label: 'Queen', width: '1,60 m', price: '$6.990' },
      { label: 'King', width: '1,80 m', price: '$7.990' },
      { label: 'Extra king', width: '2,00 m', price: '$8.990' },
    ],
  },
  {
    id: 'paneles',
    sortOrder: 2,
    title: 'Paneles',
    navLabel: 'Paneles',
    description:
      'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
    note: 'Tapizado Easy Clean',
    images: [{ src: '/img/paneles.webp', alt: 'Paneles' }],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$4.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$5.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$6.990' },
      { label: 'Queen', width: '1,60 m', price: '$7.990' },
      { label: 'King', width: '1,80 m', price: '$8.990' },
      { label: 'Extra king', width: '2,00 m', price: '$9.990' },
    ],
  },
  {
    id: 'brenna',
    sortOrder: 3,
    title: 'Brenna',
    navLabel: 'Brenna',
    description:
      'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m de altura total, dividido en 60 cm liso y 60 cm acolchonado.',
    note: 'Tapizado Easy Clean',
    images: [{ src: '/img/brenna.webp', alt: 'Brenna' }],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$5.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$6.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$7.990' },
      { label: 'Queen', width: '1,60 m', price: '$8.990' },
      { label: 'King', width: '1,80 m', price: '$9.990' },
      { label: 'Extra king', width: '2,00 m', price: '$10.990' },
    ],
  },
  {
    id: 'bali',
    sortOrder: 4,
    title: 'Bali',
    navLabel: 'Bali',
    description: 'Aéreo para colgar, de 60 cm de altura.',
    note: 'Tapizado Easy Clean',
    images: [{ src: '/img/bali.webp', alt: 'Bali' }],
    prices: [
      { label: '1 plaza', width: '1,00 m', price: '$5.990' },
      { label: 'Plaza y media', width: '1,20 m', price: '$6.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$7.990' },
      { label: 'Queen', width: '1,60 m', price: '$8.990' },
      { label: 'King', width: '1,80 m', price: '$9.990' },
      { label: 'Extra king', width: '2,00 m', price: '$10.990' },
    ],
  },
  {
    id: 'arco',
    sortOrder: 5,
    title: 'Arco',
    navLabel: 'Arco',
    description:
      '100% acolchonado. Aéreo para colgar de 60 cm de altura, o entero y acolchonado hasta el piso de 1,20 m de altura.',
    note: 'Tapizado Easy Clean',
    images: [{ src: '/img/arco.webp', alt: 'Arco' }],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$6.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$7.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$8.990' },
      { label: 'Queen', width: '1,60 m', price: '$9.990' },
      { label: 'King', width: '1,80 m', price: '$10.990' },
      { label: 'Extra king', width: '2,00 m', price: '$11.990' },
    ],
  },
  {
    id: 'vanilas',
    sortOrder: 6,
    title: 'Vanilas',
    navLabel: 'Vanilas',
    description: 'Aéreo para colgar, de 70 cm de altura. Disponible desnivelado o recto.',
    note: 'Tapizado Easy Clean',
    images: [
      { src: '/img/van-des.webp', alt: 'Desnivelado', caption: 'Desnivelado' },
      { src: '/img/van-rec.webp', alt: 'Recto', caption: 'Recto' },
    ],
    prices: [
      { label: '1 plaza', width: '1,00 m', price: '$7.990' },
      { label: 'Plaza y media', width: '1,20 m', price: '$8.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$9.990' },
      { label: 'Queen', width: '1,60 m', price: '$10.990' },
      { label: 'King', width: '1,80 m', price: '$11.990' },
      { label: 'Extra king', width: '2,00 m', price: '$12.990' },
    ],
  },
  {
    id: 'liso-funda',
    sortOrder: 7,
    title: '2 en 1 liso',
    navLabel: '2 en 1 liso',
    description:
      'Tapizado liso de 1,20 m de altura que ya incluye una funda desmontable en tela tusor.',
    note: 'Tapizado Easy Clean + funda en tusor',
    images: [{ src: '/img/funda-liso.webp', alt: '2 en 1 liso' }],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$9.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$10.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$11.990' },
      { label: 'Queen', width: '1,60 m', price: '$12.990' },
      { label: 'King', width: '1,80 m', price: '$13.990' },
      { label: 'Extra king', width: '2,00 m', price: '$14.990' },
    ],
  },
  {
    id: 'arco-funda',
    sortOrder: 8,
    title: '2 en 1 arco',
    navLabel: '2 en 1 arco',
    description:
      'Tapizado arco de 1,20 m de altura que ya incluye una funda desmontable en tela tusor.',
    note: 'Tapizado Easy Clean + funda en tusor',
    images: [{ src: '/img/funda-arco.webp', alt: '2 en 1 arco' }],
    prices: [
      { label: '1 plaza', width: '0,90 m', price: '$10.990' },
      { label: 'Plaza y media', width: '1,10 m', price: '$11.990' },
      { label: 'Dos plazas', width: '1,40 m', price: '$12.990' },
      { label: 'Queen', width: '1,60 m', price: '$13.990' },
      { label: 'King', width: '1,80 m', price: '$14.990' },
      { label: 'Extra king', width: '2,00 m', price: '$15.990' },
    ],
  },
];

export const INITIAL_DECORATIVES: DecorativeItem[] = [
  {
    id: 'ec',
    sortOrder: 1,
    title: 'En telas Easy Clean',
    priceText: '2 unidades $1.490',
    imageUrl: '/img/almohadon-ec.webp',
    altText: 'Almohadón en telas easy clean',
  },
  {
    id: 'tusor',
    sortOrder: 2,
    title: 'En tusor',
    priceText: '2 unidades $1.990',
    imageUrl: '/img/almohadon-tusor.webp',
    altText: 'Almohadón en tusor',
  },
];

export const INITIAL_INFO: InfoItem[] = [
  {
    id: 'altura',
    sortOrder: 1,
    title: 'Altura a medida',
    body: 'La altura se puede modificar con previa coordinación en la mayoría de los modelos.',
  },
  {
    id: 'fabricacion',
    sortOrder: 2,
    title: 'Fabricación',
    body: 'De 7 a 10 días hábiles, según el modelo y la demanda del momento.',
  },
  {
    id: 'sena',
    sortOrder: 3,
    title: 'Seña',
    body: 'Dentro de Montevideo se solicita una seña del 30% para comenzar. El saldo se puede abonar en domicilio contra entrega.',
  },
  {
    id: 'pagos',
    sortOrder: 4,
    title: 'Medios de pago',
    body: 'Efectivo, débito, transferencia y Mercado Pago hasta en 12 pagos (dependiendo de la tarjeta). Con Mercado Pago el valor tiene un 10% de recargo.',
  },
  {
    id: 'envios',
    sortOrder: 5,
    title: 'Envíos',
    body: 'Dentro de Montevideo el envío cuesta $390. Al interior despachamos por agencia DAC.',
  },
];

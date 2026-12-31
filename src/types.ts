export interface ModelImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface PriceRow {
  label: string;
  width: string;
  price: string;
}

export interface CatalogModel {
  id: string;
  sortOrder: number;
  title: string;
  navLabel: string;
  description: string;
  note: string;
  images: ModelImage[];
  prices: PriceRow[];
}

export interface DecorativeItem {
  id: string;
  sortOrder: number;
  title: string;
  priceText: string;
  imageUrl: string;
  altText: string;
}

export interface InfoItem {
  id: string;
  sortOrder: number;
  title: string;
  body: string;
}

export interface SiteConfig {
  brandName: string;
  instagram: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  heroTitle: string;
  heroSubtitle: string;
}

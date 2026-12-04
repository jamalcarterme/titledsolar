export interface Entity { id: string; createdAt: string }
export interface Spec { label: string; value: string }
export type Availability = 'in_stock' | 'out_of_stock' | 'on_request';

export interface Product extends Entity {
  name: string; slug: string; categoryId: string; summary: string; description: string;
  price: number | null; // null = "Contact for Price"
  availability: Availability; stock: number; images: string[]; specs: Spec[];
  published: boolean; featured: boolean; views: number; seoTitle: string; seoDescription: string;
}
export interface Category extends Entity { name: string; slug: string; description: string; image: string }
export interface Project extends Entity {
  title: string; category: string; description: string; location: string; completedOn: string;
  images: string[]; videos: string[]; featured: boolean;
}
export interface Service extends Entity { title: string; slug: string; summary: string; description: string; points: string[]; image: string }
export interface Message extends Entity {
  name: string; phone: string; email: string; subject: string; body: string;
  type: 'contact' | 'quote'; status: 'new' | 'read' | 'resolved';
}
export interface SiteContent {
  heroHeading: string; heroDescription: string; heroVideo: string; heroImage: string;
  aboutTitle: string; aboutBody: string; aboutImage: string; mission: string; vision: string;
  servicesHeading: string; servicesIntro: string; ctaHeading: string; ctaText: string;
  footerText: string; facebookName: string; facebookUrl: string; instagramUrl: string; seoTitle: string; seoDescription: string;
}
export interface Branding {
  companyName: string; shortName: string; phone: string; whatsapp: string; address: string; email: string;
  logo: string; favicon: string; primary: string; secondary: string; accent: string;
}
export interface Session { token: string; user: { name: string; email: string } }

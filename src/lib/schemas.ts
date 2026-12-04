import { z } from 'zod';

const req = (label: string, min = 2) => z.string().trim().min(min, `${label} is required`);
const optionalEmail = z.string().trim().email('Enter a valid email').or(z.literal(''));
const phone = z.string().trim().regex(/^\+?[\d\s-]{10,16}$/, 'Enter a valid phone number');
const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Use a hex colour like #092B70');
const url = z.string().trim().url('Enter a full URL').or(z.literal(''));

export const enquirySchema = z.object({
  name: req('Name'), phone, email: optionalEmail, subject: req('Subject'), body: req('Message', 10).max(1500, 'Keep it under 1500 characters'),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({ email: z.string().email('Enter a valid email'), password: z.string().min(8, 'At least 8 characters') });

const spec = z.object({ label: req('Label', 1), value: req('Value', 1) });
const images = z.array(z.string()).min(1, 'Add at least one image');

export const productSchema = z.object({
  name: req('Name'), categoryId: req('Category', 1), summary: req('Summary', 5), description: req('Description', 5),
  price: z.number().positive('Price must be above zero').nullable(),
  availability: z.enum(['in_stock', 'out_of_stock', 'on_request']),
  stock: z.number({ invalid_type_error: 'Enter a number' }).int().min(0),
  images, specs: z.array(spec), published: z.boolean(), featured: z.boolean(),
  seoTitle: z.string().max(70, 'Max 70 characters'), seoDescription: z.string().max(160, 'Max 160 characters'),
});
export const categorySchema = z.object({ name: req('Name'), description: req('Description', 5), image: req('Image', 1) });
export const projectSchema = z.object({
  title: req('Title'), category: req('Category'), description: req('Description', 5), location: z.string(), completedOn: z.string(),
  images, videos: z.array(z.string()), featured: z.boolean(),
});
export const serviceSchema = z.object({ title: req('Title'), summary: req('Summary', 5), description: req('Description', 5), points: z.array(z.string()), image: req('Image', 1) });

export const contentSchema = z.object({
  heroHeading: req('Heading'), heroDescription: req('Description'), heroVideo: z.string(), heroImage: req('Fallback image', 1),
  aboutTitle: req('Title'), aboutBody: req('About text'), aboutImage: req('Image', 1), mission: req('Mission'), vision: req('Vision'),
  servicesHeading: req('Heading'), servicesIntro: req('Intro'), ctaHeading: req('Heading'), ctaText: req('Text'),
  footerText: req('Footer text'), facebookName: z.string(), facebookUrl: url, instagramUrl: url,
  seoTitle: req('SEO title').max(70, 'Max 70 characters'), seoDescription: req('SEO description').max(170, 'Max 170 characters'),
});
export const brandingSchema = z.object({
  companyName: req('Company name'), shortName: req('Short name'), phone, whatsapp: phone, address: req('Address'), email: optionalEmail,
  logo: z.string(), favicon: z.string(), primary: hex, secondary: hex, accent: hex,
});

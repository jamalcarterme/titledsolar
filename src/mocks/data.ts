/**
 * ALL demo data lives here. Product details come only from labels visible in the supplied photos.
 * Prices, stock, views, messages, locations and dates are NOT verified business data.
 */
import type { Branding, Category, Message, Product, Project, Service, SiteContent } from '@/types';

const at = '2026-12-01T09:00:00.000Z';
const m = (n: string) => `/media/${n}.jpg`;

export const categories: Category[] = [
  ['c1', 'Solar Panels', 'solar-panels', 'Photovoltaic modules for rooftop, ground and carport arrays.', 'panel-b'],
  ['c2', 'Lithium-Ion Batteries', 'lithium-batteries', 'Lithium energy storage, including LiFePO4 units.', 'bat-cworth-48v'],
  ['c3', 'Inverters', 'inverters', 'Inverters and all-in-one power units.', 'inv-srne-aio'],
  ['c4', 'Solar Accessories', 'solar-accessories', 'Protection devices, cabling and mounting items.', 'db-a'],
  ['c5', 'Electrical Equipment', 'electrical-equipment', 'Distribution and switching equipment.', 'db-b'],
].map(([id, name, slug, description, img]) => ({ id, name, slug, description, image: m(img), createdAt: at }));

type P = [string, string, string, string[], [string, string][], number | null, Product['availability'], boolean];
const rows: P[] = [
  ['Large-Format Solar Panel', 'c1', 'High-output photovoltaic module. Ask us for the current wattage options.', ['panel-b', 'panel-a'], [['Type', 'Photovoltaic module'], ['Wattage', 'Confirm on enquiry']], null, 'on_request', true],
  ['Solar Panel (Bulk Supply)', 'c1', 'Panels for larger installations, supplied by quantity.', ['panel-pair', 'panel-stack'], [['Supply', 'By quantity'], ['Wattage', 'Confirm on enquiry']], null, 'on_request', false],
  ['Cworth Energy LBF-48300C Battery', 'c2', 'Floor-standing lithium battery cabinet.', ['bat-cworth-48v', 'bat-cworth-side'], [['Brand', 'Cworth Energy'], ['Model', 'LBF-48300C']], null, 'on_request', true],
  ['Cworth Energy 12V 100Ah LiFePO4', 'c2', 'Compact lithium iron phosphate battery.', ['bat-cworth-12v'], [['Brand', 'Cworth Energy'], ['Voltage', '12V'], ['Capacity', '100Ah'], ['Chemistry', 'LiFePO4']], null, 'on_request', true],
  ['Haisic Lithium Battery', 'c2', 'Wall or floor lithium storage unit with front display.', ['bat-haisic'], [['Brand', 'Haisic']], null, 'on_request', false],
  ['Haisic 25.6V Lithium Battery', 'c2', 'Lithium battery as labelled on the supplied crates.', ['bat-haisic-crates'], [['Brand', 'Haisic'], ['Voltage', '25.6V'], ['Energy', '5038.4Wh']], null, 'on_request', false],
  ['SRNE All-in-One Energy System', 'c3', 'Floor-standing unit with a circular status display.', ['inv-srne-aio'], [['Brand', 'SRNE']], null, 'on_request', true],
  ['SRNE Solar Inverter', 'c3', 'Wall-mounted solar inverter with front display.', ['inv-srne'], [['Brand', 'SRNE'], ['Mounting', 'Wall']], null, 'on_request', false],
  ['Wall-Mounted Hybrid Inverter', 'c3', 'Inverter options for single or multi-unit setups.', ['inv-wall'], [['Mounting', 'Wall'], ['Rating', 'Confirm on enquiry']], null, 'on_request', false],
  ['DC & AC Protection Components', 'c4', 'Breakers and surge protection for solar systems.', ['db-a'], [['Use', 'Solar system protection']], null, 'on_request', false],
  ['Distribution Board Assembly', 'c5', 'Board assembly with breakers, busbars and labelled wiring.', ['db-b', 'db-a'], [['Use', 'Power distribution']], null, 'on_request', false],
];
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const products: Product[] = rows.map(([name, categoryId, summary, imgs, specs, price, availability, featured], i) => ({
  id: `p${i + 1}`, name, slug: slugify(name), categoryId, summary,
  description: `${summary} Contact us to confirm specifications, availability and pricing, and to check that it suits your system.`,
  price, availability, stock: 0, images: imgs.map(m), specs: specs.map(([label, value]) => ({ label, value })),
  published: true, featured, views: 0, seoTitle: '', seoDescription: '', createdAt: new Date(Date.UTC(2026, 10, i + 1)).toISOString(),
}));

const pr = (id: string, title: string, category: string, description: string, imgs: string[], videos: string[], featured = false): Project => ({
  id, title, category, description, location: '', completedOn: '', featured, createdAt: at,
  images: imgs.map((n) => (n.startsWith('/') ? n : m(n))), videos: videos.map((v) => `/videos/${v}.mp4`),
});
export const projects: Project[] = [
  pr('j1', 'Solar carport array', 'Solar Carport', 'Elevated panel structure that shades parking while generating power.', ['p6-b', 'p6-a'], ['p6', 'p6b'], true),
  pr('j2', 'Ground-mounted panel structure', 'Panel Mounting', 'Mounting frames and panel rows being assembled on site.', ['p4-a', '/videos/p4.jpg'], ['p4'], true),
  pr('j3', 'Rack battery system with Deye inverter', 'Inverter & Battery', 'Rack-mounted lithium storage and inverter commissioning.', ['p5-a', 'p5-b'], ['p5'], true),
  pr('j4', 'Twin inverter and battery cabinets', 'Inverter & Battery', 'Paired battery cabinets and inverters with protection enclosures.', ['p8-b', 'p8-a'], []),
  pr('j5', 'Multi-inverter battery bank', 'Inverter & Battery', 'Several wall-mounted inverters feeding a bank of lithium batteries.', ['p2-a'], ['p2']),
  pr('j6', 'Hybrid inverter installation', 'Inverter & Battery', 'Inverter wall with lithium battery cabinets.', ['p3-a', 'p3-b'], ['p3']),
  pr('j7', 'Compact inverter room', 'Inverter & Battery', 'Two inverters with a three-unit battery set.', ['p1-a', 'p1-b'], ['p1']),
  pr('j8', 'Protection and distribution wiring', 'Electrical Works', 'Distribution and protection wiring for a solar power system.', ['db-b', 'p9-a', 'p9-b'], []),
];

const sv = (id: string, title: string, summary: string, points: string[], img: string): Service => ({
  id, title, slug: slugify(title), summary, description: `${summary} We start by understanding your load and site, then recommend a suitable setup.`, points, image: m(img), createdAt: at,
});
export const services: Service[] = [
  sv('s1', 'Solar Power Installation', 'Complete solar power systems for homes and businesses.', ['Load assessment', 'System design', 'Installation and testing'], 'p6-b'),
  sv('s2', 'Inverter Systems', 'Supply and setup of inverters matched to your power needs.', ['Inverter sizing', 'Protection and changeover wiring', 'Configuration'], 'p3-a'),
  sv('s3', 'Lithium Battery Solutions', 'Lithium energy storage for dependable backup power.', ['Capacity planning', 'Battery bank installation', 'Inverter pairing'], 'p5-a'),
  sv('s4', 'Solar Panel Installation', 'Rooftop, ground-mounted and carport panel mounting.', ['Mounting structure', 'Panel placement', 'DC cabling'], 'p4-a'),
  sv('s5', 'Electrical Installation', 'Wiring, distribution boards and protection devices.', ['Building wiring', 'Distribution boards', 'Surge and overload protection'], 'db-b'),
  sv('s6', 'Solar System Maintenance', 'Inspection and fault-finding to keep your system working.', ['System health checks', 'Troubleshooting', 'Panel and connection care'], 'p5-b'),
];

export const content: SiteContent = {
  heroHeading: 'Reliable solar power, properly installed.',
  heroDescription: 'Solar, inverter, lithium battery and electrical solutions for homes and businesses across Nigeria.',
  heroVideo: '/videos/hero.mp4', heroImage: '/videos/hero-poster.jpg',
  aboutTitle: 'Power you can plan around',
  aboutBody: 'Titled Solar and Electrical Services Limited is a Nigerian solar energy and electrical solutions company serving customers nationwide. We supply equipment and install solar, inverter, battery and electrical systems.',
  aboutImage: m('p8-a'),
  mission: 'To deliver dependable, well-installed solar and electrical solutions that put the customer first.',
  vision: 'To be a trusted name in clean, reliable power.',
  servicesHeading: 'What we do', servicesIntro: 'From the first assessment to ongoing maintenance.',
  ctaHeading: 'Tell us what you need to power', ctaText: 'Call, chat on WhatsApp or send a request and we will discuss the right system.',
  footerText: 'Solar energy and electrical solutions.',
  facebookName: 'Titled Solar', facebookUrl: 'https://www.facebook.com/search/top?q=Titled%20Solar', instagramUrl: '',
  seoTitle: 'Titled Solar | Solar & Electrical Services in Nigeria',
  seoDescription: 'Solar panels, inverters, lithium batteries and electrical installation by Titled Solar and Electrical Services Limited, serving customers nationwide.',
};

export const branding: Branding = {
  companyName: 'Titled Solar and Electrical Services Limited', shortName: 'Titled Solar',
  phone: '08027508423', whatsapp: '08037325181', email: '',
  address: '#31 Ede Street, Ogbunabali, Port Harcourt, Rivers State, Nigeria',
  logo: '', favicon: '/brand/favicon.png', primary: '#092B70', secondary: '#FF7900', accent: '#FFB51B',
};

export const messages: Message[] = [
  { id: 'm1', name: 'Sample Customer A', phone: '08000000001', email: '', subject: 'Inverter quote', body: 'Demo enquiry: I need a quote for an inverter system.', type: 'quote', status: 'new', createdAt: '2026-12-03T10:00:00.000Z' },
  { id: 'm2', name: 'Sample Customer B', phone: '08000000002', email: 'sample@example.com', subject: 'Maintenance', body: 'Demo enquiry: please inspect my solar system.', type: 'contact', status: 'read', createdAt: '2026-12-02T14:30:00.000Z' },
];

/** Illustrative figures for the dashboard and analytics screens only. */
export const sampleAnalytics = {
  views: [{ label: 'Mon', value: 24 }, { label: 'Tue', value: 31 }, { label: 'Wed', value: 28 }, { label: 'Thu', value: 45 }, { label: 'Fri', value: 39 }, { label: 'Sat', value: 52 }, { label: 'Sun', value: 18 }],
  topProducts: [{ id: 'p4', views: 96 }, { id: 'p1', views: 81 }, { id: 'p7', views: 63 }, { id: 'p3', views: 44 }],
  sources: [{ label: 'WhatsApp taps', value: 38 }, { label: 'Phone taps', value: 22 }, { label: 'Quote forms', value: 11 }],
};

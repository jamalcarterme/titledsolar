/** Home page pictures and videos: three per section. Change the files or wording here. */
export interface HomeMedia { title: string; text: string; href: string; image: string; video?: string }

const clip = (n: string) => ({ video: `/videos/${n}.mp4`, image: `/videos/${n}.jpg` });
const photo = (n: string) => ({ image: `/gallery/${n}.jpg` });

export const homeServices: HomeMedia[] = [
  { title: 'Solar Installation', text: 'Solar power systems for homes and businesses.', href: '/solar-installation-port-harcourt', ...clip('wa0031') },
  { title: 'Inverter Installation', text: 'Inverters matched to your power needs.', href: '/inverter-installation-port-harcourt', ...photo('ts-36') },
  { title: 'Lithium Batteries', text: 'Energy storage for dependable backup power.', href: '/lithium-battery-port-harcourt', ...clip('wa0025') },
];

export const homeProducts: HomeMedia[] = [
  { title: 'Solar Panel', text: 'Ask us for the current wattage options.', href: '/products', ...photo('ts-02') },
  { title: 'Haisic Lithium Battery', text: 'Lithium energy storage unit.', href: '/products', ...photo('ts-06') },
  { title: 'SRNE Solar Inverter', text: 'Wall-mounted solar inverter.', href: '/products', ...photo('ts-18') },
];

export const homeProjects: HomeMedia[] = [
  { title: 'Deye inverter and rack battery system', text: 'Inverter and battery', href: '/projects', ...clip('wa0029') },
  { title: 'Ground-mounted solar panels', text: 'Panel mounting', href: '/projects', ...clip('wa0028') },
  { title: 'Cworth Energy inverters and batteries', text: 'Inverter and battery', href: '/projects', ...photo('ts-35') },
];

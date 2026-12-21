import type { IconName } from '../components/Icons';

export const SITE = {
  name: 'Currentcraft Electrical Services',
  short: 'Currentcraft',
  tagline: 'Powering Your Home with Safety & Comfort',
  message: 'Safe Home... Happy Family...',
  phone: '8667553809',
  phoneDisplay: '86675 53809',
  telHref: 'tel:8667553809',
  // WhatsApp needs the international number: India country code 91 + the 10-digit mobile.
  // Change this one value if the country code is different.
  whatsappNumber: '918667553809',
  whatsappMessage:
    'Hi Currentcraft Electrical Services, I found your website and I’m interested in your electrical service. Could you please help me with my requirement?',
  email: 'currentcraft05@gmail.com',
  mailHref: 'mailto:currentcraft05@gmail.com',
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() || '',
} as const;

export const waLink = (text: string) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_HREF = waLink(SITE.whatsappMessage);

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'work', label: 'Our Work' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
] as const;

export interface Service {
  id: string;
  title: string;
  icon: IconName;
  description: string;
}

export const SERVICES: Service[] = [
  {
    id: 'new-house-wiring',
    title: 'New House Wiring',
    icon: 'house',
    description:
      'Complete wiring for new homes, planned around your layout and load, with neat concealed routing and tidy, properly labelled circuits.',
  },
  {
    id: 'renovation-rewiring',
    title: 'Renovation & Rewiring',
    icon: 'rewire',
    description:
      'Safely replace ageing or overloaded wiring during renovation so your home is ready for modern appliances and future additions.',
  },
  {
    id: 'db-installation',
    title: 'DB Installation & Upgradation',
    icon: 'panel',
    description:
      'Installation and upgrade of distribution boards with correctly rated protection, clear circuit layout and secure terminations.',
  },
  {
    id: 'switches-sockets',
    title: 'Switches & Sockets Installation',
    icon: 'socket',
    description:
      'Clean, secure fitting of switches, sockets and modular plates, positioned for everyday convenience and finished to match your interiors.',
  },
  {
    id: 'lighting',
    title: 'Lighting Solutions',
    icon: 'bulb',
    description:
      'Ceiling, decorative, cove and outdoor lighting set up with sensible circuits and controls, for comfort, ambience and efficiency.',
  },
  {
    id: 'fault-finding',
    title: 'Electrical Fault Finding & Repairs',
    icon: 'search',
    description:
      'Systematic troubleshooting of tripping breakers, short circuits, loose connections and faulty points, followed by a lasting repair.',
  },
];

export const PROMISES: { title: string; icon: IconName; text: string }[] = [
  { title: 'Safety First', icon: 'shield', text: 'Every job is planned and tested with your family’s safety as the first priority.' },
  { title: 'Professional Service', icon: 'handshake', text: 'Clear communication, respectful conduct and honest advice from first call to final handover.' },
  { title: 'Quality Work', icon: 'gear', text: 'Neat installations and careful finishing that are built to perform reliably day after day.' },
  { title: 'On-Time Service', icon: 'clock', text: 'We value your time, so we plan the work properly and keep you informed along the way.' },
];

export const STEPS = [
  { title: 'Contact Us', text: 'Call, email or send the form with a few details about your requirement.' },
  { title: 'Discuss Your Requirements', text: 'We listen to what you need, your timeline and how you use your home.' },
  { title: 'Inspection & Quotation', text: 'We inspect the site and give you a clear quotation before work begins.' },
  { title: 'Professional Electrical Work', text: 'Our team carries out the installation or repair neatly and carefully.' },
  { title: 'Final Safety Check', text: 'Every circuit is tested and checked before we hand the work over to you.' },
];

export const GALLERY: {
  id: string;
  title: string;
  caption: string;
  image: string;
  position?: string;
}[] = [
  { id: 'wiring', title: 'Residential Wiring', caption: 'Complete home wiring for new builds and renovations', image: '/images/wiring.jpg', position: 'center 25%' },
  { id: 'panel', title: 'Electrical Panel Installation', caption: 'Distribution boards with organised, colour-coded wiring', image: '/images/panel.jpg', position: 'center 30%' },
  { id: 'switchboard', title: 'Switchboard Installation', caption: 'Switches and sockets fitted neatly and securely', image: '/images/switchboard.jpg', position: 'center 45%' },
  { id: 'lighting', title: 'Lighting Installation', caption: 'Warm, well-planned lighting inside and out', image: '/images/lighting.jpg', position: 'center 40%' },
  { id: 'maintenance', title: 'Electrical Maintenance', caption: 'Inspection, tightening, testing and upkeep', image: '/images/maintenance.jpg', position: 'center 30%' },
];

/**
 * How a project's picture is presented.
 * - `browser`: a real screenshot of a live site, shown inside a browser window.
 * - `phone`: a phone screen, shown in a phone standing in the panel.
 * - `photo`: a photograph, shown edge to edge.
 */
export type ProjectFrame = 'browser' | 'phone' | 'photo';

/** Shown as a small badge on the picture. */
export type ProjectStatus = 'Live' | 'Private' | 'Hardware';

export interface Project {
  /** Title is split so the image can slide open between the two halves. */
  title1: string;
  title2: string;
  /** Short description of the work / stack. */
  discipline: string;
  year: string;
  href?: string;
  image: string;
  frame: ProjectFrame;
  status: ProjectStatus;
}

export const featuredProjects: Project[] = [
  {
    title1: 'DineNDash',
    title2: 'QR Ordering',
    discipline: 'React, NestJS, PostgreSQL',
    year: '2026',
    href: 'https://dinedash.food',
    image: '/images/dinedash.png',
    frame: 'browser',
    status: 'Live',
  },
  {
    title1: 'Realtime',
    title2: 'Voice Agent',
    discipline: 'AI, Realtime audio',
    year: '2026',
    image: '/images/voice-console.png',
    frame: 'browser',
    status: 'Private',
  },
  {
    title1: 'Minnies',
    title2: 'Tours & Travels',
    discipline: 'Next.js, PostgreSQL, Prisma',
    year: '2026',
    href: 'https://minniestoursandtravels.com',
    image: '/images/minnies.png',
    frame: 'browser',
    status: 'Live',
  },
  {
    title1: 'Sandhesham',
    title2: 'Chat App',
    discipline: 'Socket.IO, Node.js',
    year: '2025',
    href: 'https://chat-app-uz18.onrender.com/',
    image: '/images/sandhesham-chat.png',
    frame: 'browser',
    status: 'Live',
  },
];

/** Where the "view more" action points. */
export const moreProjectsHref = '/projects';

export interface GalleryProject {
  name: string;
  /** One plain sentence about what it does. No stack jargon here. */
  description: string;
  year: string;
  image: string;
  href?: string;
  frame: ProjectFrame;
  status: ProjectStatus;
  /** Taken from the resume. Three or four, the ones that matter. */
  stack: string[];
}

/** Everything, for the /projects gallery. Ordered newest first. */
export const allProjects: GalleryProject[] = [
  {
    name: 'DineNDash',
    description:
      'QR ordering for cafés. Guests order and pay from the table, the kitchen gets the ticket, the counter calls the token.',
    year: '2026',
    href: 'https://dinedash.food',
    image: '/images/dinedash.png',
    frame: 'browser',
    status: 'Live',
    stack: ['React', 'NestJS', 'PostgreSQL', 'Socket.IO'],
  },
  {
    name: 'HRMS',
    description:
      'Hiring tool with three levels of access. Post jobs, track candidates, shortlist.',
    year: '2026',
    image: '/images/hrms-board.png',
    frame: 'browser',
    status: 'Private',
    stack: ['React', 'Node.js', 'MongoDB', 'Cloudinary'],
  },
  {
    name: 'Minnies Tours & Travels',
    description:
      'Travel booking site with an admin panel for packages, destinations and cabs.',
    year: '2026',
    href: 'https://minniestoursandtravels.com',
    image: '/images/minnies.png',
    frame: 'browser',
    status: 'Live',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'NextAuth'],
  },
  {
    name: 'Voice Agent',
    description:
      'Speak to it, it speaks back. You can cut in halfway and it keeps up.',
    year: '2026',
    image: '/images/voice-console.png',
    frame: 'browser',
    status: 'Private',
    stack: ['Python', 'Speech to text', 'LLM', 'WebSockets'],
  },
  {
    name: 'WhatsApp Booking',
    description:
      'Books, moves and cancels appointments over chat. Checks a sheet for free slots.',
    year: '2026',
    image: '/images/whatsapp-chat.png',
    frame: 'phone',
    status: 'Private',
    stack: ['n8n', 'OpenRouter', 'Google Sheets'],
  },
  {
    name: 'Sandhesham',
    description: 'Chat app. Messages arrive live, and replies come suggested.',
    year: '2025',
    href: 'https://chat-app-uz18.onrender.com/',
    image: '/images/sandhesham-chat.png',
    frame: 'browser',
    status: 'Live',
    stack: ['React', 'Socket.IO', 'MongoDB', 'Gemini'],
  },
  {
    name: 'Store',
    description:
      'Shop with card payments and an admin area for products and orders.',
    year: '2025',
    href: 'https://ecommerce-store-pnkp.onrender.com',
    image: '/images/store.png',
    frame: 'browser',
    status: 'Live',
    stack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
  },
  {
    name: 'Travel Buddy',
    description: 'Plan a trip, map the route, keep it saved.',
    year: '2025',
    href: 'https://travel-buddy-iota-seven.vercel.app',
    image: '/images/travel-buddy-planner.png',
    frame: 'browser',
    status: 'Live',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Google Maps'],
  },
  {
    name: 'Napkin Dispenser',
    description:
      'A board I designed, with a card reader and a screen. Pay by UPI, it dispenses.',
    year: '2025',
    image: '/images/dispenser.jpg',
    frame: 'photo',
    status: 'Hardware',
    stack: ['STM32', 'MQTT', 'Razorpay', 'Altium'],
  },
];

/** The address bar text for a browser frame: the host, without www. */
export function hostOf(href?: string) {
  if (!href) return '';
  try {
    return new URL(href).host.replace(/^www\./, '');
  } catch {
    return '';
  }
}

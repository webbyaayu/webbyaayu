/**
 * All portfolio projects live here. Add, edit or remove entries —
 * the carousel, the home grid and the detail pages all read from this file.
 *
 * @typedef {{slug: string, title: string, category: string, year: string, blurb: string,
 *   accent: string, theme: {bg: string, surface: string, text: string, muted: string,
 *   accent: string, accentText: string}, overview: string, objectives: string[],
 *   features: string[],
 *   technologies: string[], detailScreens: {label: string, note: string}[]}} Project
 * @type {Project[]}
 */
export const projects = [
  {
    slug: 'saffron-table',
    title: 'Saffron Table',
    category: 'Restaurant Website',
    year: '2026',
    blurb: 'A warm restaurant site with menu, gallery and table reservations.',
    accent: '#E8843C',
    theme: {
      bg: '#1E1A16',
      surface: '#2A241E',
      text: '#F5EFE6',
      muted: '#B7A894',
      accent: '#E8843C',
      accentText: '#1E1A16',
    },
    overview:
      'Saffron Table is a restaurant website built around one goal: make a guest hungry before they arrive. The design leans on warm tones, generous photography and a menu that is easy to browse by category and price. A reservation inquiry flow lets guests request a table in seconds, and the gallery gives the space its own personality.',
    objectives: [
      'Make the menu the hero — scannable categories and honest prices',
      'Turn visitors into guests with a frictionless reservation inquiry',
      'Convey warmth and craft through typography and tone',
    ],
    features: [
      'Full menu with categories, dish descriptions and prices',
      'Category filtering to browse starters, mains and desserts',
      'Photo gallery of the space and signature dishes',
      'Reservation inquiry form with date, time and party size',
      'Opening hours and location section',
      'Fully responsive layout for phones and desktops',
    ],
    technologies: ['React', 'Vite', 'CSS', 'Lucide Icons'],
    detailScreens: [
      {
        label: 'Homepage hero',
        note: 'Warm welcome with tonight\u2019s specials and a clear reservation call to action.',
      },
      {
        label: 'Menu by category',
        note: 'Starters, mains, breads and desserts, each with prices laid out for quick scanning.',
      },
      {
        label: 'Gallery',
        note: 'A photo wall of the dining room and plated dishes to set the mood.',
      },
      {
        label: 'Reservation inquiry',
        note: 'A short form for date, time and party size — no account needed.',
      },
    ],
  },
  {
    slug: 'forma-goods',
    title: 'Forma Goods',
    category: 'E-commerce Store',
    year: '2026',
    blurb: 'A clean demo store with cart, categories and product details.',
    accent: '#7A8B6F',
    theme: {
      bg: '#F1EFEA',
      surface: '#FFFFFF',
      text: '#22201C',
      muted: '#8A867C',
      accent: '#7A8B6F',
      accentText: '#FFFFFF',
    },
    overview:
      'Forma Goods is a demo e-commerce experience for a small home goods label. It covers the full shopping flow without real payments: browse by category, open a product, pick a quantity and manage a cart. The interface stays quiet so the products do the talking — neutral palette, strong grid, honest typography.',
    objectives: [
      'Cover the complete shopping flow without real payments',
      'Keep the interface quiet so the products lead',
      'Make cart management instant and predictable',
    ],
    features: [
      'Product listing with categories and clean grid layout',
      'Product detail view with description and price',
      'Add to cart with quantity controls',
      'Cart with quantity updates and item removal',
      'Order summary with running total',
      'Demo checkout — no real payment processing',
    ],
    technologies: ['React', 'Vite', 'CSS', 'Lucide Icons'],
    detailScreens: [
      {
        label: 'Shop grid',
        note: 'All products in a calm, scannable grid with category filters.',
      },
      {
        label: 'Product details',
        note: 'Materials, dimensions and price with an add-to-cart action.',
      },
      {
        label: 'Cart drawer',
        note: 'Adjust quantities or remove items; totals update instantly.',
      },
      {
        label: 'Checkout summary',
        note: 'A demo-only summary — no real payment is taken.',
      },
    ],
  },
  {
    slug: 'webbyaayu-portfolio',
    title: 'Webbyaayu',
    category: 'Personal Portfolio',
    year: '2026',
    blurb: 'This portfolio — minimal, editorial and built with intention.',
    accent: '#C8F169',
    theme: {
      bg: '#F7F7F5',
      surface: '#FFFFFF',
      text: '#171717',
      muted: '#6B6B68',
      accent: '#C8F169',
      accentText: '#171717',
    },
    overview:
      'The site you are looking at. Webbyaayu is a personal portfolio designed as a quiet editorial space: large typography, warm off-white tones, one lime accent and no decorative noise. Every section earns its place — work, about, services and a contact area with exactly two ways to reach me.',
    objectives: [
      'Communicate quality through typography, spacing and restraint',
      'Present projects in a carousel that loops and invites clicks',
      'Keep contact to exactly two options — email or WhatsApp',
    ],
    features: [
      'Editorial layout with large typography and generous spacing',
      'Interactive project carousel with autoplay and swipe support',
      'Dedicated detail pages for every project',
      'Light and dark theme toggle',
      'Sticky navigation with smooth scrolling',
      'Fully responsive from mobile to desktop',
    ],
    technologies: ['React', 'Vite', 'CSS', 'React Router', 'Lucide Icons'],
    detailScreens: [
      {
        label: 'Hero',
        note: 'A single statement in oversized type — everything else steps back.',
      },
      {
        label: 'Selected works carousel',
        note: 'Project posters that slide, loop and pause on hover.',
      },
      {
        label: 'About and services',
        note: 'A short philosophy and a numbered list of what I do.',
      },
      {
        label: 'Contact',
        note: 'Two options only — email or WhatsApp. Nothing else.',
      },
    ],
  },
];

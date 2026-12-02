export const featurePage = {
  title: 'Features',
  slug: 'features',
  path: '/features',
  navLabel: 'Features',
  sectionLabel: 'WHAT THIS PORTFOLIO DELIVERS',
  heading: 'Portfolio',
  accent: 'Features',
  subheading:
    'A closer look at the engineering and design capabilities built into this portfolio.',
  template: 'circular',
  enabled: true,
  displayOrder: 10,
};

export const featureItems = [
  {
    title: 'Interactive 3D Showcase',
    subtitle: 'Signature circular carousel',
    description:
      'A GSAP-powered 3D carousel that rotates through content with scroll, swipe, and touch interactions while keeping the active card in focus.',
    meta: ['GSAP ScrollTrigger', 'CSS 3D Transforms', 'Scroll + Touch'],
    footer: 'Experience',
    link: '/features/interactive-3d-showcase',
  },
  {
    title: 'Dynamic Content API',
    subtitle: 'One endpoint, every section',
    description:
      'The entire site is driven by MongoDB. A single aggregate endpoint delivers the profile, skills, projects, custom pages, and section settings to the frontend.',
    meta: ['React Context', 'Express', 'MongoDB'],
    footer: 'Architecture',
    link: '/features/dynamic-content-api',
  },
  {
    title: 'Secure Admin Dashboard',
    subtitle: 'Cookie-based JWT auth',
    description:
      'Protected CRUD tools let the owner manage every section, reorder content, upload images, and publish custom pages without touching code.',
    meta: ['JWT', 'HTTP-only Cookie', 'Protected Routes'],
    footer: 'Security',
    link: '/features/secure-admin-dashboard',
  },
  {
    title: 'Custom Pages Builder',
    subtitle: 'Publish new sections instantly',
    description:
      'Create new pages and add rich content cards from the dashboard. New pages appear in navigation and can be enabled or disabled at any time.',
    meta: ['Custom Pages', 'Full CRUD', 'Nav Integration'],
    footer: 'CMS',
    link: '/features/custom-pages-builder',
  },
  {
    title: 'Responsive by Design',
    subtitle: 'Polished on every screen',
    description:
      'Fluid layouts, an adaptive 3D radius, and mobile-first navigation keep the experience polished from small phones to large desktops.',
    meta: ['Mobile-first', 'Adaptive Layout', 'Touch Friendly'],
    footer: 'UI/UX',
    link: '/features/responsive-by-design',
  },
  {
    title: 'Image Upload Pipeline',
    subtitle: 'Admin-only media handling',
    description:
      'Multer handles multipart uploads and serves images from the backend, so profile and project artwork can be updated from the dashboard.',
    meta: ['Multer', 'Static Serving', 'Admin Only'],
    footer: 'Media',
    link: '/features/image-upload-pipeline',
  },
  {
    title: 'Premium Dark Theme',
    subtitle: 'Orange-accented visual system',
    description:
      'A consistent dark palette with glass surfaces, subtle glows, and orange highlights gives the portfolio a modern, premium feel.',
    meta: ['Tailwind CSS', 'Glassmorphism', 'Design System'],
    footer: 'Design',
    link: '/features/premium-dark-theme',
  },
  {
    title: 'Motion with Accessibility',
    subtitle: 'Animation that respects users',
    description:
      'Framer Motion and GSAP add depth and polish, while prefers-reduced-motion fallbacks keep the site comfortable for everyone.',
    meta: ['Framer Motion', 'GSAP', 'Reduced Motion'],
    footer: 'Accessibility',
    link: '/features/motion-with-accessibility',
  },
];

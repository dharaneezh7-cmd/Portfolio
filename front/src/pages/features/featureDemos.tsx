import type { ComponentType } from 'react';
import { Interactive3DDemo } from './demos/Interactive3DDemo';
import { DynamicContentDemo } from './demos/DynamicContentDemo';
import { SecureAdminDemo } from './demos/SecureAdminDemo';
import { CustomPagesDemo } from './demos/CustomPagesDemo';
import { ResponsiveDemo } from './demos/ResponsiveDemo';
import { ImageUploadDemo } from './demos/ImageUploadDemo';
import { DarkThemeDemo } from './demos/DarkThemeDemo';
import { MotionDemo } from './demos/MotionDemo';

export interface FeatureDemo {
  Demo: ComponentType;
  highlights: string[];
  note: string;
}

export const featureDemos: Record<string, FeatureDemo> = {
  'interactive-3d-showcase': {
    Demo: Interactive3DDemo,
    highlights: [
      'CSS 3D transforms with perspective and backface hiding',
      'Auto-rotation plus manual previous/next controls',
      'The same approach powers every circular content section',
    ],
    note: 'The production carousel adds GSAP scroll pinning, wheel input, and touch gestures on top of this idea. Try the Skills or Projects page to see the full version.',
  },
  'dynamic-content-api': {
    Demo: DynamicContentDemo,
    highlights: [
      'One aggregate endpoint: GET /api/portfolio',
      'Live counts read from MongoDB-backed content',
      'A single React context feeds every public page',
    ],
    note: 'Edit content in the admin dashboard, then use the refresh button on this page. The counts and JSON snapshot update without a frontend rebuild.',
  },
  'secure-admin-dashboard': {
    Demo: SecureAdminDemo,
    highlights: [
      'JWT stored in an HTTP-only cookie instead of localStorage',
      'Auth middleware protects every write route',
      'Credentialed CORS allows the frontend to send the cookie',
    ],
    note: 'The panel above is a simulation. The real dashboard is at /admin and requires the credentials configured in backend/.env.',
  },
  'custom-pages-builder': {
    Demo: CustomPagesDemo,
    highlights: [
      'Create pages with a title, path, nav label, and heading',
      'Add ordered content cards to each page',
      'Enable or disable pages without deleting data',
    ],
    note: 'The Features page you came from is itself a Custom Page record in MongoDB. Open the admin dashboard to edit this live page or create another one.',
  },
  'responsive-by-design': {
    Demo: ResponsiveDemo,
    highlights: [
      'Mobile-first Tailwind breakpoints',
      'Fluid type, spacing, and card sizing',
      'The 3D carousel radius adapts to viewport width',
    ],
    note: 'Switch the preview buttons or resize your browser window. The same breakpoints drive the live navigation and carousel layout.',
  },
  'image-upload-pipeline': {
    Demo: ImageUploadDemo,
    highlights: [
      'Multipart form data with a single file field',
      'Multer storage with static serving from /uploads',
      'Admin-only access on the real endpoint',
    ],
    note: 'The preview above never leaves the browser. Real uploads go to POST /api/upload and require an authenticated admin cookie.',
  },
  'premium-dark-theme': {
    Demo: DarkThemeDemo,
    highlights: [
      'Layered dark surfaces with subtle borders',
      'Orange accent reserved for focus and primary actions',
      'A consistent type scale and spacing rhythm',
    ],
    note: 'New pages inherit this palette automatically because every component uses the same Tailwind tokens and utility classes.',
  },
  'motion-with-accessibility': {
    Demo: MotionDemo,
    highlights: [
      'Short, purposeful transitions between states',
      'GSAP drives the carousel and scroll sequences',
      'prefers-reduced-motion disables non-essential movement',
    ],
    note: 'Toggle the demo and watch the motion status. When your operating system requests reduced motion, auto-play stops automatically.',
  },
};

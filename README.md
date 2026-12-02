# Interactive 3D Portfolio (MERN)

Production-oriented personal portfolio scaffold for **Dharaneesh** with:
- **Frontend:** React + TypeScript + Vite + Tailwind CSS + Framer Motion + GSAP ScrollTrigger
- **Backend:** Node.js + Express + MongoDB + Mongoose + JWT (HTTP-only cookie auth)
- **Dynamic content:** All portfolio sections are fetched from backend APIs (MongoDB)
- **Admin dashboard:** Protected CRUD management for profile/content/sections and image uploads

## Project structure

- `front/` – React frontend (multi-page portfolio + admin UI)
- `backend/` – Express API, MongoDB models, auth, seed script

## Prerequisites

- Node.js 18+
- npm
- MongoDB running locally or a MongoDB connection URI

## 1) Backend setup

```bash
cd backend
npm install
copy .env.example .env   # Windows (or cp .env.example .env)
```

Update `backend/.env` as needed:
- `MONGODB_URI`
- `CLIENT_URL` (default `http://localhost:5173`)
- `JWT_SECRET`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (used by seed if admin does not exist)

Seed sample portfolio data:

```bash
npm run seed
```

To add or refresh only the **Features** page (8 feature cards at `/features`, each linking to its own live sample page) without resetting the rest of the database:

```bash
npm run seed:features
```

Start API server:

```bash
npm run dev
# or: npm start
```

API runs on `http://localhost:5000` by default.

## 2) Frontend setup

```bash
cd front
npm install
copy .env.example .env   # optional if using defaults
```

`front/.env` (optional):
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Admin access

- Login page: `/admin/login`
- Dashboard: `/admin` (protected)
- Use credentials from `backend/.env` / seed (`ADMIN_EMAIL`, `ADMIN_PASSWORD`)

Admin dashboard supports:
- Profile/About/Skills/Experience/Projects/Education/Achievements/Social Links/Contact management
- Create, edit, delete, enable/disable items
- Reorder items (display order)
- Section settings (enable/disable navigation sections and order)
- Image upload endpoint integration for profile/project/about images

## Key features implemented

- Multi-page React Router portfolio (`/`, `/about`, `/skills`, `/experience`, `/projects`, `/education`, `/achievements`, `/contact`)
- Dark premium UI theme with orange accents
- API-driven content via `/api/portfolio` aggregate endpoint
- **Signature circular 3D scroll animation** (GSAP ScrollTrigger + CSS 3D transforms) used on About/Skills/Experience/Projects/Education/Achievements pages
- Scroll-pinned rotation sequence with active card focus panel and progress indicator
- Reduced-motion fallback (no pinned scroll animation when `prefers-reduced-motion: reduce`)
- Secure backend patterns: cookie auth middleware, validation/error handling, env config, upload handling

## Notes

- MongoDB must be available for dynamic content/admin CRUD. The frontend includes loading/error states and fallback display content where useful.
- The circular animation adapts radius for smaller screens; for best 3D effect use a desktop/laptop viewport.
- Uploaded images are served from `backend/uploads` and stored locally by default.
- If `gsap`/`axios` were added after an earlier install, run `npm install` in `front` again.

## API overview

- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET /api/portfolio` (public aggregate)
- CRUD resources: `/api/profile`, `/api/about`, `/api/skills`, `/api/experience`, `/api/projects`, `/api/education`, `/api/achievements`, `/api/social-links`, `/api/contact`, `/api/sections`
- `POST /api/upload` (admin, multipart `file`)

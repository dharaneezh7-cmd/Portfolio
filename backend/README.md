# Portfolio Backend

Express + MongoDB API for the portfolio frontend.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and configure values.
3. Start MongoDB.
4. Seed initial data/admin:
   ```bash
   npm run seed
   ```
5. Run server:
   ```bash
   npm run dev
   ```

## Environment variables

- `PORT` (default `5000`)
- `MONGODB_URI`
- `CLIENT_URL` (comma-separated origins supported)
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (default `7d`)
- `COOKIE_NAME` (default `portfolio_token`)
- `NODE_ENV`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` (for seed)

## Features

- RESTful CRUD for profile/about/skills/experience/projects/education/achievements/social links/contact/section settings
- Public aggregate endpoint: `GET /api/portfolio`
- JWT auth with HTTP-only cookies
- Admin-protected write routes
- Multer image uploads (`/api/upload`, served from `/uploads`)
- Centralized error handling and basic validation guards

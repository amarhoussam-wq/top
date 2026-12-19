# NEXT ID — Digital Youth Participation Platform

**YOUR IDEAS. YOUR FUTURE.**  
**"أفكارك تصنع الفرق."**

Built under the **NEXT** brand in **El Menia, Algeria**, NEXT ID is a modern, multilingual (Arabic RTL, French LTR, English LTR) digital youth participation platform built with **Astro**, **React**, **Tailwind CSS**, **Node.js / Express**, and **MongoDB (Mongoose)**.

---

## Features

- **5-Step Interactive Experience**:
  1. **Welcome**: Cinematic welcome screen with no account required.
  2. **Interests**: Multi-select cards across 9 categories (AI, Programming, Cybersecurity, Entrepreneurship, Education, Innovation, Volunteering, Culture & Sports, Environment).
  3. **Skills**: Multi-select cards across 8 skills.
  4. **Participation**: Multi-select activity preferences with descriptions.
  5. **Digital ID Card**: Personalized participation card with public reference (`NXT-XXXXXX`), PNG export (`html-to-image`), Web Share / clipboard sharing, edit/restart controls, and a clear disclaimer that it is not an official identity or voting credential.
- **Optional Profile Registration**: Voluntary save to MongoDB with explicit consent, minor-safety confirmation, and zero political/national-ID/voting data collection.
- **NEXT Opportunities (`/opportunities`)**: Searchable, filterable directory of verified opportunities with detail modals, external registration links, and honest empty states.
- **NEXT Activities (`/activities`)**: Responsive youth activities and initiatives showcase.
- **NEXT Information Hub (`/hub`)**: Platform intro, vision, youth objectives, programs, project portfolio, factual founder/platform profile, public contact info, FAQ, and an idea/initiative submission form.
- **Privacy & Profile Management (`/privacy`)**: Privacy commitments and self-service profile lookup, editing, and permanent deletion by public reference.

---

## Project Structure

```text
├── .env.example
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── server/
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── app.ts
│       ├── config/db.ts
│       ├── middleware/security.ts
│       ├── models/
│       │   ├── User.ts
│       │   ├── Opportunity.ts
│       │   ├── Activity.ts
│       │   └── Submission.ts
│       ├── routes/
│       │   ├── profiles.ts
│       │   ├── opportunities.ts
│       │   ├── activities.ts
│       │   └── submissions.ts
│       └── utils/
│           ├── reference.ts
│           └── validation.ts
└── src/
    ├── i18n/translations.ts
    ├── lib/
    │   ├── api.ts
    │   └── language.ts
    ├── layouts/Layout.astro
    ├── styles/global.css
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── LucideIcon.tsx
    │   ├── OnboardingExperience.tsx
    │   ├── OpportunitiesDirectory.tsx
    │   ├── ActivitiesSection.tsx
    │   ├── InfoHub.tsx
    │   └── PrivacyManager.tsx
    └── pages/
        ├── index.astro
        ├── opportunities.astro
        ├── activities.astro
        ├── hub.astro
        └── privacy.astro
```

---

## Database Setup (MongoDB Atlas)

1. Create a free cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write access to the `nextid` database.
3. Under **Network Access**, allow your development IP (or `0.0.0.0/0` for cloud hosting with strong credentials).
4. Copy the connection string:
   ```text
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/nextid?retryWrites=true&w=majority
   ```
5. Mongoose automatically creates the `users`, `opportunities`, `activities`, and `submissions` collections and indexes on first write.

---

## Local Development Instructions

1. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in your `MONGODB_URI`:
   ```bash
   cp .env.example .env
   ```
3. **Run both frontend and backend**:
   ```bash
   npm run dev
   ```
   - Frontend (Astro): `http://localhost:4321`
   - Backend API (Express): `http://localhost:4000/api`
   - Health check: `http://localhost:4000/api/health`

---

## API Endpoints

- `GET /api/health` — Server and MongoDB connection status
- `POST /api/profiles` — Create optional profile (requires explicit consent)
- `GET /api/profiles/:reference` — Retrieve profile by public reference (`NXT-XXXXXX`)
- `PATCH /api/profiles/:reference` — Update interests, skills, preferences, or optional fields
- `DELETE /api/profiles/:reference` — Permanently delete a profile
- `GET /api/opportunities` — List verified opportunities (`?category=&search=`)
- `GET /api/opportunities/:id` — Retrieve single opportunity details
- `GET /api/activities` — List activities (`?category=&status=`)
- `POST /api/submissions` — Submit an idea, initiative, or feedback (rate-limited)

---

## Deployment Preparation

1. **Build frontend and backend**:
   ```bash
   npm run build
   ```
   - Astro static output is generated in `dist/`.
   - Express compiled JS output is generated in `server/dist/`.
2. **Environment variables in production**:
   - Set `MONGODB_URI`, `PORT`, and `CORS_ORIGIN` (your deployed frontend domain) on your backend host (e.g., Render, Railway, Fly.io).
   - Set `PUBLIC_API_URL` (your deployed backend `/api` URL) when building/hosting the Astro frontend (e.g., Cloudflare Pages, Netlify, Vercel).
3. **Start production API server**:
   ```bash
   npm start
   ```

---

## Coolify Deployment (Single-Container Docker)

This repository includes a production `Dockerfile` that builds both the Astro frontend (`dist/`) and the Express API (`server/dist/`) and serves them together on port `4000` (using `/api` automatically on the same domain).

1. In **Coolify**, click **New Resource** -> **Public / Private Repository** and enter:
   `https://github.com/amarhoussam-wq/top.git` (branch: `main`).
2. Set **Build Pack** to **Dockerfile**.
3. Under **Network / Ports**, set **Ports Exposes** to `4000`.
4. Under **Environment Variables**, add:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `PORT` = `4000`
   - `CORS_ORIGIN` = your Coolify domain (e.g. `https://nextid.yourdomain.com`)
   - `ADMIN_PASSWORD` = strong password to unlock `/admin` dashboard
5. Under **Healthcheck**, set path to `/api/health` (optional; returns `200` when MongoDB is connected).
6. Click **Deploy**.

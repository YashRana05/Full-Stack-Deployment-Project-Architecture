# Capstone E-commerce Catalog (Full-Stack)

Live deployment: **instructions included below**.

## Tech
- Frontend: React (Vite) + React Router (client-side routing)
- Backend: Express (JSON API) with mock in-memory catalog

## Local run
### 1) Install
From repo root:
```bash
npm install
```

### 2) Start both
```bash
npm run dev:all
```
- Frontend: http://localhost:5173
- API: http://localhost:4000

## API usage
- `GET /api/products`
- `GET /api/products/:id`

## Build
```bash
npm run build
```

## Deployment (recommended approach)
Deploy **frontend** and **backend** separately.

### Option A: Vercel (frontend) + Render (backend)
1) Frontend (Vercel)
- Set build command: `npm -w @capstone/frontend run build`
- Set output directory: `apps/frontend/dist`
- Set environment variable:
  - `VITE_API_BASE` = your Render backend URL (e.g. `https://your-backend.onrender.com`)

2) Backend (Render)
- Create a Web Service
- Build command: *(none)*
- Start command: `npm -w @capstone/backend run start`
- Ensure `PORT` is set by Render

### Option B: Netlify (frontend) + Render (backend)
- Build command: `npm -w @capstone/frontend run build`
- Publish directory: `apps/frontend/dist`
- Set `VITE_API_BASE`

## Notes
- Router is client-side; for SPA hosting, ensure rewrites to `index.html`.
- Images are loaded with `loading="lazy"`.


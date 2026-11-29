# Lost & Found Citywide — Vercel deployment package

This package adapts the supplied React/Vite + Hono + MongoDB project for a single Vercel deployment. The frontend and API share one domain, so the browser calls `/api/...` without a separate Worker URL.

## Included
- `client/`: original React/Vite client from the supplied project.
- `server/src/`: complete Hono API routes, validation, JWT authentication, and MongoDB integration.
- `api/[[...path]].js`: Vercel Node.js function adapter for Hono.
- AI matching: migrated from Cloudflare Workers AI binding to an OpenAI-compatible provider (Groq by default).
- `vercel.json`: Vercel build, function, API and SPA routing configuration.

## Deploy
1. Extract this ZIP.
2. Upload the folder to a **new GitHub repository** (do not use the unrelated Kárawán repository).
3. In Vercel, open project `lost-and-found-citywide`, choose **Settings → Git → Connect Git Repository**, and connect the new repository.
4. In Vercel **Settings → Environment Variables**, add:
   - `MONGODB_URI` — your MongoDB Atlas connection string.
   - `JWT_SECRET` — a long random secret (32+ characters).
   - `AI_API_KEY` — optional, from Groq, for AI matching.
   - `AI_BASE_URL` — optional; default `https://api.groq.com/openai/v1`.
   - `AI_MODEL` — optional; default `llama-3.1-8b-instant`.
   - `CORS_ORIGIN` — optional; usually leave blank for same-origin frontend/API.
5. Redeploy from Vercel after saving environment variables.
6. Test `https://YOUR-DOMAIN/api/health`. It should return `{ "ok": true, "database": "connected" }`.

## MongoDB Atlas
- Create a database user with a strong password.
- Add the Vercel deployment's outbound access as allowed by your Atlas network policy. For a quick student/demo deployment, Atlas may use `0.0.0.0/0`; this permits connections from any IP, so use a restricted DB user and strong password.
- The app uses database name `lost_and_found` and collections `users` and `items`.

## AI matching
AI matching is optional. Without `AI_API_KEY`, the rest of the app works, and the AI endpoint returns a clear configuration message. To enable it, create a Groq API key and store it only as a Vercel environment variable. Never place provider keys in `client/` or in a `VITE_` variable.

## Local development
From this folder:
```bash
npm install
npm --prefix client install
cp .env.example .env
# Edit .env with real local values
npx vercel dev
```
The Vercel dev server serves both the SPA and `/api` routes.

## Security
Never commit `.env`, `.dev.vars`, MongoDB credentials, JWT secrets, or AI provider keys. If credentials from an earlier local secrets file were reused, rotate them before production.

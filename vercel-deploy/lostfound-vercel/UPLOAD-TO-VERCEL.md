# Upload and deploy checklist

## A. Upload source to GitHub
1. Download and extract `lost-and-found-vercel.zip`.
2. Create a **new, private GitHub repository** named `lost-and-found-citywide` (or another name you prefer).
3. Upload the contents of the extracted folder to the repository root. The `api`, `client`, `server`, `package.json`, and `vercel.json` items must be at the repository root level.
4. Do not upload `.env` or `.dev.vars`. The ZIP intentionally contains only `.env.example` placeholders.

## B. Connect Vercel
1. Open the Vercel project `lost-and-found-citywide`.
2. Open Settings → Git → Connect Git Repository.
3. Select the new repository you just created. Do not select the unrelated Kárawán repository.
4. Keep the Root Directory as `./` (repository root). The included `vercel.json` defines build/install/output settings.

## C. Add environment variables
Vercel → Project → Settings → Environment Variables. Add these for Production (and Preview if you will test previews):

| Name | Value |
|---|---|
| `MONGODB_URI` | Your full MongoDB Atlas connection URI |
| `JWT_SECRET` | A long random string, at least 32 characters |
| `AI_API_KEY` | Optional Groq API key; enables AI matching |
| `AI_BASE_URL` | `https://api.groq.com/openai/v1` |
| `AI_MODEL` | `llama-3.1-8b-instant` |
| `CORS_ORIGIN` | Leave blank for same-domain frontend/API. If using a separate frontend domain, enter its exact origin. |

Do not use `VITE_` in front of any secret. Never put these values into files committed to GitHub.

## D. MongoDB Atlas
1. Confirm the database user/password in your Atlas connection URI are current.
2. In Atlas Network Access, allow Vercel serverless connections. Atlas does not provide a fixed Vercel outbound IP on all plans; a broad `0.0.0.0/0` rule is easy for a demo but is less restrictive. Use a dedicated least-privilege database user and strong password.
3. Database name is `lost_and_found`.

## E. Deploy and verify
1. Trigger Deploy in Vercel after adding variables.
2. Open `https://YOUR-VERCEL-DOMAIN/api/health`.
3. Expected response: `{"ok":true,"database":"connected"}`.
4. Open the homepage, create an account, log in, post a test report, and test the report list.
5. If health returns an environment-variable error, check the exact variable names and redeploy.
6. AI matching returns a configuration message until `AI_API_KEY` is added. Core signup/login/report features do not depend on AI.

## Important
This ZIP is the Vercel-ready source package, not a live deployment. The GitHub repository connection and production environment values must be completed in your accounts. I cannot invent your private Atlas credentials or Groq API key.

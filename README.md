# Meridian Academy

Website for a **fictional** Indian coaching institute (BUILDSHIFT portfolio demonstration).

| Part | Technology | Hosted on |
| --- | --- | --- |
| Frontend (this folder) | React, Vite, Tailwind | Vercel |
| Backend API (`server/`) | Node, Express | Render |
| Database | PostgreSQL | Neon |

Neon is the database, not a web server. The browser talks to Render, and only Render talks to Neon.

**Deploy in this order:** GitHub → Neon → Render → Vercel → update Render.

## Before you start

- Install [Node.js 22](https://nodejs.org) and [Git](https://git-scm.com).
- Create free accounts on [GitHub](https://github.com), [Neon](https://neon.com), [Render](https://render.com) and [Vercel](https://vercel.com).
- Unzip the project and open a terminal **inside the `coaching-website` folder**.

## Step 1: Push the code to GitHub

Create an **empty** repository named `meridian-academy` on github.com (no README, no .gitignore). Then run, replacing `YOUR-USERNAME`:

    git init
    git add .
    git commit -m "Meridian Academy website and API"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/meridian-academy.git
    git push -u origin main

## Step 2: Create the Neon database

    npx neonctl@latest login
    npx neonctl@latest projects create --name meridian-academy --region-id aws-ap-southeast-1
    npx neonctl@latest connection-string --pooled

If the last command asks for a project, add `--project-id YOUR-PROJECT-ID`.

Copy the whole string (it starts with `postgresql://`). It contains your password: **never commit it or put it in Vercel.**

Without the terminal: Neon dashboard → **New project** (region Singapore) → **Connect** → turn on connection pooling → copy.

You do not need to create tables. The API creates them on first start (`server/schema.sql`).

## Step 3: Deploy the backend on Render

1. Render dashboard → **New** → **Blueprint**.
2. Connect GitHub and pick `meridian-academy`. Render reads `render.yaml`.
3. Enter the two values it asks for:
   - `DATABASE_URL`: the Neon string from step 2
   - `ALLOWED_ORIGINS`: `http://localhost:5173` for now (changed in step 5)
4. Click **Apply** and wait until the service is **Live**.
5. Copy its URL, for example `https://meridian-academy-api.onrender.com` (yours may have extra letters).
6. Open `YOUR-RENDER-URL/health` in a browser. It should show `{"ok":true}`.

Manual alternative (**New → Web Service**): Root Directory `server`, Build Command `npm ci`, Start Command `npm start`, instance type Free, region Singapore, then add the two environment variables.

## Step 4: Deploy the frontend on Vercel

Replace the URL with your Render URL, with no slash at the end.

    npm install -g vercel@latest
    vercel login
    vercel link
    vercel env add VITE_API_URL --environment production --value "https://YOUR-API.onrender.com" --type config --yes
    vercel --prod

At `vercel link`, create a new project and keep the detected Vite settings. Copy the production address it prints, for example `https://meridian-academy.vercel.app`.

Without the terminal: Vercel → **Add New → Project** → import the repo → framework **Vite**, root `./` → add environment variable `VITE_API_URL` → **Deploy**.

## Step 5: Allow the Vercel site to call the API

Render → your service → **Environment** → set `ALLOWED_ORIGINS` to your Vercel address, then save and redeploy:

    https://meridian-academy.vercel.app

No slash at the end. For several addresses (such as a custom domain), separate them with commas.

## Step 6: Test

1. Open the Vercel site → **Admissions** → submit the form with made-up details.
2. Neon dashboard → **SQL Editor**:

       SELECT * FROM enquiries ORDER BY created_at DESC;
       SELECT * FROM subscribers ORDER BY created_at DESC;

Delete test data with `DELETE FROM enquiries;` and `DELETE FROM subscribers;`.

## Updating the site

    git add .
    git commit -m "Describe the change"
    git push

Render redeploys on push. For Vercel, run `vercel --prod` again, or connect the GitHub repo under Project → Settings → Git to deploy on every push.

## Run on your own computer

Copy `.env.example` to `.env.local`, and `server/.env.example` to `server/.env`, then put your Neon string in `server/.env`.

Terminal 1:

    cd server
    npm install
    node --env-file=.env index.js

Terminal 2:

    npm install
    npm run dev

Open http://localhost:5173.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| First submit takes about a minute | Render's free service sleeps after 15 minutes without traffic. This is expected. |
| Browser console shows a CORS error | `ALLOWED_ORIGINS` must match the site address exactly. Vercel preview addresses are not allowed unless you add them. |
| Success message says nothing was sent | `VITE_API_URL` was missing at build time. Add it and run `vercel --prod` again. |
| Render fails with "DATABASE_URL is not set" | Add it under Render → Environment. |
| "password authentication failed" | Copy the Neon string again, without quotes or spaces. |
| Page refresh gives 404 on Vercel | Keep `vercel.json` in the project root. |

Free plan limits change. Check each provider's pricing page.

## Edit the content

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, address | `src/data/site.js` |
| Courses and batches | `src/data/courses.js` **and** the `batches` list in `server/index.js` |
| Faculty, results, testimonials | `src/data/people.js` |
| FAQs, notices, method | `src/data/content.js` |
| Logos and favicon | `public/brand/`, `public/favicon.svg` |

## Before using this for a real institute

- Add a privacy notice and parental consent: the form collects details about minors.
- There is no admin screen and no email alert. Enquiries are read in Neon.
- Spam protection is basic (a hidden field and a per-address rate limit).
- Replace the demo contact details, demo notices and illustrations.
- All people, results, testimonials, figures and dates are invented.

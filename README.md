# PranayOS — Pranay Bhalsod's Portfolio

A personal portfolio built as a retro desktop: it boots up, shows a desktop with icons, and opens each section in its own draggable window.

Live site: https://pranaybhalsod.com

## What's inside

| Window | What it shows |
|---|---|
| About Me | Profile, status and quick facts |
| My Projects | Project list, served by the `/api/projects` endpoint |
| Résumé.doc | Résumé |
| Skills | Skills grouped by area |
| Get in touch | Contact form that sends an email through `/api/contact` |
| GitHub | Public repos fetched live through `/api/github/repos` |
| whats-new.txt | Recent updates |

All profile and project content lives in `client/src/data/portfolio.js`.

## Tech stack

- **Client:** React 18 + Vite 6 (`client/`)
- **API (local / container):** Express with Helmet, CORS and rate limiting (`server/`)
- **API (Vercel):** serverless functions with the same routes (`api/`)
- **Email:** Nodemailer over Gmail SMTP

## Project structure

```
client/          React app
  src/os/        Desktop shell: boot screen, desktop, windows, icons, styles
  src/apps/      One component per window
  src/data/      Portfolio content
  public/        Wallpaper, favicons, web manifest
server/          Express API for local dev and container hosting
  routes/        contact, github, projects
api/             Vercel serverless versions of the same endpoints
vercel.json      Vercel build + SPA rewrites
railway.json     Railway deploy config (server)
server/Dockerfile, server/fly.toml   Container / Fly.io deploy config
```

## Running locally

Requires Node.js 18+ (the Dockerfile uses Node 20).

```powershell
# 1. Install dependencies for root, client and server
npm run install:all

# 2. Create the server env file and fill in your values
Copy-Item server\.env.example server\.env

# 3. Start client (port 5173) and server (port 4000) together
npm run dev
```

Open http://localhost:5173. Vite proxies `/api/*` to the Express server on port 4000.

## Environment variables

Set these in `server/.env` for local development. Never commit that file; it is gitignored.

| Variable | Used by | Purpose |
|---|---|---|
| `PORT` | server | API port (default `4000`) |
| `CLIENT_URL` | server | Allowed CORS origin (default `http://localhost:5173`) |
| `EMAIL_USER` | server | Gmail address that sends contact-form mail |
| `EMAIL_PASS` | server | Gmail App Password for `EMAIL_USER` |
| `EMAIL_TO` | server | Where contact-form messages are delivered |
| `SMTP_USER` | `api/` (Vercel) | Gmail address for the serverless contact function |
| `SMTP_PASS` | `api/` (Vercel) | Gmail App Password for `SMTP_USER` |
| `GITHUB_USERNAME` | server, `api/` | GitHub user whose repos are listed |
| `GITHUB_TOKEN` | server, `api/` | Optional; raises the GitHub API rate limit |

For Gmail, turn on 2-step verification and create an App Password (Google Account → Security → App Passwords). Your normal password won't work.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Runs client and server together with hot reload |
| `npm run build` | Builds the client into `client/dist` |
| `npm start` | Starts the Express server (production) |
| `npm run install:all` | Installs dependencies in root, `client/` and `server/` |

## Deployment

- **Vercel:** `vercel.json` builds the client and serves `api/` as serverless functions. Set `SMTP_USER`, `SMTP_PASS` and optionally `GITHUB_TOKEN` in the Vercel project settings.
- **Railway / Fly.io / Docker:** `railway.json`, `server/fly.toml` and `server/Dockerfile` deploy only the Express API.

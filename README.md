# dorothyfm

A queer audio platform. Friends of Dorothy welcome.

## Stack

- **Frontend** — Static HTML, DM Mono, Gambarino (Fontshare)
- **Hosting** — Vercel
- **Form backend** — Vercel serverless function (`/api/submit`)
- **Email** — Resend (free tier, plug in when ready)

---

## Deploy to Vercel (first time)

### 1. Install Vercel CLI
```bash
npm i -g vercel
```

### 2. Login
```bash
vercel login
```

### 3. Deploy (from this folder)
```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? (your account)
- Link to existing project? **N**
- Project name: **dorothyfm**
- In which directory is your code? **./**
- Override settings? **N**

Your site will be live at `https://dorothyfm.vercel.app` in ~30 seconds.

### 4. Deploy to production
```bash
vercel --prod
```

---

## Custom domain (dorothy.fm)

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard) → your project → **Domains**
2. Add `dorothy.fm`
3. Vercel gives you DNS records — add them at your domain registrar
4. Done. HTTPS is automatic.

---

## Activate form submissions

The form POSTs to `/api/submit`. Right now it just logs to Vercel's function logs
(visible at vercel.com → your project → **Functions** tab).

To get email notifications when someone submits:

1. Sign up at [resend.com](https://resend.com) (free: 3,000 emails/month)
2. Get your API key
3. In Vercel dashboard → **Environment Variables**, add:
   - `RESEND_API_KEY` = your key
   - `TO_EMAIL` = submit@dorothy.fm
4. Uncomment the Resend block in `api/submit.js`
5. Redeploy: `vercel --prod`

---

## Ongoing deploys

Every time you update the site:
```bash
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deploys on every push.

---

## File structure

```
dorothyfm/
├── public/
│   ├── index.html       ← homepage
│   └── submit.html      ← submission form
├── api/
│   └── submit.js        ← serverless form handler
├── vercel.json          ← routing config
├── .gitignore
└── README.md
```

---

## Next steps (when you're ready)

- [ ] Connect a database (Supabase free tier) to store submissions properly
- [ ] Add audio file uploads via Cloudflare R2 or AWS S3
- [ ] Build a simple CMS to manage shows without touching HTML
- [ ] Add Resend for submission email notifications

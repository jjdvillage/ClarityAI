# ClarityAI — Strategy Copilot for Small Businesses

A polished, production-ready Next.js app (App Router + Tailwind) with a functional `/api/analyze` endpoint powered by OpenAI.
Brand it, deploy it, and start charging subscriptions.

## Features
- Modern landing page (hero, features, testimonials, pricing, FAQ)
- Auth-less demo dashboard with a working AI analysis flow
- `/api/analyze` endpoint that returns a structured action plan (JSON)
- TypeScript, Tailwind CSS, SEO-friendly metadata
- Ready for Vercel

## Quick Start
1. **Install**
   ```bash
   npm i
   ```
2. **Set environment variables**
   ```bash
   cp .env.example .env.local
   # Put your OpenAI API key
   ```
3. **Run**
   ```bash
   npm run dev
   ```
4. **Deploy**
   - Push to GitHub and import to Vercel (recommended).

## Configure Branding
- Update `app/layout.tsx` title/metadata and `public/logo.svg`
- Edit copy in `app/page.tsx` and `components/*`

## API Notes
- Requires `OPENAI_API_KEY`
- You can change the model name in `app/api/analyze/route.ts`

## License
Use commercially at your own risk. No warranty.
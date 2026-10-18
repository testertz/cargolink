# CargoLink — Air & Sea Freight Website

A complete, production-quality frontend for a freight forwarding company based in Dar es Salaam, Tanzania. All data is mocked on the frontend — no backend is required to run it.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui component library
- lucide-react icons, recharts (dashboard chart), sonner (toasts)
- next-themes (light/dark), react-hook-form + zod (validation)
- Mock data lives in `data/` — services, routes, FAQs, blog posts, shipments, invoices, testimonials, team

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`.

## What's inside

- **Marketing site:** home, services (+5 detail pages), quote (4-step form), tracking (try `CRG123456`), network, resources, calculator, blog (+6 posts), contact, careers, legal pages, custom 404
- **Account area (simulated):** login/register/forgot-password, dashboard with overview + chart, shipments table + detail, quotes, invoices, documents (UI-only upload), settings
- **Design system:** navy `#0B2545`, orange `#FF7A18`, sky `#3A86FF`; Poppins headings / Inter body; light + dark themes

## Key demo data

- Tracking number: **CRG123456** (full timeline)
- 15 mock shipments, 10 invoices, 26 trade lanes, 16-term glossary

## Connecting a real backend later

The frontend is structured so a backend can be dropped in without redesign:

1. **Quotes & contact forms** — replace the simulated submit handlers in `components/forms/*` with real API calls (e.g. a route handler, Supabase table, or CRM).
2. **Auth** — swap the fake sign-in in `components/forms/auth-forms.tsx` for Supabase Auth or your provider; gate `/dashboard` with real session checks.
3. **Dashboard data** — replace imports from `data/mock.ts` with queries to a shipments/invoices/documents API or database.
4. **Tracking** — replace `getShipmentByReference` in `data/mock.ts` with a lookup against your freight system (e.g. an edge function proxying your carrier API).
5. **Documents** — connect the upload dropzone in `app/dashboard/documents` to object storage (e.g. Supabase Storage).
6. **Company settings** — phone, email, WhatsApp, address and stats live in one file: `lib/site.ts`.

# GeoImpact — Government Affairs Intelligence

AI-powered geopolitical impact assessment dashboard for Siemens Healthineers.

This is a **Proof of Concept / MVP** built to answer one strategic question:
**How far can AI go in identifying and assessing the potential impact of geopolitical developments on Siemens Healthineers using only publicly available information?**

The dashboard supports Government Affairs analysts in reviewing geopolitical
alerts and quickly understanding their possible implications for the company.
AI is designed to **assist**, not replace, analyst judgment.

---

## What it does

For each geopolitical alert, the app generates a structured business impact
assessment that answers:

- **What happened?** — concise AI summary (≤ 6 bullets)
- **Why does it matter?** — executive key message
- **Could Siemens Healthineers be affected?** — impact areas tagged with
  `Direct evidence` / `Reasonable inference` / `Speculation`
- **How significant?** — Low / Medium / High business impact badge
- **How confident is the AI?** — Low / Medium / High confidence meter
- **Who should be informed?** — suggested internal stakeholders
- **What next?** — numbered recommended actions
- **Where did it come from?** — original source with a prominent
  "Open original source" button and disclaimer

Analysts can search, filter, flag, pin, add notes, mark reviewed, and export
assessments as Markdown.

---

## Design

Inspired by Microsoft Copilot and Microsoft Fabric — clean, executive-friendly,
scannable. Two-panel layout:

- **Left** — chronological alerts feed with source, category, country/region,
  status, impact badge, plus search + six filters
- **Right** — full AI assessment (9 sections) with a sticky header

Full light and dark mode. Cool slate surfaces with a Siemens-inspired teal accent.

---

## Demonstration dataset

12 realistic geopolitical alerts spanning categories, geographies, and impact
levels — including cases where the AI must acknowledge uncertainty:

- China rare earth export controls (High / High confidence)
- US export controls on advanced AI chips (Medium / Medium)
- EU MDR transition extension (Medium / High)
- WHO PHEIC declaration (Medium / Medium)
- India local manufacturing quotas (High / High)
- US Section 301 tariff review (Medium / Medium)
- Netherlands lithography extension (Low / Medium)
- EU NIS2 × MDR cybersecurity guidance (Medium / High)
- EU sanctions on dual-use medical tech (Medium / High)
- EU PFAS restriction proposal (Medium / Medium)
- German coalition industrial policy paper (Low / **Low** confidence — speculative)
- Brazil ANVISA IMDRF harmonisation (Low / High)

Every alert produces one complete AI assessment.

---

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- Zustand (client state)
- Wouter (hash routing)
- lucide-react (icons)
- Express (dev server, not required for the deployed static build)

---

## Run locally

```bash
npm install
npm run dev
```

App is served on `http://localhost:5000`.

## Build

```bash
npm run build
```

Static output ships to `dist/public/` — deployable to any static host
(pplx.app, Vercel, Netlify, S3, GitHub Pages, etc.).

---

## Project structure

```
client/
  src/
    components/         # AlertsFeed, AssessmentPanel, badges, meters, logo…
    lib/
      data.ts           # 12-alert demonstration dataset with full assessments
      types.ts          # Alert / ImpactArea / evidence / confidence types
      store.ts          # Zustand store (filters, selection, notes, flags)
    pages/Dashboard.tsx # Two-panel dashboard shell
```

---

## Disclaimer

Every assessment includes the following notice:

> This AI-generated assessment is intended to support analysis only. Always
> consult the original source before making business decisions.

The dashboard uses **only publicly available information** about Siemens
Healthineers — annual reports, investor presentations, sustainability reports,
press releases, and other public disclosures. No confidential or internal
company data is assumed.

## License

Proof of concept — internal / demonstration use.

# Hugo Putra Pratama Portfolio

Personal developer portfolio for **Hugo Putra Pratama** ([Hugo10-bit](https://github.com/Hugo10-bit)), student at [SMK Telkom Banjarbaru](https://www.smktelkom-bjb.sch.id/) majoring in Rekayasa Perangkat Lunak (RPL).

- **Live Website:** https://hugoporto.vercel.app/
- **Repository:** https://github.com/Hugo10-bit/hugo-portfolio

## Pages
- `index.html`: About profile, chronological News milestones, Selected Projects with live website previews, and contact links
- `projects.html`: 12 original projects split into **Work (6)** and **Fun (6)** with category/language filters, live search, website preview thumbnails, and project detail modal
- `repositories.html`: GitHub profile summary, language breakdown bar, sortable/filterable repository cards, and live GitHub API sync
- `cv.html`: ATS-friendly Curriculum Vitae (Summary, Project Experience, Skills, and Education timeline with clickable school links) optimized for A4 PDF printing (`Print / Save PDF`)

## Features
- Bilingual **EN / ID** toggle persisted in `localStorage`
- **Light / Dark** theme toggle with WCAG AA contrast
- Global **`Ctrl+K`** search modal
- Dedicated **mobile bottom navigation bar** and responsive mobile reflow (`360px`+)
- Embedded **Gemini AI Assistant** powered by Vercel Node.js Function (`api/chat.js`)

## Environment Variables (Vercel)
To enable the live AI chatbot on Vercel, set the following variable in **Project Settings -> Environment Variables**:
- `GEMINI_API_KEY`: Google AI Studio / Gemini API key (stored as a secret; never commit keys to source control)

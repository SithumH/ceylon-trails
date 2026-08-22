# 🌿 Ceylon Trails — Sri Lanka Travel Agency Website

A premium travel agency website for **Ceylon Trails**, built as a frontend showcase for a Sri Lanka-based travel business. The site features tour packages, destination guides, an about page, and a contact/inquiry form.

🔗 **Live Site:** [ceylon-trails.vercel.app](https://ceylon-trails.vercel.app)
📁 **GitHub:** [github.com/SithumH/ceylon-trails](https://github.com/SithumH/ceylon-trails)

---

## 1. Technologies & Development Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Custom components (no UI library) |
| Fonts | Playfair Display, Inter (Google Fonts) |
| Images | Next.js `Image` component + local assets |
| Database (planned) | Supabase (PostgreSQL) |
| Deployment | Vercel |
| Version Control | Git + GitHub |

---

## 2. Pages & Features

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, stats, features, tours, destinations, testimonials, CTA |
| Tours | `/tours` | 6 tour packages with highlights and pricing |
| Destinations | `/destinations` | 9 Sri Lanka destinations with details |
| About | `/about` | Story, stats, values, team |
| Contact | `/contact` | Inquiry form with contact info |

---

## 3. Getting Started

```bash
# Clone the repository
git clone https://github.com/SithumH/ceylon-trails.git
cd ceylon-trails

# Install dependencies
npm install

# Set up environment variables
copy .env.example .env.local
# Fill in your Supabase credentials in .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 4. AI Tools Used During the Project

| Tool | Usage |
|---|---|
| **Amazon Q Developer** | Primary coding assistant — component generation, debugging, responsive design fixes, SEO implementation |
| **ChatGPT** | Content writing — tour descriptions, destination copy, about page text |
| **Unsplash AI Search** | Finding relevant, high-quality travel photography for hero and card images |
| **Google Fonts** | AI-assisted font pairing — Playfair Display (headings) + Inter (body) for luxury travel feel |

---

## 5. Approximate Time Spent

| Task | Time |
|---|---|
| Project setup & configuration | ~30 mins |
| UI/UX design decisions & layout planning | ~1 hour |
| Homepage development | ~1.5 hours |
| Tours, Destinations, About, Contact pages | ~2 hours |
| Image integration & local asset setup | ~45 mins |
| Header, Footer, mobile responsive fixes | ~1 hour |
| SEO, performance optimization | ~30 mins |
| Debugging & build fixes | ~45 mins |
| GitHub setup & Vercel deployment | ~30 mins |
| **Total** | **~8.5 hours** |

---

## 6. Design & Development Decisions

### Typography
Chose **Playfair Display** (serif) for headings to convey a luxury, premium travel feel — commonly used in high-end hospitality branding. **Inter** for body text ensures clean readability.

### Color Palette
**Emerald green** (`#059669`) as the primary brand color — reflects Sri Lanka's lush landscapes, tea plantations, and nature. Paired with `slate-900` dark tones for contrast and sophistication.

### Component Architecture
Used **Next.js App Router** with server components by default, only adding `'use client'` where interactivity is needed (Header mobile menu, Contact form). This improves performance and SEO.

### Image Strategy
All destination and tour images are stored locally in `public/images/` for reliability and performance. `next/image` component is used throughout for automatic optimization, lazy loading, and WebP/AVIF conversion.

### Mobile-First Responsive Design
All layouts built mobile-first using Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`). The header features a smooth animated hamburger menu for mobile users.

### SEO
Each page has unique `metadata` with title, description, keywords, OpenGraph, and Twitter card tags. `robots.txt` and `sitemap.xml` are included in `/public`.

---

## 7. Unfinished Features & Known Limitations

| Feature | Status | Notes |
|---|---|---|
| Contact form submission | ⬜ Not connected | UI complete, needs Supabase or email service (e.g. Resend) integration |
| Admin dashboard | ⬜ Incomplete | Login page and dashboard UI exist but auth not implemented |
| Tour detail pages | ⬜ Placeholder | `/tours/[slug]` route exists but shows placeholder content |
| Database integration | ⬜ Not connected | Supabase client configured, tables not created yet |
| Authentication | ⬜ Not implemented | Admin login UI ready, Supabase Auth not connected |
| Search & filtering | ⬜ Not built | Tours and destinations have no search/filter functionality |
| `.jfif` image format | ⚠️ Limited support | Some images are `.jfif` format — converting to `.jpg` or `.webp` recommended for better browser compatibility |
| `@next/swc` warning | ⚠️ Known | Native bindings unavailable on this machine, using WASM fallback — no impact on functionality |

---

## 8. Project Structure

```
ceylon-trails/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── tours/              # Tours listing + detail
│   ├── destinations/       # Destinations page
│   ├── about/              # About page
│   ├── contact/            # Contact form
│   └── admin/              # Admin dashboard (incomplete)
├── components/
│   └── layout/
│       └── Header.tsx      # Sticky responsive header
├── public/
│   └── images/             # Local images (tours, destinations, logo)
├── styles/
│   └── globals.css         # Global styles + Tailwind
└── lib/
    └── supabaseClient.ts   # Supabase client config
```

---

*Built with ❤️ for Sri Lanka — Ceylon Trails © 2025*

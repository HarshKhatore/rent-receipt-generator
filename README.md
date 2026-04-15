# RentReceiptGen - Free Online Rent Receipt Generator

A free, ad-supported rent receipt generator and HRA calculator built for Indian taxpayers. Fully compliant with the **2026 Income Tax Rules**.

**Live:** [rentreceiptgen.vercel.app](https://rentreceiptgen.vercel.app)

---

## Features

### Rent Receipt Generator
- Generate **12 months of receipts in one PDF** (April to March bulk generation)
- 2026 compliant: **Landlord-tenant relationship disclosure** (mandatory new rule)
- **8 metro cities** for 50% HRA exemption (Delhi, Mumbai, Chennai, Kolkata + Bengaluru, Pune, Hyderabad, Ahmedabad)
- Landlord PAN field with format validation (mandatory for rent > Rs. 1,00,000/year)
- Digital signatures (tenant + landlord) via signature pad
- Revenue stamp image for cash payments
- Smart warnings: PAN requirement, Section 269ST cash limits, rent-to-spouse restriction
- Professional print-ready PDF (2 receipts per A4 page)

### HRA Calculator
- HRA exemption calculation with 3-value minimum formula
- **Old vs New tax regime comparison** with clear verdict
- Shows exact tax savings under each regime
- Direct CTA to generate receipts if old regime is recommended

### SEO & Monetization
- Server-side rendered pages for SEO (Next.js App Router)
- Google AdSense integration (6 ad placements)
- Sitemap + robots.txt
- OpenGraph + Twitter card metadata

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, SSR) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| PDF Generation | jsPDF (client-side, no backend) |
| Signatures | react-signature-canvas |
| Icons | lucide-react |
| Hosting | Vercel (free tier) |
| Ads | Google AdSense |

**Total hosting cost: Rs. 0** — everything runs in the browser.

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm

### Local Development
```bash
git clone https://github.com/YOUR_USERNAME/rent-receipt-generator.git
cd rent-receipt-generator
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build
```bash
npm run build
```

---

## Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Git Repository
3. Vercel auto-detects Next.js → Click Deploy
4. Done. Zero config needed.

### Environment Variables (Optional)
Set these in Vercel dashboard → Settings → Environment Variables:

| Variable | Value | Purpose |
|---|---|---|
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-XXXXXXXXX` | Your AdSense publisher ID |
| `NEXT_PUBLIC_SITE_URL` | `https://yourdomain.com` | For sitemap and meta tags |

---

## AdSense Setup

1. Get approved at [google.com/adsense](https://www.google.com/adsense/)
2. Replace `ca-pub-XXXXXXXXX` in `.env.local` and ad components
3. Create ad units in AdSense dashboard
4. Update slot IDs in the ad components

### Ad Placements
| Placement | Size | Page |
|---|---|---|
| Header banner | 728x90 | All pages |
| Sidebar | 300x250 | Generator, Calculator |
| Post-generation interstitial | 300x250 | After PDF download |
| Footer | 728x90 | All pages |
| Between sections | 728x90 | Landing page |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout + AdSense
│   ├── sitemap.ts                  # Dynamic sitemap
│   ├── generate/
│   │   ├── page.tsx                # SEO wrapper
│   │   └── ReceiptGenerator.tsx    # Core receipt form + PDF
│   ├── hra-calculator/
│   │   ├── page.tsx                # SEO wrapper
│   │   └── HraCalculator.tsx       # HRA + regime comparison
│   ├── about/page.tsx
│   ├── privacy/page.tsx
│   └── terms/page.tsx
├── components/
│   ├── ads/                        # AdSense components
│   └── ui/                         # Header, Footer
└── lib/
    ├── tax-calculator.ts           # Indian tax math
    ├── pdf-generator.ts            # jsPDF receipt generation
    ├── types.ts                    # Shared types
    └── constants.ts                # App constants
```

---

## 2026 Tax Rules Implemented

1. **Landlord-tenant relationship disclosure** — Mandatory dropdown in form, printed on receipts
2. **8 metro cities** — Bengaluru, Pune, Hyderabad, Ahmedabad added to 50% HRA exemption list
3. **New Income Tax Act 2025** — Section references for both old (10(13A)) and new (Sec 11, Schedule III) acts
4. **New regime slabs** — 0-4L nil, 4-8L 5%, 8-12L 10%, 12-16L 15%, 16-20L 20%, 20-24L 25%, 24L+ 30%
5. **Rebate u/s 87A** — Zero tax for income up to Rs. 12 lakh under new regime
6. **Landlord PAN** — Mandatory for annual rent > Rs. 1,00,000 with format validation
7. **Section 269ST** — Cash payment warning for rent > Rs. 2,00,000/year

---

## License

MIT

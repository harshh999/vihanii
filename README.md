# Vihani Transoceanic Pvt. Ltd. — Corporate Website

Premium B2B industrial packaging website for Vihani Transoceanic Pvt. Ltd., Ahmedabad, India.

## Stack

- **Framework**: Next.js 15 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP with ScrollTrigger
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Email**: Nodemailer
- **Deployment**: Vercel

## Features

- Multi-page corporate website with 15 pages
- 7-language internationalization (English, Hindi, Spanish, French, Arabic, Portuguese, Russian)
- Arabic RTL layout support
- Global search across products, industries, and pages
- Interactive FAQ accordion
- Functional email enquiry form
- GSAP animations with reduced-motion support
- SEO metadata, sitemap, robots.txt
- Fully responsive (mobile, tablet, desktop)
- Accessible (keyboard navigation, ARIA labels, focus states)

## Pages

| Page | URL |
|------|-----|
| Homepage | `/` |
| About | `/about` |
| Products Index | `/products` |
| FIBC / Jumbo Bags | `/products/fibc-jumbo-bags` |
| PP Woven Sacks | `/products/pp-woven-sacks-bags` |
| PP Pouches | `/products/pp-pouches-flexible-packaging` |
| PP Fabric Rolls | `/products/pp-fabric-rolls` |
| BOPP Bags | `/products/bopp-bags` |
| Tarpaulins | `/products/tarpaulins` |
| HDPE / LDPE Products | `/products/hdpe-ldpe-products` |
| Geotextiles | `/products/geotextiles` |
| Industries | `/industries` |
| Manufacturing & Quality | `/manufacturing-quality` |
| Contact | `/contact` |
| 404 | Automatic |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

```bash
cp .env.local.example .env.local
```

| Variable | Description | Required |
|----------|-------------|----------|
| `SMTP_HOST` | SMTP server hostname | Yes (for email) |
| `SMTP_PORT` | SMTP port (587 or 465) | Yes (for email) |
| `SMTP_USER` | SMTP username / email | Yes (for email) |
| `SMTP_PASSWORD` | SMTP app password | Yes (for email) |
| `CONTACT_EMAIL_TO` | Recipient for enquiry emails | Yes (for email) |

> The form will log submissions to console in development if SMTP is not configured.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm run start
```

### Type Check & Lint

```bash
npm run type-check
npm run lint
```

## Project Structure

```
src/
  app/           # Next.js App Router pages + API routes
  components/    # React components
    layout/      # Navbar, Footer
    ui/          # Design system primitives
  lib/
    i18n/        # Translation system and language context
    content/     # Product, industry, and FAQ data
    utils/       # Utility functions
  types/         # TypeScript type definitions
public/
  images/        # Static images (organize by category)
    logo/        # Company logos
    products/    # Product photography
    hero/        # Hero section images
```

## Images

Product and hero images should be placed in `/public/images/`. The site uses Next.js optimized images. See individual product slugs in `src/lib/content/products.ts` for expected image paths.

## Deployment

The site is Vercel-compatible. Connect your repository to Vercel and add environment variables via the Vercel dashboard. No other configuration required.

## Content Updates

- **Products**: Edit `src/lib/content/products.ts`
- **Industries**: Edit `src/lib/content/industries.ts`
- **FAQs**: Edit `src/lib/content/faqs.ts`
- **Translations**: Edit `src/lib/i18n/translations.ts`
- **Contact info**: Update in `src/components/layout/Footer.tsx` and `src/app/contact/ContactForm.tsx`

## Contact

Vihani Transoceanic Pvt. Ltd.  
821, Shilp Epitome, Rajpath Rangoli Road, Bodakdev  
380054, Ahmedabad, Gujarat, India  
sales@vihanitransoceanic.com  
+91 63581 98988

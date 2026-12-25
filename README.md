# Dr. Ali Mohamed Ali: Medical Portfolio & SEO-Optimized Clinic Website

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:142B45,100:168C89&height=160&section=header&text=Dr.%20Ali%20Mohamed%20Ali&fontSize=40&fontColor=ffffff&fontFamily=Outfit" width="100%" />
</div>

<div align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge" alt="React" /> <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript&style=for-the-badge" alt="TypeScript" /> <img src="https://img.shields.io/badge/Vite-8-purple?logo=vite&style=for-the-badge" alt="Vite" /> <img src="https://img.shields.io/badge/TailwindCSS-v4-blue?logo=tailwindcss&style=for-the-badge" alt="TailwindCSS" /> <img src="https://img.shields.io/badge/SEO-Optimized-green?logo=google&style=for-the-badge" alt="SEO" /> <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</div>

🌐 **الموقع الحي:** [dr-medicine.vercel.app](https://dr-medicine.vercel.app)

الموقع الرسمي لـ **د. علي محمد علي**، طبيب أمراض الباطنة العامة والغدد الصماء وأمراض السكر والجهاز الهضمي والكلى والدم. واجهة عربية كاملة باتجاه RTL تعرض التخصصات والمؤهلات والحالات الصحية ومحتوى التوعية الطبية، مع حجز واستفسار مباشر عبر الهاتف وواتساب، ومهيأة بالكامل لمحركات البحث للظهور في نتائج جوجل.

This repository holds the official medical portfolio website for **Dr. Ali Mohamed Ali**, an internal medicine physician specializing in endocrinology & diabetes, gastroenterology, nephrology, and hematology. It is a fully Arabic RTL single-page website presenting his specialties, qualifications, health conditions, and medical awareness content, with direct phone/WhatsApp booking and complete SEO optimization for Google Search.

---

## 🧬 Visitor & Booking Flow

The website guides patients from Google Search to a booked consultation:

```mermaid
graph TD
    Patient[Patient searches on Google] -->|Finds the website in search results| Site[Dr. Ali Mohamed Ali Website]
    Site -->|Browses specialties & qualifications| Sections[Specialties, Conditions, Articles, FAQ]
    Sections -->|Decides to book| Contact{Contact channel}
    Contact -->|Phone call| Phone[Call 01091094384]
    Contact -->|WhatsApp message| WhatsApp[WhatsApp 01152127004]
```

---

## 🧬 Key Features

1.  **Full Arabic RTL Experience**: Native right-to-left layout with IBM Plex Sans Arabic typography and a clean medical design system.
2.  **Specialties & Conditions Showcase**: Internal medicine, endocrinology & diabetes, gastroenterology, nephrology, and hematology, with educational cards for related health conditions.
3.  **Medical Awareness Content**: Health articles and practical health tips written in simple Arabic for patients.
4.  **Direct Booking Channels**: One-tap phone call and WhatsApp contact, including a floating WhatsApp button.
5.  **FAQ Section**: Visible frequently asked questions matched with structured data for search engines.
6.  **Complete SEO Optimization**: Keyword-targeted title and description, canonical URL, Open Graph/Twitter cards, `Physician` + `FAQPage` JSON-LD structured data, auto-generated `sitemap.xml` and `robots.txt`, static fallback content for crawlers, and semantic heading hierarchy.

---

## 🛠️ Technology Stack & Assets

*   **Framework**: **React 19** + **TypeScript** + **Vite 8** for fast builds and instant HMR.
*   **Styling**: **TailwindCSS v4** with a custom medical design system (deep navy & medical teal).
*   **Icons**: **Lucide React** icon set.
*   **Deployment**: **Vercel** with automatic deployments from GitHub (`vercel.json` included).
*   **SEO**: Build-time site URL resolution — canonical, Open Graph, structured data, sitemap, and robots are generated for the official domain `dr-medicine.vercel.app`, overridable via `VITE_SITE_URL` when a custom domain is added.

---

## 📂 Repository Module Layout

```text
dr-ali-medical-portfolio/
├── public/
│   ├── images/               # Doctor photos
│   ├── favicon.svg           # Site icon
│   └── site.webmanifest      # PWA manifest (Arabic RTL)
├── src/
│   ├── components/
│   │   ├── layout/           # Navbar, Footer, FloatingWhatsApp
│   │   ├── sections/         # Hero, About, Services, Conditions, Articles, FAQ...
│   │   └── ui/               # Button, SectionReveal, WhatsAppIcon
│   ├── data/
│   │   └── doctorData.ts     # Approved doctor data shown on the site
│   ├── App.tsx               # Page composition
│   ├── index.css             # Design system & section styles
│   └── main.tsx              # Render entry point
├── index.html                # SEO meta tags, JSON-LD, static fallback content
├── vite.config.ts            # Vite config + SEO sitemap/robots generator
├── vercel.json               # Vercel deployment & caching headers
├── .env.example              # Optional VITE_SITE_URL override
└── README.md                 # System documentation
```

---

## ⚡ Local Setup & Run

```bash
git clone https://github.com/Sayed-Herzallah/dr-ali-medical-portfolio.git
cd dr-ali-medical-portfolio
npm install
npm run dev
```

The dev server runs on `http://localhost:3000`.

```bash
npm run build     # Production build into dist/
npm run preview   # Preview the production build
npm run lint      # TypeScript type check
```

---

## 🚀 Deployment & Google Indexing

1.  **Deploy on Vercel**: Import this repository in [Vercel](https://vercel.com) and click **Deploy** — configuration is ready in `vercel.json`, and every push to `main` redeploys automatically. A custom domain is strongly recommended over the `*.vercel.app` subdomain.
2.  **Google Search Console**: Add the live website URL in [Google Search Console](https://search.google.com/search-console), verify ownership (HTML file method: place the `googleXXXX.html` file in `public/` and redeploy), submit `sitemap.xml` under **Sitemaps**, then use **Request Indexing** for the homepage.
3.  **Google Business Profile**: Create a profile at [google.com/business](https://www.google.com/business) with the doctor's name, "Internist" category, the same phone number as the website, clinic address, working hours, and the website link — this is the key factor for Google Maps and local "doctor near me" results.

> **Note:** No one can guarantee the #1 position on Google. The realistic target is ranking first for the doctor's name with his specialty/city, then appearing in local specialty searches through the Business Profile, patient reviews, and continuous medical content.

---

## 📄 License

Licensed under the **MIT License**. The doctor's photos, name, and medical content belong to Dr. Ali Mohamed Ali and are not covered by the code license.

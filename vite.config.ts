import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig, type Plugin} from 'vite';
import {specialtyPages, type SpecialtyPage} from './src/data/specialtyPages';

/**
 * عنوان الموقع الرسمي المستخدم في canonical وOpen Graph والبيانات
 * المنظمة وsitemap.xml وrobots.txt.
 *
 * الأولوية:
 * 1. VITE_SITE_URL — اضبطه يدويًا عند استخدام نطاق خاص،
 *    مثال: VITE_SITE_URL=https://example.com
 * 2. OFFICIAL_SITE_URL — النطاق الرسمي الحالي للموقع.
 *
 * ملحوظة: لا نعتمد على VERCEL_PROJECT_PRODUCTION_URL لأنه أشار سابقًا
 * إلى نطاق قديم غير موجود (dr-ali-jade.vercel.app) بينما الموقع الحي
 * على dr-medicine.vercel.app، فكانت canonical وsitemap تشيران لنطاق ميت.
 */
// النطاق الرسمي الحالي للموقع. عند شراء نطاق خاص اضبط VITE_SITE_URL
// في إعدادات Vercel (أو غيّر القيمة هنا) ثم أعد النشر.
const OFFICIAL_SITE_URL = 'https://dr-medicine.vercel.app';

function resolveSiteUrl(): string {
  const explicit = process.env.VITE_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');

  return OFFICIAL_SITE_URL;
}

const DOCTOR_IMAGES = [
  {loc: '/images/doctor-1.jpeg', title: 'د. علي محمد علي – طبيب أمراض الباطنة العامة'},
  {loc: '/images/doctor-2.jpeg', title: 'د. علي محمد علي'},
  {loc: '/images/doctor-3.jpeg', title: 'د. علي محمد علي'},
];


/** صفحة تخصص ثابتة كاملة: محتوى ظاهر للناس وجوجل بدون JavaScript. */
function renderSpecialtyPage(page: SpecialtyPage, siteUrl: string): string {
  const pageUrl = `${siteUrl}/${page.slug}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: 'ar-EG',
        about: {'@id': `${siteUrl}/#physician`},
        breadcrumb: {'@id': `${pageUrl}#breadcrumb`},
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: page.eyebrow, item: pageUrl},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {'@type': 'Answer', text: faq.answer},
        })),
      },
    ],
  };
  const otherPages = specialtyPages
    .filter((other) => other.slug !== page.slug)
    .map((other) => `<li><a href="/${other.slug}">${other.eyebrow}</a></li>`)
    .join('\n            ');

  return `<!doctype html>
<html lang="ar-EG" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${page.title}</title>
    <meta name="description" content="${page.description}" />
    <meta name="keywords" content="${page.keywords}" />
    <meta name="author" content="د. علي محمد علي" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#142B45" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:title" content="${page.title}" />
    <meta property="og:description" content="${page.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:image" content="${siteUrl}/images/doctor-1.jpeg" />
    <meta property="og:image:alt" content="د. علي محمد علي – طبيب أمراض الباطنة العامة" />
    <meta property="og:locale" content="ar_EG" />
    <meta property="og:site_name" content="د. علي محمد علي" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${page.title}" />
    <meta name="twitter:description" content="${page.description}" />
    <meta name="twitter:image" content="${siteUrl}/images/doctor-1.jpeg" />
    <script type="application/ld+json">${JSON.stringify(structuredData)}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; font-family: 'IBM Plex Sans Arabic', Tahoma, Arial, sans-serif; color: #293746; background: #F7F9FB; line-height: 1.9; }
      header { background: #142B45; color: #fff; padding: 16px 24px; }
      header a { color: #fff; text-decoration: none; font-weight: 700; }
      main { max-width: 860px; margin: 0 auto; padding: 40px 24px 64px; }
      .eyebrow { color: #168C89; font-weight: 700; }
      h1 { color: #142B45; line-height: 1.5; margin: 8px 0 16px; }
      h2 { color: #142B45; margin: 36px 0 12px; }
      h3 { color: #142B45; margin: 0 0 6px; }
      .card { background: #fff; border: 1px solid #E9EEF2; border-radius: 12px; padding: 20px; margin: 12px 0; }
      .card p { margin: 0; color: #4b5a6b; }
      .cta { display: flex; flex-wrap: wrap; gap: 12px; margin: 28px 0; }
      .cta a { background: #168C89; color: #fff; text-decoration: none; font-weight: 700; padding: 12px 22px; border-radius: 10px; }
      .cta a.secondary { background: #142B45; }
      nav ul { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
      nav a { color: #168C89; font-weight: 600; text-decoration: none; background: #fff; border: 1px solid #E9EEF2; border-radius: 999px; padding: 6px 16px; }
      footer { border-top: 1px solid #E9EEF2; padding: 24px; text-align: center; color: #6b7a8d; font-size: 14px; }
      img.doctor { width: min(280px, 100%); height: auto; border-radius: 16px; }
    </style>
  </head>
  <body>
    <header><a href="/">د. علي محمد علي</a></header>
    <main>
      <p><a href="/">الرئيسية</a> ← ${page.eyebrow}</p>
      <span class="eyebrow">${page.eyebrow}</span>
      <h1>${page.h1}</h1>
      <img class="doctor" src="/images/doctor-1.jpeg" alt="د. علي محمد علي – طبيب أمراض الباطنة العامة" width="960" height="1280" />
      ${page.intro.map((paragraph) => `<p>${paragraph}</p>`).join('\n      ')}
      <div class="cta">
        <a href="tel:+201091094384">اتصل الآن: 01091094384</a>
        <a class="secondary" href="https://wa.me/201152127004" rel="noopener noreferrer">تواصل عبر واتساب: 01152127004</a>
      </div>
      <h2>حالات مرتبطة بـ${page.eyebrow}</h2>
      ${page.conditions.map((c) => `<article class="card"><h3>${c.name}</h3><p>${c.description}</p></article>`).join('\n      ')}
      <h2>متى تراجع الطبيب؟</h2>
      <ul>
        ${page.whenToVisit.map((item) => `<li>${item}</li>`).join('\n        ')}
      </ul>
      <h2>الأسئلة الشائعة</h2>
      ${page.faqs.map((f) => `<article class="card"><h3>${f.question}</h3><p>${f.answer}</p></article>`).join('\n      ')}
      <h2>تخصصات أخرى</h2>
      <nav aria-label="تخصصات أخرى">
        <ul>
            ${otherPages}
        </ul>
      </nav>
      <p>د. علي محمد علي، خريج جامعة الأزهر الشريف – دمياط، وحاصل على درجة الماجستير. المعلومات الواردة في هذه الصفحة توعوية عامة ولا تغني عن استشارة الطبيب وتقييمه للحالة.</p>
    </main>
    <footer>© د. علي محمد علي — للحجز والاستفسار: <a href="tel:+201091094384">01091094384</a></footer>
  </body>
</html>
`;
}

function seoPlugin(siteUrl: string): Plugin {
  return {
    name: 'seo-site-url',
    transformIndexHtml(html) {
      let result = html.replaceAll('__SITE_URL__', siteUrl);
      if (!siteUrl) {
        // بدون نطاق معروف لا نرسل canonical أو og:url نسبيين غير صالحين.
        result = result
          .replace(/\s*<link rel="canonical"[^>]*>/, '')
          .replace(/\s*<meta property="og:url"[^>]*>/, '');
      }
      return result;
    },
    generateBundle() {
      const robots = siteUrl
        ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : 'User-agent: *\nAllow: /\n';
      this.emitFile({type: 'asset', fileName: 'robots.txt', source: robots});

      if (!siteUrl) return;

      const lastmod = new Date().toISOString().slice(0, 10);
      const images = DOCTOR_IMAGES.map(
        (image) =>
          `    <image:image>\n      <image:loc>${siteUrl}${image.loc}</image:loc>\n      <image:title>${image.title}</image:title>\n    </image:image>`,
      ).join('\n');
      for (const page of specialtyPages) {
        this.emitFile({
          type: 'asset',
          fileName: `${page.slug}/index.html`,
          source: renderSpecialtyPage(page, siteUrl),
        });
      }

      const specialtyUrls = specialtyPages
        .map(
          (page) =>
            `  <url>\n    <loc>${siteUrl}/${page.slug}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
        )
        .join('\n');
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.sitemaps.org/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${images}
  </url>
${specialtyUrls}
</urlset>
`;
      this.emitFile({type: 'asset', fileName: 'sitemap.xml', source: sitemap});
    },
  };
}

export default defineConfig(() => {
  const siteUrl = resolveSiteUrl();
  return {
    plugins: [react(), tailwindcss(), seoPlugin(siteUrl)],
    resolve: {
      alias: {
        '@': import.meta.dirname,
      },
      // ملفات TypeScript تكسب دائمًا أمام أي .js قديم متولد بجانبها.
      extensions: ['.tsx', '.ts', '.mts', '.jsx', '.js', '.mjs', '.json'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

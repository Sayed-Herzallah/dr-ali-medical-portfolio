import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig, type Plugin} from 'vite';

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
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.sitemaps.org/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${images}
  </url>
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

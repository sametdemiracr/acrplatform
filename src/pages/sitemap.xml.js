import { URUNLER, urunUrl } from '../data/urunler.js';
import { KATEGORILER } from '../data/kategoriler.js';
import { BOLGELER } from '../data/bolgeler.js';
import { YAZILAR } from '../data/rehber.js';
import { SITE } from '../data/site.js';

export function GET() {
  const yollar = ['/', '/kiralik/', '/hizmetler/', '/egitim/', '/bolgeler/', '/rehber/', '/hakkimizda/', '/iletisim/', '/teklif/',
    ...KATEGORILER.map((k) => `/kiralik/${k.slug}/`), ...URUNLER.map(urunUrl),
    ...BOLGELER.map((b) => `/bolgeler/${b.slug}/`), ...YAZILAR.map((y) => `/rehber/${y.slug}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${yollar.map((y) => `<url><loc>${SITE.url}${y}</loc></url>`).join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
}

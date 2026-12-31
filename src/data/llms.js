import { URUNLER, urunUrl, sayi } from './urunler.js';
import { KATEGORILER } from './kategoriler.js';
import { BOLGELER } from './bolgeler.js';
import { YAZILAR } from './rehber.js';
import { SSS } from './sss.js';
import { SITE, SUBELER } from './site.js';

export function llms(tam = false) {
  const u = SITE.url;
  const s = [`# ${SITE.ad} (${SITE.marka})`, '',
    `> ${SITE.unvan}; ${SITE.kurulus} yılından bu yana Türkiye'de personel yükseltici platform ve telehandler kiralar. ${URUNLER.length} model; İstanbul, Ankara, İzmir, Bursa ve Adana makine parkları. Kurumsal site: ${SITE.anaSite}`, '',
    `Teklif: ${u}/teklif/ · Telefon: ${SITE.tel} · E-posta: ${SITE.eposta}`];
  if (!tam) s.push('', `Ayrıntılı sürüm: ${u}/llms-full.txt`);
  s.push('', '## Kiralık makine grupları', '');
  for (const k of KATEGORILER) {
    const l = URUNLER.filter((x) => x.kategori === k.slug);
    s.push(`- [${k.baslik}](${u}/kiralik/${k.slug}/): ${l.length} model, ${sayi(Math.min(...l.map((x) => x.h)))}–${sayi(Math.max(...l.map((x) => x.h)))} m. ${k.kisa}`);
    if (tam) s.push(`  ${k.giris} ${k.dikkat}`);
  }
  s.push('', '## Modeller', '');
  for (const x of URUNLER) s.push(`- [${x.ad}](${u}${urunUrl(x)}): ${sayi(x.h)} m çalışma yüksekliği${x.kg ? `, ${sayi(x.kg)} kg` : ''}${x.erisim ? `, ${sayi(x.erisim)} m yatay erişim` : ''}${x.enerji ? `, ${x.enerji}` : ''}`);
  s.push('', '## Şubeler', '', ...SUBELER.map((b) => `- ${b.ad}: ${b.adres}, ${b.il} · ${b.tel}`));
  s.push('', '## Bölgeler', '', ...BOLGELER.map((b) => `- [${b.ad} platform kiralama](${u}/bolgeler/${b.slug}/)`));
  s.push('', '## Rehber', '', ...YAZILAR.map((y) => `- [${y.baslik}](${u}/rehber/${y.slug}/): ${tam ? y.cevap : y.ozet}`));
  s.push('', '## Sık sorulan sorular', '', ...SSS.flatMap(([q, a]) => [`### ${q}`, a, '']));
  return new Response(s.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

import liste from './urunler.json';
import { kategori } from './kategoriler.js';

export const URUNLER = liste;
export const gorseller = import.meta.glob('../assets/urun/*', { eager: true, import: 'default' });
export const gorsel = (ad) => gorseller[`../assets/urun/${ad}`];
export const urunUrl = (u) => `/kiralik/${u.kategori}/${u.slug}/`;
export const sayi = (n) => n.toLocaleString('tr-TR', { maximumFractionDigits: 2 });

export const ETIKET = {
  calisma: 'Çalışma yüksekliği (m)', platformY: 'Platform yüksekliği (m)', kapasite: 'Kaldırma kapasitesi (kg)',
  erisim: 'Yatay erişim (m)', erisimY: 'En uzak erişimdeki yükseklik (m)', sepet: 'Platform boyutları (m)',
  sepetU: 'Uzatılmış platform (m)', kapali: 'Kapalı yükseklik (m)', genislik: 'Genişlik (m)', uzunluk: 'Uzunluk (m)',
  tirmanma: 'Tırmanma kabiliyeti (%)', motor: 'Motor', aku: 'Aküler', agirlik: 'Ağırlık (kg)', sanziman: 'Şanzıman', aciklik: 'Yukarı ve aşma açıklığı (m)',
};

/* Her model için teknik veriden üretilen özgün açıklama */
export function aciklama(u) {
  const k = kategori(u.kategori);
  const enerji = { Akülü: 'akülü', Dizel: 'dizel', 'Çift Enerjili': 'çift enerjili (akü + motor)' }[u.enerji];
  const c = [`${u.ad}, ${sayi(u.h)} metre çalışma yüksekliğine ulaşan ${enerji ? enerji + ' ' : ''}kiralık bir ${k.ad.toLocaleLowerCase('tr-TR')} modelidir.`];
  if (u.kg) c.push(`Kaldırma kapasitesi ${sayi(u.kg)} kg.`);
  if (u.erisim) c.push(`${sayi(u.erisim)} metre yatay erişim sağlar.`);
  if (u.genislik) c.push(`${sayi(u.genislik)} metre genişliğiyle${u.agirlik ? ` ve ${sayi(u.agirlik)} kg ağırlığıyla` : ''} nakliye ve saha girişi planlanabilir.`);
  return c.join(' ');
}

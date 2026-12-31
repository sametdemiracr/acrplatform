export const SITE = {
  url: 'https://acrplatform.com',
  ad: 'ACR Platform',
  marka: 'Rent Rise',
  unvan: 'ACR Platform ve Makina Kiralama Hizmetleri Ticaret A.Ş.',
  tel: '0216 970 50 70',
  telHref: '+902169705070',
  wa: '905336020915',
  eposta: 'info@rentrise.com.tr',
  kurulus: 2003,
  sosyal: [
    ['Instagram', 'https://www.instagram.com/rentrisecomtr/'],
    ['LinkedIn', 'https://www.linkedin.com/company/rentrise/'],
    ['Facebook', 'https://www.facebook.com/rentrise'],
  ],
  anaSite: 'https://rentrise.com.tr',
};

export const SUBELER = [
  { slug: 'istanbul', ad: 'İstanbul Anadolu (Merkez)', il: 'İstanbul', adres: 'Anadolu Mah. Kanuni Cad. No:30 Orhanlı, Tuzla', posta: '34956', tel: '0216 970 50 70', eposta: 'info@rentrise.com.tr' },
  { slug: 'istanbul', ad: 'İstanbul Avrupa', il: 'İstanbul', adres: 'İkitelli OSB Sefaköy Sanayi Sitesi 16. Blok No:25-27-28, Başakşehir', tel: '0212 970 50 70', eposta: 'istanbulavrupa@rentrise.com.tr' },
  { slug: 'ankara', ad: 'Ankara', il: 'Ankara', adres: 'OSTİM Mah. 100. Yıl Bulvarı 1229. Cad. No:1-3, Yenimahalle', tel: '0312 970 50 70', eposta: 'ankarasube@rentrise.com.tr' },
  { slug: 'izmir', ad: 'İzmir', il: 'İzmir', adres: 'Ankara Cad. Ulucak No:17, Kemalpaşa', tel: '0232 970 50 70', eposta: 'izmirsube@rentrise.com.tr' },
  { slug: 'bursa', ad: 'Bursa', il: 'Bursa', adres: 'Demirci Mah. Ahıska Cad. No:169, Nilüfer', tel: '0224 970 50 70', eposta: 'bursasube@rentrise.com.tr' },
  { slug: 'adana', ad: 'Adana', il: 'Adana', adres: 'Zeytinli Mah. T. Cemal Beriker Bul. No:786/1, Seyhan', tel: '0322 970 50 70', eposta: 'adanasube@rentrise.com.tr' },
];

export const telLink = (t) => 'tel:+9' + t.replace(/\D/g, '');

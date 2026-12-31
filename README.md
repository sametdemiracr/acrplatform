# acrplatform.com

Rent Rise platform kiralama sitesi. Statik [Astro](https://astro.build) sitesi.

```bash
npm ci
npm run build     # çıktı: dist/
```

## Yayına alma (Hostinger / Apache)

`dist/` içeriğinin tamamını (gizli `.htaccess` dahil) `public_html` klasörüne yükleyin.
Teklif formu `form.php` ile e-posta gönderir: panelde `web@acrplatform.com` kutusunu açın, alıcıyı gerekiyorsa dosyada değiştirin.

Yayından sonra: Google Search Console ve Bing Webmaster Tools'a `https://acrplatform.com/sitemap.xml` ekleyin.

## İçerik

| Ne | Dosya |
|---|---|
| Telefon, e-posta, şubeler | `src/data/site.js` |
| Ürünler ve teknik veriler | `src/data/urunler.json`, görseller `src/assets/urun/` |
| Kategori metinleri | `src/data/kategoriler.js` |
| Şehir sayfaları | `src/data/bolgeler.js` |
| Rehber yazıları | `src/data/rehber.js` |
| Sık sorulan sorular | `src/data/sss.js` |

Sitemap, `llms.txt` ve yapılandırılmış veri bu dosyalardan otomatik üretilir.

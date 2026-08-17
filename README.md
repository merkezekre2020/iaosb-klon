# Özel İzmir Atatürk Organize Sanayi Bölgesi Nedim Uysal MTAL Web Sitesi Klonu

Bu proje, `https://www.iaosbnedimuysalatl.k12.tr/` resmi web sitesinin tüm tasarım dili, görselleri, metinleri, sayfaları, duyuruları, haberleri, CSS stilleri ve JavaScript bileşenleriyle **birebir ve eksiksiz** klonlanmış halidir.

---

## 📁 Klon Kapsamı ve İstatistikler

- **HTML Sayfaları:** 207+ sayfa (Anasayfa, tüm alt sayfalar, kurumsal sayfalar, bölümler, laboratuvarlar, haberler, duyurular, İngilizce sayfalar)
- **Görseller & Medyalar:** 550+ görsel (`/Uploads/` altındaki bannerlar, logolar, slaytlar, atölye fotoğrafları, haber galerileri)
- **Stil Dosyaları (CSS):** Tüm CSS kütüphaneleri (`main.css`, `responsive.css`, `animate.css`, `owl.carousel.css`, `stellarnav.css`, `toastr.css`, `fancybox.css`, `font-awesome.css`)
- **İkon & Fontlar:** Font Awesome Web Fontları (`woff2`, `woff`, `ttf`, `eot`, `svg`) ve Google Fonts (`Roboto`, `Kaushan Script`)
- **JavaScript & Eklentiler:** `jquery-1.11.3`, `owl.carousel`, `stellarnav`, `fancybox v3`, `toastr`, `treeview`, `newsTicker`, `bjqs`, `app.js`
- **PDF & Belgeler:** 17+ resmi kılavuz ve doküman

---

## 🚀 Çalıştırma

Klonu yerel ortamda çalıştırmak için aşağıdaki yöntemlerden birini kullanabilirsiniz:

### Yöntem 1: Dahili Python Sunucusu (Önerilen)
```bash
python3 serve.py
# veya özel port ile:
python3 serve.py 8080
```
Tarayıcınızda açın: **http://localhost:8000** (veya belirlediğiniz port)

### Yöntem 2: Standart Python HTTP Sunucusu
```bash
python3 -m http.server 8000
```

### Yöntem 3: Node.js (serve / live-server)
```bash
npx serve .
```

---

## 🗂️ Sayfa ve Dizin Yapısı

- `index.html` — Türkçe Anasayfa
- `home.html` — İngilizce Anasayfa
- `kurumsal.html` / `kurumsal/` — Kurumsal & İAOSB Hakkında
- `tarihcemiz.html` / `tarihcemiz/` — Tarihçe
- `misyonumuz-vizyonumuz.html` — Misyon & Vizyon
- `kurucu-temsilcimiz.html` — Kurucu Temsilcimiz
- `kurum-ic-tuzugu.html` — Kurum İç Tüzüğü
- `basin-bulteni.html` — Basında Biz & Basın Arşivi
- `kvkk.html` — Kişisel Verilerin Korunması
- `alanlar-ve-dallar/`
  - `elektrik-elektronik-teknolojisi.html`
  - `makine-ve-tasarim-teknolojisi.html`
  - `endustriyel-otomasyon-teknolojileri.html`
- `rehberlik.html` — Rehberlik Servisi
- `laboratuvarlarimiz.html` — Tüm Atölye ve Laboratuvarlar
- `sinav-takvimi.html` — Sınav Takvimi
- `haberler.html` / `haberler/` — Tüm Haberler ve Sayfalamaları (1, 2, 3...)
- `duyurular.html` / `duyurular/` — Tüm Duyurular ve Sayfalamaları
- `iletisim.html` — İletişim, Harita ve İletişim Bilgileri
- `Uploads/` — Tüm orijinal resimler, bannerlar, pdf ve dökümanlar
- `static/` — Tüm CSS, JS, font ve tema varlıkları

# The Art of Seeing.

> To look is human. To see is an art.

**Discover. Feel. Reflect. Remember.**

## 1. Projenin Tanımı ve Amacı

The Art of Seeing, sanat tarihini kişisel keşif ve
düşünme deneyimiyle bir araya getiren interaktif
bir web uygulamasıdır.

Projenin temel amacı, kullanıcıların farklı dönemlere
ait sanat eserlerini keşfetmelerini, sanat akımları
hakkında bilgi edinmelerini ve eserlerin kendilerinde
uyandırdığı duygu ve düşünceleri kişisel bir sanat
günlüğüne kaydetmelerini sağlamaktır.

Uygulama, geleneksel bir dijital sanat galerisinin
ötesine geçerek sanat ile bireysel deneyim arasında
bir bağlantı kurmayı amaçlamaktadır.

Uygulamanın arayüz dili, uluslararası erişilebilirlik
gözetilerek bilinçli olarak İngilizce tercih edilmiştir.

## 2. Uygulamanın Özellikleri

### Home — Ana Sayfa

- Projenin amacı ve konseptinin tanıtılması
- Sanat temalı, estetik ve sade arayüz
- Galeriye doğrudan erişim

### Discover — Sanat Galerisi

- 12 farklı sanat akımından toplam 60 sanat eseri
- Eser veya sanatçı adına göre arama
- Sanat akımlarına göre filtreleme
- Eserlerin sanatçı, tarih ve açıklama bilgileri
- Eser detaylarının ayrı bir pencere üzerinden
  incelenebilmesi
- Her esere özel düşünme ve değerlendirme soruları

### Art Movements — Sanat Akımları

Uygulamada aşağıdaki 12 sanat akımı ve geleneği
yer almaktadır:

1. Renaissance — Rönesans
2. Baroque — Barok
3. Rococo — Rokoko
4. Neoclassicism — Neoklasisizm
5. Romanticism — Romantizm
6. Realism — Realizm
7. Impressionism — Empresyonizm
8. Post-Impressionism — Post-Empresyonizm
9. Pre-Raphaelite Tradition — Ön-Raffaellocu Gelenek
10. Symbolism — Sembolizm
11. Art Nouveau
12. Expressionism — Ekspresyonizm

Her sanat akımı için tarihsel dönem, temel özellikler,
önemli sanatçılar ve ilgili eserler sunulmaktadır.

### My Collection — Kişisel Koleksiyon

- Beğenilen eserlerin favorilere eklenmesi
- Kişisel sanat koleksiyonu oluşturulması
- Eserlerin koleksiyondan çıkarılabilmesi
- Koleksiyon bilgilerinin tarayıcıda saklanması

### My Journal — Kişisel Sanat Günlüğü

- Sanat eserlerine ilişkin kişisel düşüncelerin
  kaydedilmesi
- Her esere özel yönlendirici sorular
- Günlük kayıtlarının düzenlenmesi ve silinmesi
- Kayıt tarihlerinin görüntülenmesi
- Sayfa yenilendiğinde kayıtların korunması

### Artworks & Sources — Eserler ve Kaynaklar

- 60 sanat eserinin kaynak bağlantıları
- Sanatçı ve eser bilgilerinin listelenmesi
- Görsel lisans bilgilerinin ve doğrulama
  durumlarının belirtilmesi
- Wikimedia Commons kaynak sayfalarına erişim

## 3. Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
| --- | --- |
| React | Kullanıcı arayüzü ve bileşenlerin oluşturulması |
| Vite | Projenin geliştirilmesi ve derlenmesi |
| JavaScript | Uygulama işlevleri ve veri yönetimi |
| HTML5 | Sayfa yapısının oluşturulması |
| CSS3 | Görsel tasarım ve responsive arayüz |
| LocalStorage | Koleksiyon ve günlük kayıtlarının saklanması |
| JSON | Görsel kaynak bilgilerinin düzenlenmesi |
| SVG | Uygulamaya özel sekme simgesinin oluşturulması |
| Node.js ve npm | Geliştirme ortamı ve paket yönetimi |
| Visual Studio Code | Kod geliştirme ortamı |
| ChatGPT | Yapay zekâ destekli geliştirme |

## 4. Tasarım Yaklaşımı

Uygulamanın görsel tasarımında klasik sanat
galerilerinden, müzelerden ve kişisel sanat
günlüklerinden ilham alınmıştır.

Krem ve bordo renk paleti, serif yazı karakterleri
ve sade sayfa düzeniyle zamansız bir görsel kimlik
oluşturulması hedeflenmiştir.

Tasarım sürecinde sanat eserlerinin ön planda
tutulmasına ve kullanıcıların dikkatini dağıtmayan
bir deneyim sunulmasına önem verilmiştir.

Uygulama, farklı ekran boyutlarına uyum sağlayacak
şekilde responsive olarak geliştirilmiştir.

Uygulamaya özel sekme simgesinde açık bir günlük
defteri ve resim fırçası kullanılarak sanat ile
kişisel düşünme arasındaki ilişki simgelenmiştir.

## 5. Proje Dosya Yapısı

```text
The Art of Seeing/
├── public/
│   ├── artworks/
│   ├── artwork-sources.json
│   ├── soul-of-the-rose.jpg
│   ├── favicon.svg
│   └── sources.html
├── src/
│   ├── App.jsx
│   ├── Gallery.jsx
│   ├── Movements.jsx
│   ├── artworks.js
│   ├── index.css
│   └── main.jsx
├── artwork-sources.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

Yukarıda projenin temel dosya ve klasörleri
gösterilmektedir.

## 6. Kurulum ve Çalıştırma

Projenin yerel ortamda çalıştırılabilmesi için
Node.js ve npm kurulu olmalıdır.

Proje klasörü içerisinde terminal açılarak
aşağıdaki komutlar çalıştırılır.

### Gerekli paketlerin kurulması

```bash
npm install
```

### Geliştirme sunucusunun başlatılması

```bash
npm run dev
```

Uygulamaya aşağıdaki adres üzerinden erişilebilir:

http://localhost:5173

### Projenin derlenmesi

```bash
npm run build
```

Derleme sonucunda yayınlanmaya hazır dosyalar
`dist` klasöründe oluşturulur.

Windows PowerShell ortamında npm çalıştırma
izinleriyle ilgili bir sorun yaşanması durumunda
`npm` yerine `npm.cmd` kullanılabilir.

## 7. Yapay Zekâ Destekli Geliştirme Süreci

Bu proje, web geliştirme eğitimi kapsamında
ChatGPT desteğiyle geliştirilmiştir.

Yapay zekâ, uygulamanın içerisinde çalışan bir
özellik olarak değil, geliştirme sürecini destekleyen
bir öğrenme ve üretim aracı olarak kullanılmıştır.

Yapay zekâdan aşağıdaki aşamalarda yararlanılmıştır:

- Proje fikrinin geliştirilmesi
- Uygulama kapsamının ve özelliklerinin belirlenmesi
- Sayfa ve bileşen yapılarının planlanması
- React ve JavaScript kodlarının oluşturulması
- HTML ve CSS düzenlemelerinin yapılması
- Sanat eserlerine ilişkin açıklama ve düşünme
  sorularının hazırlanması
- Arama ve filtreleme özelliklerinin geliştirilmesi
- LocalStorage kullanımının öğrenilmesi
- Kod hatalarının tespit edilmesi ve giderilmesi
- Görsel tasarımın geliştirilmesi
- Mobil uyumluluk düzenlemeleri
- Proje dokümantasyonunun hazırlanması

Projenin teması, eser seçimi, tasarım tercihleri
ve işlevsel özellikleri geliştirme sürecinde
yapılan değerlendirmeler doğrultusunda
şekillendirilmiştir.

Yapay zekâ tarafından önerilen kodlar proje
ortamına uygulanmış, uygulamanın işlevleri
manuel olarak test edilmiş ve gerekli
düzenlemeler yapılmıştır.

Bu süreç, yapay zekânın yalnızca kod üretmek
için değil, web geliştirme kavramlarını öğrenmek
ve karşılaşılan teknik problemleri çözmek için
de kullanılabileceğini göstermiştir.

## 8. Veri Yönetimi ve Gizlilik

Uygulamada harici bir veri tabanı veya kullanıcı
hesabı sistemi kullanılmamaktadır.

Kişisel koleksiyon ve günlük kayıtları,
LocalStorage aracılığıyla kullanıcının kendi
tarayıcısında saklanmaktadır.

Bu kayıtlar uygulama tarafından harici bir
sunucuya gönderilmemektedir.

Tarayıcı verilerinin temizlenmesi durumunda
kayıtlar silinebilir. Kayıtlar farklı cihazlar
ve tarayıcılar arasında otomatik olarak
senkronize edilmemektedir.

## 9. Görsel Kaynaklar ve Telif Bilgileri

Uygulamada kullanılan sanat eseri görselleri
Wikimedia Commons üzerinden temin edilmiştir.

https://commons.wikimedia.org/

Her görsele ilişkin kaynak bağlantısı
`artwork-sources.json` dosyasında bulunmaktadır.

Ayrıca uygulamanın Artworks & Sources sayfasında
eserlerin kaynak bağlantıları ve mevcut lisans
bilgileri sunulmaktadır.

60 sanat eserinin kaynak sayfalarındaki lisans
bilgileri Wikimedia Commons API aracılığıyla
kontrol edilmiştir.

- 58 görsel: Public Domain (Kamu malı)
- 2 görsel: CC0

Lisans kontrolü, Wikimedia Commons tarafından
sunulan kaynak verilerine dayanmaktadır.
Yerel görsellerin kaynak dosyalarıyla birebir
eşleşmesi ayrıca doğrulanmamıştır.

Proje eğitim amacıyla hazırlanmıştır.

## 10. Proje Ekran Görüntüleri

### Ana Sayfa — Home

![Ana Sayfa](screenshots/01-home.png)

### Sanat Galerisi — Discover

![Sanat Galerisi](screenshots/02-gallery.png)

### Eser Detay Penceresi

![Eser Detay Penceresi](screenshots/03-artwork-detail.png)

### Sanat Akımları — Art Movements

![Sanat Akımları](screenshots/04-art-movements.png)

### Kişisel Koleksiyon — My Collection

![Kişisel Koleksiyon](screenshots/05-collection.png)

### Kişisel Sanat Günlüğü — My Journal

![Kişisel Sanat Günlüğü](screenshots/06-journal.png)

## 11. Canlı Uygulama

Uygulama Netlify platformu üzerinden yayınlanmıştır.

**Canlı uygulama:**
https://the-art-of-seeing.netlify.app/

**GitHub proje deposu:**
https://github.com/silanurgoren/The-Art-of-Seeing

GitHub ve Netlify entegrasyonu sayesinde proje
güncellemeleri otomatik olarak yayınlanabilmektedir.

## 12. Sonuç ve Değerlendirme

The Art of Seeing projesi, web geliştirme
teknolojileri ile sanat ve kişisel düşünme
deneyimini bir araya getirmektedir.

Proje kapsamında bileşen tabanlı arayüz
geliştirme, veri yönetimi, kullanıcı etkileşimi,
yerel veri saklama ve responsive tasarım
konularında uygulamalı deneyim kazanılmıştır.

Aynı zamanda yapay zekâ destekli geliştirme
araçlarının öğrenme, problem çözme ve yaratıcı
üretim süreçlerindeki kullanım olanakları
deneyimlenmiştir.

---

**The Art of Seeing.**

60 sanat eseri · 12 sanat akımı · Sonsuz düşünce

Yapay Zekâ Destekli Web Geliştirme Projesi — 2026
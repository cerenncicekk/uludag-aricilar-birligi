# Uludağ Arıcılar Birliği - Kovan Hastalık Riski Tahmin Sistemi

Arıcıların kovanlardan topladığı ağırlık, iç sıcaklık ve nem verilerini inceleyerek hastalık riski yüksek olan kovanları öncelik sırasına göre gösteren erken uyarı web uygulaması.

## Canlı Uygulama Linki
- **GitHub Pages:** [Sistemi Görüntüle](https://cerenncicekk.github.io/uludag-aricilar-birligi/)

---

## Proje Önerisi 

### 1. Kim İçin?
Bu uygulamayı **Uludağ Arıcılar Birliği** yönetimi ve sahada çalışan arıcılar için geliştirdik. Amacımız, arıcıların yüzlerce kovanı tek tek kontrol etmek yerine hastalık belirtisi gösteren riskli kovanları erkenden fark edip önce onlara müdahale etmesini sağlamak.

### 2. Ne Yapacak?
- Kovan içi sensörlerden gelen **ağırlık (kg), iç sıcaklık (°C) ve nem (%)** verilerini CSV dosyasından okuyup analiz eder.
- Veri setimizde hasta kovan sayısı çok az olduğu için (dengesiz veri), nadir vakaları kaçırmayan **Sınıf Ağırlıklı Lojistik Regresyon** modeliyle her kovanın hastalık risk yüzdesini hesaplar.
- Kovanları en yüksek riskten en düşüğe doğru sıralar ve renklerle (Yüksek, Orta, Düşük Risk) ayırır.
- Dengesiz veride klasik doğruluk oranı yanıltıcı olduğu için model başarısını **Duyarlılık (Recall)** ve **Kesinlik (Precision)** değerleriyle gösterir.
- Kullanıcıların kendi arılıklarına ait yeni CSV dosyalarını sisteme yükleyip anında sonuç almasını ve raporu indirmesini sağlar.

### 3. Ne Yapmayacak? (Kapsam Dışı)
- Kesin bir veteriner teşhisi koymaz veya ilaç önermez; sadece sahada hangi kovana öncelik verilmesi gerektiğini gösterir.
- Fiziksel bir sensör donanımı üretimi veya kovanlardan canlı/anlık internet üzerinden veri çekme işlemi yapmaz; veriler CSV dosyası yüklenerek işlenir.
- Bal verimi tahmini, arı ırkı tespiti veya harita üzerinden GPS takibi yapmaz.

### 4. Hangi Veri Kullanılacak?
- **Veri Kaynağı ve Boyutu:** Uludağ Arıcılar Birliği senaryosuna uygun olarak hazırladığımız 1.200 satırlık kovan sensör veri seti (`data/kovan_verisi.csv`).
- **Sütunlar:** `kovan` (Kovan Kodu), `tarih` (Ölçüm Tarihi), `agirlik_kg` (Kovan Ağırlığı), `ic_c` (İç Sıcaklık), `nem` (Nem Oranı) ve `hasta` (0: Sağlıklı, 1: Hasta).
- **Veri Dağılımı:** Gerçek hayattaki gibi hastalık vakalarının nadir görülmesini yansıtmak için 1.160 sağlıklı (%96,7) ve 40 hasta (%3,3) kayıttan oluşan dengesiz (1:29 oranlı) bir yapı kullandık.

---


## Yapay Zeka (Gemini) Kullanımı ve Süreç İzleme 

Projeyi geliştirirken kod yazımı, hata çözümleri ve arayüz düzenlemeleri için yapay zeka asistanı olarak **Gemini**'den faydalandık. Gemini'nin ürettiği kodları doğrudan kopyalamak yerine önce inceledik, test ettik ve projemize uymayan önerilerini eledik.

### Çok Adımlı Görev İzleme (Düşün -> Araç -> Sonuç)
Sisteme "Kovan Arama, Risk Filtreleme, Özet Sayaçlar ve CSV Rapor İndirme" özelliklerini eklerken izlediğimiz adımlar:

1. **Adım 1 — Mevcut Kodların İncelenmesi**
   - **Düşün:** Yeni ekleyeceğimiz arama ve filtreleme kutularının `js/model.js` içindeki mevcut hesaplamaları bozmaması için önce verilerin nasıl tutulduğuna baktık.
   - **Araç:** Gemini ile birlikte `index.html`, `css/style.css` ve `js/model.js` dosyalarını kontrol ettik.
   - **Sonuç:** Sıralanan kovan listesini global bir değişkende tutup arama/filtre yapıldıkça tabloyu yeniden çizdirmeye karar verdik.

2. **Adım 2 — Arayüz ve Tasarım Düzenlemeleri**
   - **Düşün:** Arıcıların 1.200 satır içinde istediği kovanı kolayca bulabilmesi ve sadece yüksek riskli kovanları görebilmesi için arama kutusu, risk filtresi ve üst özet kutuları eklememiz gerekiyordu.
   - **Araç:** `index.html` ve `css/style.css` dosyalarını güncelledik; sunumda telefondan açarken ekran taşmasın diye mobil uyum (`@media`) kuralları ekledik.
   - **Sonuç:** Hem bilgisayarda hem telefonda düzgün çalışan filtre çubuğu, durum sayaçları ve "Raporu İndir (CSV)" butonu eklendi.

3. **Adım 3 — Filtreleme ve Rapor İndirme Kodlarının Yazılması**
   - **Düşün:** İndirilen CSV dosyasını Excel'de açtığımızda Türkçe karakterlerin bozulmaması için dosya başına UTF-8 BOM (`\uFEFF`) eklememiz gerektiğini fark ettik.
   - **Araç:** `js/model.js` dosyasına `filtreleriUygula()`, `ozetKartlariniGuncelle()` ve `raporuCsvIndir()` fonksiyonlarını ekledik.
   - **Sonuç:** Kullanıcılar kovan numarasına göre arama yapabiliyor, risk seviyesine göre süzebiliyor ve sonuçları CSV olarak indirebiliyor.

### Ajanın Yaptığı ve Bizim Reddettiğimiz Adımlar
- **Hazır CSS Kütüphanesi (Bootstrap/Tailwind) Kullanımını Reddettik:** Gemini ilk başta arayüz için dışarıdan hazır CSS kütüphanesi bağlamayı önerdi. Ancak hem sayfa yavaşlamasın hem de kendi seçtiğimiz orman yeşili ve bal sarısı tasarım bozulmasın diye bunu reddedip kendi CSS kodumuzu yazdık.
- **Ana Ekranda Klasik Doğruluk (Accuracy) Gösterimini Reddettik:** Yapay zeka üstteki kartlara genel doğruluk (Accuracy) oranını eklemeyi önerdi. Veri setimiz dengesiz olduğu için %96,7 gibi yanıltıcı bir sonuç vereceğinden bu öneriyi reddettik; onun yerine arıcıların kendi verisini yükleyip rapor indirebileceği aksiyon kartını koyduk.
- **Hazır Makine Öğrenmesi Kütüphanesi (TensorFlow.js) Önerisini Reddettik:** Tarayıcıyı gereksiz yere yoracağı ve projeyi karmaşıklaştıracağı için harici kütüphane önerisini kabul etmedik, doğrudan saf JavaScript ile yazdığımız lojistik regresyon modelini kullandık.


## Etik ve Güvenlik

- **Veri Gizliliği:** Uygulama gerçek arıcılara ait hiçbir kişisel veri (ad, telefon, TC kimlik, kesin GPS konumu) toplamaz. Yüklenen CSV dosyaları tamamen kullanıcının kendi tarayıcısında (yerel olarak) işlenir ve dış bir sunucuya gönderilmez.
- **Gizli Bilgi / Şifre Güvenliği:** Depoda herhangi bir API anahtarı, şifre veya `.env` dosyası bulunmamaktadır.
- **Girdi Doğrulama ve XSS Koruması:** Yüklenen dosyaların `.csv` uzantılı olması ve zorunlu sütunları (`kovan`, `tarih`, `agirlik_kg`, `ic_c`, `nem`) içermesi kontrol edilir. Tablo verileri DOM'a basılırken `innerHTML` yerine `textContent` kullanılarak XSS riskine karşı önlem alınmıştır.
- **Etik Sınır ve Model Yanlılığı:** Sistem veteriner teşhisi koymaz, yalnızca karar destek ve önceliklendirme sağlar. Veri seti dengesiz olduğu (%3,3 hasta kovan) için standart doğruluk (`Accuracy`) metriği hasta kovanları gözden kaçırma riski yaratıyordu; bu nedenle `Recall` (Duyarlılık) ve `Precision` (Kesinlik) odaklı değerlendirme tercih edilmiştir.

### Ajanın (Gemini) Bir Hatası ve Nasıl Yakaladık?
Geliştirme sürecinde yapay zeka asistanı ilk aşamada performans göstergesi olarak klasik **Doğruluk (Accuracy)** metriğini öne çıkarmayı önerdi. Ancak veri setimizi incelediğimizde 1.200 kovanın yalnızca 40'ının (%3,3) hasta olduğunu fark ettik. Tüm kovanlara "sağlıklı" diyen bir model bile %96,7 doğruluk verebileceği için bu öneriyi reddedip **Recall (%100)** odaklı Sınıf Ağırlıklı Lojistik Regresyon yapısına geçtik.

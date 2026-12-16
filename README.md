# Uludağ Arıcılar Birliği - Kovan Hastalık Riski Tahmin Sistemi

Arıcıların kovan içi sensör verilerini (ağırlık, iç sıcaklık, nem) analiz ederek hastalık riski taşıyan kovanları öncelik sırasına göre listeleyen erken uyarı web uygulaması.

## Canlı Uygulama Linki
- **GitHub Pages:** [Sistemi Görüntüle](https://cerenncicekk.github.io/uludag-aricilar-birligi/)

---

## Proje Önerisi (Hafta 11)

### 1. Kim İçin?
Bu sistem, **Uludağ Arıcılar Birliği** yönetimi ve birliğe bağlı arıcılar için geliştirilmektedir. Saha ekiplerinin ve arıcıların yüzlerce kovan arasından hastalık belirtisi gösterenleri erken aşamada tespit edip öncelikli müdahale etmesini hedefler.

### 2. Ne Yapacak?
- Kovan içi sensörlerden gelen **ağırlık (kg), iç sıcaklık (°C) ve nem (%)** verilerini CSV formatında okuyup analiz eder.
- Dengesiz veri yapısına (nadir görülen hastalık vakalarına) uygun **Sınıf Ağırlıklı Lojistik Regresyon** modeli ile her kovan için hastalık risk yüzdesi hesaplar.
- Kovanları en yüksek riskten en düşüğe doğru sıralayarak renk kodlarıyla (Yüksek, Orta, Düşük Risk) önceliklendirir.
- Modelin başarısını dengesiz veriye uygun **Duyarlılık (Recall)** ve **Kesinlik (Precision)** metrikleriyle raporlar.
- Kullanıcıların kendi arılıklarına ait yeni CSV dosyalarını yükleyerek anında analiz yapmasına olanak tanır.

### 3. Ne Yapmayacak? (Kapsam Dışı)
- Kesin veteriner hekim teşhisi veya ilaç/tedavi reçetesi sunmaz; yalnızca erken uyarı ve saha kontrol önceliği sağlar.
- Fiziksel IoT sensör donanımı üretimi veya kovanlardan canlı/anlık bulut veri akışı (MQTT/donanım entegrasyonu) içermez; veriler CSV dosyası üzerinden işlenir.
- Arıların tür ayrımı, bal verimi tahmini veya harita tabanlı GPS takibi yapmaz.

### 4. Hangi Veri Kullanılacak?
- **Veri Kay




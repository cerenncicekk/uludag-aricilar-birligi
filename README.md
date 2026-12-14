# Uludağ Arıcılar Birliği - Kovan Hastalık Riski Tahmin Sistemi

Arıcıların kovan içi sensör verilerini (ağırlık, iç sıcaklık, nem) analiz ederek hastalık riski taşıyan kovanları öncelik sırasına göre listeleyen erken uyarı web uygulaması.

## Canlı Uygulama Linki
[Sistemi Görüntüle](https://cerenncicekk.github.io/uludag-aricilar-birligi/)

## Proje Özellikleri
- **Dengesiz Veri Analizi:** 1.200 kovan kaydından oluşan (40 hasta, 1.160 sağlıklı) veri seti üzerinde Sınıf Ağırlıklı Lojistik Regresyon algoritması ile hastalık riski tahmini.
- **Performans Metrikleri:** Dengesiz veri yapısına uygun olarak **Duyarlılık (Recall)** ve **Kesinlik (Precision)** hesaplaması.
- **Risk Önceliklendirme:** Kovanların hastalık risk yüzdesine göre yüksekten düşüğe sıralanması ve renk kodlarıyla uyarılması.
- **Dinamik Veri Yükleme:** Kullanıcıların kendi CSV dosyalarını yükleyerek anında risk analizi yapabilmesi.

## Ekip ve Görev Dağılımı
- **Ceren (`cerenncicekk`):** 1.200 satırlık sensör veri setinin hazırlanması, kullanıcı arayüzü (`index.html`, `css/style.css`) tasarımı ve GitHub Pages canlı yayın süreci.
- **Merve (`elfmerv`):** CSV ayrıştırma, Sınıf Ağırlıklı Lojistik Regresyon tahmin motoru, risk sıralaması ve Recall/Precision hesaplama algoritması (`js/model.js`).
- 

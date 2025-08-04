# İnteraktif Türkiye Haritası

Bu proje, Türkiye'nin illerini gösteren interaktif bir SVG haritasıdır. Her ile tıklayabilir ve o il için resim ve not ekleyebilirsiniz.

## Özellikler

- **İnteraktif Harita**: Türkiye'nin 81 ilini gösteren SVG haritası
- **İl Seçimi**: İllere tıklayarak seçim yapabilirsiniz
- **Resim Ekleme**: Her il için resim yükleyebilirsiniz
- **Not Ekleme**: İller hakkında notlar yazabilirsiniz
- **Veri Saklama**: Tüm veriler tarayıcının localStorage'ında saklanır
- **Responsive Tasarım**: Mobil ve masaüstü cihazlarda uyumlu çalışır

## Kullanım

1. `index.html` dosyasını bir web tarayıcısında açın
2. Haritada istediğiniz ile tıklayın
3. Sağ panelde il adını göreceksiniz
4. "Resim Ekle" butonuna tıklayarak o il için resim yükleyebilirsiniz
5. Metin alanına o il hakkında notlarınızı yazabilirsiniz
6. "Notları Kaydet" butonuna tıklayarak notlarınızı kaydedebilirsiniz

## Dosya Yapısı

```
geziListesi/
├── index.html          # Ana HTML dosyası
├── style.css           # CSS stilleri
├── script.js           # JavaScript fonksiyonları
└── README.md           # Bu dosya
```

## Teknolojiler

- HTML5
- CSS3 (Grid, Flexbox, Animasyonlar)
- Vanilla JavaScript
- SVG (Scalable Vector Graphics)
- LocalStorage API

## Özellikler Detayı

### Harita Özellikleri
- SVG tabanlı vektörel harita
- Hover efektleri
- Seçili il vurgulaması
- İl adları etiketleri

### Veri Yönetimi
- LocalStorage kullanarak veri saklama
- JSON formatında veri yapısı
- Otomatik veri yükleme ve kaydetme

### Kullanıcı Arayüzü
- Modern ve temiz tasarım
- Gradient arka plan
- Gölge efektleri
- Responsive grid layout
- Sticky bilgi paneli

## Gelecek Geliştirmeler

- [ ] Daha detaylı il sınırları
- [ ] İl istatistikleri
- [ ] Harita yakınlaştırma/uzaklaştırma
- [ ] Veri dışa aktarma
- [ ] Çoklu dil desteği
- [ ] Tema seçenekleri

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## Katkıda Bulunma

1. Bu repository'yi fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## İletişim

Herhangi bir sorunuz veya öneriniz varsa, lütfen issue açın. 
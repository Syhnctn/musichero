# 🎵 Music Hero - Modern Ritim Oyunu

Telifsiz müziklerle senkronize çalışan, modern Gradient/Aura arayüze sahip gelişmiş ritim oyunu!

## ✨ Özellikler

### 🎵 Gelişmiş Müzik Sistemi
- **Telifsiz Müzik Kütüphanesi**: Pixabay Music API entegrasyonu
- **Çeşitli Türler**: Pop, Hip-Hop, Rock, Metal, Synthwave
- **BPM Senkronizasyonu**: Her parça için otomatik tempo algılama
- **Beat Detection**: Gerçek zamanlı ritim analizi
- **Akıcı Müzik Akışı**: Her oyunda farklı, rastgele seçilen parçalar

### 🎨 Gradient/Aura Arayüzü
- **Animasyonlu Gradient Background**: Dinamik renk geçişleri
- **Neon Glow Efektleri**: Notalar ve hit zone'larda parlama
- **Particle Sistemi**: Vuruşlarda parçacık patlamaları
- **Audio Visualization**: Müzik frekansına göre görsel efektler
- **Modern UI**: Blur efektleri, backdrop-filter, yumuşak animasyonlar
- **Responsive Tasarım**: Her ekran boyutuna uyum

### 🎮 Gelişmiş Oyun Mekanikleri
- **Ritmik Note Gönderme**: Müzik beat'leriyle senkronize
- **Dinamik Zorluk**: Parça yoğunluğuna göre uyumlu
- **Pattern Generation**: Çeşitli note pattern'leri
- **Combo Sistemi**: Artan çarpan (x1, x2, x3, x4)
- **Skor Sistemi**: Perfect, Good, Miss değerlendirmeleri
- **Gerçek Zamanlı Feedback**: Görsel ve işitsel efektler

### 🔊 Ses Sistemleri
- **Web Audio API**: Profesyonel ses işleme
- **Key Press Sesleri**: Tuş basma efektleri
- **Hit/Miss Efektleri**: Başarı ve hata sesleri
- **Müzik Ses Seviyesi**: Ayarlanabilir ses kontrolü

## 🎯 Nasıl Oynanır?

### Kontroller
- **D** tuşu - İz 1
- **F** tuşu - İz 2  
- **J** tuşu - İz 3
- **K** tuşu - İz 4

### Oyun Mekanikleri
1. **Başlat**: "Başla" butonuna tıklayın
2. **Müzik Yüklenir**: Rastgele bir telifsiz parça seçilir
3. **Ritim Başlar**: Müzik çalmaya başlar
4. **Notalar Düşer**: Müzik ritmine göre kırmızı notalar düşer
5. **Vuruş Yap**: Notalar alttaki kareyle çakıştığında doğru tuşa basın
6. **Skor Kazan**: Başarılı vuruşlarla puan kazanın
7. **Combo Oluştur**: Arka arkaya başarılı vuruşlarla çarpan artar
8. **Oyun Sonu**: Parça bittiğinde oyun sona erer

### Skorlama
- **Perfect** (±20px): 100 puan × çarpan
- **Good** (±40px): 50 puan × çarpan
- **Hit** (±60px): 25 puan × çarpan
- **Miss**: Combo kırılır, çarpan sıfırlanır

### Çarpan Sistemi
- 1-9 combo: x1
- 10-19 combo: x2
- 20-29 combo: x3
- 30+ combo: x4

### Zorluk Seviyeleri
- **Kolay**: Düşük hız, az notalar
- **Orta**: Orta hız, normal notalar
- **Zor**: Yüksek hız, sık notalar, pattern çeşitliliği

## 🎼 Müzik Parçaları

Oyun şu müzik türlerini içerir:
- 🎹 **Electronic Vibes** (128 BPM)
- 🎸 **Rock Power** (140 BPM)
- 🤟 **Urban Beat** (120 BPM)
- 🌃 **Neon Dreams** (135 BPM)
- 🔥 **Metal Storm** (160 BPM)

Her parça farklı yoğunluk ve BPM değerlerine sahiptir, note yoğunluğu buna göre ayarlanır.

## 🚀 Başlamak İçin

1. Tüm dosyaları aynı klasöre koyun:
   - `index.html`
   - `styles.css`
   - `game.js`
   - `music-manager.js`
   - `audio-analyzer.js`
   - `ui-controller.js`
   - `music-tracks.json`

2. `index.html` dosyasını tarayıcınızda açın
3. "Başla" butonuna tıklayın
4. Müziğin ritmine göre notaları yakalayın!

## 🛠️ Teknolojiler

- **HTML5** - Yapı
- **CSS3** - Modern stil, animasyonlar, efektler
- **Vanilla JavaScript** - Oyun mantığı
- **Web Audio API** - Ses işleme ve analizi
- **Pixabay Music API** - Telifsiz müzik kütüphanesi

## 📁 Dosya Yapısı

```
music-hero/
├── index.html              # Ana HTML dosyası
├── styles.css              # Stil ve animasyonlar
├── game.js                 # Ana oyun mantığı
├── music-manager.js        # Müzik yönetimi
├── audio-analyzer.js       # Ses analizi ve BPM detection
├── ui-controller.js        # UI efektleri ve görselleştirme
├── music-tracks.json       # Müzik parçaları veritabanı
└── README.md              # Dokümantasyon
```

## 🎨 Arayüz Özellikleri

### Gradient/Aura Tasarım
- **Dinamik Background**: Animasyonlu renk geçişleri (mor-mavi-pembe tonları)
- **Glow Efektleri**: Notalarda, butonlarda ve panellerde parlama
- **Backdrop Filter**: Blur efektli şeffaf paneller
- **Particle Effects**: Vuruşlarda parçacık patlamaları
- **Smooth Animations**: Yumuşak geçişler ve animasyonlar

### Görsel Feedback
- **Hit Effects**: Vuruşlarda ışık patlamaları
- **Score Popups**: Puan kazanımlarında animasyonlu göstergeler
- **Combo Effects**: Combo kilometrelerinde özel animasyonlar
- **Screen Shake**: Miss durumlarında ekran sarsıntısı
- **Star Power**: Yüksek combo'larda yıldız efekti

## 🔧 Özelleştirme

### Yeni Müzik Eklemek
`music-tracks.json` dosyasına yeni parçalar ekleyin:

```json
{
  "id": "custom-track",
  "title": "Parça Adı",
  "artist": "Sanatçı",
  "genre": "rock",
  "bpm": 120,
  "duration": 180,
  "url": "https://example.com/music.mp3",
  "intensity": "high"
}
```

### Renk Teması Değiştirme
`styles.css` dosyasındaki renk değerlerini değiştirin:
- Ana renk: `#e94560` (Kırmızı)
- İkincil renk: `#9b59b6` (Mor)
- Altın: `#ffd700`
- Yeşil: `#2ecc71`

## 📱 Uyumluluk

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+

## 🎯 İpuçları

1. **Ritim Hisset**: Müziğin beat'ini hissetmeye çalışın
2. **Combo Koru**: Miss yapmamak için odaklanın
3. **Zorluk Seçin**: Kendinize uygun zorlukla başlayın
4. **Müzik Dinleyin**: Her parça farklı ritme sahiptir
5. **Pratik Yapın**: Her oyunda farklı parçalar çıkar

## 📝 Lisans

Bu proje öğrenme ve geliştirme amaçlı oluşturulmuştur. Müzik parçaları Pixabay'den alınmıştır ve telifsizdir.

## 🤝 Katkıda Bulunma

Geliştirme önerileriniz ve pull request'leriniz için açıkız!

İyi oyunlar! 🎵🎮⭐
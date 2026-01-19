# 🔧 Hata Çözüm Kılavuzu

## Oyun Çalışmıyor? Çözüm Adımları:

### 1. Test Aracı Kullanın
Önce `test.html` dosyasını açın ve sorunları tespit edin:
- Dosyaların doğru yüklenip yüklenmediğini kontrol edin
- İnternet bağlantısını test edin
- Müzik API'sinin erişilebilirliğini kontrol edin

### 2. HTTP Server Gerekliliği
🚨 Önemli: Dosyaları doğrudan açmayın! Bir HTTP server kullanın.

**Seçenek 1 - Python:**
```bash
python -m http.server 8000
```
Sonra tarayıcıda: `http://localhost:8000`

**Seçenek 2 - Node.js:**
```bash
npx http-server
```

**Seçenek 3 - VS Code Live Server:**
- VS Code kullanıyorsanız "Live Server" eklentisini kurun
- `index.html` dosyasına sağ tıklayın -> "Open with Live Server"

### 3. Tarayıcı Konsolunu Kontrol Edin
1. Tarayıcıda `F12` tuşuna basın
2. "Console" sekmesine tıklayın
3. Hataları kontrol edin

### 4. Müzik Yükleme Sorunları
Eğer müzik yüklenemiyorsa:
- İnternet bağlantınızı kontrol edin
- CORS engelleri olabilir (HTTP server kullanın)
- Müzik URL'leri değişmiş olabilir

**Demo Mod:**
Oyun otomatik olarak demo moduna geçer ve müziksiz çalışır.

### 5. Dosya Yolunu Kontrol Edin
Tüm dosyalar aynı klasörde olmalı:
```
opencode2/
├── index.html
├── styles.css
├── game.js
├── music-manager.js
├── audio-analyzer.js
├── ui-controller.js
├── music-tracks.json
├── test.html
└── README.md
```

### 6. Tarayıcı Uyumluluğu
Güncel tarayıcı kullanın:
- ✅ Chrome 90+
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+

### 7. Sorun Giderme Adımları

**Sorun: "Oyun başlamıyor"**
1. Konsolu açın (`F12`)
2. Hataları okuyun
3. `test.html` ile test edin
4. HTTP server kullanın

**Sorun: "Müzik yüklenmedi"**
1. İnternet bağlantısını kontrol edin
2. `test.html` ile müzik API'sini test edin
3. Demo modda çalışır, endişelenmeyin

**Sorun: "Tuşlar çalışmıyor"**
1. Sayfaya tıklayın (odaklanın)
2. İngilizce klavye düzeni kullanın
3. `D | F | J | K` tuşlarına basın

**Sorun: "Ses çalmıyor"**
1. Tarayıcı sesini kontrol edin
2. Sayfaya tıklayın (ses politikaları)
3. Diğer sekmeleri kapatın

### 8. Hızlı Test

**En hızlı test yöntemi:**
```bash
# Terminal açın ve klasöre gidin
cd C:\Users\ASUS\Desktop\opencode2

# HTTP server başlatın
python -m http.server 8000

# Tarayıcıda açın
http://localhost:8000/test.html
```

### 9. Hata Mesajları ve Çözümleri

**"Failed to fetch"**
- ✅ HTTP server kullanın
- ✅ İnternet bağlantısını kontrol edin

**"CORS policy blocked"**
- ✅ HTTP server kullanın (dosyayı doğrudan açmayın)

**"AudioContext not allowed"**
- ✅ Sayfaya tıklayın
- ✅ Güvenli bağlantı (HTTPS veya localhost) kullanın

**"Music track not found"**
- ✅ İnternet bağlantısını kontrol edin
- ✅ Demo modda çalışır

## İletişim ve Destek

Sorun devam ederse:
1. `test.html` sonuçlarını kaydedin
2. Konsol hatalarını kopyalayın
3. Hata mesajlarını paylaşın

## Başarı Testi

Oyun doğru çalışıyorsa:
- ✅ "Başla" butonuna tıklayınca loading ekranı gelmeli
- ✅ Birkaç saniye sonra oyun başlamalı
- ✅ Notalar düşmeli
- ✅ Tuşlara basınca vuruş olmalı
- ✅ Skor artmalı

İyi oyunlar! 🎵🎮
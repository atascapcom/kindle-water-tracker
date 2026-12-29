# Kindle Su Takip Panosu

Kullanılmayan Kindle'ın uyku ekranını aile su takip panosuna çevirir. Şişeni
bitirince güç düğmesine basıp karakterine dokunursun, karakter suyla dolar.
Sayaçlar her gece sıfırlanır. Sunucu, bilgisayar ve Wi-Fi gerekmez.

- **Gereken:** Jailbreak yapılmış Kindle (Oasis 3, yazılım 5.18.2 ile denendi).
  Riski sana aittir.
- **Türkçe pano:** [`config.js`](config.js) dosyasında `TEXT` satırını oradaki
  Türkçe örnekle değiştir, isimleri yaz, `node build.js` çalıştır.
- **Kurulum:** `kindle/watertracker` klasörünü Kindle'ın ana dizinine,
  `kindle/scriptlets` içindekileri `documents` klasörüne kopyala. Kütüphanede
  **Water Tracker - Install / Update**'e dokun.
- **Kaldırma:** **Water Tracker - Uninstall**'a dokun.

Ayrıntılı anlatım İngilizce: [README.md](README.md)

Fikir ve tasarım: Aşkın Ataş. Kod bir yapay zekâ yardımcısıyla (Claude) yazıldı.

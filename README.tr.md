# Kindle Su Panosu

**Kindle'ın uyku ekranında duran aile su takip panosu.**
[English → README.md](README.md)

<img src="docs/pano.png" width="380" alt="Pano: herkes su içtikçe dolan dört karakter">

Boşta duran Kindle normalde Amazon'un ekran koruyucusunu gösterir. Bu proje onun
yerine ailede kimin bugün ne kadar su içtiğini gösterir. Şişeni bitirince güç
düğmesine basıp karakterine dokunursun, karakter suyla dolar. Sayaçlar her gece
sıfırlanır. Kindle'da kitap okumaya devam edebilirsin.

Her şey **Kindle'ın içinde** çalışır: sunucu, bilgisayar ve Wi-Fi gerekmez.

> Bu kişisel bir proje; bir aile ve tek bir cihaz için yapıldı.

## Başlamadan önce

- **Jailbreak yapılmış bir Kindle gerekir.** Jailbreak'in riski sana aittir:
  garantiyi etkileyebilir, ters gidebilir. Yalnız kendi cihazında yap. Bu depoda
  jailbreak yoktur; bilgi için [kindlemodding.org](https://kindlemodding.org/).
- **Yalnız bir cihazda denendi:** Kindle Oasis 3, yazılım 5.18.2, Nosebleed
  jailbreak'i. Kütüphaneden dokunulan `.sh` dosyalarının çalışması ve `fbink`
  aracının kurulu olması gerekir. İkisi de bu jailbreak ile geldi.
- **Başka modellerde değişiklik ister.** Ekran ölçüsü sabittir, bkz.
  [Başka modeller](#başka-modeller).
- Betikler **root** yetkisiyle çalışır. Önce oku, kısalar.
- Su miktarları örnektir, sağlık önerisi değildir.

## Kurulum

1. [`config.js`](config.js) dosyasında isimleri, şişe boylarını ve günlük
   hedefleri değiştir (en fazla 4 kişi).
2. Panoyu üret ([Node.js](https://nodejs.org/) gerekir):
   ```bash
   node yerel-pano.js
   ```
3. Kindle'ı USB ile bağla ve kopyala:
   - `kindle/supanosu` klasörü → Kindle'ın ana dizini
   - `kindle/scriptlets` içindeki dosyalar → Kindle'ın `documents` klasörü
4. Kabloyu çıkar, kütüphanede **Su Panosu - YENILE**'ye dokun. Servisi kurar ve
   panoyu açar.

## Kullanım

| Ne yaparsın | Ne olur |
|---|---|
| Kindle uykuya geçer | Ekran koruyucu yerine pano görünür |
| Güç düğmesine basarsın | Canlı pano açılır (kitap okurken açılmaz) |
| Karaktere dokunursun | Bir şişe eklenir |
| **−** tuşuna dokunursun | Bir şişe geri alınır |

| Kütüphanedeki dosya | İşi |
|---|---|
| **SU ICTIM** | Panoyu açar |
| **Su Panosu ACIK-KAPALI** | Her şeyi kapatır / açar |
| **Su Panosu - YENILE** | Kurulumdan ya da dosya değişikliğinden sonra |
| **Su Panosu - TAMAMEN KALDIR** | Kendisi dahil her şeyi siler |

## Nasıl çalışıyor

- **Pano** tek bir HTML dosyasıdır. Sayaçlar tarayıcının `localStorage`'ında
  durur, gün değişince sayfa kendini sıfırlar.
- **Uyku ekranı** ayrıca çizilmez. Pano açıkken ekranın ham görüntüsü
  (`/dev/fb0`) kopyalanır. Kindle uykuya geçince Amazon'un ekran koruyucusu için
  2 saniye beklenir, sonra kopya üzerine yazılır.
- **Servis** iki olayı dinler (`goingToScreenSaver`, `outOfScreenSaver`) ve
  upstart ile açılışta başlar.

### Cihazda ölçülenler

Benzer bir şey yapanlar için (Oasis 3, yazılım 5.18.2):

- Betikler root çalışır, `/etc/upstart` yazılabilir.
- Tarayıcı Chrome 75'tir, DevTools `127.0.0.1`'de dinler.
- `lipc-set-prop com.lab126.appmgrd start "app://...?url=..."` **adresi yok sayar**.
  İşe yarayan yol DevTools oldu: `/json/new?URL`.
- DevTools portu **değişir**. `DevToolsActivePort` dosyasından oku, sonra cevap
  verdiğini doğrula: tarayıcı düzgün kapanmazsa dosyada eski port kalır.
- `/dev/fb0` okunur **ve yazılır**, ama e-ink kendiliğinden tazelenmez. `fbink -s`
  ile tetiklemek gerekir.
- `localStorage`, `file://` sayfalarında çalışır ve kalıcıdır.
- upstart'ta `respawn` varken süreci öldürmek yetmez. Önce `stop supanosu` de,
  yoksa birden çok kopya çalışır.

### Başka modeller

`yakala.sh` ve `goster.sh` 1264×1680, 8 bit ve satırı 1280 bayt olan bir ekran
varsayar (1280 × 1680 = 2.150.400 bayt). Kendi cihazın için bu sayıları iki
dosyada da değiştir. Başka bir modelde denenmedi.

## Sorun çıkarsa

- Kindle'daki `supanosu/ekran.log` dosyasına bak. Her uyku ve uyanma orada yazar.
- Kindle'ın ana dizininde büyük bir `kindle_browser_*.core` dosyası oluşursa
  tarayıcının çökme kaydıdır, silebilirsin.

## Kim yaptı

Fikir ve tasarım **Aşkın Ataş**. Ev içinde aile kullanımı için yapıldı. Kod bir
yapay zekâ yardımcısıyla (Claude) birlikte yazıldı.

[MIT lisansı](LICENSE): kullan, değiştir, paylaş.

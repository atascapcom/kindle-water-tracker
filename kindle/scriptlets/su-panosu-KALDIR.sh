#!/bin/sh
# Name: Su Panosu - TAMAMEN KALDIR
# Author: WaterAqua
# Su panosunun tum izlerini siler, kendini de siler.
# Kitaplara, notlara ve jailbreak'e DOKUNMAZ.
echo "Su Panosu kaldiriliyor..."

# 1) Servisi durdur (upstart 'respawn' yuzunden once ona haber vermek sart)
sh /mnt/us/supanosu/durdur.sh 2>/dev/null
for p in $(ps | grep -E '[l]ipc-wait-event .*powerd.*(goingTo|outOf)ScreenSaver' | awk '{print $1}'); do
  kill "$p" 2>/dev/null
done

# 2) Acilis kaydi: USB'den gorunmez, cihazin kendisi silmeli
rm -f /etc/upstart/supanosu.conf

# 3) Dosyalar
rm -rf /mnt/us/supanosu
rm -f /mnt/us/DISABLE_SUPANOSU /tmp/supanosu.pids /tmp/uyku.*

# 4) Kontrol: eksik kaldiysa bu dosya silinmez, tekrar denenebilir
if [ -e /etc/upstart/supanosu.conf ] || [ -d /mnt/us/supanosu ] \
   || ps | grep -q '[e]kran-koruyucu.sh'; then
  echo "EKSIK KALDI - Kindle'i yeniden baslatip tekrar dokun."
  sleep 4
  exit 1
fi
echo "KALDIRILDI. Kitaplarin ve notlarin yerinde."
sleep 4
rm -f /mnt/us/documents/SU-ICTIM.sh /mnt/us/documents/su-panosu-*.sh

#!/bin/sh
# Name: Su Panosu ACIK-KAPALI
# Author: WaterAqua
# Aciksa kapatir, kapaliysa acar. Tek dosya, tek dokunus.

BAYRAK=/mnt/us/DISABLE_SUPANOSU
D=/mnt/us/supanosu

if [ -f "$BAYRAK" ]; then
  rm -f "$BAYRAK"
  sh "$D/baslat.sh"
  echo "SU PANOSU ACILDI"
  echo ""
  echo "Kindle uyudugunde"
  echo "pano gorunecek."
else
  touch "$BAYRAK"
  sh "$D/durdur.sh" 2>/dev/null
  echo "SU PANOSU KAPATILDI"
  echo ""
  echo "Amazon'un normal ekran"
  echo "koruyucusu geri geldi."
  echo "Kitaplarin yerinde."
fi
echo ""
echo "Ayni dosyaya tekrar dokun"
echo "-> tersine cevirir."
sleep 4

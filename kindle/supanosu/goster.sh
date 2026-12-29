#!/bin/sh
# Kaydedilmis pano goruntusunu ekrana geri yazar (uyku ekrani).
HAM=/mnt/us/supanosu/uyku.raw
LOG=/mnt/us/supanosu/ekran.log
FBINK=/var/local/kmc/bin/fbink
[ -x "$FBINK" ] || FBINK=/mnt/us/libkh/bin/fbink

if [ ! -s "$HAM" ] || [ "$(wc -c < "$HAM")" != "2150400" ]; then
  echo "  goster: kayitli goruntu yok/bozuk — ekrana dokunmadim" >> "$LOG"
  exit 1
fi

dd if="$HAM" of=/dev/fb0 bs=1280 count=1680 2>/dev/null || {
  echo "  goster: fb0'a yazilamadi" >> "$LOG"; exit 1; }

# Cerceve arabellegine yazmak e-ink'i tazelemez; tazelemeyi ayrica tetiklemek gerekir.
if "$FBINK" -s >/dev/null 2>&1; then echo "  goster: tamam (fbink -s)" >> "$LOG"; exit 0; fi
if "$FBINK" -f >/dev/null 2>&1; then echo "  goster: tamam (fbink -f)" >> "$LOG"; exit 0; fi
if eips '' >/dev/null 2>&1;      then echo "  goster: tamam (eips)"     >> "$LOG"; exit 0; fi
echo "  goster: yazildi ama tazeleme tetiklenemedi" >> "$LOG"

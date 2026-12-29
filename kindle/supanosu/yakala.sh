#!/bin/sh
# Ekranin o anki halini kaydeder (uyku goruntusu icin).
# SADECE tarayicida pano acikken yakalar; yanlis bir ekrani uyku goruntusu
# yapmak, calisan panoyu bozmaktan kotudur.
HAM=/mnt/us/supanosu/uyku.raw
GECICI=/tmp/uyku.$$
PORTF=/mnt/us/system/browser/kindle_browser/DevToolsActivePort
LOG=/mnt/us/supanosu/ekran.log

PORT=$(head -1 "$PORTF" 2>/dev/null)
if [ -z "$PORT" ]; then echo "  yakala: DevTools portu yok" >> "$LOG"; exit 1; fi
if ! wget -q -O - -T 3 "http://127.0.0.1:$PORT/json/list" 2>/dev/null | grep -q "pano.html"; then
  echo "  yakala: ekranda pano yok, yakalamadim" >> "$LOG"; exit 1
fi

# 1264x1680, 8 bit, satir uzunlugu 1280 -> 1280*1680 = 2150400 bayt
if dd if=/dev/fb0 of="$GECICI" bs=1280 count=1680 2>/dev/null && \
   [ "$(wc -c < "$GECICI" 2>/dev/null)" = "2150400" ]; then
  mv "$GECICI" "$HAM"          # atomik: yarim dosya asla kullanilmasin
  echo "  yakala: tamam" >> "$LOG"
  exit 0
fi
rm -f "$GECICI"
echo "  yakala: HATA" >> "$LOG"
exit 1

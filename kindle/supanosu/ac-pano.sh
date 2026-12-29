#!/bin/sh
# Panoyu tarayicida acar. Pano artik YEREL bir dosya: ag, sunucu, Mac gerekmez.
PANO="file:///mnt/us/supanosu/pano.html"
PORTF=/mnt/us/system/browser/kindle_browser/DevToolsActivePort
LOG=/mnt/us/supanosu/ekran.log
port_bul() { head -1 "$PORTF" 2>/dev/null; }

# Zaten panodaysa ekrana dokunma
PORT=$(port_bul)
if [ -n "$PORT" ] && wget -q -O - -T 3 "http://127.0.0.1:$PORT/json/list" 2>/dev/null | grep -q "pano.html"; then
  echo "  zaten panoda" >> "$LOG"; exit 0
fi

lipc-set-prop com.lab126.appmgrd start "app://com.lab126.browser" 2>/dev/null

# DevTools GERCEKTEN cevap verene kadar bekle.
# Chrome duzgun kapanmazsa port dosyasinda bayat deger kalir; "dosya bos mu"
# diye bakmak yetmiyor, portun cevap verdigini dogrulamak gerekiyor.
HAZIR=0; i=0
while [ $i -lt 25 ]; do
  P=$(port_bul)
  if [ -n "$P" ] && wget -q -O /dev/null -T 2 "http://127.0.0.1:$P/json/version" 2>/dev/null; then
    PORT=$P; HAZIR=1; break
  fi
  i=$((i+1)); sleep 1
done
[ "$HAZIR" = "1" ] || { echo "  HATA: DevTools hazir degil" >> "$LOG"; exit 1; }

ESKI=$(wget -q -O - -T 5 "http://127.0.0.1:$PORT/json/list" 2>/dev/null \
       | grep '"id"' | sed 's/.*"id": *"\([^"]*\)".*/\1/')
wget -q -O /dev/null -T 10 "http://127.0.0.1:$PORT/json/new?$PANO" 2>/dev/null || {
  echo "  HATA: sekme acilamadi" >> "$LOG"; exit 1; }
for id in $ESKI; do
  wget -q -O /dev/null -T 5 "http://127.0.0.1:$PORT/json/close/$id" 2>/dev/null
done
echo "  pano acildi" >> "$LOG"
sleep 3
sh /mnt/us/supanosu/yakala.sh    # acilir acilmaz uyku goruntusunu tazele

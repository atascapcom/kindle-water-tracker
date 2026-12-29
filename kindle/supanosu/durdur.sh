#!/bin/sh
# Servisi TAM durdurur.
# upstart job'unda 'respawn' var: sadece kill atmak yetmiyor, upstart hemen
# geri baslatiyordu. Once upstart'a durdur demek gerekiyor.
stop supanosu 2>/dev/null
sleep 1
PIDF=/tmp/supanosu.pids
[ -f "$PIDF" ] && for p in $(cat "$PIDF" 2>/dev/null); do kill "$p" 2>/dev/null; done
# Elle baslatilmis kalintilar
for p in $(ps | grep '[e]kran-koruyucu.sh' | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 1
for p in $(ps | grep '[e]kran-koruyucu.sh' | awk '{print $1}'); do kill -9 "$p" 2>/dev/null; done
rm -f "$PIDF"

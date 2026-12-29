#!/bin/sh
# Servisi TEK kopya olarak baslatir. Once her sey durur, sonra upstart baslatir.
sh /mnt/us/supanosu/durdur.sh
rm -f /mnt/us/DISABLE_SUPANOSU
if [ -f /etc/upstart/supanosu.conf ]; then
  start supanosu 2>/dev/null && exit 0
fi
# upstart yoksa elle
( /bin/sh /mnt/us/supanosu/ekran-koruyucu.sh >/dev/null 2>&1 & )

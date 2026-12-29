#!/bin/sh
# Name: Su Panosu - YENILE
# Author: WaterAqua
D=/mnt/us/supanosu
FBINK=/var/local/kmc/bin/fbink
[ -x "$FBINK" ] || FBINK=/mnt/us/libkh/bin/fbink
echo "Servis yenileniyor..."
sh $D/durdur.sh
chmod +x $D/*.sh 2>/dev/null
rm -f /mnt/us/DISABLE_SUPANOSU
[ -w /etc/upstart ] && cp $D/supanosu.conf /etc/upstart/supanosu.conf 2>/dev/null
sh $D/baslat.sh
sleep 2
sh $D/ac-pano.sh
echo ""
echo "YENILENDI"
echo ""
echo "Pano artik tamamen"
echo "Kindle icinde calisiyor."
echo "Mac ve Wi-Fi gerekmiyor."
sleep 4

#!/bin/sh
# Name: Water Tracker - Install / Update
# Author: Askin Atas
D=/mnt/us/watertracker
echo "Installing the service..."
sh $D/stop.sh
chmod +x $D/*.sh 2>/dev/null
rm -f /mnt/us/DISABLE_WATERTRACKER
[ -w /etc/upstart ] && cp $D/watertracker.conf /etc/upstart/watertracker.conf 2>/dev/null
sh $D/start.sh
sleep 2
sh $D/open-panel.sh
echo ""
echo "INSTALLED"
echo ""
echo "No computer or Wi-Fi needed."
sleep 4

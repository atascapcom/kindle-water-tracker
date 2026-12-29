#!/bin/sh
# Name: Water Tracker - On / Off
# Author: Askin Atas
# Turns it off if it is on, and on if it is off.

FLAG=/mnt/us/DISABLE_WATERTRACKER
D=/mnt/us/watertracker

if [ -f "$FLAG" ]; then
  rm -f "$FLAG"
  sh "$D/start.sh"
  echo "WATER TRACKER IS ON"
  echo ""
  echo "The panel will show"
  echo "when the Kindle sleeps."
else
  touch "$FLAG"
  sh "$D/stop.sh" 2>/dev/null
  echo "WATER TRACKER IS OFF"
  echo ""
  echo "Amazon's normal"
  echo "screensaver is back."
fi
echo ""
echo "Tap this file again to switch."
sleep 4

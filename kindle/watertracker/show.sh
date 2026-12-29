#!/bin/sh
# Writes the saved panel image back to the screen (the sleep screen).
RAW=/mnt/us/watertracker/sleep.raw
LOG=/mnt/us/watertracker/watertracker.log
FBINK=/var/local/kmc/bin/fbink
[ -x "$FBINK" ] || FBINK=/mnt/us/libkh/bin/fbink

# 1280 * 1680 = 2150400 bytes, see capture.sh
if [ ! -s "$RAW" ] || [ "$(wc -c < "$RAW" | tr -d ' ')" != "2150400" ]; then
  echo "  show: no saved image or damaged, screen left alone" >> "$LOG"
  exit 1
fi

dd if="$RAW" of=/dev/fb0 bs=1280 count=1680 2>/dev/null || {
  echo "  show: could not write to fb0" >> "$LOG"; exit 1; }

# Writing to the framebuffer does not refresh e-ink; that is triggered separately.
if "$FBINK" -s >/dev/null 2>&1; then echo "  show: ok (fbink -s)" >> "$LOG"; exit 0; fi
if "$FBINK" -f >/dev/null 2>&1; then echo "  show: ok (fbink -f)" >> "$LOG"; exit 0; fi
if eips '' >/dev/null 2>&1;      then echo "  show: ok (eips)"     >> "$LOG"; exit 0; fi
echo "  show: written, but could not trigger a refresh" >> "$LOG"

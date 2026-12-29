#!/bin/sh
# Saves what is on the screen right now, to be used as the sleep image.
# Only captures while the panel is open in the browser: saving the wrong
# screen would be worse than keeping the previous image.
RAW=/mnt/us/watertracker/sleep.raw
TMP=/tmp/watertracker.$$
PORTF=/mnt/us/system/browser/kindle_browser/DevToolsActivePort
LOG=/mnt/us/watertracker/watertracker.log

PORT=$(head -1 "$PORTF" 2>/dev/null)
if [ -z "$PORT" ]; then echo "  capture: no DevTools port" >> "$LOG"; exit 1; fi
if ! wget -q -O - -T 3 "http://127.0.0.1:$PORT/json/list" 2>/dev/null | grep -q "watertracker/panel.html"; then
  echo "  capture: panel not on screen, skipped" >> "$LOG"; exit 1
fi

# Kindle Oasis 3: 1264x1680, 8 bit, 1280 bytes per row -> 1280*1680 = 2150400 bytes
if dd if=/dev/fb0 of="$TMP" bs=1280 count=1680 2>/dev/null && \
   [ "$(wc -c < "$TMP" 2>/dev/null | tr -d ' ')" = "2150400" ]; then
  mv "$TMP" "$RAW"             # atomic: never use a half-written file
  echo "  capture: ok" >> "$LOG"
  exit 0
fi
rm -f "$TMP"
echo "  capture: ERROR" >> "$LOG"
exit 1

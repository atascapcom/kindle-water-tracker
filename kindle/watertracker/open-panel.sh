#!/bin/sh
# Opens the panel in the Kindle's browser. The panel is a local file, so no
# network, server or computer is needed.
PANEL="file:///mnt/us/watertracker/panel.html"
PORTF=/mnt/us/system/browser/kindle_browser/DevToolsActivePort
LOG=/mnt/us/watertracker/watertracker.log
find_port() { head -1 "$PORTF" 2>/dev/null; }

# Already on the panel? Leave the screen alone.
PORT=$(find_port)
if [ -n "$PORT" ] && wget -q -O - -T 3 "http://127.0.0.1:$PORT/json/list" 2>/dev/null | grep -q "watertracker/panel.html"; then
  echo "  panel already open" >> "$LOG"; exit 0
fi

lipc-set-prop com.lab126.appmgrd start "app://com.lab126.browser" 2>/dev/null

# Wait until DevTools REALLY answers. If Chrome did not exit cleanly the port
# file keeps a stale value, so checking that the file is not empty is not enough.
READY=0; i=0
while [ $i -lt 25 ]; do
  P=$(find_port)
  if [ -n "$P" ] && wget -q -O /dev/null -T 2 "http://127.0.0.1:$P/json/version" 2>/dev/null; then
    PORT=$P; READY=1; break
  fi
  i=$((i+1)); sleep 1
done
[ "$READY" = "1" ] || { echo "  ERROR: DevTools not ready" >> "$LOG"; exit 1; }

OLD=$(wget -q -O - -T 5 "http://127.0.0.1:$PORT/json/list" 2>/dev/null \
       | grep '"id"' | sed 's/.*"id": *"\([^"]*\)".*/\1/')
wget -q -O /dev/null -T 10 "http://127.0.0.1:$PORT/json/new?$PANEL" 2>/dev/null || {
  echo "  ERROR: could not open tab" >> "$LOG"; exit 1; }
for id in $OLD; do
  wget -q -O /dev/null -T 5 "http://127.0.0.1:$PORT/json/close/$id" 2>/dev/null
done
echo "  panel opened" >> "$LOG"
sleep 3
sh /mnt/us/watertracker/capture.sh    # refresh the sleep image right away

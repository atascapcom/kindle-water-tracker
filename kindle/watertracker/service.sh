#!/bin/sh
# ---------------------------------------------------------------------------
# Water Tracker service. Runs entirely on the Kindle.
#   going to sleep -> capture the panel, write it back over Amazon's screensaver
#   waking up      -> open the panel (unless a book is being read)
# ---------------------------------------------------------------------------
FLAG=/mnt/us/DISABLE_WATERTRACKER
D=/mnt/us/watertracker
LOG=$D/watertracker.log
PIDF=/tmp/watertracker.pids

log() { echo "$(date '+%m-%d %H:%M:%S') $*" >> "$LOG"; }
[ -f "$LOG" ] && [ "$(wc -c < "$LOG")" -gt 60000 ] && rm -f "$LOG"

# single-copy lock
if [ -f "$PIDF" ]; then
  for p in $(cat "$PIDF" 2>/dev/null); do
    [ -d "/proc/$p" ] && { log "already running (pid $p), exiting"; exit 0; }
  done
fi
echo $$ > "$PIDF"
trap 'rm -f "$PIDF"' EXIT INT TERM
log "=== service started ==="

watch_sleep() {
  while true; do
    lipc-wait-event -s 0 com.lab126.powerd goingToScreenSaver >/dev/null 2>&1
    [ -f "$FLAG" ] && { sleep 5; continue; }
    log "going to sleep"
    sh "$D/capture.sh"         # take a fresh image if the panel is on screen
    sleep 2                    # let Amazon draw its own screensaver
    sh "$D/show.sh"            # write the panel over it
  done
}

watch_wake() {
  while true; do
    lipc-wait-event -s 0 com.lab126.powerd outOfScreenSaver >/dev/null 2>&1
    [ -f "$FLAG" ] && { sleep 5; continue; }
    sleep 2
    ACTIVE=$(lipc-get-prop com.lab126.appmgrd activeView 2>/dev/null)
    log "woke up | active: $ACTIVE"
    case "$ACTIVE" in
      *reader*|*Reader*|*booklet.reader*) log "  reading a book, left alone" ;;
      *) sh "$D/open-panel.sh" ;;
    esac
  done
}

watch_sleep & echo $! >> "$PIDF"
watch_wake &  echo $! >> "$PIDF"
wait

#!/bin/sh
# Stops the service COMPLETELY.
# The upstart job has 'respawn': after a plain kill, upstart starts it again
# at once. So upstart has to be told to stop first.
stop watertracker 2>/dev/null
sleep 1
PIDF=/tmp/watertracker.pids
[ -f "$PIDF" ] && for p in $(cat "$PIDF" 2>/dev/null); do kill "$p" 2>/dev/null; done
# leftovers started by hand
for p in $(ps | grep '[w]atertracker/service.sh' | awk '{print $1}'); do kill "$p" 2>/dev/null; done
sleep 1
for p in $(ps | grep '[w]atertracker/service.sh' | awk '{print $1}'); do kill -9 "$p" 2>/dev/null; done
rm -f "$PIDF"

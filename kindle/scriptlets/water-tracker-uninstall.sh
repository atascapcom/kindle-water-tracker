#!/bin/sh
# Name: Water Tracker - Uninstall
# Author: Askin Atas
# Removes every trace of the water tracker, including this file.
# Does NOT touch books, notes or the jailbreak.
echo "Removing Water Tracker..."

# 1) Stop the service (upstart first, because of 'respawn')
sh /mnt/us/watertracker/stop.sh 2>/dev/null
for p in $(ps | grep -E '[l]ipc-wait-event .*powerd.*(goingTo|outOf)ScreenSaver' | awk '{print $1}'); do
  kill "$p" 2>/dev/null
done

# 2) Boot entry: not visible over USB, the device has to delete it itself
rm -f /etc/upstart/watertracker.conf

# 3) Files
rm -rf /mnt/us/watertracker
rm -f /mnt/us/DISABLE_WATERTRACKER /tmp/watertracker.*

# 4) Check: if something is left, keep this file so it can be tapped again
if [ -e /etc/upstart/watertracker.conf ] || [ -d /mnt/us/watertracker ] \
   || ps | grep -q '[w]atertracker/service.sh'; then
  echo "NOT COMPLETE. Restart the Kindle and tap again."
  sleep 4
  exit 1
fi
echo "REMOVED. Your books and notes are untouched."
sleep 4
rm -f /mnt/us/documents/water-tracker-*.sh

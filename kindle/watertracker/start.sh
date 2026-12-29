#!/bin/sh
# Starts the service as a SINGLE copy: stop everything first, then let upstart
# start it.
sh /mnt/us/watertracker/stop.sh
rm -f /mnt/us/DISABLE_WATERTRACKER
if [ -f /etc/upstart/watertracker.conf ]; then
  start watertracker 2>/dev/null && exit 0
fi
# no upstart: start by hand
( /bin/sh /mnt/us/watertracker/service.sh >/dev/null 2>&1 & )

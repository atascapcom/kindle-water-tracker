# Kindle Water Tracker

**Turn an old Kindle into a family water tracker that lives on the sleep screen.**

<img src="docs/panel.png" width="380" alt="Four figures on a Kindle screen, each filling up with water as that person drinks">

An idle Kindle normally shows Amazon's screensaver. With this project it shows
who in the family has drunk how much water today. Finish a bottle, press the
power button, tap your figure, and it fills up. Counters reset every night, and
you can still read books on the Kindle.

Everything runs **on the Kindle itself**: no server, no computer, no Wi-Fi, no
cloud account and no dependencies.

| | |
|---|---|
| **What it is** | An interactive water intake tracker and custom sleep screen for a jailbroken Kindle |
| **Tested on** | Kindle Oasis 3, firmware 5.18.2, jailbroken with Nosebleed |
| **Needs** | A jailbreak with tappable `.sh` scriptlets, and `fbink` |
| **People** | Up to 4, each with their own bottle size and daily goal |
| **Made of** | One HTML file, a few shell scripts, an upstart job |
| **License** | MIT |

## Before you start

- **You need a jailbroken Kindle.** Jailbreaking is at your own risk: it may
  affect your warranty and can go wrong. Only do it on a device you own. This
  repository does not contain a jailbreak; see
  [kindlemodding.org](https://kindlemodding.org/).
- **Other models need changes.** The screen size is hard-coded, see
  [Other Kindle models](#other-kindle-models).
- The scripts run as **root**. Read them first; they are short.
- The water amounts are examples, not health advice.
- This is a personal project. The original Turkish version ran for months on the
  author's Kindle. In this English version the files were renamed and the text
  translated; it was tested in a simulated environment, not yet on a device.

## Install

1. Edit [`config.js`](config.js): names, bottle sizes, daily goals and the words
   on the panel.
2. Build the panel (needs [Node.js](https://nodejs.org/)):
   ```bash
   node build.js
   ```
3. Connect the Kindle by USB and copy:
   - the folder `kindle/watertracker` to the root of the Kindle drive
   - the files in `kindle/scriptlets` to the Kindle's `documents` folder
4. Unplug it and tap **Water Tracker - Install / Update** in the library. This
   installs the service and opens the panel.

## Use

| Action | Result |
|---|---|
| Kindle goes to sleep | The panel stays on screen instead of the screensaver |
| Press the power button | The live panel opens (not while you are reading a book) |
| Tap a figure | Adds one bottle |
| Tap **−** | Takes one back |

| Library item | What it does |
|---|---|
| **Water Tracker - Open** | Opens the panel |
| **Water Tracker - On / Off** | Turns everything off or on |
| **Water Tracker - Install / Update** | Run after installing or changing files |
| **Water Tracker - Uninstall** | Removes everything, including itself |

## How it works

1. **The panel** is one HTML file opened in the Kindle's own browser. Counters
   are kept in `localStorage`, and the page resets itself when the date changes.
2. **The sleep screen** is not rendered separately. When the Kindle goes to
   sleep with the panel open, a script copies the raw framebuffer (`/dev/fb0`),
   waits 2 seconds for Amazon's screensaver, then writes the copy back over it
   and triggers an e-ink refresh with `fbink -s`.
3. **The service** listens for two power events, `goingToScreenSaver` and
   `outOfScreenSaver`, with `lipc-wait-event`. It starts at boot through upstart.

| File | Job |
|---|---|
| [`config.js`](config.js) | People, goals and words |
| [`build.js`](build.js) | Builds `panel.html` |
| [`kindle/watertracker/service.sh`](kindle/watertracker/service.sh) | Reacts to sleep and wake |
| [`kindle/watertracker/capture.sh`](kindle/watertracker/capture.sh) | Copies the screen from `/dev/fb0` |
| [`kindle/watertracker/show.sh`](kindle/watertracker/show.sh) | Writes the copy back and refreshes e-ink |
| [`kindle/watertracker/open-panel.sh`](kindle/watertracker/open-panel.sh) | Opens a local page in the Kindle browser |

## Questions and answers

These were found by testing on a Kindle Oasis 3 with firmware 5.18.2. They may
save you time if you are building something else for a Kindle.

### How do I show my own image on the Kindle sleep screen?

Wait for the `goingToScreenSaver` event, let Amazon draw its screensaver (about
2 seconds), write your image to `/dev/fb0`, then run `fbink -s`. Writing alone
is not enough: e-ink does not refresh by itself. See
[`show.sh`](kindle/watertracker/show.sh).

### How do I open a specific URL in the Kindle browser from a script?

`lipc-set-prop com.lab126.appmgrd start "app://com.lab126.browser?url=..."`
opens the browser but **ignores the URL**. What worked was the browser's
DevTools port: start the browser, then request
`http://127.0.0.1:PORT/json/new?URL`. See
[`open-panel.sh`](kindle/watertracker/open-panel.sh).

### Where is the DevTools port of the Kindle browser?

In `/mnt/us/system/browser/kindle_browser/DevToolsActivePort`. The port changes,
and after an unclean exit the file keeps a stale one, so check that the port
answers before using it. The browser is Chrome 75.

### Can a Kindle web page save data without a server?

Yes. `localStorage` works on `file://` pages and is persistent.

### How do I run a script when the Kindle boots?

Put an upstart job in `/etc/upstart`; scriptlets run as root and can write
there. If the job has `respawn`, stop it with `stop NAME` before killing the
process, or you end up with several copies. See
[`watertracker.conf`](kindle/watertracker/watertracker.conf).

### Can I still read books?

Yes. If a book is open when the Kindle wakes up, the panel stays out of the way.

### Can I use it for something other than water?

Yes. Each figure is a counter with a daily goal, so it can count pages, walks or
chores. Change the words in `config.js`; the shapes are in `figures.js`, and the
"L" unit is in `build.js`.

## Other Kindle models

`capture.sh` and `show.sh` assume a 1264×1680, 8-bit screen with 1280 bytes per
row (1280 × 1680 = 2,150,400 bytes). Change those numbers in both files for your
device. This has not been tried on any other model. If you get it working, please
open an issue and say which one.

## Troubleshooting

- Look at `watertracker/watertracker.log` on the Kindle. Every sleep and wake is
  logged there.
- If a large `kindle_browser_*.core` file appears in the root of the Kindle, it
  is a browser crash dump and can be deleted.

## Who made this

Idea and design by [Aşkın Ataş](https://github.com/atascapcom), for family use at
home. The code was written together with an AI assistant (Claude).

[MIT License](LICENSE): use it, change it, share it.
A short summary in Turkish is in [README.tr.md](README.tr.md).

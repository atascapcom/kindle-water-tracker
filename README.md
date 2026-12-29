# Kindle Water Tracker

**A family water tracker that lives on a Kindle's sleep screen.**
[Türkçe açıklama → README.tr.md](README.tr.md)

<img src="docs/pano.png" width="380" alt="The panel: four figures that fill up with water as each person drinks">

An unused Kindle normally shows Amazon's screensaver. This one shows who in the
family has drunk how much water today. Finish a bottle, press the power button,
tap your figure, and it fills up. Counters reset every night. You can still read
books on it.

Everything runs **on the Kindle itself**: no server, no computer, no Wi-Fi, no
dependencies.

> This is a personal project, built for one family and one device. The on-screen
> text is in Turkish.

## Before you start

- **You need a jailbroken Kindle.** Jailbreaking is at your own risk: it may
  affect your warranty and can go wrong. Only do it on a device you own. This
  repository does not contain a jailbreak; see
  [kindlemodding.org](https://kindlemodding.org/).
- **Tested on one device only:** Kindle Oasis 3, firmware 5.18.2, jailbroken with
  Nosebleed. Scriptlets (`.sh` files you tap in the library) must work, and
  `fbink` must be installed. Both came with that jailbreak.
- **Other models need changes.** The screen size is hard-coded, see
  [Other models](#other-models).
- The scripts run as **root**. Read them first; they are short.
- The water amounts are examples, not health advice.

## Install

1. Edit [`config.js`](config.js): names, bottle sizes, daily goals (up to 4 people).
2. Build the panel (needs [Node.js](https://nodejs.org/)):
   ```bash
   node yerel-pano.js
   ```
3. Connect the Kindle by USB and copy:
   - the folder `kindle/supanosu` → the root of the Kindle drive
   - the files in `kindle/scriptlets` → the Kindle's `documents` folder
4. Unplug it and tap **Su Panosu - YENILE** in the library. This installs the
   service and opens the panel.

## Use

| Action | Result |
|---|---|
| Kindle goes to sleep | The panel stays on screen instead of the screensaver |
| Press the power button | The live panel opens (not while you are reading a book) |
| Tap a figure | Adds one bottle |
| Tap **−** | Takes one back |

| Library item | What it does |
|---|---|
| **SU ICTIM** | Opens the panel |
| **Su Panosu ACIK-KAPALI** | Turns everything off / on |
| **Su Panosu - YENILE** | Run after installing or changing files |
| **Su Panosu - TAMAMEN KALDIR** | Removes everything, including itself |

## How it works

- **The panel** is one HTML file. Counters are kept in the browser's
  `localStorage`, and the page resets itself when the date changes.
- **The sleep screen** is not rendered separately. While the panel is open, the
  script copies the raw framebuffer (`/dev/fb0`). When the Kindle goes to sleep
  it waits 2 seconds for Amazon's screensaver, then writes the copy back over it.
- **The service** listens for two events, `goingToScreenSaver` and
  `outOfScreenSaver`, and starts at boot through upstart.

### Things measured on the device

Useful if you are building something similar (Oasis 3, firmware 5.18.2):

- Scriptlets run as root, and `/etc/upstart` is writable.
- The browser is Chrome 75, with DevTools listening on `127.0.0.1`.
- `lipc-set-prop com.lab126.appmgrd start "app://...?url=..."` **ignores the URL**.
  What worked was DevTools: `/json/new?URL`.
- The DevTools port **changes**. Read it from `DevToolsActivePort`, then check
  that it answers: after an unclean exit the file keeps a stale port.
- `/dev/fb0` is readable **and writable**, but e-ink does not refresh by itself.
  Trigger it with `fbink -s`.
- `localStorage` works on `file://` pages and is persistent.
- With upstart's `respawn`, killing the process is not enough. Run
  `stop supanosu` first or you end up with several copies.

### Other models

`yakala.sh` and `goster.sh` assume a 1264×1680, 8-bit screen with 1280 bytes per
row (1280 × 1680 = 2,150,400 bytes). Change those numbers in both files for your
device. This has not been tried on any other model.

## Troubleshooting

- Look at `supanosu/ekran.log` on the Kindle. Every sleep and wake is logged there.
- If a large `kindle_browser_*.core` file appears in the root of the Kindle, it
  is a browser crash dump and can be deleted.

## Who made this

Idea and design by **Aşkın Ataş**, for family use at home. The code was written
together with an AI assistant (Claude).

[MIT License](LICENSE): use it, change it, share it.

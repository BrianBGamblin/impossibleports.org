---
title: "NesterDC"
description: "NES emulator with VMU saves, save states and four-player support."
updated: 2002-12-02
emulates: ["NES", "Famicom Disk System"]
target: "dreamcast"
authors:
  - ken-friece
  - takayama-fumihiko
  - id: darren-ranalli
    role: "Original Nester"
  - id: scherzo
    role: "NesterDC Special Edition"
alsoOn: [naomi2]
stage: released
status: "7.1 (2002); Special Edition (2005)"
basedOn: "Nester by Darren Ranalli"
bios: optional
source: "https://github.com/pqrs-org/NesterDC"
website: "https://nesterdc.pqrs.org/"
image: /images/emulators/nesterdc-dreamcast.jpg
imageCredit:
  name: "dreamcast.wiki"
  url: "https://dreamcast.wiki/NesterDC"
---

NesterDC began as Ken Friece's port of Nester and was taken over by Takayama Fumihiko in late 2001. Version 7.1 has optimised CPU and PPU emulation, compressed VMU saves and save states, Game Genie codes and up to four players. Disk System games need a user-supplied disksys.rom; cartridge games need no BIOS.

The NesterDC 7.1 readme states "almost fullspeed emulation".

0skarzer0 [rebuilt the Special Edition](https://github.com/0skarzer0/dc2naomi) for NAOMI, and it runs on a NAOMI 2 arcade board.

---
title: "NEO4ALL"
description: "Open-source Neo Geo CD emulator with CPU cores written for the Dreamcast."
updated: 2011-10-23
emulates: ["Neo Geo CD"]
target: "dreamcast"
authors: ["Chui", "Fox68k"]
stage: released
status: "RC4, final release"
technique: "FAME 68000 and FAZE Z80 cores by Fox68k, custom PowerVR2 renderer with tile caching"
basedOn: "NeoCD/SDL, with code from GnGeo"
bios: required
source: "https://github.com/0skarzer0/NEO4ALL"
website: "https://dreamcast.wiki/NEO4All"
youtube:
  - url: https://www.youtube.com/watch?v=usL_WuzJhH0
    title: "NEO4ALL RC-4 NEOGEO Emulator under Dreamcast"
    channel: "Chuisland"
image: /images/emulators/neo4all-dreamcast.jpg
imageCredit:
  name: "Chui's DC projects"
  url: "https://github.com/0skarzer0/Chui-s-Dreamcast-Projects."
---

NEO4ALL combines the FAME 68000 and FAZE Z80 cores with a PowerVR2 renderer that caches tiles. RC4 fixed Yamaha sound timing and added loading of disc images from an SD card, without CD audio in that mode. It needs a Neo Geo CD BIOS supplied by the user.

The author's page describes it as close to full speed with frameskip 0 and sound effects; its compatibility list notes slowdown in several games.

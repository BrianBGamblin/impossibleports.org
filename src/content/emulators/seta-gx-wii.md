---
title: "Seta GX"
description: "A Saturn emulator for the Wii with its own SH-2 recompiler and GX rendering."
updated: 2026-10-09
emulates: ["Saturn"]
target: "wii"
authors:
  - fadedled
  - yabause-team
  - id: devmiyax
    role: "Yaba Sanshiro code"
stage: released
status: "v0.4.1, experimental, active"
technique: "dynarec (SH-2 to PowerPC), hardware-accelerated GX rendering"
basedOn: "Yabause (Wii port), with parts of Yaba Sanshiro"
bios: required
source: "https://github.com/fadedled/seta-gx"
website: "https://wiibrew.org/wiki/Seta_GX"
youtube:
  - url: https://www.youtube.com/watch?v=7_QahJMLzJk
    title: "Seta GX - v0.4 release (warning: flashing lights)"
    channel: "Evoca"
  - url: https://www.youtube.com/watch?v=4qxMiuDJJFw
    title: "Seta GX - dynarec preview"
    channel: "Evoca"
  - url: https://www.youtube.com/watch?v=msrotB-fiGU
    title: "23 Sega Saturn games with Seta-gx in Wii thanks Seta-gx v 0.3.2 !"
    channel: "Jilou C."
image: /images/emulators/seta-gx-wii.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/Seta_GX_Wii"
---

It translates the Saturn's SH-2 code to PowerPC and draws with the Wii's graphics hardware instead of in software. Games load from SD or USB as BIN/CUE or CHD, and you must supply a Saturn BIOS. The author calls it experimental, and transparency effects are still missing from the new renderer.

The author says that with v0.4 'a ton of games run close to 60fps'. A GBAtemp user with an American Wii reported Battle Garegga at 50-60 fps most of the time and Radiant Silvergun running very well, but heavy glitches in Gunbird's menus and a slow Sonic Jam overworld.

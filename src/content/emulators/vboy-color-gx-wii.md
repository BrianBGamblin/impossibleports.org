---
title: "VBoy Color GX"
description: "A Virtual Boy emulator for the Wii that adds colour to every game."
updated: 2026-12-12
emulates: ["Virtual Boy"]
target: "wii"
authors:
  - id: cmyksoda
    role: "Wii port"
  - id: yuk27
    role: "Original VBoy Color"
  - id: ryphecha
    role: "Beetle VB core"
  - id: mednafen-team
    role: "Beetle VB core"
stage: released
status: "v2.1.0, active"
technique: "dynarec (V810 to PowerPC)"
basedOn: "VBoy Color, the Beetle VB core and the FCE Ultra GX front-end"
bios: none
source: "https://github.com/cmyksoda/vbcgx"
website: "https://wiibrew.org/wiki/VBoy_Color_GX"
youtube:
  - url: https://www.youtube.com/watch?v=wL7yqO8R0t0
    title: "VBoy Color GX Forwarder Channel Showcase"
    channel: "cmyksoda"
  - url: https://www.youtube.com/watch?v=faV4-l-DHpo
    title: "VBoy Color GX - Play Virtual Boy Games in Color on Your Wii"
    channel: "The Wii House"
image: /images/emulators/vboy-color-gx-wii.jpg
imageCredit:
  name: "cmyksoda"
  url: "https://github.com/cmyksoda/vbcgx"
---

It runs the Virtual Boy's V810 processor through a recompiler for the Wii's PowerPC and colours games with per-game packs, automatic colours or custom palettes. It outputs 240p, 480i or 480p, and has save states and cover art. You need the Homebrew Channel and your own game files.

The author's benchmark, timed on a Wii, lists all 26 games at full speed, 21 of them with room to spare.

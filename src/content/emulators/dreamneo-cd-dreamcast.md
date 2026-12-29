---
title: "DreamNeo CD"
description: "Neo Geo CD emulator with per-game fixes and optimisations for the Dreamcast."
updated: 2026-10-21
emulates: ["Neo Geo CD"]
target: "dreamcast"
authors:
  - ian-micheal
  - id: foster
    role: "Original NeoCD/SDL"
stage: released
status: "4.0, in active development"
technique: "68000 and Z80 CPU emulation (C68K and CZ80 cores in the 1.0 source), PowerVR rendering, per-game fixes; sound-effect offload to the AICA in 4.0 alpha"
basedOn: "NeoCD/SDL by Foster"
bios: required
source: "https://github.com/ianmicheal/DREAMNEO-CD-1.0"
youtube:
  - url: https://www.youtube.com/watch?v=40OYNf2ErGY
    title: "🚀 DREAMNEO CD 4.0 ALPHA – SUPER SIDEKICKS 2 FINALLY FIXED!"
    channel: "Ian Micheal"
  - url: https://www.youtube.com/watch?v=zRA_wX9tOA0
    title: "😲DREAMCAST 🎮 DNCD 3.0 | TOP HUNTER | 🌸✨ FULL 60 FPS ON HARDWARE TOPHUNTER"
    channel: "Ian Micheal"
  - url: https://www.youtube.com/watch?v=H3_0t7dvz1I
    title: "Dreamneo V1 0SE metal slug1 smooth scrolling build"
    channel: "Ian Micheal"
image: /images/emulators/dreamneo-cd-dreamcast.jpg
imageCredit:
  name: "Ian Micheal"
  url: "https://www.youtube.com/watch?v=40OYNf2ErGY"
---

DreamNeo CD descends from Ian Micheal's 2004 Dreamcast port of NeoCD/SDL and draws Neo Geo CD graphics through the PowerVR. The 4.0 version loads compatible original Neo Geo CDs and adds game-specific fixes, including raster effects. The public 1.0 source needs a Neo Geo CD BIOS supplied by the user.

Ian Micheal states Super Sidekicks 2 went from 46 to 60 fps on a real Dreamcast in the 4.0 alpha (November 2026), and that games with raster effects run at 50 to 59 fps. The Dreamcast Junkyard reported in July 2024 that the author had Metal Slug running at a constant 60 fps with no frameskip.

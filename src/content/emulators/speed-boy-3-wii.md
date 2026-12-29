---
title: "Speed Boy 3"
description: "A NAOMI 2 emulator for the Wii that runs one game, Initial D Arcade Stage 3."
updated: 2026-11-17
emulates: ["Arcade"]
target: "wii"
authors: ["BenoitAdam (Xale00)", "distilledorion-sketch (PC recompilation it was forked from)"]
stage: released
status: "Beta 1.00"
technique: "dynarec (SH-4 to PowerPC), per-game emulation, GX rendering"
basedOn: "nullDC4Wii, plus the Initial D Arcade Stage 3 PC recompilation project; Flycast and MAME used as hardware references"
bios: required
source: "https://github.com/BenoitAdam/InitialD3-wii"
youtube:
  - url: https://www.youtube.com/watch?v=n1Y05YKcPQU
    title: "Initial D Arcade Stage 3 for Wii ! Sega NAOMI 2 Emulator !"
    channel: "Xale00"
image: /images/emulators/speed-boy-3-wii.jpg
imageCredit:
  name: "Xale00"
  url: "https://www.youtube.com/watch?v=n1Y05YKcPQU"
---

It adds the NAOMI 2's disc board, JVS controls and ELAN 3D chip to the nullDC4Wii core. The arcade board has more memory than a Wii, so data is loaded only as needed. It also adds a two-player split-screen mode. You must supply the game's disc image, its security PIC dump and a NAOMI BIOS set.

The author's readme says menus run at full speed and races at around 50/60 fps with every frame drawn. An open issue by the author puts the external view in night races at about 90% speed.

---
title: "Snes9xTYL / Snes9xTYL Mod"
description: "A Super Nintendo emulator for PSP that draws most SNES graphics with the PSP's graphics hardware."
updated: 2018-04-05
emulates: ["Super Nintendo"]
target: "psp"
authors: ["YoyoFR", "Laxer3a", "esmjanus"]
stage: released
status: "Released, last build 2018"
technique: "Hardware-accelerated rendering on the PSP GU, Media Engine sound, per-game speed hacks"
basedOn: "Snes9x 1.39"
bios: none
source: "https://github.com/esmjanus/snes9xTYL"
website: "http://yoyofr92.free.fr/psp/snespsp.html"
image: /images/emulators/snes9xtyl-snes9xtyl-mod-psp.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/Snes9xTYL_Mod_PSP"
---

The hardware renderer handles most SNES effects apart from Mode 7 and offset-per-tile mode, which are drawn in software. One build runs sound emulation on the Media Engine, the PSP's second CPU. The later Mod by esmjanus added fixes, speed hacks and netplay support.

The authors list SA-1 and SuperFX games as slow. No frame-rate measurements were found.

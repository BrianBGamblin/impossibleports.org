---
title: "PicoDrive"
description: "A Sega Mega Drive emulator for PSP that also covers Sega CD, 32X and Master System."
updated: 2025-05-31
emulates: ["Mega Drive / Genesis", "Sega CD", "32X", "Master System"]
target: "psp"
authors: ["fdave", "notaz", "robson.santana", "irixxxx (kub)"]
stage: released
status: "Released, maintained (v2.05)"
technique: "Assembly-optimised cores, with dynamic recompilation for the SVP chip"
basedOn: "PicoDrive by fdave"
bios: optional
source: "https://github.com/irixxxx/picodrive"
website: "https://notaz.gp2x.de/pico.php"
image: /images/emulators/picodrive-psp.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/PicoDrive_PSP"
---

notaz brought PicoDrive to the PSP, robson.santana continued the PSP version from 2016 with a recompiler for the SVP chip used by Virtua Racing, and irixxxx's fork now publishes PSP packages with its releases. Sega CD games need a BIOS supplied by the user.

No frame rates measured on a PSP were found. In the release thread robson.santana said this version ran Mega Drive games at the same speed as notaz's 1.51b, and recommended 1.51b for Sega CD games because it was faster.

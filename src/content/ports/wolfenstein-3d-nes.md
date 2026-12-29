---
title: "Wolfenstein 3D"
description: "A raycasting port of the shareware E1M1 for the NES on the MMC5 mapper."
updated: 2026-07-23
game: "Wolfenstein 3D (id Software, 1992)"
platform: "PC"
target: "nes"
authors: ["Ronald Stoner (rstoner)"]
stage: released
status: "Tech demo (shareware E1M1)"
basedOn: "New 6502 raycaster; data converted from the Wolfenstein 3D shareware (WL1) files"
ownFiles: false
source: "https://github.com/ronaldstoner/wolf3d-nes"
image: /images/ports/wolfenstein-3d-nes.jpg
imageCredit:
  name: "Ronald Stoner"
  url: "https://github.com/ronaldstoner/wolf3d-nes"
---

A new 6502 raycaster on the MMC5 mapper draws walls as compiled slices in 8 KB of CHR-RAM. It covers shareware E1M1 with guards, secrets, DPCM voice samples and MMC5 expansion audio. The build converts the user's shareware WL1 files, and a prebuilt demo ROM is in the repo.

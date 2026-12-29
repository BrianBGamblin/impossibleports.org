---
title: "Diablo (PlayStation version)"
description: "The PS1 version of Diablo running natively on the N64, drawn at 60fps over the original 20Hz game logic."
updated: 2026-12-27
game: "Diablo (Blizzard North / Climax, PlayStation 1998)"
platform: "PlayStation"
target: "n64"
authors: ["Sunshinin11"]
stage: released
status: "v1.0.0"
basedOn: "diabpsx/psx_decomp PS1 decompilation, built with libdragon"
ownFiles: true
source: "https://github.com/Sunshinin11/Diablo-64"
image: /images/ports/diablo-playstation-version-n64.jpg
imageCredit:
  name: "Sunshinin11"
  url: "https://github.com/Sunshinin11/Diablo-64"
---

Built on the diabpsx PS1 decompilation with libdragon. The game's C code runs on the N64 CPU, the RDP draws the graphics and the RSP handles sound. Saves go to cartridge SRAM and rumble is supported. Needs the Expansion Pak and a ROM built from your own Japanese disc (SLPS-01416).

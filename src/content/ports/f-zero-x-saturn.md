---
title: "F-Zero X"
description: "F-Zero X running natively on the Saturn, ported from the N64 decompilation."
updated: 2026-12-22
game: "F-Zero X (Nintendo, 1998)"
platform: "Nintendo 64"
target: saturn
authors: ["lamb2k"]
stage: "upcoming"
status: "Work in progress. The demo build runs the menus and a full three-lap Mute City 1 Grand Prix with rivals, music and sound. It has run in the Ymir emulator only, below the 60 fps target. No playable release yet."
basedOn: "G-Diffuser (Zorkats), a PC port built on the inspectredc/fzerox decompilation; SH2ZAM; Yaul"
ownFiles: true
source: "https://github.com/lamb2k/fzero-x-saturn"
website: "https://github.com/lamb2k/fzero-x-saturn/releases/tag/demo-3-metal-sonic"
image: /images/ports/f-zero-x-saturn.jpg
imageCredit:
  name: "lamb2k (Ymir emulator capture)"
  url: "https://github.com/lamb2k/fzero-x-saturn"
---

The game logic comes from G-Diffuser, the PC source port of the F-Zero X N64 decompilation. Track and machines are drawn with VDP1, backgrounds with VDP2, and the maths uses SH2ZAM fixed point. It will need the 4 MB RAM cartridge and your own US ROM.

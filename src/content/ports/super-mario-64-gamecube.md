---
title: "Super Mario 64"
description: "Mario 64 built from the decompilation into a native GameCube executable."
updated: 2026-06-05
game: "Super Mario 64"
platform: "Nintendo 64"
target: "gamecube"
authors: ["mkst (Mark Street)", "PalindromicBreadLoaf"]
stage: released
status: "Source only, WIP"
basedOn: "n64decomp SM64 decompilation (sm64-port)"
ownFiles: true
source: "https://github.com/mkst/sm64-port/tree/wii"
image: /images/ports/super-mario-64-gamecube.jpg
imageCredit:
  name: "PalindromicBreadLoaf"
  url: "https://github.com/mkst/sm64-port/issues/116"
---

The SM64 decompilation (sm64-port) has a GX renderer, and a build target produces a GameCube (or Wii) boot.dol. A June 2026 patch set fixed the depth buffer, textures, transparency and audio. You build it yourself with assets extracted from your own ROM.

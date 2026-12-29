---
title: "PocketNES"
description: "NES emulator for the Game Boy Advance and the basis for several later GBA emulators."
updated: 2020-01-04
emulates: ["NES"]
target: "gba"
authors: ["Loopy", "Fredrik Ahlström (FluBBa)", "Dan Weiss (Dwedit)"]
stage: released
status: "stable; a separate fork is active"
technique: "ARM assembly interpreter with speed hacks; graphics mapped onto GBA tile hardware"
bios: none
source: "https://github.com/Dwedit/PocketNES"
website: "https://www.dwedit.org/gba/pocketnes.php"
image: /images/emulators/pocketnes-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/PocketNES_GBA"
---

PocketNES maps NES graphics onto the GBA's tile and sprite hardware and scales or scrolls the taller NES picture to fit the screen. It offers savestates, link cable multiplayer and per-game speed hacks, and a builder tool packs your own game dumps into one file for a flash cart. A fork by GamingFanboy365 has been adding cartridge mappers and accuracy fixes during 2026.

Dwedit's site says it aims for good accuracy at very high performance. No measured figures found.

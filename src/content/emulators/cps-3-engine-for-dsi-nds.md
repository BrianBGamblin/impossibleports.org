---
title: "CPS-3 Engine for DSi"
description: "Runs the arcade version of Street Fighter III: 3rd Strike on a Nintendo DSi."
updated: 2026-12-25
emulates: ["Arcade"]
target: "nds"
authors: ["Yagami-Murakami"]
stage: released
status: "V0.7, source only"
technique: "Static recompilation (SH-2 to ARMv5) of the most used code, with an interpreter for the rest; graphics drawn as textured quads by the DS 3D hardware"
bios: required
source: "https://github.com/Yagami-Murakami/cps3-dsi"
image: /images/emulators/cps-3-engine-for-dsi-nds.jpg
imageCredit:
  name: "Yagami-Murakami"
  url: "https://github.com/Yagami-Murakami/cps3-dsi"
---

PC tools translate the most used parts of the game's SH-2 code to ARM code and convert its graphics and sound; an interpreter on the DSi handles the remaining code. Users build it themselves from their own copy of the game and the CPS-3 BIOS. Street Fighter III: 3rd Strike is the only game reported as playable, and others are untested.

The author reports 57 to 59.8 FPS in fights on a real DSi XL with V0.6.5, against 59.59 Hz on the arcade board. The published V0.7 has no logged frame rate yet, and loading screens and some transitions drop frames.

---
title: "SNESAdvance"
description: "Super Nintendo emulator for the Game Boy Advance, written almost entirely in ARM assembly."
updated: 2005-01-20
emulates: ["Super Nintendo"]
target: "gba"
authors: ["Loopy", "Fredrik Ahlström (FluBBa)"]
stage: released
status: "v0.1F, discontinued"
technique: "ARM assembly interpreter with per-game speed hacks; graphics mapped onto GBA tile hardware"
bios: none
source: "https://web.archive.org/web/20061230080149/http://www.snesadvance.org:80/"
website: "https://www.gamebrew.org/wiki/SNESAdvance_GBA"
image: /images/emulators/snesadvance-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/SNESAdvance_GBA"
---

SNESAdvance uses the GBA's own background and sprite hardware, which is similar to that of the SNES, to draw the picture. The SNES sound chip and several graphics modes are not emulated, and many games depend on speed hacks and fixes from a separate patch file called the SuperDAT. A PC builder combines the emulator with your own game dumps into one file for a flash cart.

The project's own FAQ says the GBA is not powerful enough to run all SNES games at full speed, and that some run slowly or not at all. No measured figures found.

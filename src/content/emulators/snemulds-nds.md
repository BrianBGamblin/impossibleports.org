---
title: "SNEmulDS"
description: "A Super Nintendo emulator that draws with the DS's own 2D hardware."
updated: 2026-12-22
emulates: ["Super Nintendo"]
target: "nds"
authors: ["archeide", "Coto"]
stage: released
status: "Released, active"
technique: "Interpreter with an assembly 65816 core; SNES layers mapped to the DS 2D hardware; SuperFX core is a C interpreter"
basedOn: "SNEmul (DOS), the SnezziDS CPU core by bubble2k and PocketSPC by gladius"
bios: none
source: "https://github.com/cotodevel/snemulds"
website: "https://www.gamebrew.org/wiki/SnemulDS_Revival"
youtube:
  - url: https://www.youtube.com/watch?v=4DqjfvA1aAs
    title: "How to Play SNES Games on Your NDS/DSi/3DS/2DS!"
    channel: "Pea"
image: /images/emulators/snemulds-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/SNEmulDS"
---

SNEmulDS runs the SNES CPU on the ARM9 and maps SNES backgrounds and sprites onto the DS 2D hardware. Coto continued archeide's 2007 emulator with a DSi mode and CX4 support, plus separate DSP-1 and S-DD1 builds, and initial SuperFX support for DSi mode was added in December 2026. It needs a flashcart or a DSi able to run homebrew, and users supply their own game files.

The README says the Mega Man X games are fully beatable on DS and DSi, and that the DSP-1 build is a bit slower with some sprite issues. The December 2026 SuperFX pull request calls that core slow: Yoshi's Island levels playable with a very slow intro, Star Fox partially playable. The SuperFX timings in the commits were measured in the melonDS emulator, not on hardware.

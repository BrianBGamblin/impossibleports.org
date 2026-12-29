---
title: "OpenDSi"
description: "A Game Boy Advance emulator for the DSi that translates game code as it runs."
updated: 2026-12-27
emulates: ["Game Boy Advance"]
target: "nds"
authors: ["HorrorPills"]
stage: released
status: "Beta, 0.5.7"
technique: "Dynarec (ARM7TDMI to ARM9) with an interpreter; GBA BIOS functions are high-level emulated"
basedOn: "Own GBA core; SD card, file system and Wi-Fi drivers from BlocksDS"
bios: none
source: "https://github.com/HorrorPills/OpenDSi"
website: "https://horrorpills.github.io/OpenDSi/"
image: /images/emulators/opendsi-nds.jpg
imageCredit:
  name: "HorrorPills"
  url: "https://github.com/HorrorPills/OpenDSi"
---

OpenDSi's GBA engine translates game code into native DSi code and runs it at the DSi's 133 MHz, with an interpreter for the rest. It has its own versions of the GBA BIOS functions, so no BIOS file is needed. It requires a DSi with Unlaunch and an SD card, and the same program also loads DS games.

The author's compatibility list covers 400 GBA games: 365 ran at full speed in all tested scenes, 34 had slow scenes and 1 did not start. Only one to four scenes per game were tested. A user has reported slowdown and crackling sound in The Minish Cap.

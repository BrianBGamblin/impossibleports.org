---
title: "GBARunner2"
description: "Runs Game Boy Advance games from the SD card on a DS or DSi."
updated: 2020-08-12
emulates: ["Game Boy Advance"]
plays: [balatro-gba]
target: "nds"
authors: [gericom]
stage: released
status: "Released; successor GBARunner3 available as source and nightly builds"
technique: "Hypervisor: GBA code runs on the DS processor while other hardware is virtualised"
basedOn: "Includes Normmatt's open-source GBA BIOS"
bios: optional
source: "https://github.com/Gericom/GBARunner2"
website: "https://www.gamebrew.org/wiki/GBARunner2_DS"
image: /images/emulators/gbarunner2-nds.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/GBARunner2_DS"
---

GBARunner2 is a hypervisor that runs GBA games on the DS, DSi and 3DS in DS mode, without a GBA cartridge. An open-source replacement BIOS is built in, and an original BIOS is optional for better compatibility. Gericom later started a successor, GBARunner3, which has no tagged releases.

---
title: "SMSAdvance / S8GBA"
description: "Sega 8-bit console emulators for the Game Boy Advance, updated in 2026 as S8GBA."
updated: 2026-12-09
emulates: ["Master System", "Game Gear", "SG-1000", "SC-3000", "ColecoVision"]
target: "gba"
authors: ["Fredrik Ahlström (FluBBa)"]
stage: released
status: "S8GBA v1.1.9, active"
technique: "ARM assembly interpreter; graphics mapped onto GBA tile hardware"
basedOn: "SMSAdvance was based on PocketNES; S8GBA is a port of FluBBa's S8DS"
bios: optional
source: "https://github.com/FluBBaOfWard/S8GBA"
website: "https://www.gamebrew.org/wiki/SMSAdvance_GBA"
image: /images/emulators/smsadvance-s8gba-gba.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/SMSAdvance_GBA"
---

SMSAdvance covered the Master System, Game Gear and SG-1000 and reached v2.5. In 2026 FluBBa ported the later Nintendo DS emulator back to the GBA as S8GBA, which adds the SC-3000 and ColecoVision, a new menu and a web page for packing your own games. Speech samples are not emulated, and some systems, such as the ColecoVision, need a BIOS dump that is not included.

The author says an optional memory overclock gives around 10% more speed but does not work on the Game Boy Micro and might damage the GBA. No other figures found.

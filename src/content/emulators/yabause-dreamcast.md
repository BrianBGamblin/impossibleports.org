---
title: "Yabause"
description: "Dreamcast port of the Yabause Saturn emulator, far below full speed."
updated: 2011-11-28
emulates: ["Saturn"]
target: "dreamcast"
authors:
  - lawrence-sebald
  - yabause-team
  - id: naisan
    role: "2026 update"
stage: released
status: "0.9.11 is the last documented release; 2026 fork is untagged"
technique: "SH-2 to SH-4 dynarec"
basedOn: "Yabause"
bios: optional
source: "https://github.com/NaiSan89/yabause-dc"
website: "https://dreamcast.wiki/Yabause"
---

It translates the Saturn's SH-2 code to SH-4 and boots Saturn discs from the Dreamcast's own drive. A 2026 fork by NaiSan89 updates it to Yabause 0.9.15 and current KallistiOS and draws VDP1 and VDP2 through the PowerVR2. The fork's README says a Saturn BIOS is optional because a built-in emulated BIOS can be used.

Dreamcast.wiki says it tops out at 10 fps and to expect around 4 fps in games. No figures were found for the 2026 fork.

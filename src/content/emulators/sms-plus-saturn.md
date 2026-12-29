---
title: "SMS Plus"
description: "A Saturn port of the SMS Plus Master System emulator."
updated: 2008-06-02
emulates: ["Master System", "Game Gear"]
target: "saturn"
authors:
  - id: vbt
    role: "Saturn port"
  - id: charles-macdonald
    role: "SMS Plus"
  - id: fox68k
    role: "Z80 core"
stage: released
status: "Beta, no final version"
technique: "Assembly Z80 core, sound updates on the second SH-2"
basedOn: "SMS Plus"
bios: none
source: "https://github.com/vbt1/smsplus"
---

The November 2007 beta switched to Fox68k's Z80 core, which vbt said gave full speed to games that had been slow. Later source changes moved sound updates to the Saturn's second SH-2 processor. Users add their own ROMs to the disc image.

In 2007 vbt said the new Z80 core "gives speed for all previous 'slow' games". In 2011 the author said moving sound to the second CPU saved around 2 fps with vsync disabled. In May 2026 the author said later changes made for emulators run slower on a real console.

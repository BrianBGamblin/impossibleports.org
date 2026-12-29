---
title: "CubeSX / WiiSX"
description: "PlayStation emulator for GameCube and Wii, now using the Lightrec dynamic recompiler."
updated: 2026-06-09
emulates: ["PlayStation"]
target: "gamecube"
authors: ["emu_kidid", "sepp256", "tehpola", "pcercuei"]
stage: released
status: "Released, active (Beta 4.2.2)"
technique: "Dynamic recompiler (Lightrec) with an interpreter option; Unai software GPU plugin"
basedOn: "PCSX / PCSX-ReARMed, with the Lightrec recompiler"
bios: optional
source: "https://github.com/emukidid/pcsxgc"
website: "https://wiibrew.org/wiki/WiiSX"
youtube:
  - url: https://www.youtube.com/watch?v=lQg_up3Yx20
    title: "CubeSX 4.1 (PCSX emulator on GameCube) gameplay"
    channel: "emu_kidid"
  - url: https://www.youtube.com/watch?v=d2l3xpMFhpI
    title: "The GameCube Can Now Play PS1 Games...And It's Actually Impressive"
    channel: "Spawn Wave"
image: /images/emulators/cubesx-wiisx-gamecube.jpg
imageCredit:
  name: "emu_kidid"
  url: "https://www.youtube.com/watch?v=lQg_up3Yx20"
---

This port of PCSX returned in Beta 3.0, nearly 13 years after the previous version, with pcercuei's Lightrec recompiler in place of its old one. Beta 4.0 moved to the Unai software GPU plugin. Games load from SD-based devices such as SD2SP2 and GC Loader; the README says DVD loading is currently broken on GameCube.

The changelog says Lightrec increased speed and compatibility, that the Unai GPU plugin in Beta 4.0 gave a "huge performance boost", and that XA/CDDA slowdown was removed on Wii. In December 2024 Spawn Wave described the GameCube version as "turning in playable experiences". No measured GameCube frame rates were found.

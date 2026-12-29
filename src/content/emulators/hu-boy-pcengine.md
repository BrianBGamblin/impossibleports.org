---
title: "Hu-Boy"
description: "A Game Boy emulator for the SuperGrafx and PC Engine CD."
updated: 2023-07-20
emulates: ["Game Boy"]
target: "pcengine"
authors: ["Chris Covell"]
stage: released
status: "Released, V0.30621, early version"
technique: "Interpreter; Game Boy graphics layers mapped to the PC Engine video hardware"
bios: none
website: "https://www.chrismcovell.com/huboy.html"
youtube:
  - url: https://www.youtube.com/watch?v=Lz4vuW16O1c
    title: "Hu-Boy - a Game Boy emulator for the SuperGrafx & PC-Engine CD"
    channel: "wwwchrismcovellcom"
image: /images/emulators/hu-boy-pcengine.jpg
imageCredit:
  name: "Chris Covell"
  url: "https://www.chrismcovell.com/huboy.html"
---

Hu-Boy emulates all Game Boy CPU instructions, the MBC1 mapper, per-line scrolling, the window layer, sprites and basic sound. It needs a SuperGrafx or a PC Engine with the CD-ROM2 unit and Super System Card, because a stock console has only 8 KB of main RAM. Users join their own Game Boy ROM to the emulator file; a homebrew sample is included.

The author says plainly that it is not fast. Its options lower the number of emulated instructions per line to raise the frame rate, and the author notes that accurate settings make it very slow.

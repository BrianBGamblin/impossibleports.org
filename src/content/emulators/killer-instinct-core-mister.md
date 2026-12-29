---
title: "Killer Instinct Core"
description: "FPGA core for the 64-bit MIPS arcade board behind Killer Instinct and Killer Instinct 2."
updated: 2026-12-16
emulates: ["Arcade"]
target: mister
authors: ["kconger"]
stage: released
status: "Playable, with occasional slowdown reported"
basedOn: "MiSTer N64 core (CPU) and blahm1d's Wolf Unit core (audio)"
technique: "FPGA only. The CPU is adapted from the MiSTer N64 core and the DCS audio from the Wolf Unit core"
bios: none
source: "https://github.com/MiSTer-devel/Arcade-KillerInstinct_MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=10682"
youtube:
  - url: https://www.youtube.com/watch?v=eqaE0b66dNo
    title: "Is Killer Instinct on MiSTer FPGA GOOD Now? My Core Optimizations!"
    channel: "Fred no Controle"
image: /images/emulators/killer-instinct-core-mister.jpg
imageCredit:
  name: "Keith Conger"
  url: "https://github.com/MiSTer-devel/Arcade-KillerInstinct_MiSTer"
---

The core recreates the board's R4600-class CPU and Midway DCS audio, and both games are playable. Early builds in August 2026 ran noticeably slow, and later releases raised the speed. A tester still reported some slowdown in one fight in mid-December.

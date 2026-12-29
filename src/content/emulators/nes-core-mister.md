---
title: "NES Core"
description: "The NES and Famicom for MiSTer, with Famicom Disk System support."
updated: 2026-08-23
emulates: ["NES", "Famicom Disk System"]
plays: all
target: mister
authors:
  - id: ludvig-strigeus
    role: "Original FPGANES"
  - sorgelig
  - greyrogue
  - kitrinx
stage: released
status: "Official MiSTer core"
technique: "FPGA recreation"
basedOn: "FPGANES by Ludvig Strigeus"
bios: optional
source: "https://github.com/MiSTer-devel/NES_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=2OKnKT7L-jQ
    title: "MiSTer FPGA - Spacegulls / NES (Famicom)"
    channel: "MiSTer Walrus FPGA"
  - url: https://www.youtube.com/watch?v=Cm0qcY-nFAk
    title: "MiSTer FPGA NES Core Hits 100% Accuracy With All Tests Passed"
    channel: "Video Game Esoterica"
image: /images/emulators/nes-core-mister.jpg
imageCredit:
  name: "MiSTer Walrus FPGA"
  url: "https://www.youtube.com/watch?v=2OKnKT7L-jQ"
---

The core started from Ludvig Strigeus's FPGANES and grew into MiSTer's own NES core. It supports a long list of cartridge mappers, savestates, and NTSC, PAL and Dendy timing. A BIOS file is only needed for disk games.

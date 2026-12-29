---
title: "PC Engine Core"
description: "The PC Engine and TurboGrafx-16 for MiSTer, with CD and SuperGrafx support."
updated: 2026-06-03
emulates: ["PC Engine / TurboGrafx-16", "PC Engine CD", "SuperGrafx"]
plays: all
target: mister
authors:
  - id: gregory-estrade
    role: "Original FPGAPCE"
  - id: sorgelig
    role: "MiSTer port"
  - id: sergiy-dvodnenko
    role: "CD support"
  - id: greyrogue
    role: "Bug fixes"
  - id: kitrinx
    role: "Palettes and audio filters"
  - id: dshadoff
    role: "Maintenance"
stage: released
status: "Official MiSTer core"
technique: "FPGA recreation"
basedOn: "FPGAPCE by Gregory Estrade"
bios: optional
source: "https://github.com/MiSTer-devel/TurboGrafx16_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=CnYqkqmTO4c
    title: "MiSTer FPGA - New Adventure Island  /  NEC PC Engine (TurboGrafx-16)"
    channel: "MiSTer Walrus FPGA"
  - url: https://www.youtube.com/watch?v=5e1k7u9Waj4
    title: "MiSTer FPGA PC Engine and Supergrafx gameplay!"
    channel: "Todd Gill"
image: /images/emulators/pc-engine-core-mister.jpg
imageCredit:
  name: "MiSTer Walrus FPGA"
  url: "https://www.youtube.com/watch?v=CnYqkqmTO4c"
---

It started as a port of Gregory Estrade's FPGAPCE. CD games, the Arcade Card and SuperGrafx mode came later. A BIOS file is only needed for CD games.

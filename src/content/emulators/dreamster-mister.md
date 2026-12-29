---
title: "DreamSTer"
description: "A hybrid Dreamcast emulator for MiSTer that recompiles the console's code on the ARM chip and draws its graphics in the FPGA."
updated: 2026-10-24
emulates: ["Dreamcast"]
plays: [dca3-liberty, dca3-miami]
target: "mister"
authors: [skmp]
stage: released
status: "Release r6b, experimental"
technique: "Dynamic recompiler (JIT) on the ARM, PowerVR2 graphics in the FPGA"
basedOn: "minicast (a reicast fork) and polly2-rtl"
bios: required
source: "https://github.com/skmp/DreamSTer"
youtube:
  - url: https://www.youtube.com/watch?v=OB_N1VpGaDo
    title: "DreamSTer r6b showreel"
    channel: "Stefanos Kornilios Mitsis Poiitidis"
  - url: https://www.youtube.com/watch?v=QKRvWN5i-y4
    title: "Dreamcast Has Gotten a Lot Better on MiSTer FPGA | DreamSTer R6 Is Here"
    channel: "Pixel Cherry Ninja"
  - url: https://www.youtube.com/watch?v=r7nzop2nVWg
    title: "Dreamcast on MiSTer FPGA | First Look & Step-by-Step Setup Guide | PLAY IT NOW!!"
    channel: "Pixel Cherry Ninja"
image: /images/emulators/dreamster-mister.jpg
imageCredit:
  name: "Stefanos Kornilios Mitsis Poiitidis"
  url: "https://www.youtube.com/watch?v=OB_N1VpGaDo"
---

DreamSTer pairs minicast, an emulator derived from reicast, with polly2-rtl, an FPGA implementation of the Dreamcast's PowerVR2. It launches from the MiSTer Scripts menu and restores MiSTer on exit. Release r6b added per-game settings and memory cards, and support for the newer MiSTer kernel.

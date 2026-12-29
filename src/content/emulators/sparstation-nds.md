---
title: "SparStation"
description: "A PlayStation emulator that runs on a Nintendo DSi."
updated: 2026-11-08
emulates: ["PlayStation"]
target: "nds"
authors: ["Spar Retro"]
stage: released
status: "Released, v46"
technique: "Dynarec (MIPS to ARM) with an interpreter; optional rendering through the DS 3D hardware"
basedOn: "Own core; includes OpenBIOS from PCSX-Redux, with menus and intro based on PDSX by RocketRobz"
bios: none
source: "https://github.com/Sparretro/SparStation"
youtube:
  - url: https://www.youtube.com/watch?v=46uAei16Wz0
    title: "Conseguí emular PS1 en una Nintendo DS"
    channel: "Spar Retro"
image: /images/emulators/sparstation-nds.jpg
imageCredit:
  name: "Spar Retro"
  url: "https://www.youtube.com/watch?v=46uAei16Wz0"
---

SparStation is written in C and ARM assembly and runs in DSi mode from the SD card, without extra memory or a special flashcart. It uses the open-source OpenBIOS, so no Sony BIOS is needed. Users supply their own games as .cue and .bin files.

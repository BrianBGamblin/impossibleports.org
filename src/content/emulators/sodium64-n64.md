---
title: "sodium64"
description: "A SNES emulator for the N64, written in assembly."
updated: 2025-07-11
emulates: ["Super Nintendo"]
target: "n64"
authors: ["Hydr8gon"]
stage: released
status: "Released, last build July 2025"
technique: "Hand-written assembly, RSP rendering, HLE DSP-1"
bios: none
source: "https://github.com/Hydr8gon/sodium64"
website: "https://github.com/Hydr8gon/sodium64/releases"
youtube:
  - url: https://www.youtube.com/watch?v=22b0RjSlE_g
    title: "SNES Emulation on N64 - Another Look at sodium64"
    channel: "Hydr8gon"
  - url: https://www.youtube.com/watch?v=bc104Ln--kc
    title: "SNES Emulation on N64 - First Look at sodium64"
    channel: "Hydr8gon"
image: /images/emulators/sodium64-n64.jpg
imageCredit:
  name: "Hydr8gon"
  url: "https://www.youtube.com/watch?v=22b0RjSlE_g"
---

All rendering is handled on the RSP to reduce load on the main CPU, and the DSP-1 chip is emulated at a high level. A Python script converts SNES ROMs into N64 ROMs, or the emulator can be placed on an EverDrive to open headerless .smc files directly. Users supply their own ROMs; the DSP echo effect is not implemented, according to the lithium64 fork's README.

The author described the games in his August 2023 video as 'running mostly full speed'. They include Super Mario World, the Donkey Kong Country games and A Link to the Past.

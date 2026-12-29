---
title: "Crazy Taxi"
description: "The arcade and Dreamcast versions of Crazy Taxi running natively on MiSTer's ARM, with an FPGA core drawing the graphics."
updated: 2026-12-22
game: "Crazy Taxi"
platform: "Arcade"
target: mister
authors:
  - id: catallo
    role: "MiSTer ports and SPEC VR2 core"
  - id: consolesplayingconsoles
    role: "Dreamcast decompilation and native port"
stage: released
status: "Released"
basedOn: "Dreamcast version: consolesplayingconsoles/crazy-taxi-decomp. Arcade version: catallo's own port of the arcade program"
ownFiles: true
source: "https://gitlab.com/catallo/crazy-taxi-naomi-port"
website: "https://github.com/pinedra-collection/collection/tree/main/ports/crazytaxi"
youtube:
  - url: https://www.youtube.com/watch?v=vD9wjrprhr8
    title: "NAOMI Crazy Taxi running on MiSTer FPGA using Pinedra GPU SPEC VR2"
    channel: "Pinedra GPU"
image: /images/ports/crazy-taxi-mister.jpg
imageCredit:
  name: "Pinedra GPU"
  url: "https://www.youtube.com/watch?v=vD9wjrprhr8"
---

Both versions are the game's own program turned back into C and built for the MiSTer's ARM processor, without emulating the original machine. The Pinedra GPU SPEC VR2 core takes the PowerVR2 graphics commands and draws the picture at 640x480. They were the first games released for that core.

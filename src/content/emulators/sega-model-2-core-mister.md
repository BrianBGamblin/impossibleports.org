---
title: "Sega Model 2 Core"
description: "Four FPGA cores covering Sega's Model 2 family of 3D arcade boards."
updated: 2026-11-25
emulates: ["Arcade"]
target: mister
authors: ["alphanu1"]
stage: released
status: "Public beta"
basedOn: "Shares parts with the author's Sega Model 1 core; uses fx68k, jt12 and meathax's MultiPCM"
technique: "FPGA only: Intel i960 CPU, geometry processor, textured 3D renderer"
bios: required
source: "https://github.com/alphanu1/sega-model2-mister"
website: "https://misterfpga.org/viewtopic.php?t=10997"
youtube:
  - url: https://www.youtube.com/watch?v=NEJ2c9Ytl64
    title: "Sega Model 2 on MiSTer: Model 2, 2A and 2C - House of the Dead, VF2, Sega Rally, Daytona link play"
    channel: "Alphanu1"
  - url: https://www.youtube.com/watch?v=GChqMfKY7JU
    title: "Sega Model 2B on MiSTer FPGA | Virtual-On, Fighting Vipers, Sonic Championship, INDY 500 & More"
    channel: "Alphanu1"
  - url: https://www.youtube.com/watch?v=PTFLRZPLiMI
    title: "Sega Model 2 on MiSTer FPGA – Daytona USA, Desert Tank & Virtua Cop (Coming Soon)"
    channel: "Alphanu1"
image: /images/emulators/sega-model-2-core-mister.jpg
imageCredit:
  name: "Alphanu1"
  url: "https://www.youtube.com/watch?v=NEJ2c9Ytl64"
---

Separate cores cover the original Model 2, 2A, 2B and 2C boards. The author measures Daytona USA at 57 of the arcade's 57.5 frames a second, and the 2A core runs eleven games including Virtua Fighter 2 and Sega Rally. The 2B core, first released on 25 November 2026, is an early beta with known faults.

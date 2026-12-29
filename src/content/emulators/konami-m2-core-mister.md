---
title: "Konami M2 Core"
description: "FPGA core for Konami's arcade board built on 3DO's M2 hardware."
updated: 2026-11-21
emulates: ["Arcade"]
target: mister
authors: ["Decoryah", "tallendorf"]
stage: released
status: "All six games are reported tested and working on a real MiSTer"
basedOn: "Written using MAME 0.289's Konami M2 driver as the reference; platform code follows Decoryah's Gaelco 3D core"
technique: "FPGA cores in four builds, three of which need an SDRAM module"
source: "https://github.com/decoryah/Arcade-KonamiM2_MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=11139"
image: /images/emulators/konami-m2-core-mister.jpg
imageCredit:
  name: "Decoryah / tallendorf"
  url: "https://github.com/decoryah/Arcade-KonamiM2_MiSTer"
---

The core recreates the board's two 66.67 MHz PowerPC 602 CPUs, triangle engine and audio DSP. It runs Tobe! Polystars, Evil Night, Hell Night, Total Vice, Battle Tryst and Heat of Eleven '98. The author reports Polystars at full speed; some screens in Hell Night and Battle Tryst are known to run slowly.

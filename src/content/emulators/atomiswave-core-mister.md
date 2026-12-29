---
title: "Atomiswave Core"
description: "FPGA core for Sammy's Dreamcast-derived Atomiswave arcade board."
updated: 2026-12-29
emulates: ["Arcade"]
target: mister
authors: ["Decoryah"]
stage: released
status: "Work in progress"
basedOn: "HS3 by ika-musume (CPU)"
technique: "FPGA only. SH-4 at 73.6 MHz, up to 115.7 MHz overclocked, built on ika-musume's HS3 SH-3 core"
bios: required
source: "https://github.com/decoryah/Arcade-Atomiswave_MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=11219"
youtube:
  - url: https://www.youtube.com/watch?v=pa-1CQ24FAM
    title: "MiSTer FPGA - decoryah Atomiswave -Metal Slug 6"
    channel: "majisu"
  - url: https://www.youtube.com/watch?v=5jx-m5vRFMo
    title: "MiSTer FPGA - Decoryah Atomiswave - Dolphin Blue"
    channel: "majisu"
  - url: https://www.youtube.com/watch?v=4Qpa5meMOHg
    title: "MiSTer FPGA - Decoryah Atomiswave - Samurai Spirits VI"
    channel: "majisu"
image: /images/emulators/atomiswave-core-mister.jpg
imageCredit:
  name: "Decoryah"
  url: "https://github.com/decoryah/Arcade-Atomiswave_MiSTer"
---

The core recreates the whole Atomiswave board in the DE10-Nano's FPGA, with no software emulation on the ARM. The README says all 28 games play, nine of them with known faults, plus four unreleased prototypes. Several games run slowly, and heavy 3D scenes slow down in others.

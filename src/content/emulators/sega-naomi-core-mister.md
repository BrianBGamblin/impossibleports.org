---
title: "Sega NAOMI Core"
description: "FPGA core for Sega's Dreamcast-derived Naomi arcade board."
updated: 2026-12-29
emulates: ["Arcade"]
target: mister
authors: ["Decoryah"]
stage: released
status: "Work in progress"
basedOn: "The author's Sammy Atomiswave core; HS3 by ika-musume"
technique: "FPGA only. The SH-4 is built on ika-musume's HS3 SH-3 core, with the author's own simplified PowerVR2 renderer"
bios: required
source: "https://github.com/decoryah/Arcade-Naomi_MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=11237"
youtube:
  - url: https://www.youtube.com/watch?v=GHV5m4TivNM
    title: "MiSTer FPGA - Decoryah Naomi Giga Wing 2"
    channel: "majisu"
  - url: https://www.youtube.com/watch?v=EQhL_SR-j3E
    title: "MiSTer FPGA - Decoryah NAOMI - GUN SPIKE"
    channel: "majisu"
  - url: https://www.youtube.com/watch?v=Nz5QVt6GeF0
    title: "MiSTer FPGA - Decoryah NAOMI - Guilty Gear X"
    channel: "majisu"
image: /images/emulators/sega-naomi-core-mister.jpg
imageCredit:
  name: "Decoryah"
  url: "https://github.com/decoryah/Arcade-Naomi_MiSTer"
---

The core puts the Naomi's SH-4 CPU, PowerVR2 graphics and AICA sound in the DE10-Nano's FPGA, with nothing emulated on the ARM. The README lists 24 working cartridge games and 72 more that run as netboot images, some with faults. The CPU runs at 73.6 MHz, or up to 115.7 MHz overclocked, against 200 MHz on the original, so many games slow down.

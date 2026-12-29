---
title: "N-Gage Core"
description: "Runs the N-Gage's own phone firmware on MiSTer, with the FPGA standing in for the phone hardware."
updated: 2026-11-09
emulates: ["N-Gage"]
target: mister
authors: ["Nortido"]
stage: released
status: "Released"
technique: "Hybrid ARM and FPGA: native ARM execution under a small bare-metal supervisor"
bios: required
source: "https://github.com/nortido/NGage-MiSTer"
website: "https://misterfpga.org/viewtopic.php?t=10933"
image: /images/emulators/n-gage-core-mister.jpg
imageCredit:
  name: "Nortido"
  url: "https://github.com/nortido/NGage-MiSTer"
---

The phone's original firmware runs on the second ARM core of the DE10-Nano, while the FPGA provides the LCD, keypad, memory card and sound. The author announced it in October 2026 and released it on 1 November 2026, saying 68 games had been tested by hand. It needs its own MiSTer main program and firmware files that are not included.

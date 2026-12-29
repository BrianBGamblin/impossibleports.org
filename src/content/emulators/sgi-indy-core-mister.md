---
title: "SGI Indy Core"
description: "FPGA recreation of the Silicon Graphics Indy workstation that boots IRIX."
updated: 2026-11-16
emulates: ["SGI Indy"]
target: mister
authors: ["danifunker"]
stage: released
status: "Working, slower than the real machine"
basedOn: "MiSTer Killer Instinct and N64 cores (CPU)"
technique: "FPGA only, using the DE10-Nano's DDR3 and no SDRAM module"
bios: required
source: "https://github.com/MiSTer-devel/SGIIndy_MiSTer"
---

The core recreates the Indy's R4600 CPU at 50 MHz, Newport graphics, SCSI, Ethernet and sound. It boots IRIX 5.3 to the Indigo Magic desktop and runs X11 and IRIS GL demos. The author says it is noticeably slower than a real Indy and that GL animation is slow.

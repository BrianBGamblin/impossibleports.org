---
title: "Sega ST-V Core"
description: "Sega's Saturn-based ST-V arcade board running on the Analogue Pocket."
updated: 2026-12-20
emulates: ["Arcade"]
target: analoguepocket
authors: [emdav, defgenx, sergiy-dvodnenko]
stage: released
status: "v0.1.2, early release"
basedOn: "defgenx's Saturn core for Analogue Pocket and Saturn_MiSTer by srg320"
technique: "FPGA core port of Saturn-derived arcade hardware"
bios: required
source: "https://github.com/emdavfpga-code/openFPGA-STV"
image: /images/emulators/sega-st-v-core-analoguepocket.jpg
imageCredit:
  name: "EmDav"
  url: "https://github.com/emdavfpga-code/openFPGA-STV"
---

The core has 23 game entries, including Radiant Silvergun, Die Hard Arcade, Guardian Force and Final Fight Revenge, and the author says all of them have been run on Pocket hardware. It uses 18,020 of the FPGA's 18,480 logic modules. High scores and cabinet settings are not kept between launches.

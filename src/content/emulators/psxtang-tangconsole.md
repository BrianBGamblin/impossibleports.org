---
title: "psxtang"
description: "A PlayStation core for the Sipeed Tang Console 138K."
updated: 2026-12-28
emulates: ["PlayStation"]
target: tangconsole
authors:
  - gyrocopterllc
  - id: robert-peip
    role: "Original core"
  - id: psx-mister-contributors
    role: "Original core"
  - id: akoaysigod
    role: "Compact GTE"
stage: released
status: "Early release (v0.1)"
basedOn: "PSX_MiSTer, pocket_psx_core and TangCore"
technique: "Mostly MiSTer PSX RTL converted to Gowin, with VRAM and sound RAM in DDR3, main RAM in SDRAM, and the FPGA's hard RISC-V CPU also used"
bios: required
source: "https://github.com/GyrocopterLLC/psxtang"
---

psxtang brings the MiSTer PlayStation core to the Gowin FPGA in the Tang Console 138K, using a smaller GTE taken from an Analogue Pocket PlayStation core. The author lists Crash Bandicoot, Spyro the Dragon, Final Fantasy VIII, Symphony of the Night and Vagrant Story as working, with visible polygon errors in Tekken 3. Only a few games have been tested, and none to completion.

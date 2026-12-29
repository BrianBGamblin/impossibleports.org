---
title: "Doom"
description: "The Doom engine running on an open-source RISC-V console design in the Tang Console's FPGA."
updated: 2026-12-18
game: "Doom"
platform: "PC"
target: tangconsole
authors: ["Arvern Silicon"]
stage: released
status: "v2.0.0"
basedOn: "doomgeneric (Chocolate Doom / id Software's Doom source code)"
ownFiles: false
source: "https://github.com/Arvern-Silicon/arvern-soc"
website: "https://arvern-silicon.com/docs/soc/tang_start/"
youtube:
  - url: https://www.youtube.com/watch?v=yfs_ZxsOodk
    title: "Doom on an aRVern RISC-V core | Tang Console FPGA"
    channel: "Arvern Silicon"
  - url: https://www.youtube.com/watch?v=VfTtAYBXRro
    title: "A games console on an aRVern RISC-V core | Tang Console FPGA"
    channel: "Arvern Silicon"
image: /images/ports/doom-tangconsole.jpg
imageCredit:
  name: "Arvern Silicon"
  url: "https://arvern-silicon.com/demos/"
---

The Doom engine, through doomgeneric, is compiled for aRVern, an open-source RISC-V CPU running at 33.9 MHz in the FPGA of the Sipeed Tang Console 138K. The CPU does most of the drawing and the design's Belenos 2D GPU helps with floors and ceilings; the author measured an average of 28.6 fps at 320 x 200 in a Doom demo benchmark. The SD card content comes with the free Freedoom data, your own Doom files also work, and Sipeed's SDRAM module is required.

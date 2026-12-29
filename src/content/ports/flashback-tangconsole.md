---
title: "Flashback"
description: "Flashback running through the REminiscence engine on an open-source RISC-V console design in the Tang Console's FPGA."
updated: 2026-12-18
game: "Flashback"
platform: "PC"
target: tangconsole
authors: ["Arvern Silicon"]
stage: released
status: "v2.0.0"
basedOn: "REminiscence 0.2.1"
ownFiles: true
source: "https://github.com/Arvern-Silicon/arvern-soc"
website: "https://arvern-silicon.com/docs/soc/tang_start/"
youtube:
  - url: https://www.youtube.com/watch?v=VfTtAYBXRro
    title: "A games console on an aRVern RISC-V core | Tang Console FPGA"
    channel: "Arvern Silicon"
image: /images/ports/flashback-tangconsole.jpg
imageCredit:
  name: "Arvern Silicon"
  url: "https://arvern-silicon.com/demos/"
---

REminiscence, a reimplementation of Flashback's engine, is ported to the aRVern RISC-V system in the FPGA of the Sipeed Tang Console 138K. It has sound effects, jingles, saved games and USB gamepad control; screen cross-fades and screen shake are not shown. It needs the files from your own DOS copy of the game and Sipeed's SDRAM module.

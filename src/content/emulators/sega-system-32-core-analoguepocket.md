---
title: "Sega System 32 Core"
description: "Sega's System 32 and Multi 32 arcade boards on the Analogue Pocket."
updated: 2026-12-26
emulates: ["Arcade"]
target: analoguepocket
authors:
  - mmnbass
  - meathax
  - id: rndmnkiii
    role: "Analogizer version"
stage: released
status: "v0.5.0"
basedOn: "Meathax's Sega System 32 core for MiSTer"
technique: "FPGA core with several bitstreams selected per game"
bios: none
source: "https://github.com/mmnbass/openfpga-System32"
image: /images/emulators/sega-system-32-core-analoguepocket.jpg
imageCredit:
  name: "RndMnkIII"
  url: "https://github.com/RndMnkIII/openfpga-System32"
---

The core runs 17 titles, including Golden Axe: The Revenge of Death Adder, SegaSonic the Hedgehog, Rad Mobile, Jurassic Park and the two-screen Multi 32 game OutRunners. It uses six FPGA bitstreams and loads the one each game needs. The author says most of the code was written by an AI assistant and that all supported games were played on Pocket hardware.

---
title: "CPS-3 Core"
description: "A core for Capcom's CPS-3 arcade board on the Analogue Pocket, covering all six of its games."
updated: 2026-12-20
emulates: ["Arcade"]
target: analoguepocket
authors:
  - emdav
  - id: javi-ivaj
    role: "Original CPS-3 FPGA project"
stage: released
status: "v0.3.1"
basedOn: "javi-ivaj's cps3-fpga project, with JTFRAME by Jotego and SH7604 work by srg320"
technique: "A port of an existing CPS-3 FPGA design using two FPGA builds, with some 3rd Strike graphics read from the SD card during play"
bios: required
source: "https://github.com/emdavfpga-code/openFPGA-CPS3"
image: /images/emulators/cps-3-core-analoguepocket.jpg
imageCredit:
  name: "EmDav"
  url: "https://github.com/emdavfpga-code/openFPGA-CPS3"
---

The core runs all six CPS-3 games, including Street Fighter III: 3rd Strike and both JoJo titles. The author has played every game on one Pocket but has not tested full completion or long sessions. One timing miss remains, so other units could behave differently.

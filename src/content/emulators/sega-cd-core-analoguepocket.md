---
title: "Sega CD Core"
description: "Sega CD and Mega Drive hardware combined in one Analogue Pocket core."
updated: 2026-11-05
emulates: ["Sega CD", "Mega Drive / Genesis"]
plays: all
target: analoguepocket
authors: [neutralinsomniac, ericlewis, megacd-mister-contributors]
stage: released
status: "0.3.8"
basedOn: "openFPGA-Genesis by ericlewis and MegaCD_MiSTer, with Genesis Plus GX as the accuracy reference"
technique: "FPGA core merging two existing cores, with rewritten CD drive emulation"
bios: required
---

The core combines an existing Pocket Genesis core with the MiSTer Mega CD core, and its CD drive emulation was later rewritten following Genesis Plus GX. The author says it was created solely through an AI assistant, with heavy testing and a custom simulator for debugging. The backup RAM cartridge is not supported yet.

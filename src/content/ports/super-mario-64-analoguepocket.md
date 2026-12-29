---
title: "Super Mario 64"
description: "The Super Mario 64 PC port running natively on the Analogue Pocket."
updated: 2026-12-28
game: "Super Mario 64"
platform: "Nintendo 64"
target: analoguepocket
authors: ["ThinkElastic"]
stage: released
status: "v1.1.1, source only"
basedOn: "The SM64 PC port and the n64decomp decompilation"
ownFiles: true
source: "https://github.com/openfpgaOS/SM64"
---

The game runs on a RISC-V soft CPU and is drawn at 320x240 by a hardware triangle renderer in the FPGA, with audio and Dock support. It is distributed as source only, so you build it from your own US ROM. The memory speed used by v1.1.1 has been tested on one Pocket only, and the author suggests an older version if it is unstable.

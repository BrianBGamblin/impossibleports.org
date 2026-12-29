---
title: "N-Gage Core"
description: "Nokia N-Gage games running on the Analogue Pocket."
updated: 2026-10-27
emulates: ["N-Gage"]
target: analoguepocket
authors: ["plasticbugs"]
stage: released
status: "v1.4.1"
basedOn: "Original CPU design and kernel; runs the N-Gage's own firmware"
technique: "Hybrid: ARM CPU in gateware with a replacement kernel in software"
bios: required
---

The core pairs an ARMv4T processor built in the FPGA with a small replacement kernel, and runs the Symbian user side of the phone's own firmware unchanged. It does not rebuild the phone's board. The author reports Virtua Cop, SSX: Out of Bounds, Puzzle Bobble VS and Pathway to Glory running on a Pocket; some other games are slow or stop.

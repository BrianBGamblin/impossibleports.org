---
title: "Pocket Dreamcast"
description: "An experimental proof-of-concept Dreamcast core for the Analogue Pocket."
updated: 2026-12-20
emulates: ["Dreamcast"]
target: analoguepocket
authors: ["tortugaveloz"]
stage: released
status: "v0.3.1 alpha"
technique: "A single-issue SH-4 at 100 MHz in place of the console's dual-issue 200 MHz chip, with double-precision maths computed in single precision and no MMU"
bios: required
source: "https://github.com/tortugaveloz/pocket-dreamcast"
---

This alpha core boots a small number of Dreamcast games on the Pocket. The author says most games will not boot, the FPGA is already at its limit, and a properly running core is doubtful. The v0.2 notes describe ChuChu Rocket! as the one fully playable game, using a patch applied by the author's disc converter.

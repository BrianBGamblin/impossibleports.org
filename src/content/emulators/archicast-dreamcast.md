---
title: "Archicast"
description: "Runs RISC OS 3.11 on Dreamcast by recompiling its ARM ROM to SH-4 code."
updated: 2026-12-01
emulates: ["Acorn Archimedes", "Acorn Risc PC"]
target: "dreamcast"
authors: ["Rich Stokes"]
stage: released
status: "Source only, build it yourself"
technique: "Static (ahead-of-time) recompilation, with an ARM interpreter fallback"
basedOn: "Original project; recompiles the Acorn RISC OS ROM"
bios: required
---

A build tool translates the RISC OS 3.11 ROM from ARM code to C and then SH-4 ahead of time, with hardware access handled by native drivers. Original Archimedes programs that were not recompiled run through a built-in ARM interpreter. It needs a RISC OS ROM at build time; RISC OS 3.71 also runs as an experiment.

The author states that RISC OS 3.11 boots to the desktop in about 20 seconds on a real Dreamcast and that Lander holds 25 frames per second on the console. RISC OS 3.71 is stated to boot in about 35 seconds on console.

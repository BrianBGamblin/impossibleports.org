---
title: "NDS4MiSTer"
description: "Experimental Nintendo DS core for MiSTer, available as a hybrid version and an FPGA-only version."
updated: 2026-12-28
emulates: ["Nintendo DS"]
target: mister
authors: ["SplashDev88", "GuardianSoul"]
stage: released
status: "Experimental"
basedOn: "GuardianSoul's openfpga-NintendoDS v0.6.0 (2.x)"
technique: "1.x: ARM and FPGA hybrid started from Scripts. 2.x: FPGA only, started from the Console menu"
bios: optional
source: "https://github.com/SplashDev88/NDS4MiSTer"
---

The 1.x versions share the work between MiSTer's ARM processor and the FPGA. Version 2.0, a prerelease, runs the DS entirely in the FPGA and is mainly a port of GuardianSoul's Nintendo DS core for the Analogue Pocket. Speed and compatibility vary by game, and the 2.0.0 notes say that build misses its FPGA timing targets, so results can differ between boards.

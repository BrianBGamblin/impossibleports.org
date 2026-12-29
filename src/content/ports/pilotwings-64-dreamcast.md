---
title: "Pilotwings 64"
description: "The N64 flight sim running natively on Dreamcast, built from the decomp."
updated: 2026-10-11
game: "Pilotwings 64 (Nintendo/Paradigm, 1996)"
platform: "Nintendo 64"
target: "dreamcast"
authors: ["TechProGabe"]
stage: released
status: "WIP, playable"
basedOn: "Pilotwings64Decomp (gcsmith) decompilation"
ownFiles: true
source: "https://github.com/TechProGabe/wings64-dc"
---

Built from the Pilotwings 64 matching decompilation using KallistiOS and the sh4zam math library. The CPU interprets the N64 display lists and sends them to the PowerVR, and the game's own sound players drive the AICA. You build a CDI from your own North American N64 ROM. It is still a work in progress with some bugs.

---
title: "LodjurGBA"
description: "Atari Lynx emulator for Game Boy Advance; the author described the first version as very slow."
updated: 2026-08-11
emulates: ["Atari Lynx"]
target: "gba"
authors: ["Fredrik Ahlström (FluBBa)"]
stage: released
status: "Released, early (v0.1.5)"
basedOn: "Original code, with reference to Handy by Keith Wilkins"
bios: required
source: "https://github.com/FluBBaOfWard/LodjurGBA"
---

It emulates the Lynx processor and its Suzy sprite and maths hardware, which draws scaled and tilted sprites into a frame buffer. Options include CPU speed hacks, a half-speed CPU setting and an EWRAM overclock that the author warns may damage the console. Users add their own Lynx BIOS and games with a browser-based builder.

The author's v0.1.0 notes (January 2025) say "Most things works but very slowly", and the author told users to try it only if "very patient". Version 0.1.4 lists rendering optimisations. The README says the EWRAM overclock gains around 10%. No later speed figures were found.

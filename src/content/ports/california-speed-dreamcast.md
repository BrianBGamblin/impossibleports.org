---
title: "California Speed"
description: "The N64 arcade racer statically recompiled to run natively on Dreamcast."
updated: 2026-11-19
game: "California Speed (Atari Games/Midway, N64 1999)"
platform: "Nintendo 64"
target: "dreamcast"
authors: ["rpf16rj"]
stage: released
status: "Playable start to finish"
basedOn: "N64Recomp static recompilation"
ownFiles: true
source: "https://github.com/rpf16rj/california-speed-dc"
---

N64Recomp translates the N64 ROM's code to C, which is linked against a KallistiOS runtime that renders F3DEX2 display lists on the PowerVR and plays music and effects on the AICA, with VMU saves and Jump Pack rumble. You generate the code and build the CDI from your own ROM. Races ran at about 20 fps on real hardware.

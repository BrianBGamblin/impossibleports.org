---
title: "Automobili Lamborghini"
description: "Titus's N64 racer, statically recompiled to run natively on Dreamcast."
updated: 2026-12-21
game: "Automobili Lamborghini"
platform: "Nintendo 64"
target: "dreamcast"
authors: ["rpf16rj"]
stage: released
status: "Playable, build from source"
ownFiles: true
source: "https://github.com/rpf16rj/automobili-lamborghini-dc"
---

The N64 game code is recompiled to C with N64Recomp and linked against a KallistiOS runtime with a PowerVR display-list renderer, AICA audio, Controller Pak saves on the VMU and Jump Pack rumble. Races run at the game's own 30 fps cap, around 25-28 fps on real hardware. You need your own US ROM to build the disc.

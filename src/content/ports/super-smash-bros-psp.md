---
title: "Super Smash Bros."
description: "Native Rust source port of the N64 Super Smash Bros. to the PSP."
updated: 2026-08-26
game: "Super Smash Bros."
platform: "Nintendo 64"
target: "psp"
authors: ["ItsNoHax"]
stage: released
status: "WIP, build from source"
basedOn: "ssb-decomp-re (SSB64 decompilation)"
ownFiles: true
source: "https://github.com/ItsNoHax/SSB64PSP"
---

Gameplay code is translated into Rust from the SSB64 decompilation, and models, textures and display lists are converted from your own US ROM into a PSP asset pack (built on the PSP on first launch, about 9 minutes). It needs a PSP-2000 or later in 64 MB mode, or PPSSPP. You build it from source; no game data is included.

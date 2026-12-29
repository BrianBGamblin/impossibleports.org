---
title: "Sonic Adventure"
description: "Dreamcast Sonic Adventure statically recompiled to run natively on the PSP."
updated: 2026-10-28
game: "Sonic Adventure"
platform: "Dreamcast"
target: "psp"
authors: ["countallegrex"]
stage: released
status: "Paused; Sonic's story playable"
basedOn: "Static recompilation of the retail SH-4 binary (Dream-Recomp for function discovery)"
ownFiles: true
source: "https://github.com/countallegrex/sa1-psp"
---

The game's SH-4 code and overlays are translated ahead of time into C and compiled for the PSP, with graphics, sound and file access reimplemented on sceGu, sceAudio and sceIo. Sonic's full story runs on real hardware, with saves and audio; heavy stages drop frames to keep game speed. It needs a PSP-2000 or later with custom firmware and your own US v1.005 disc dump, and you build it yourself. Development is paused.

---
title: "DaedalusDC"
description: "2026 continuation of the 2008 Nintendo 64 emulator for Dreamcast."
updated: 2026-12-28
emulates: ["Nintendo 64"]
target: "dreamcast"
authors:
  - oreldes62-star
  - id: simpson474
    role: "2008 Dreamcast port"
  - id: strmnnrmn
    role: "Original Daedalus author"
  - id: azimer
    role: "HLE audio"
stage: released
status: "v32, tested in Flycast only"
technique: "MIPS to SH-4 dynarec, HLE audio, PowerVR rendering, native replacements for some game routines"
basedOn: "DaedalusDC R8 by Simpson474 (2008), from Daedalus PSP"
bios: none
source: "https://github.com/oreldes62-star/DaedalusDC"
---

It recompiles N64 code to SH-4, renders through the PowerVR and uses high-level audio emulation that can play notes on the AICA sound chip. Nineteen Ocarina of Time routines are replaced with native SH-4 versions. The user builds a disc from their own ROMs, and no games are included.

The author reports Super Mario 64 near full speed in Flycast, and Ocarina of Time playable with slowdown. The changelog gives 14.8 fps in Kokiri Forest in v29 and 29 fps for Smash Bros. at Hyrule in v26, both in Flycast. Not tried on a real console.

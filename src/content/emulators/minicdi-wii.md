---
title: "miniCDi"
description: "An experimental Philips CD-i emulator written in C++17, with builds for Wii, Wii U and 3DS."
updated: 2026-08-03
emulates: ["Philips CD-i"]
target: "wii"
authors: ["CatmanFan"]
stage: released
status: "Early public beta (v0.1-beta)"
technique: "Interpreter (Musashi 4.10 core for the 68070)"
basedOn: "Musashi; parts adapted from CeDImu and the MAME CD-i driver"
bios: required
source: "https://github.com/CatmanFan/miniCDi"
---

miniCDi emulates the CD-i's 68070 processor, using the Musashi 68000 core, along with its video and disc hardware. Only the Mono-I board type is fully supported; later board types boot but cannot run discs. Users must supply their own CD-i player system ROM and disc images.

No measured figures. The author says it may not reach full speed on all builds.

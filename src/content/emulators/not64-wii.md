---
title: "Not64"
description: "Extrems' long-running fork of the Wii64 Nintendo 64 emulator for Wii and GameCube."
updated: 2026-04-10
emulates: ["Nintendo 64"]
target: "wii"
authors:
  - extrems
  - id: team-wii64
    role: "Original Wii64 and Cube64"
stage: released
status: "Released, build 20260410, maintained"
technique: "Dynamic recompilation, with an optional interpreter"
basedOn: "Wii64 / Cube64 Beta 1.1 (Mupen64GC)"
bios: none
source: "https://github.com/extremscorner/not64"
website: "https://wiibrew.org/wiki/Wii64#Not64"
youtube:
  - url: https://www.youtube.com/watch?v=8QahFyeOj9g
    title: "How to Play N64 Games on Wii [2022]  (Not64 Tutorial)"
    channel: "FunkyScott47"
image: /images/emulators/not64-wii.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/Not64_Wii"
---

Not64 began as an experimental modification of Wii64 Beta 1.1, itself a port of Mupen64. It translates N64 machine code to PowerPC code as it runs, and recent builds have added larger ROM caches, exFAT improvements and gamma correction. No BIOS is needed.

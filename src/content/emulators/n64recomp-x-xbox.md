---
title: "N64Recomp-X"
description: "A PC tool that recompiles a user's own N64 ROM into a program for the original Xbox."
updated: 2026-11-08
emulates: ["Nintendo 64"]
target: "xbox"
authors:
  - techprogabe
  - id: wiseguy
    role: "N64Recomp"
stage: released
status: "Experimental release"
technique: "static recompilation with a high-level runtime and an interpreter for code not recompiled"
basedOn: "N64Recomp; built with nxdk"
bios: none
source: "https://github.com/TechProGabe/N64Recomp-X"
website: "https://github.com/TechProGabe/N64Recomp-X/releases"
---

The tool translates a game's code to C ahead of time and compiles it for the Xbox's Pentium III. A runtime replaces the N64's operating system, draws on the Xbox GPU and plays the audio. It needs a computer to build each game, the user's own ROM and an Xbox that runs homebrew.

The author's console test log reports Super Mario 64 at 29.9 fps, Super Smash Bros. at 59.9 fps, Pilotwings 64 at 53-59 fps and Ocarina of Time at its own 20 fps. GoldenEye 007 dips to about 40 fps in intense scenes, and runs at 12-34 fps when built from the ROM alone. The author says all 246 games tried build and 192 show frames in the xemu emulator, but far fewer run well.

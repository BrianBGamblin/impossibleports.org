---
title: "Dreamcart 64"
description: "Plays real Nintendo 64 cartridges on a Dreamcast through a home-built reader and a recompiler."
updated: 2026-11-14
emulates: ["Nintendo 64"]
target: "dreamcast"
authors: ["Throaty Mumbo"]
stage: released
status: "Public source and board files, no binary"
technique: "Dynamic recompiler (MIPS to SH-4) with a translation cache and high-level audio emulation"
basedOn: "N64Recomp as main reference; includes rabbitizer and mupen64plus-rsp-hle code"
bios: none
source: "https://github.com/ThroatyMumbo/Dreamcart"
website: "https://hackaday.com/2026/11/18/sega-dreamcast-plays-nintendo-64-cartridges/"
youtube:
  - url: https://www.youtube.com/watch?v=mrIwJNA4yfQ
    title: "Building a Cartridge Add-on for Dreamcast"
    channel: "Throaty Mumbo"
---

A cartridge reader based on an RP2350B microcontroller plugs into a controller port, and software on the Dreamcast translates the game's code for the SH-4. Translated code can be cached on an SD card in the reader to shorten later starts. It needs the self-built reader, original cartridges, and dcload-ip to start the program over a network.

No frame rates are published. The author lists Super Mario 64, Mario Kart 64, Kirby 64, Rayman 2, Cruis'n USA, Cruis'n World, Elmo's Number Journey and Tony Hawk's Pro Skater 2 as supported, Pokemon Stadium 2 as 'Barely', and Donkey Kong 64 as not supported.

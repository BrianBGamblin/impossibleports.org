---
title: "Bloom"
description: "An experimental PlayStation emulator for the Dreamcast that can read original PlayStation discs."
updated: 2025-04-04
emulates: ["PlayStation"]
target: "dreamcast"
authors:
  - paul-cercueil
  - id: bruceleeto
    role: "Contributor"
stage: upcoming
status: "Experimental, active, source only"
technique: "Dynamic recompiler (Lightrec with GNU Lightning), PowerVR renderer with optional software renderer"
basedOn: "PCSX ReARMed, Lightrec, GNU Lightning, OpenBIOS"
bios: optional
source: "https://github.com/pcercuei/bloom"
youtube:
  - url: https://www.youtube.com/watch?v=MXuSZGFUc_s
    title: "Bloom 2025-05-04 running Grandia"
    channel: "Paul Cercueil"
  - url: https://www.youtube.com/watch?v=Bf9oA1p5FII
    title: "Bloom running Digimon World 3"
    channel: "Paul Cercueil"
  - url: https://www.youtube.com/watch?v=0BbMtf-LgB4
    title: "FF8 retail copy on Bloom - 2024-06-07"
    channel: "Paul Cercueil"
image: /images/emulators/bloom-dreamcast.jpg
imageCredit:
  name: "Paul Cercueil"
  url: "https://www.youtube.com/watch?v=MXuSZGFUc_s"
---

It combines the PCSX emulator with Lightrec, which translates PlayStation MIPS code to the Dreamcast's SH-4 while running, and an experimental PowerVR renderer. It includes OpenBIOS, so a Sony BIOS is optional. Games load from original discs in the drive or from images on CD, IDE or SD, and the user must build it with KallistiOS.

Figures from the author's video descriptions: Digimon World 3 at 34-37 fps with 3D battles at about 14 fps (September 2024), Spyro 3 at about 8 fps (September 2024), and Vib-Ribbon at about 25 fps (August 2024). No newer author figures were found.

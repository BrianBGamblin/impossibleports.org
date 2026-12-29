---
title: "NJEMU"
description: "A set of Capcom and Neo Geo arcade emulators brought from the PSP to the PlayStation 2."
updated: 2026-12-27
emulates: ["Arcade", "Neo Geo", "Neo Geo CD"]
target: "ps2"
authors: ["Francisco Javier Trujillo Mata (fjtrujy)", "NJ", "phoe-nix"]
stage: released
status: "Released, in active development (v3.2.0)"
technique: "Storage-streamed graphics and sound caches with a native gsKit renderer; CPU emulation method not stated"
basedOn: "NJEMU for PSP by NJ, via phoe-nix's repository"
bios: required
source: "https://github.com/fjtrujy/NJEMU"
website: "https://fjtrujy.github.io/NJEMU/"
youtube:
  - url: https://www.youtube.com/watch?v=f8ateJG75og
    title: "Tutorial NJEMU para PS2: CPS1, CPS2 y Neo Geo MVS en tu consola — instalación y pruebas"
    channel: "ViZoR RetroGames"
image: /images/emulators/njemu-ps2.jpg
imageCredit:
  name: "ViZoR RetroGames"
  url: "https://www.youtube.com/watch?v=f8ateJG75og"
---

The PS2 version replaces the PSP graphics layer with one written for the Graphics Synthesizer, and streams CPS-2 and Neo Geo data from storage because larger games do not fit in the console's 32 MB of memory. The user supplies the games, and Neo Geo and Neo Geo CD also need a BIOS file.

The developer posted Final Fight and Cadillacs and Dinosaurs (CPS-1) as running at full speed on a PS2. The author's own October 2026 profiling of Metal Slug 3 on a real PS2 measured about 21-22 ms per frame in busy scenes, short of 60 fps, while a lighter scene kept its normal pace.

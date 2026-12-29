---
title: "NJEMU"
description: "A set of four arcade and Neo Geo emulators written for the PSP and still updated."
updated: 2026-12-27
emulates: ["Arcade", "Neo Geo", "Neo Geo CD"]
target: "psp"
authors: [nj, phoe-nix, francisco-javier-trujillo-mata]
stage: released
status: "Released, active (v3.2.0)"
technique: "Streaming graphics cache, native PSP GU renderer, optional Media Engine audio"
basedOn: "NJ's original PSP emulators, with MAME as reference"
bios: required
source: "https://github.com/fjtrujy/NJEMU"
website: "https://fjtrujy.github.io/NJEMU/"
image: /images/emulators/njemu-psp.jpg
imageCredit:
  name: "GameBrew"
  url: "https://www.gamebrew.org/wiki/NJEMU_PSP"
---

NJEMU streams large CPS-2 and Neo Geo graphics sets from the memory stick in 64 KB blocks, because many games need more memory than the PSP has. Some CPS-2 and Neo Geo games must first be converted to cache files. The current version runs from one build on the PSP-1000 and later models, and can produce sound on the Media Engine.

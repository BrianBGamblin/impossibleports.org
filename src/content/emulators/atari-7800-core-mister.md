---
title: "Atari 7800 Core"
description: "The Atari 7800 for MiSTer, which also plays Atari 2600 games."
updated: 2026-05-30
emulates: ["Atari 7800", "Atari 2600"]
plays: all
playsNot: [elevator-agent-atari2600, galagon-atari2600, lady-bug-arcade-atari2600, mappy-atari2600, star-castle-arcade-atari2600, turbo-arcade-atari2600, zaxxon-arcade-atari2600, zoo-keeper-atari2600]
target: mister
authors: [kitrinx, trebor68]
stage: released
status: "Official MiSTer core"
technique: "FPGA recreation"
bios: optional
source: "https://github.com/MiSTer-devel/Atari7800_MiSTer"
youtube:
  - url: https://www.youtube.com/watch?v=MMBeNPB7ptg
    title: "MiSTer (FPGA) Atari 7800:  Tiger Heli"
    channel: "NML32"
  - url: https://www.youtube.com/watch?v=Mhe6egSI5ww
    title: "MiSTer (FPGA) Atari 7800:  Countermeasure 2"
    channel: "NML32"
image: /images/emulators/atari-7800-core-mister.jpg
imageCredit:
  name: "NML32"
  url: "https://www.youtube.com/watch?v=MMBeNPB7ptg"
---

The README says it runs the complete Atari 7800 retail library. It also replaced MiSTer's separate Atari 2600 core, but cannot run 2600 games that rely on an ARM processor in the cartridge, as many modern ones do.

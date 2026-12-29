---
title: "PlayStation Core"
description: "A PlayStation core for the Analogue Pocket, based on the MiSTer PSX core."
updated: 2026-12-25
emulates: ["PlayStation"]
plays: all
target: analoguepocket
authors:
  - guardiansoul
  - id: robert-peip
    role: "MiSTer PSX core"
stage: released
status: "v0.6.5, released"
basedOn: "MiSTer PSX core by Robert Peip and contributors"
technique: "The MiSTer PSX core adapted to the Pocket's smaller FPGA and memory chips, with a small RISC-V CPU that reads cue files"
bios: required
source: "https://github.com/GuardianSoul/openfpga-PlayStation"
website: "https://guardiansoul.github.io/openfpga-PlayStation/compatibility.html"
image: /images/emulators/playstation-core-analoguepocket.jpg
imageCredit:
  name: "Retro Dodo"
  url: "https://retrododo.com/we-finally-have-a-playstation-core-working-on-the-analogue-pocket/"
---

The core runs PlayStation disc images on the Pocket, with save states, multi-disc games, DualShock support and a memory card for each game. Since version 0.6.0 its timing has been measured against a real PAL console. A public list tracks how individual games run, and users still report freezes in some of them.

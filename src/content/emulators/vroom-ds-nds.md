---
title: "Vroom-DS"
description: "An experimental MSX turbo R emulator that needs a DSi."
updated: 2026-11-29
emulates: ["MSX turbo R"]
target: "nds"
authors: ["Dave Bernazzani (wavemotion-dave)"]
stage: released
status: "Released, v1.1a, experimental"
technique: "Interpreter with speed-oriented CPU shortcuts and direct writes to video memory"
basedOn: "fMSX by Marat Fayzullin; shares code with the author's Hachibitto"
bios: required
source: "https://github.com/wavemotion-dave/Vroom-DS"
website: "https://github.com/wavemotion-dave/Vroom-DS/releases"
image: /images/emulators/vroom-ds-nds.jpg
imageCredit:
  name: "wavemotion-dave"
  url: "https://github.com/wavemotion-dave/Vroom-DS"
---

Vroom-DS trades accuracy and video timing for CPU speed to keep up with the turbo R's R800 processor. It runs only in DSi mode, not on a DS or DS Lite. Users must supply two system files: the Panasonic FS-A1GT firmware and a kanji font ROM.

The author says speed is not fully accurate: some games play fine and others slow down. The author names Daraiayu Taikenban as a heavy case with glitches and poor PCM sound, and says of the turbo R that the emulator will 'get the job done. Barely.'

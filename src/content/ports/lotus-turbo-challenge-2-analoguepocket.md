---
title: "Lotus Turbo Challenge 2"
description: "The Acorn Archimedes version of the racing game, statically recompiled for the Analogue Pocket."
updated: 2026-12-14
game: "Lotus Turbo Challenge 2"
platform: "Acorn Archimedes"
target: analoguepocket
authors: ["Buyukcaglar"]
stage: released
status: "v1.1"
basedOn: "Static recompilation of the Archimedes program, running on openfpgaOS by ThinkElastic"
ownFiles: true
source: "https://github.com/Buyukcaglar/PocketLotus2"
image: /images/ports/lotus-turbo-challenge-2-analoguepocket.jpg
imageCredit:
  name: "Buyukcaglar"
  url: "https://github.com/Buyukcaglar/PocketLotus2"
---

The original ARM program is translated to C and rebuilt for the RISC-V soft CPU of openfpgaOS. The game and its sound keep their 50 Hz rate, though a picture is sometimes skipped. It adds link cable play between two Pockets, which the author has not yet tested on two real units; the courses on the second disk are also untested.

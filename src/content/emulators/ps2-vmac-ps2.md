---
title: "PS2-vMac"
description: "Mini vMac port that runs a Macintosh Plus on the PlayStation 2."
updated: 2026-11-16
emulates: ["Macintosh"]
target: "ps2"
authors: ["smiluredev", "Mini vMac authors"]
stage: released
status: "Experimental, v1 released"
basedOn: "Mini vMac"
bios: required
source: "https://github.com/smiluredev/PS2-vMac"
website: "https://github.com/smiluredev/PS2-vMac/releases/tag/v1"
image: /images/emulators/ps2-vmac-ps2.jpg
imageCredit:
  name: "smiluredev"
  url: "https://github.com/smiluredev/PS2-vMac/releases/tag/v1"
---

It draws the Macintosh screen through gsKit, plays sound through audsrv, and takes input from a DualShock 2 or a USB keyboard and mouse. The user has to supply a Macintosh Plus ROM and system disk images, loaded from USB or memory card.

No frame rates are given. The author says System 4.1 and System 6.0.8 were tested and run well, and that the emulator can freeze.

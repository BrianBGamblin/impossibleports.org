---
title: "DreamSwan"
description: "WonderSwan and WonderSwan Color emulator written from scratch for Dreamcast."
updated: 2026-12-01
emulates: ["WonderSwan", "WonderSwan Color"]
target: "dreamcast"
authors: ["Alfonso M. González 'Ryo Suzuki' (SEGASaturno)"]
stage: released
status: "Beta v0.9, not yet verified on real hardware"
technique: "Interpreter, PowerVR tile and sprite rendering"
basedOn: "Original core written from public WonderSwan documentation"
bios: none
source: "https://github.com/segasaturno-hash/dreamswan-dreamcast"
website: "https://www.segasaturno.com"
image: /images/emulators/dreamswan-dreamcast.jpg
imageCredit:
  name: "SEGASaturno"
  url: "https://github.com/segasaturno-hash/dreamswan-dreamcast"
---

It interprets the WonderSwan's V30MZ CPU, draws tiles and sprites as PowerVR quads and outputs sound through the AICA chip. Games up to 16 MB are read from disc in parts, and saves go to the VMU. The release is a Windows kit that builds a disc from the user's own games, and the author developed it with Claude as a programming assistant.

The author says most games run at full speed in Flycast, some heavy ones may be tight on a real Dreamcast, and the 16 MB Beat Mania runs at about 88-100% during songs. No real-hardware measurements.

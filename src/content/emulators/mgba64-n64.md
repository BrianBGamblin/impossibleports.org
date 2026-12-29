---
title: "mgba64"
description: "A work-in-progress Game Boy Advance emulator for the Nintendo 64."
updated: 2026-10-01
emulates: ["Game Boy Advance"]
target: "n64"
authors: ["Greg Holman"]
stage: released
status: "Source only, work in progress"
technique: "dynamic recompilation (ARM/Thumb to MIPS) with interpreter fallback"
basedOn: "mGBA 0.11.0 by Jeffrey Pfau and contributors"
bios: none
source: "https://github.com/greg-holman/mgba64"
---

mgba64 uses a reduced mGBA core with a recompiler that translates ARM and Thumb code to the N64's MIPS processor. It pages large GBA games from the cartridge and uses the N64's RDP for part of the graphics work. A converter packages your own GBA ROM as an N64 image for a flash cartridge.

The author says it runs on N64 hardware but does not consistently reach full speed. In one Mega Man Battle Network room the author measured about 24 emulated frames per second on a console, or about 25 with an experimental option, with 6 to 7 frames per second drawn. That measurement predates the published source.

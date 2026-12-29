---
title: "ps1-cdi"
description: "Runs Philips CD-i homebrew and test programs on a PlayStation."
updated: 2026-12-28
emulates: ["Philips CD-i"]
target: "ps1"
authors: ["Rix (rixnobis)"]
stage: released
status: "Early, v0.9.9; no commercial title known to run"
technique: "68000 to MIPS dynamic recompilation with an interpreter fallback; high-level emulation of the CD-i's OS-9 system calls"
bios: none
source: "https://github.com/rixnobis/ps1-cdi"
image: /images/emulators/ps1-cdi-ps1.jpg
imageCredit:
  name: "rixnobis"
  url: "https://github.com/rixnobis/ps1-cdi"
---

The program's 68000 code is translated to the PlayStation's CPU, and its calls to the CD-i's OS-9 system are answered by native code. The player's chips are not emulated, so a program that bypasses the system stops with a message. No CD-i ROM is needed.

The author measured 6.6 million 68000 instructions per second translated, against 0.31 million interpreted, while unpacking a picture on a SCPH-1001. TwBurn's controller test runs at 60 fields per second there; the author's side-scrolling test with four moving figures runs at 20 steps per second.

---
title: "gpSP"
description: "The Game Boy Advance emulator for PSP by Exophase, built around a dynamic recompiler."
updated: 2007-04-07
emulates: ["Game Boy Advance"]
target: "psp"
authors: ["Exophase"]
stage: released
status: "Released, original version no longer developed"
technique: "Dynamic recompilation"
bios: required
source: "https://github.com/PSP-Archive/gpsp"
website: "https://gpsp-dev.blogspot.com/2007/03/"
---

gpSP recompiles the GBA's ARM and Thumb code to the PSP's MIPS CPU, mapping every GBA register to a native one. ROMs up to 32 MB are paged in from the memory stick when unzipped. It needs a GBA BIOS image supplied by the user.

No frame-rate measurement found. GameBrew's guide says many games run at full speed without frameskip, while more demanding ones need it. Exophase wrote in March 2007 that there was still room to make it faster for certain games.

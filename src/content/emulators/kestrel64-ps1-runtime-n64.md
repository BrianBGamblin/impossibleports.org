---
title: "Kestrel64 PS1 Runtime"
description: "A PlayStation runtime for the N64, shown running Tekken 3 on a real console."
updated: 2026-11-04
emulates: ["PlayStation"]
target: "n64"
authors: ["celgadis84 (celgasoft)"]
stage: upcoming
status: "Work in progress, no public build"
technique: "Dynamic recompilation, high-level kernel emulation, RSP microcode for graphics"
basedOn: "kestrel64-sdk (author's own N64 SDK)"
bios: none
website: "https://github.com/celgadis84/Kestrel64-SDK-public"
youtube:
  - url: https://www.youtube.com/watch?v=3RZ5gSGk6aw
    title: "Tekken 3 (PlayStation) running on a real Nintendo 64"
    channel: "celgasoft"
image: /images/emulators/kestrel64-ps1-runtime-n64.jpg
imageCredit:
  name: "celgasoft"
  url: "https://www.youtube.com/watch?v=3RZ5gSGk6aw"
---

PlayStation game code runs on the N64's CPU through a dynamic recompiler, and PS1 graphics commands are converted into RDP drawing by custom RSP microcode. The PS1 kernel is reimplemented at a high level, so no BIOS is needed. It is built on the author's own kestrel64-sdk and has only been shown with Tekken 3, for which users would need their own copy.

The author states about 12 FPS in fights on a real N64 (November 2026 video description).

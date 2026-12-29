---
title: "z486"
description: "A 486-class PC core for MiSTer with a built-in floating-point unit."
updated: 2026-12-28
emulates: ["DOS PC"]
target: mister
authors: ["nand2mario"]
stage: released
status: "Released"
basedOn: "The author's own z486 CPU, previously named z386x"
technique: "FPGA core in SystemVerilog"
website: "https://nand2mario.github.io/posts/2026/z486/"
youtube:
  - url: https://www.youtube.com/watch?v=tCnGu9CgMwg
    title: "Mister FPGA: Z486 Core Test"
    channel: "Ace1000ks1975"
  - url: https://www.youtube.com/watch?v=n7l8VBfmVOs
    title: "MiSTer FPGA Z486 Strike Commander (1993)"
    channel: "Ace1000ks1975"
image: /images/emulators/z486-mister.jpg
imageCredit:
  name: "Ace1000ks1975"
  url: "https://www.youtube.com/watch?v=tCnGu9CgMwg"
---

z486 is an FPGA PC core built around an x86 processor with an integrated FPU running at 90 MHz on the DE10-Nano. The author measures 54.5 fps in the maximum-detail DOOM timedemo and 18.2 fps in Quake with the 20261228 release, and lists DOS, Windows 3.11, Windows 95 and Windows NT 4.0 as supported. That release uses the board's own DDR3 memory, so no SDRAM module is needed.

---
title: "SPARCstation 20 Core"
description: "A dual-processor Sun SPARCstation 20 workstation core for MiSTer."
updated: 2026-11-19
emulates: ["SPARCstation"]
target: mister
authors: ["danifunker (Dani Sarfati)"]
stage: released
status: "Released"
basedOn: "Written from scratch according to the README, using OpenBIOS for the boot ROM and the Wish7990 Ethernet core"
technique: "FPGA core written in SystemVerilog"
bios: optional
source: "https://github.com/MiSTer-devel/SunSparcStation20_MiSTer"
---

This core recreates a Sun SPARCstation 20 with two SuperSPARC-compatible CPUs at 60 MHz, plus SCSI, Ethernet, audio and a 1024x768 8-bit display. The README lists NetBSD 11, Solaris 8 and NeXTSTEP 3.3 as tested. Under the supplied OpenBIOS, NetBSD's multiprocessor kernel does not start the second CPU; it does with Sun's own boot PROM.

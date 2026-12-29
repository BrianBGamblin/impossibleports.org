---
title: "Cave CV1000 Core"
description: "Cave's SH-3 arcade shooter board, with processor, graphics and sound all in the FPGA."
updated: 2026-12-19
emulates: ["Arcade"]
target: mister
authors: ["Raki (ika-musume)"]
stage: released
status: "Four games officially released"
technique: "All-FPGA recreation. The README says the blitter logic was rebuilt from the original board's FPGA bitstream so that drawing timing matches"
bios: none
source: "https://github.com/ika-musume/ikacore_CV1k"
website: "https://misterfpga.org/viewtopic.php?t=10529"
youtube:
  - url: https://www.youtube.com/watch?v=GxKV8eZClA0
    title: "MiSTer FPGA - RAKI CV1k core - Mushihime Sama"
    channel: "majisu"
  - url: https://www.youtube.com/watch?v=wySrXGMKM68
    title: "MiSTer FPGA Arcade Cave CV1000 (beta) - Ibara"
    channel: "RGM - Random Gaming Moments"
image: /images/emulators/cave-cv1000-core-mister.jpg
imageCredit:
  name: "majisu"
  url: "https://www.youtube.com/watch?v=GxKV8eZClA0"
---

Raki's core recreates the Cave CV1000-B board, including its SH-3 processor, blitter and sound chip, entirely in the FPGA. A test build for supporters appeared in August 2026 and the public repository now includes a build. The released games are Ibara, Mushihimesama, Pink Sweets and DoDonPachi Dai-Fukkatsu Black Label.

---
title: "Capcom ZN Core"
description: "Capcom's PlayStation-based ZN-1 and ZN-2 arcade boards on the Analogue Pocket."
updated: 2026-12-20
emulates: ["Arcade"]
target: analoguepocket
authors: ["EmDav", "XelaNotPu"]
stage: released
status: "ZN-2 v0.1.1 and ZN-1 v0.3.3"
basedOn: "XelaNotPu's ZN MiSTer cores, PSX_MiSTer by Robert Peip, GuardianSoul's PlayStation core for the Pocket (ZN-1) and Laxer3A's PSX core (ZN-2)"
technique: "FPGA core ports of PlayStation-derived arcade hardware"
bios: required
source: "https://github.com/emdavfpga-code/openFPGA-Capcom-ZN2"
image: /images/emulators/capcom-zn-core-analoguepocket.jpg
imageCredit:
  name: "EmDav"
  url: "https://github.com/emdavfpga-code/openFPGA-Capcom-ZN2"
---

Two cores cover five ZN-1 games, including Street Fighter EX Plus and Star Gladiator, and seven ZN-2 games, including Street Fighter EX2 Plus, Rival Schools and Strider 2. The ZN-1 core disables movie decoding, simplifies the sound chip and does not meet all FPGA timing checks, so results may vary between devices. Both are early releases.

---
title: "3DO Core"
description: "The 3DO console running on the Analogue Pocket."
updated: 2026-12-27
emulates: ["3DO"]
target: analoguepocket
authors: ["RetroDriven", "3DO_MiSTer contributors"]
stage: released
status: "v1.0.0-beta.2"
basedOn: "3DO_MiSTer, with trapexit's Opera Boot"
technique: "FPGA core port using external video memory, read-ahead and buffered writes"
bios: optional
source: "https://github.com/RetroDriven/3DO-Pocket"
---

This port of the MiSTer 3DO core loads single-track ISO and BIN/CUE images, with per-game saves and disc changes. It includes the open-source Opera Boot ROM, so a retail BIOS is optional. The author says some games run slowly or have video and audio problems.

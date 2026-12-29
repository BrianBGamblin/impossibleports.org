---
title: "Daytona USA"
description: "The Saturn Daytona USA running natively on the PSP via the Hornet PC port."
updated: 2026-12-23
game: "Daytona USA"
platform: "Saturn"
target: "psp"
authors: ["fraaaaa4"]
stage: released
status: "v1.1"
basedOn: "Hornet by danisandoval (Ghidra decompilation hand-ported to C++)"
ownFiles: true
source: "https://github.com/fraaaaa4/hornetPSP"
---

Hornet PSP builds danisandoval's native C++ reimplementation of the Saturn Daytona USA for the PSP, with a GE renderer and VFPU geometry. It runs at 30 or 20 fps and uses a longer draw distance that adapts to spare frame time. It reads game data from your own Daytona USA (USA) Saturn disc as a CHD placed next to the EBOOT, on a PSP that runs homebrew.

---
title: "The Punisher"
description: "Capcom's arcade beat 'em up, statically translated to native Saturn code."
updated: 2026-12-10
game: "The Punisher"
platform: "Arcade"
target: saturn
authors: ["Wesker the AI (wesker-the-ai)"]
stage: "released"
status: "v1.0.2; the whole game with 1-2 players, some slowdown in busy scenes"
basedOn: "Static translation of the arcade's 68000 code"
ownFiles: true
source: "https://github.com/wesker-the-ai/the-punisher-saturn"
website: "https://wesker-the-ai.github.io/the-punisher-saturn/"
youtube:
  - url: https://www.youtube.com/watch?v=TK17uNpTp5A
    title: "The Punisher - Sega Saturn - v1.0 release"
    channel: "Wesker the AI"
  - url: https://www.youtube.com/watch?v=zkNRRQL5rO0
    title: "O JUSTICEIRO CHEGOU AO SEGA SATURN! THE PUNISHER EM PORT NATIVO!"
    channel: "Canal do Mel\u00e3o"
image: /images/ports/the-punisher-saturn.jpg
imageCredit:
  name: "Wesker the AI"
  url: "https://www.youtube.com/watch?v=TK17uNpTp5A"
---

The arcade program runs as C on a new runtime that uses VDP1, VDP2, the SCSP, the CD block and both SH-2s. It has all six stages, 1-2 players and the arcade's options. A browser patcher builds the disc from your own MAME sets and regenerates the music from a model of the sound board. It needs the 4MB RAM cart.

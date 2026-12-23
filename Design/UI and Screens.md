---
tags: [design]
category: "Design"
status: Draft
updated: "2026-12-23"
---
# UI and Screens

Back to [[00 Design Index]]

Every screen and HUD element, what it shows and when. Most Roblox players are on phones, so design for a small touch screen first.

| Screen | What it shows | Opened by | Status |
| --- | --- | --- | --- |
| HUD | | always on | Idea |
| Leaderboards | Three boards in the world: the top 10 of all time for Scroll Power, Money Generated and Memes Caught. Gold, silver and bronze for the top 3. See [[Leaderboards]]. | always visible in the hub | Built |
| Meme index | All 12 worlds with their 8 memes as 3D models on cards in their rarity color, progress per world and in total. Tapping a card shows it bigger with rarity, world and spawn chance. Memes not caught yet are black shapes named ???. | the Index button on the left side, with a red count of new memes | Built |
| Start screen | Dark full-screen background, the title "Scroll For Memes", a big green Play button and a smaller Settings button under it. Play fades the screen out and starts the game. No music, sound effects or other animation. | joining the game | Built |

Status values: Idea, Planned, Built, Cut.

## Rules
- Buttons big enough for a thumb, nothing important in the screen corners where phones cut off.
- Works with touch, mouse and keyboard, and gamepad.

## Where it is in the code
- Start screen: `StartScreenClientService` in the game repo, under `Modules/Systems/UI/StartScreenSystem`. As of 2026-12-19 it is on the branch `claude/start-screen`, not merged. Systems that begin with the game connect to its `Played` event.
- Meme index: `Modules/Systems/UI/MemeIndexSystem`, on the branch `claude/starting-area`, not merged. It reads names, rarities and chances from `MemeCatalog` and shows the same models that walk in the valley, so new memes appear by themselves. World names and colors are in `WorldLooks`.
- When a meme is caught, call `MemeIndexServerService:MarkFound(player, memeName)` on the server, and for each saved meme when a player joins.
- To try the index, press Play in Studio and type `/findmeme all` in chat, or `/findmeme` and a name. The command does not exist outside Studio.

![[meme-index.jpg]]

## Open questions
- What does the start screen's Settings button open? It does nothing yet.
- Should the meme index remember found memes itself, or read them from the saved caught memes? Nothing saves them yet, so it starts empty every time you join.

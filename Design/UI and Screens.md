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
| Meme index | The memes of each world, 8 per world. Look not approved yet, see Open questions. | Index button on the side of the screen | Planned |
| Start screen | Dark full-screen background, the title "Scroll For Memes", a big green Play button and a smaller Settings button under it. Play fades the screen out and starts the game. No music, sound effects or other animation. | joining the game | Built |

Status values: Idea, Planned, Built, Cut.

## Rules
- Buttons big enough for a thumb, nothing important in the screen corners where phones cut off.
- Works with touch, mouse and keyboard, and gamepad.

## Where it is in the code
- Start screen: `StartScreenClientService` in the game repo, under `Modules/Systems/UI/StartScreenSystem`. As of 2026-12-19 it is on the branch `claude/start-screen`, not merged. Systems that begin with the game connect to its `Played` event.

## Open questions
- What does the start screen's Settings button open? It does nothing yet.
- Meme index look: Matthew asked for the button and for memes shown per world on 2026-12-23. Claude's mockup is waiting for approval. In it, memes the player hasn't caught show as black shapes named ???, with progress per world. Names and shapes in the picture are stand-ins.

![[index-mockup.jpg]]

---
tags: [design]
category: "Design"
status: Draft
updated: "2026-12-23"
---
# Memes and Rarities

Back to [[00 Design Index]]

Which rarities each world has, how memes spawn, and how they cross the valley of the [[Starting Area]]. Catching them is in [[Scroll to Catch]].

## Rarities per world
Matthew's rule, 2026-12-23: each of the 12 worlds has 8 different memes.

| Worlds | Common | Uncommon | Rare | Epic | Legendary | Mythic | Secret |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 to 4 | 3 | 2 | 1 | 1 | 1 | | |
| 5 to 8 | | 3 | 2 | 1 | 1 | 1 | |
| 9 to 12 | | | 3 | 2 | 1 | 1 | 1 |

- The spawn chance depends on the rarity.
- The rarity shows above each meme, in that rarity's color.

## Walking
- Memes come out of one tunnel, cross the valley and go into the tunnel on the other side. If nobody catches them they disappear.
- Seen from the launch line, a world's first tunnels send memes left to right, and its second tunnels right to left. The same in every world.

## In the code
- Branch `claude/starting-area` (not merged), `Modules/Systems/Gameplay/MemeSystem`. Memes are plain gray blocks until Matthew approves the look.
- `MemeCatalog` holds names, rarities and chances. The names and chances in it are Claude's proposal, not approved yet.
- Each tunnel sends a meme every 3 to 5 seconds, walking 10 studs a second. Claude picked these. They are constants in `MemeServerService`.
- The server picks the meme. A walking meme is an entry in `ReplicatedStorage.WalkingMemes`, named by its id, and each player's game draws it.
- For catching, on the server: `MemeServerService:GetMemePosition(id)` says where a meme is, and `RemoveMeme(id)` takes it away and returns its name, or nil if it is already gone. Then add 1 to MemesCaught, see [[Leaderboards]].

## Open questions
- 2026-12-23: Matthew wants real memes from 2024 to 2026 instead of the invented names: 96, no repeats, all 3D, and none that are inappropriate or against the Roblox rules. If one is doubtful, ask Matthew first. Claude proposed a list, waiting for approval. The chances and blocky look were shown and not commented on. Mockup of the look:

![[memes-mockup.jpg]]

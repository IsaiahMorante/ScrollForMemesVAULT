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
- Branch `claude/starting-area` (not merged), `Modules/Systems/Gameplay/MemeSystem`.
- `MemeCatalog` holds names, rarities and chances. The exact chances are Claude's proposal. Matthew saw them and has not commented.
- Every meme is a 3D model built from blocks by code, with no uploaded assets. `MemeLooks` says what each one looks like (a head, a torso, legs, arms, tail and colors), and `MemeBodies` builds it. To change a meme, change its entry in `MemeLooks`.
- `createRarityLabel` holds the look of the rarity label. Only walking memes get one, so the index stays clean.
- Each tunnel sends a meme every 3 to 5 seconds, walking 10 studs a second. Claude picked these. They are constants in `MemeServerService`.
- The server picks the meme. A walking meme is an entry in `ReplicatedStorage.WalkingMemes`, named by its id, and each player's game draws it.
- For catching, on the server: `MemeServerService:GetMemePosition(id)` says where a meme is, and `RemoveMeme(id)` takes it away and returns its name, or nil if it is already gone. Then add 1 to MemesCaught, see [[Leaderboards]].

## The memes
Real memes and brainrots from 2024 to 2026, listed in [[Content List]]. Matthew approved the list on 2026-12-23. The rule for adding more: nothing inappropriate or against the Roblox rules, and ask Matthew about doubtful ones.

- In, after asking Matthew: Tralalero Tralala, only the shark, without the original audio (it swears) and without a Nike logo on the shoes.
- Left out by Matthew: Tung Tung Tung Sahur, Moo Deng, Punch the Monkey, 67 and Steve the orange fish.

![[memes-valley.jpg]]

![[memes-worlds-1-to-4.jpg]]

![[memes-worlds-5-to-8.jpg]]

![[memes-worlds-9-to-12.jpg]]

## Open questions
- Does Matthew like how each meme looks? The models are in, waiting for feedback.
- Is Matthew happy with the exact spawn chances?

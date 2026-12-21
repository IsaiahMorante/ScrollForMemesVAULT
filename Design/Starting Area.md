---
tags: [design]
category: "Design"
status: Built
updated: "2026-12-21"
---
# Starting Area

Back to [[00 Design Index]]

The map players join: a hub, and a long sunken valley of worlds where the memes walk around. Bright, blocky, checkered and studded, like the reference games Matthew sent. For what happens in the valley, see [[Scroll to Catch]].

![[starting-area-overview.jpg]]

## Hub
- 256 x 256 studs of grass with stepped dirt cliffs around it. North is -Z.
- Spawn is at the south end, facing the giant blank phone in the middle and the valley behind it.
- Four fenced meme pens, one per corner. Caught memes will go there. Each has a gate and a blank board.
- The west and east gateways are kept for future areas. Rocks block them. Delete a gate's `Blockade` model to open it.
- There are no shop spots now, because the pens took the four squares. There is free grass beside the west and east paths.

## Valley
- Starts at the orange launch line on the hub's north edge. The floor is 32 studs below the hub, 160 wide and 1,920 long.
- Players can drop in. Stairs on the west side lead back up.
- 12 worlds of 160 studs each, nearest first: Meadow, Blossom, Savanna, Jungle, Desert, Snow, Swamp, Ocean, Mushroom, Candy, Volcano, Crystal. Matthew asked for many worlds. Claude picked the names, themes and order, so they are open to change.
- The middle 100 studs or so stay clear for walking memes. Each world has four cave mouths in its walls, decoration only.

![[starting-area-valley.jpg]]
![[starting-area-far-worlds.jpg]]

## How it is built
- In ScrollForMemesRojo on the branch `claude/starting-area`, not merged as of 2026-12-21.
- `tools/map/build-starting-area.luau` writes `StartingArea.rbxm`. `tools/map/worlds.luau` lists the worlds: add an entry to add a world. Run `lune run tools/map/build-starting-area` after a change.
- Don't edit StartingArea by hand in Studio. The next run or sync replaces it.
- About 2,800 parts. The stud look comes from two materials in MaterialService, `Studs` and `StudsChecker`.

## Open questions
- Is each pen for one player, or shared?
- Where do the shops go, and what do they sell?
- How does it run on a phone? Not tested yet.

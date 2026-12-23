---
tags: [design]
category: "Design"
status: Built
updated: "2026-12-23"
---
# Starting Area

Back to [[00 Design Index]]

The map players join: a hub, and a long sunken valley of worlds where the memes walk around. Bright, blocky, checkered and studded, like the reference games Matthew sent. For what happens in the valley, see [[Scroll to Catch]].

![[starting-area-overview.jpg]]

## Hub
- 224 x 72 studs of grass with stepped dirt cliffs all the way around, open only to the north where the valley starts. North is -Z.
- Six fenced meme pens in one row near the scrolling area, 50 studs back from the orange launch line and right in front of the south mountain, 24 x 32 studs each with 12 studs between them. Caught memes will go there. Each has its own color, a gate facing the valley, and a blank board.
- A path runs past the pen gates. Spawn is between the pens and the launch line, facing the valley.
- The west and east gateways and their rock piles were removed on 2026-12-22. A new area would need an opening cut in the cliffs again.
- Three leaderboards stand flush against the mountain west of the launch line, facing the pens. See [[Leaderboards]].
- There are no shop spots, and no open field for them since the mountain moved up behind the pens on 2026-12-22.

![[starting-area-pens.jpg]]

## Valley
- Starts at the orange launch line on the hub's north edge. The floor is 16 studs below the hub, 80 wide and 976 long. The first 16 studs are extra ground, so the first tunnels are about 46 studs from the line and easy to see.
- Players can drop in, but the floor is too deep to jump back up. The ledges on the sides are 20 studs above the hub, too high to jump on.
- The mountains on both sides rise in steps of 8 studs to 36 studs, the same height as the hub's mountain, and the two slope into each other at the launch line.
- 12 worlds of 80 studs each, nearest first: Meadow, Blossom, Savanna, Jungle, Desert, Snow, Swamp, Ocean, Mushroom, Candy, Volcano, Crystal. Matthew asked for many worlds. Claude picked the names, themes and order, so they are open to change.
- The middle 50 studs or so stay clear for walking memes. Each world has two pairs of tunnels in its walls, and memes walk between them, see [[Memes and Rarities]].

![[starting-area-valley.jpg]]
![[starting-area-launch-line.jpg]]
![[starting-area-far-worlds.jpg]]

## How it is built
- In ScrollForMemesRojo on the branch `claude/starting-area`, not merged as of 2026-12-22.
- `tools/map/build-starting-area.luau` writes `StartingArea.rbxm`. `tools/map/worlds.luau` lists the worlds: add an entry to add a world. Run `lune run tools/map/build-starting-area` after a change.
- `SCALE` in the build script resizes the whole map at once. It is 0.5, so a pen fence is about 3 studs tall next to a 5-stud character. The numbers in the script are map units, twice the studs in this note.
- Don't edit StartingArea by hand in Studio. The next run or sync replaces it.
- About 3,100 parts. The stud look comes from two materials in MaterialService, `Studs` and `StudsChecker`.

## Open questions
- Should players be able to go down into the valley, and how do they get back up?
- Is each pen for one player, or shared?
- Where do the shops go, and what do they sell?
- How does it run on a phone? Not tested yet.

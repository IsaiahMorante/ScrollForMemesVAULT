---
tags: [tech, leaderboards]
category: "Tech"
updated: "2026-12-23"
---
# Leaderboards

Back to [[00 Tech Index]]

Three leaderboards Matthew asked for on 2026-12-23: Scroll Power, Money Generated and Memes Caught. This note says how other systems feed them and how they save.

## State
- The counting, saving and ranking code is on the branch `claude/starting-area` (not merged).
- The boards are built, against the mountain west of the launch line. The map script places parts tagged `LeaderboardScreen` with a `StatName` attribute, and `_LeaderboardScreens` fills them in.
- To try them, press Play in Studio and type `/addstat MemesCaught 5` in chat. The command does not exist outside Studio.
- Nothing in the game earns these stats yet.

## Feed a stat
On the server, from a mediator or setup in the earning system's `Implementation` folder:

```lua
LeaderboardServerService:AddStat(player, "MemesCaught", 1)
LeaderboardServerService:AddStat(player, "MoneyGenerated", amountEarned)
LeaderboardServerService:SetStat(player, "ScrollPower", newPower)
```

- `AddStat` is for totals that only grow. `SetStat` replaces the number, so it can go down.
- Saving and ranking happen by themselves. Don't add another save for these three.
- The code is `Modules/Systems/Progression/LeaderboardSystem`. The list of stats, with colors, is in `LeaderboardCatalog`.
- For the boards: `GetTopEntries(name)` returns the top 10, and `EntriesChanged` fires when it changes.

## How it saves
- Each player has one key, `User_<id>`, in the data store `PlayerStats`. Each board has an ordered data store, `Leaderboard_<name>`.
- Saves run about every 2 minutes, when a player leaves, and when a server closes. Boards read other servers' scores about every minute. Players in the same server update within about a second.
- Studio uses separate stores ending in `_Studio`, so testing never touches the real boards.
- Renaming a stat's `Name` starts that board from zero. `DisplayName` is safe to change.

## Before release
- Studio saving is off until someone turns on Enable Studio Access to API Services (Game Settings > Security). Until then real saving is untested.

## Open questions
- Does money generated count everything ever earned, even after spending? The code assumes yes. Not confirmed by Matthew.
- Is scroll power a level that can go down, or a total?

---
tags: [changelog]
category: "Home"
---
# Changelog

Back to [[Home]]

Jump to a day: [[Changelog#2026-12-23|2026-12-23]] · [[Changelog#2026-12-22|2026-12-22]] · [[Changelog#2026-12-21|2026-12-21]] · [[Changelog#2026-12-20|2026-12-20]] · [[Changelog#2026-12-19|2026-12-19]]

# 2026-12-23

## 2026-12-23 – 96 real memes in 3D with rarity labels
- What: on the branch `claude/starting-area` (not merged), replaced the gray blocks with 3D models of 96 real memes, 8 per world, and put the rarity in its color above every walking meme. The meme index shows the same models. Filled in [[Content List]], and updated [[Memes and Rarities]] and [[Design Decisions]].
- Who asked: Matthew, who approved the list.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: looked at all 96 in Studio. In a test run they walked through the tunnels with a label each, and the index showed 96 of 96. 20 specs pass, and Selene, StyLua and luau-lsp pass. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-23 – Meme index
- What: on the branch `claude/starting-area` (not merged), added the Index button and the meme index. Cards show the 3D models, which are still gray blocks until the real memes are made. Added the Studio-only chat command `/findmeme`. Updated [[UI and Screens]] and [[Design Decisions]].
- Who asked: Matthew, who approved the mockup and wants 3D renders of the memes on the cards, not pictures of animals.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: in a Studio test run, opening, closing, scrolling, picking a card and unlocking worked. Phone size was only checked by shrinking the menu, not on a phone. Gamepad was not tested. Selene, StyLua and luau-lsp pass. The vault check was not run (no Node on this PC).

## 2026-12-23 – Memes walk between the tunnels
- What: on the branch `claude/starting-area` (not merged), memes now spawn in all 12 worlds and walk from tunnel to tunnel, first tunnels left to right and second right to left. They are plain gray blocks until Matthew approves the look. Added [[Memes and Rarities]], and updated [[Starting Area]], [[Mechanics]] and [[Design Decisions]].
- Who asked: Matthew.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: in a Studio test run all 24 tunnel pairs sent memes the right way. 19 specs pass, and Selene, StyLua and luau-lsp pass. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-23 – Three leaderboards on the hub's mountain
- What: on the branch `claude/starting-area` (not merged), built the Scroll Power, Money Generated and Memes Caught boards against the mountain west of the launch line, and cleared two trees and the small plants in front. Added a Studio-only chat command, `/addstat MemesCaught 5`, to try them. Updated [[Leaderboards]], [[Starting Area]], [[UI and Screens]] and [[Design Decisions]].
- Who asked: Matthew, who approved the mockup.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: Matthew tried the boards in Studio and said they work. 14 specs pass, and Selene, StyLua and luau-lsp pass. Saving between sessions is not tested, because Studio access to API services was off when last checked. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-23 – Leaderboard counting and saving
- What: added the code that counts, saves and ranks Scroll Power, Money Generated and Memes Caught, on the branch `claude/starting-area` (not merged). The boards themselves are not built, their look is waiting for Matthew's approval. Added [[Leaderboards]].
- Who asked: Matthew, who also decided the boards go flush against one of the mountains.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: 7 specs pass. In a Studio test run, stats added to a player showed up in the top 10 of each board. Selene, StyLua and luau-lsp pass. Real saving is not tested, because Studio access to API services is off. The vault check was not run (no Node on this PC).

# 2026-12-22

## 2026-12-22 – Taller valley mountains, first tunnels farther out
- What: on the branch `claude/starting-area` (not merged), the valley mountains are now as high as the hub's mountain and slope into it at the launch line. The first tunnels are about 46 studs from the line. The floor was raised for a short while, then put back at 16 studs below the hub. Updated [[Starting Area]] and [[Design Decisions]].
- Who asked: Matthew, with screenshots.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: looked at it in Studio and loaded the game. No holes in the floor. Selene and StyLua pass. Players who drop into the valley can't jump back up. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-22 – Whole map at half the size
- What: on the branch `claude/starting-area` (not merged), scaled the map, the stud texture and the spawn pad to one half. Same layout. The sizes in older entries are from before this. Updated [[Starting Area]] and [[Design Decisions]].
- Who asked: Matthew, with a screenshot of their character at a pen.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: compared with a character in a test run, no holes in the floor. Selene and StyLua pass. The first ledge beside the launch line is now 4 studs up, low enough to jump on. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-22 – Mountain moved up behind the pens
- What: on the branch `claude/starting-area` (not merged), the south mountain now stands 12 studs behind the six pens, and the pens moved 4 studs back. The empty field is gone, so the hub is 448 x 144 studs. Updated [[Starting Area]].
- Who asked: Matthew.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: loaded the game and spawned fine. No holes in the floor or gaps in the mountain, nothing overlaps the pens. Selene and StyLua pass. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-22 – Pens moved near the scrolling area
- What: on the branch `claude/starting-area` (not merged), moved the six pens and the spawn near the launch line, and removed the phone statue and the valley stairs. Updated [[Starting Area]] and [[Design Decisions]].
- Who asked: Matthew. They also reported their character moving by itself when the game loads. No script in the place moves characters. The movement came from Claude's playtests, which walked the character around in the same Studio window.
- Where: synced into the "Scroll For Memes" place, not published.
- Checked: loaded the game with no input and the character stayed still for 10 seconds. No holes in the floor, nothing overlaps the pens. Selene and StyLua pass. The moved pens were not walked through again. Not tested on a phone. The vault check was not run (no Node on this PC).

## 2026-12-22 – Six meme pens in one row
- What: on the branch `claude/starting-area` (not merged), the hub grew to 448 x 320 studs, six pens in one row replaced the four corner pens, and the rock piles became solid mountain. Updated [[Starting Area]] and [[Design Decisions]].
- Who asked: Matthew. They also want changes put into the current Studio project from now on.
- Where: synced into the "Scroll For Memes" place, not published. Port 34872 was switched from `claude/start-screen` to `claude/starting-area` with Matthew's OK and left there, so the start screen does not show in Studio for now.
- Checked: playtested in that place. All six pens can be entered, the valley stairs work, dropping in does no damage, and the floor has no holes. Selene and StyLua pass. Not tested on a phone. The vault check was not run (no Node on this PC).

# 2026-12-21

## 2026-12-21 – Starting area and the scroll to catch direction
- What: built the starting area in the game repo on the branch `claude/starting-area` (not merged): hub, phone, four meme pens, and a sunken valley of 12 worlds. Added [[Starting Area]] and [[Scroll to Catch]], three entries in [[Design Decisions]], and lines in [[Mechanics]] and [[Core Loop]].
- Who asked: Matthew, who approved the layout, then asked for the valley, the worlds and the pens.
- Where: synced into the "Scroll For Memes" place of the R3 Interactive group at Matthew's request, and not published. The old baseplate and default Atmosphere were removed there. Studio's live port 34872 serves `claude/starting-area`, so the start screen (branch `claude/start-screen`) does not show in Studio for now.
- Checked: playtested in that place. No holes in the hub or valley floor, the stairs work, dropping in does no damage, and a pen can be entered. Selene and StyLua pass. Not tested on a phone. The vault check was not run (no Node on this PC).

# 2026-12-20

## 2026-12-20 – Canvases merge without conflicts
- What: Obsidian moves every box you touch to the end of the canvas file, so two people editing one canvas always edited the same lines and got a merge conflict. Added `Assets/tools/merge_canvas.js`, a merge for .canvas files that matches boxes and arrows by id, and `*.canvas merge=canvas` in .gitattributes. The shared pre-commit hook registers it, so anyone who ran `git config core.hooksPath .githooks` gets it on their next commit. Same box changed by two people within a minute: the last to sync keeps theirs. Documented in [[Vault Guide]] and [[Joining the Vault]].
- Who asked: Isaiah, so several people can view [[AI Workflow.canvas|AI Workflow]].
- Checked: the script's self-test passes, and a test repo merged two people's moves of different boxes in the AI Workflow canvas with both kept. Vault check passes. Needs Node on each PC. The phone app does not use it.

## 2026-12-20 – AI Workflow canvas tidied
- What: laid out `Tech/AI Workflow.canvas` as one centered column with equal box widths and even spacing. The art tools sit in a row to the left, and VS Code sits on the right under the vault notes. Roblox Studio MCP sits beside Playtest. Colours: orange for approvals (Us, plan confirmation, UI/SFX approval, member review), cyan for tools, purple for vault notes, green for merge. No text or arrows changed.
- Who asked: Isaiah.
- Checked: vault check passes. No boxes overlap; not yet looked at in Obsidian.

## 2026-12-20 – AI Workflow canvas reviewed and fixed
- What: moved the AiWorkflow canvas from the top of the vault to `Tech/AI Workflow.canvas` and linked it from [[00 Tech Index]]. Fixed it to match the team rules: the session starts by pulling and reading CLAUDE.md, To Do and the newest Changelog day; the plan goes to the member for confirmation; UI and sound effects need an approved mockup or sample first; Blender is asked about every time; VS Code is labeled as editing files in ScrollForMemesRojo (it is not an MCP server); the Roblox Studio MCP is for inspecting and testing only; the end runs branch, live on 34872, playtest, hand back to main, log in the Changelog, push, member approves, merge into main. Substance Designer and Painter stay.
- Who asked: Isaiah, who approved each fix.
- Checked: vault check passes. The canvas JSON parses; not yet looked at in Obsidian.

## 2026-12-20 – Team rule: playtest a branch before pushing it
- What: added rule 6 to [[Team Rules for Claude]]: every game branch is playtested in Studio (through `tools\rojo-port live` on 34872) before it is pushed. Also added to CLAUDE.md, [[Rojo Ports]] (the "Showing a branch" steps now end with the push), [[00 Tech Index]] and both prompts in [[Set Up Your Claude]].
- Who asked: Isaiah.
- Checked: vault check passes. Members who already ran the setup prompt should run it again to pick up the rule.

## 2026-12-20 – Art tools note
- What: added [[Art Tools]]: Blender for models, Substance Designer and Substance Painter for textures, and where the files go. Open questions list what is not known yet (a Substance MCP, how textures reach the game).
- Who asked: Isaiah, who confirmed the team uses both Substance tools.
- Checked: vault check passes.

# 2026-12-19

## 2026-12-19 – Team rule: scripts are edited in Rojo only
- What: added rule 5 to [[Team Rules for Claude]]: scripts are edited only as files in ScrollForMemesRojo, never directly in Studio or through the Roblox Studio MCP, because Rojo overwrites those edits. The Studio MCP is only for inspecting and testing. Also added to CLAUDE.md, [[00 Tech Index]] and the prompts in [[Set Up Your Claude]].
- Who asked: Matthew.
- Checked: the game repo's CLAUDE.md already agrees. The vault check was not run (no Node on this PC). Members who already ran the setup prompt should run it again to pick up the rule.

## 2026-12-19 – Start screen
- What: built the start screen in the game repo on the branch `claude/start-screen` (not merged). Settings has nothing to open yet. Added it to [[UI and Screens]] and [[Design Decisions]].
- Who asked: Matthew, who approved the proposal first.
- Checked: the place builds, and luau-lsp, selene and StyLua pass. Not yet playtested in Studio. The vault check was not run (no Node on this PC).

## 2026-12-19 – Setup steps assume repos are already cloned
- What: members already have both repos cloned and their folders linked, so removed the clone and open-folder steps from [[Joining the Vault]] and [[Set Up Your Claude]]; the prompt now works from the existing ScrollForMemes folder.
- Who asked: Isaiah.
- Checked: vault check passes; no other note mentions cloning.

## 2026-12-19 – File and graph colors
- What: one color per category in the file list (synced CSS snippet `vault-colors`, turned on in appearance.json) and in the graph (color groups, quieter lines, labels always shown, templates and assets hidden). Graph settings are per device, so the shared look is in Assets/tools/graph-preset.json. Colors are listed in [[Vault Guide]]; [[Joining the Vault]] and [[Set Up Your Claude]] say how to apply the graph preset.
- Who asked: Isaiah.
- Checked: vault check passes. Not yet looked at in Obsidian.

## 2026-12-19 – Set Up Your Claude prompt
- What: added [[Set Up Your Claude]], a prompt a new member pastes into Claude Code to clone both repos, read the team rules, copy the shared skills and list the manual steps; plus project instructions for a claude.ai Project. Linked from [[Home]], [[00 Tech Index]] and [[Joining the Vault]].
- Who asked: Isaiah.
- Checked: ran Assets/tools/check_vault.js, no problems. The prompt itself has not been run by a new member yet.

## 2026-12-19 – Team rules for Claude, Rojo ports, skills page
- What: added [[Team Rules for Claude]] (vault notes, one live Rojo port 34872, ask before Blender, approval before UI and SFX) and [[Rojo Ports]] (the rojo-port commands). CLAUDE.md lists the rules. [[Claude Skills]] is now a page to copy skills from, with new /showbranch, /logchange and /vaultcheck skills in .claude/skills.
- Who asked: Isaiah, so every member's Claude gets the same rules by cloning the vault.
- Where: [[00 Tech Index]], CLAUDE.md, .claude/skills/.
- Checked: ran Assets/tools/check_vault.js, no problems. The rojo-port tool itself is on the game repo branch claude/team-setup and was not run from here.

## 2026-12-19 – Vault ready for game design
- What: added the Design notes (Game Concept, Core Loop, Mechanics, Economy, UI and Screens, Content List, Roadmap, Design Decisions, Glossary) as empty outlines, plus a [[Design Note Template]]. Nothing is decided yet: each note says so and lists open questions. CLAUDE.md now has a start-of-session routine, design lookups and rules for writing design notes; [[Vault Guide]] has a Design notes section.
- Who asked: Isaiah.
- Where: [[00 Design Index]], CLAUDE.md, [[Vault Guide]].
- Checked: ran Assets/tools/check_vault.js, no problems.

## 2026-12-19 – Vault remote set to ScrollForMemesVAULT
- What: the vault's git remote now points at github.com/IsaiahMorante/ScrollForMemesVAULT (it named the old JewelGameVAULT repo; same history). Removed the matching To Do item.
- Who asked: Isaiah.
- Checked: fetched the repo, its main was already in our history, and the push went through.

## 2026-12-19 – Joining the Vault steps
- What: added [[Joining the Vault]], the one-time setup steps for each member (clone, Obsidian Git settings, size check). Linked from [[Home]], [[00 Tech Index]], [[Vault Guide]] and [[To Do]].
- Who asked: Isaiah.
- Checked: ran Assets/tools/check_vault.js, no problems.

## 2026-12-19 – Vault set up for team work
- What: added Home, To Do, Bug Reports, Suggestions, CLAUDE.md and this Changelog; Tech, Design and Archive folders with 00 indexes; Assets folders; the /fixbugs Claude skill; .gitattributes, .gitignore and a shared pre-commit check that refuses files over 1 MB; Obsidian settings for links, attachments, templates and the Unique note creator.
- Moved Welcome and retigtig into Archive/ (nothing linked to them). Stopped syncing per-device files (workspace.json, graph.json, plugin data.json) and removed a stray nested .obsidian/.obsidian folder.
- Who asked: Isaiah.
- Where: [[Home]], [[Vault Guide]], [[Bug Reports]], [[Suggestions]], [[Fixing Reported Bugs]], [[Claude Skills]], [[Testing and Debug]].
- Checked: ran Assets/tools/check_vault.js (no broken links, no missing index lines, no duplicate names); tested the pre-commit check with a 2 MB file.

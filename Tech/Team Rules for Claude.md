---
tags: [tech, claude]
category: "Tech"
updated: "2026-12-20"
---
# Team Rules for Claude

Back to [[00 Tech Index]]

Standing rules every Claude session follows on Scroll For Memes, for every team member. They live here so each member's Claude gets them by cloning the vault. CLAUDE.md points here. To change a rule, edit this note and add a [[Changelog]] entry.

## 1. The vault is Claude's notebook
- Read the vault's CLAUDE.md before any project work, also when working in the game code repo.
- Keep design, plans, decisions and findings in the vault, not only in chat. The next session starts from what is written here.
- Never invent design. Write down only what a team member decided, and say who.

## 2. Rojo and Studio: one live port
- Studio's Rojo plugin stays on port **34872**, always. Never ask a member to connect Studio to any other port.
- Change what Studio shows with `tools\rojo-port live`, not by moving the plugin. The full steps are in [[Rojo Ports]].
- After showing a branch, hand Studio back with `tools\rojo-port live main`, and tell the member in one line which branch is live.

## 3. 3D models: ask before Blender
- Use Blender when a model is needed.
- Ask the member before connecting to the Blender MCP, every time. Wait for a clear yes.

## 4. UI and sound effects: approval first
- Before building any UI design or sound effect, show the proposal (a mockup, a description or a sample).
- Wait for the member's explicit approval. Build only what they approved.

## 5. Scripts: edit in the Rojo repo only
- Create, change and delete scripts only as files in the game code repo (ScrollForMemesRojo). Never edit a script directly in Studio, by hand or through the Roblox Studio MCP.
- Why: Rojo syncs the files into Studio and overwrites script edits made there.
- Use the Studio MCP only to inspect and test: read scripts and the game tree, playtest, check the output. If a test shows a fix is needed, make the fix in the repo file and let Rojo sync it.
- Which branch Studio shows is covered in [[Rojo Ports]].

## 6. Playtest a branch before you push it
- Before pushing a game branch to GitHub, playtest it in Studio. Show it on 34872 with `tools\rojo-port live <worktree>`, playtest, then hand Studio back with `tools\rojo-port live main`. The steps are in [[Rojo Ports]].
- If Studio is busy, wait for it (see "Sharing one tool" in [[Testing and Debug]]). Don't push an untested branch.
- If a branch can't be playtested, don't push it. Tell the member why and ask what to do.
- Say in the Changelog entry what you playtested.
- Why: Isaiah asked on 2026-12-20 for every branch to be playtested before it is pushed.

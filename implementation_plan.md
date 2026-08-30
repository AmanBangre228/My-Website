# Phase 8: The Final Polish (Tasks & Collisions)

The engine is rendering your beautiful assets natively, and the voting/social mechanics are in place. Now we need to implement the final mechanics that turn this into a fully playable game: Wall Collisions and the Task System!

## Proposed Changes

### 1. Server-Side Map Parsing & Wall Collision
Currently, players can float anywhere over the `map.png` image. We need to enforce boundaries.
- **Server (`GameManager.js`)**: 
  - The server will load your `public/assets/map.json` file into memory on startup.
  - It will extract the `Rooms` object layer to understand the boundaries of the walkable areas.
  - In `handleInput()` (where player movement is calculated), we will add an AABB (Axis-Aligned Bounding Box) collision check. If a player's attempted movement vector places them outside a valid room boundary, the movement is blocked.

### 2. Task System & Minigames
Humans need a way to win other than ejecting the Mafia!
- **Server (`GameManager.js`)**: 
  - Parse the `Tasks` object layer from `map.json` (e.g., "Fix Generator", "Upload Data").
  - Assign 3 random tasks to every Human player when the game starts.
  - Track a `globalTaskProgress` variable (0-100%).
- **Client (`ActionButtons.tsx` & `GameCanvas.tsx`)**:
  - Add a `[ DO TASK ]` button that becomes active when a Human stands near one of their assigned Task coordinates.
  - When clicked, a new overlay `TaskUI.tsx` will open, presenting a simple mini-game (e.g., a "Fix Wiring" minigame where you must connect colored nodes, or a simple button holding minigame).
  - Completing the mini-game emits a `taskCompleted` event to the server.

### 3. Task Win Condition
- **Server**: 
  - Every time a `taskCompleted` event is received, `globalTaskProgress` increases.
  - If `globalTaskProgress` reaches 100%, trigger `checkWinConditions()` -> Humans win by task completion!
- **Client**: 
  - Add a stylized green `[ TASK PROGRESS: 45% ]` progress bar to the top of the UI for all Human players.

## Open Questions

> [!NOTE]
> 1. **Collision Approach:** Your `map.json` defines rooms as solid rectangles (e.g., Apartments, Garage). To allow players to walk *between* rooms, we can either assume all room rectangles are walkable and everything else is a wall, or we can manually add "Doorway" rectangles to your map. I will assume the room rectangles represent the ONLY walkable areas, so they must overlap or touch for players to cross. Is this correct?
> 2. **Task Minigame Design:** For the MVP task minigame, I plan to build a generic "Data Upload" screen where you simply hold a button for 3 seconds to complete it. Is that acceptable for now?

## Verification Plan
1. Start the game. Try to walk outside the boundaries of the Central Plaza. Verify the server blocks the movement.
2. Verify you have a Task list on the right sidebar. Walk to a task location and hit `[ DO TASK ]`.
3. Complete the task minigame and verify the global progress bar increases.
4. Have all human players complete their tasks and verify the "HUMANS WIN" overlay appears.

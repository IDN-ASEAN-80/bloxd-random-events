# Bloxd Random Events 🎲

A lightweight random-event announcer for a Bloxd.io world.

## What it does
- Announces a random mini-challenge about once every 60 seconds.
- Includes Sky High, Speed Rush, Chill Time, Chaos Mode, Mini Race, Hide and Seek, and Build Off.
- Avoids repeating the same event twice in a row.
- Welcomes players when they join.

## Install
1. Open your Bloxd.io world.
2. Open its **World Code** editor.
3. Paste the contents of [`world-code.js`](world-code.js).
4. Save the world and test it with a few players.

## Notes
- This version only sends announcements. It does not teleport players, change inventory, modify blocks, or change player stats.
- The timer assumes Bloxd calls `tick()` at approximately 20 ticks per second.
- It uses Bloxd's `api.broadcastMessage()` and `api.sendMessage()` messaging functions. If your world-code editor reports a different callback or API name, share the error and I can adapt it.

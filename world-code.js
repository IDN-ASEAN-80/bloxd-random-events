// Bloxd.io Random Events — World Code
// Paste this into your Bloxd world-code editor.
// Events are announcements only; they do not alter player stats or the world.

const EVENT_INTERVAL_TICKS = 1200; // About 60 seconds at 20 ticks/second.
let eventTickCounter = 0;
let lastEventIndex = -1;

const randomEvents = [
  { name: "SKY HIGH", message: "Look up! The next challenge is to reach the highest point you can find." },
  { name: "SPEED RUSH", message: "Speed Rush! Race your friends to a landmark." },
  { name: "CHILL TIME", message: "Chill Time! Take a break and explore the world." },
  { name: "CHAOS MODE", message: "Chaos Mode! Make up the weirdest safe challenge you can." },
  { name: "MINI RACE", message: "Mini Race! Pick a start and finish line and race!" },
  { name: "HIDE AND SEEK", message: "Hide and Seek! One player counts while everyone else hides." },
  { name: "BUILD OFF", message: "Build Off! Make something awesome before the next event." }
];

function announceRandomEvent() {
  if (typeof api === "undefined" || typeof api.broadcastMessage !== "function") {
    return;
  }

  let eventIndex = Math.floor(Math.random() * randomEvents.length);
  // Avoid choosing the same event twice in a row.
  if (randomEvents.length > 1 && eventIndex === lastEventIndex) {
    eventIndex = (eventIndex + 1 + Math.floor(Math.random() * (randomEvents.length - 1))) % randomEvents.length;
  }

  lastEventIndex = eventIndex;
  const event = randomEvents[eventIndex];
  api.broadcastMessage("🎲 RANDOM EVENT: " + event.name + " — " + event.message);
}

// Bloxd calls tick repeatedly while the world is running.
function tick() {
  eventTickCounter++;
  if (eventTickCounter >= EVENT_INTERVAL_TICKS) {
    eventTickCounter = 0;
    announceRandomEvent();
  }
}

// Announce the mod when a player joins, if the messaging API is available.
function onPlayerJoin(playerId) {
  if (typeof api !== "undefined" && typeof api.sendMessage === "function") {
    api.sendMessage(playerId, "🎲 Random Events is active! A new challenge appears about once a minute.");
  }
}

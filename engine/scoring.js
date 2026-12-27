/**
 * Lockdown Cricket - Unified Pure Scoring Engine (Single Source of Truth)
 * Shared between Server (server.js), In-App Offline Socket (offline_bundle.js), and Unit Tests.
 * 
 * Guarantees that:
 * 1. Ball outcome strictly matches the exact grid cell at (deliveryCard, dice1 + dice2 - 1).
 * 2. Client animations, fielder slots, commentary audio, and scorecards are 100% consistent by construction.
 * 3. 10 wickets = all out (Cricket standard).
 * 4. Extras (Wide / No Ball / Leg Bye) and Free Hits correctly follow cricket rules.
 */

// Fallback Standard Field Grid (6 x 12 matrix)
// Note: Column index 0 is unreachable during normal dice roll play because minimum dice sum is 1 + 1 = 2 (grid lookup index is dice1 + dice2 - 1 >= 1).
const STANDARD_FIELD_GRID = [
  [0, "-2", 0, "-2", 1, 1, 2, 3, "-2", 1, 4, 6],
  ["leg bye", 1, "-2", 2, 3, 1, 4, "-2", "no ball", 0, 6, "wide"],
  [0, 0, "-2", 2, 1, 1, 4, "-2", 6, 1, 4, 2],
  [0, 1, 1, 0, "-2", 1, "-2", 1, 2, 4, 4, 6],
  [0, 4, "-2", 1, 1, 0, 4, 2, "-2", "no ball", 6, 1],
  ["leg bye", "-2", 0, 0, 1, 2, 2, 1, 2, 6, 3, 0]
];

// Fallback Standard Delivery Cards (Over Distribution)
const STANDARD_DELIVERY_CARDS = [
  { bS: 6, bN: "Full Toss", name: "Full Toss" },
  { bS: 5, bN: "Bouncer", name: "Bouncer" },
  { bS: 4, bN: "Short Ball", name: "Short Ball" },
  { bS: 3, bN: "Good Length", name: "Good Length" },
  { bS: 2, bN: "Slower Ball", name: "Slower Ball" },
  { bS: 1, bN: "Fast Yorker", name: "Fast Yorker" }
];

/**
 * Resolves a ball delivery strictly from grid cell addressed by dice1 + dice2.
 * 
 * @param {Array} grid 6x12 fielding grid
 * @param {number} cardIndex Index of delivery card selected by bowler (0..5)
 * @param {number} dice1 Value of dice 1 (1..6)
 * @param {number} dice2 Value of dice 2 (1..6)
 * @param {boolean} isFreeHit Whether this delivery is a Free Hit
 * @param {number} currentWickets Total wickets fallen so far in innings (0..10)
 * @returns {Object} Deterministic ball outcome
 */
function resolveBallFromGrid(grid, cardIndex, dice1, dice2, isFreeHit = false, currentWickets = 0) {
  const activeGrid = (Array.isArray(grid) && grid.length >= 6) ? grid : STANDARD_FIELD_GRID;
  const rowIndex = Math.abs(cardIndex || 0) % activeGrid.length;
  const row = activeGrid[rowIndex];

  const d1 = Math.min(6, Math.max(1, parseInt(dice1, 10) || 1));
  const d2 = Math.min(6, Math.max(1, parseInt(dice2, 10) || 1));
  const sum = d1 + d2; // 2..12
  const colIndex = sum - 1; // 1..11

  const rawCell = row[colIndex] !== undefined ? row[colIndex] : 0;
  const cellStr = String(rawCell).trim().toLowerCase();

  let runs = 0;
  let isWicket = false;
  let isExtra = false;
  let extraType = "";
  let isLegalBall = true;
  let nextFreeHit = false;
  let soundId = "";
  let ledMsg = "";
  let rollAgain = false;

  if (cellStr === "-2" || cellStr === "w" || cellStr === "-1" || cellStr === "out") {
    // Wicket Cell
    if (isFreeHit) {
      // Free hit: cannot be dismissed by bowler (not out!)
      isWicket = false;
      runs = 1;
      soundId = "1R";
      ledMsg = "Free Hit! Swing and missed dismissal! 1 Run taken";
    } else if (currentWickets < 10) {
      isWicket = true;
      runs = 0;
      soundId = (d1 % 2 === 0) ? "bowled" : "caught";
      ledMsg = soundId === "bowled" ? "OUT! Clean Bowled! Stumps shattered!" : "OUT! Caught in the deep!";
    } else {
      // Already 10 wickets (all out)
      isWicket = false;
      runs = 0;
      soundId = "dot";
      ledMsg = "Innings already closed";
    }
  } else if (cellStr === "wide" || cellStr === "wd") {
    // Wide Ball: +1 Extra to Team & Bowler, not a legal ball, must re-bowl
    isExtra = true;
    extraType = "wide";
    isLegalBall = false;
    runs = 1;
    soundId = "1R";
    ledMsg = "Wide Ball! +1 Run to Batting Team";
    nextFreeHit = isFreeHit; // retain free hit if wide bowled on free hit
  } else if (cellStr === "no ball" || cellStr === "nb") {
    // No Ball: +1 Extra, not a legal ball, triggers Free Hit
    isExtra = true;
    extraType = "noball";
    isLegalBall = false;
    nextFreeHit = true;
    runs = 1;
    soundId = "1R";
    ledMsg = "No Ball! Free Hit Awarded!";
  } else if (cellStr === "leg bye" || cellStr === "lb") {
    // Leg Bye: +1 Extra to Team only (not batsman, not bowler runs), counts as legal ball
    isExtra = true;
    extraType = "legbye";
    isLegalBall = true;
    runs = 1;
    soundId = "1R";
    ledMsg = "Leg Bye taken. 1 Extra Run";
  } else if (cellStr === "-3" || cellStr === "rollagain") {
    rollAgain = true;
    soundId = "rollAgain";
    ledMsg = "Roll Again!";
  } else {
    // Normal numeric runs
    const parsed = parseInt(cellStr, 10);
    runs = isNaN(parsed) ? 0 : Math.max(0, parsed);
    if (runs === 6) {
      soundId = "six";
      ledMsg = "SIX! Massive shot sailed over the ropes!";
    } else if (runs === 4) {
      soundId = "four";
      ledMsg = "FOUR! Pierces the fielding gap to the boundary!";
    } else if (runs > 0) {
      soundId = "1R";
      ledMsg = runs === 1 ? "Quick single taken" : `${runs} runs taken`;
    } else {
      soundId = "dot";
      ledMsg = "Dot ball. Excellent fielding";
    }
  }

  return {
    dices: { dice1: d1, dice2: d2 },
    sum: sum,
    slotId: sum,
    cellValue: rawCell,
    runs: runs,
    isWicket: isWicket,
    isExtra: isExtra,
    extraType: extraType,
    isLegalBall: isLegalBall,
    nextFreeHit: nextFreeHit,
    rollAgain: rollAgain,
    soundId: soundId,
    LEDMsg: ledMsg
  };
}

module.exports = {
  STANDARD_FIELD_GRID,
  STANDARD_DELIVERY_CARDS,
  resolveBallFromGrid
};

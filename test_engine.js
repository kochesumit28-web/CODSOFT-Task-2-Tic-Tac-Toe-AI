const assert = require("node:assert/strict");
const { AI, HUMAN, getBestMove, getWinner, isBoardFull } = require("./app.js");

const empty = Array(9).fill(null);

assert.deepEqual(getWinner(["X", "X", "X", null, null, null, null, null, null]), {
  player: HUMAN,
  line: [0, 1, 2],
});
assert.equal(getWinner(empty), null);
assert.equal(isBoardFull(["X", "O", "X", "X", "O", "O", "O", "X", "X"]), true);
assert.equal(isBoardFull(empty), false);

// The AI takes an immediate win.
assert.equal(getBestMove([AI, AI, null, HUMAN, HUMAN, null, null, null, null]), 2);

// The AI blocks an immediate human win.
assert.equal(getBestMove([HUMAN, HUMAN, null, AI, null, null, null, null, null]), 2);

// On an empty board, the preferred optimal opening is the center.
assert.equal(getBestMove(empty), 4);

console.log("All Minimax engine tests passed.");

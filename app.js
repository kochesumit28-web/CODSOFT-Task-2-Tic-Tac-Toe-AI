/* GridMind: Tic-Tac-Toe with a perfect Minimax opponent. */
(() => {
  const HUMAN = "X";
  const AI = "O";
  const WINNING_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  const MOVE_ORDER = [4, 0, 2, 6, 8, 1, 3, 5, 7];

  function getWinner(board) {
    for (const line of WINNING_LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { player: board[a], line };
      }
    }
    return null;
  }

  function isBoardFull(board) {
    return board.every((cell) => cell !== null);
  }

  function minimax(board, isMaximizing, depth = 0) {
    const winner = getWinner(board);
    if (winner?.player === AI) return 10 - depth;
    if (winner?.player === HUMAN) return depth - 10;
    if (isBoardFull(board)) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (const index of MOVE_ORDER) {
        if (board[index] !== null) continue;
        board[index] = AI;
        bestScore = Math.max(bestScore, minimax(board, false, depth + 1));
        board[index] = null;
      }
      return bestScore;
    }

    let bestScore = Infinity;
    for (const index of MOVE_ORDER) {
      if (board[index] !== null) continue;
      board[index] = HUMAN;
      bestScore = Math.min(bestScore, minimax(board, true, depth + 1));
      board[index] = null;
    }
    return bestScore;
  }

  function getBestMove(board) {
    let bestScore = -Infinity;
    let bestMove = null;
    for (const index of MOVE_ORDER) {
      if (board[index] !== null) continue;
      board[index] = AI;
      const score = minimax(board, false);
      board[index] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = index;
      }
    }
    return bestMove;
  }

  const engine = { HUMAN, AI, getWinner, isBoardFull, getBestMove };
  if (typeof module !== "undefined" && module.exports) module.exports = engine;
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", () => {
    const cells = [...document.querySelectorAll(".cell")];
    const boardElement = document.querySelector("#board");
    const statusRow = document.querySelector(".status-row");
    const statusMessage = document.querySelector("#status-message");
    const humanScore = document.querySelector("#human-score");
    const aiScore = document.querySelector("#ai-score");
    const drawCount = document.querySelector("#draw-count");
    const modal = document.querySelector("#result-modal");
    const resultTitle = document.querySelector("#result-title");
    const resultDescription = document.querySelector("#result-description");
    const playAgain = document.querySelector("#play-again");
    const resetRound = document.querySelector("#reset-round");
    const newMatch = document.querySelector("#new-match");

    let board = Array(9).fill(null);
    let gameOver = false;
    let aiThinking = false;
    let scores = { human: 0, ai: 0, draws: 0 };

    function setStatus(message, state = "playing") {
      statusMessage.textContent = message;
      statusRow.classList.toggle("is-thinking", state === "thinking");
      statusRow.classList.toggle("is-complete", state === "complete");
    }

    function updateScoreboard() {
      humanScore.value = scores.human;
      humanScore.textContent = scores.human;
      aiScore.value = scores.ai;
      aiScore.textContent = scores.ai;
      drawCount.textContent = `${scores.draws} ${scores.draws === 1 ? "draw" : "draws"}`;
    }

    function renderBoard() {
      cells.forEach((cell, index) => {
        const mark = board[index];
        cell.textContent = mark || "";
        cell.disabled = Boolean(mark) || gameOver || aiThinking;
        cell.classList.toggle("x", mark === HUMAN);
        cell.classList.toggle("o", mark === AI);
        cell.classList.remove("winner");
        cell.setAttribute("aria-label", `${cell.dataset.index === "0" ? "Top left" : cell.dataset.index === "1" ? "Top center" : cell.dataset.index === "2" ? "Top right" : cell.dataset.index === "3" ? "Middle left" : cell.dataset.index === "4" ? "Center" : cell.dataset.index === "5" ? "Middle right" : cell.dataset.index === "6" ? "Bottom left" : cell.dataset.index === "7" ? "Bottom center" : "Bottom right"}, ${mark || "empty"}`);
      });
    }

    function showResult(title, description) {
      resultTitle.textContent = title;
      resultDescription.textContent = description;
      modal.classList.add("is-visible");
      modal.setAttribute("aria-hidden", "false");
      playAgain.focus();
    }

    function concludeRound() {
      const winner = getWinner(board);
      if (winner) {
        gameOver = true;
        winner.line.forEach((index) => cells[index].classList.add("winner"));
        if (winner.player === HUMAN) {
          scores.human += 1;
          setStatus("You found a winning line!", "complete");
          updateScoreboard();
          window.setTimeout(() => showResult("You win!", "A remarkable game against GridMind."), 450);
        } else {
          scores.ai += 1;
          setStatus("GridMind completed its line.", "complete");
          updateScoreboard();
          window.setTimeout(() => showResult("GridMind wins", "The Minimax algorithm found the best move."), 450);
        }
        renderBoard();
        return true;
      }

      if (isBoardFull(board)) {
        gameOver = true;
        scores.draws += 1;
        setStatus("Perfect balance - it is a draw.", "complete");
        updateScoreboard();
        renderBoard();
        window.setTimeout(() => showResult("It is a draw", "You held GridMind to a perfect tie."), 450);
        return true;
      }
      return false;
    }

    function makeAiMove() {
      const move = getBestMove(board);
      if (move !== null) board[move] = AI;
      aiThinking = false;
      renderBoard();
      if (!concludeRound()) setStatus("Your turn - choose a square");
    }

    function handleHumanMove(index) {
      if (board[index] || gameOver || aiThinking) return;
      board[index] = HUMAN;
      renderBoard();
      if (concludeRound()) return;
      aiThinking = true;
      setStatus("GridMind is calculating the best move...", "thinking");
      renderBoard();
      window.setTimeout(makeAiMove, 380);
    }

    function startRound() {
      board = Array(9).fill(null);
      gameOver = false;
      aiThinking = false;
      modal.classList.remove("is-visible");
      modal.setAttribute("aria-hidden", "true");
      setStatus("Your turn - choose a square");
      renderBoard();
    }

    cells.forEach((cell) => cell.addEventListener("click", () => handleHumanMove(Number(cell.dataset.index))));
    resetRound.addEventListener("click", startRound);
    playAgain.addEventListener("click", startRound);
    newMatch.addEventListener("click", () => {
      scores = { human: 0, ai: 0, draws: 0 };
      updateScoreboard();
      startRound();
    });

    updateScoreboard();
    renderBoard();
  });
})();

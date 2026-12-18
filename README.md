# CODSOFT_TASK2 - GridMind Tic-Tac-Toe AI

GridMind is a responsive, browser-based Tic-Tac-Toe game. The human plays as **X** against **O**, an unbeatable opponent powered by the Minimax search algorithm.

## Features

- Polished, responsive graphical user interface
- Perfect-play Minimax AI that selects the best available move
- Clear turn indicator and short thinking state
- Winning-line highlight and round-result dialog
- Live score tracking for the human, AI, and draws
- Keyboard-accessible buttons and descriptive board labels
- No installation, internet connection, or external library required

## Run the project

Open `index.html` in any modern browser. The game starts immediately.

For development, you can also serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Test the AI logic

```bash
node test_engine.js
```

The tests verify win detection, draw detection, an immediate AI win, blocking a human win, and the optimal opening move.

## How the AI works

1. For every available square, the AI simulates placing an `O`.
2. Minimax explores the human's and AI's possible future moves.
3. A win scores positively for the AI; a human win scores negatively; a draw scores zero.
4. The AI selects the move with the highest final score. Earlier wins are preferred and losses are delayed.

Because Tic-Tac-Toe has a small, finite game tree, Minimax can search every possible outcome. With perfect play, GridMind cannot be beaten.

## Suggested video demo

1. Open the page and introduce the interface.
2. Explain that the player is X and GridMind is O.
3. Show the AI's highlighted thinking state after a move.
4. Demonstrate how it blocks a potential winning line.
5. Show the result dialog and score counter.
6. Briefly point out the `getBestMove()` and `minimax()` functions in `app.js`.

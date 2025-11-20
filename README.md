# Othello Battle

A simple, web-based 2-player Othello (Reversi) game.

## Overview
This project implements a classic Othello game where two players can play against each other on the same device. It features a clean UI, real-time score updates, and valid move validation.

## How to Play
1. Open `index.html` in your web browser.
2. **Black** moves first.
3. Click on a valid cell to place your disc. A move is valid if it flanks one or more opponent discs in a straight line.
4. The game automatically switches turns.
5. If a player has no valid moves, their turn is skipped.
6. The game ends when neither player can move. The player with the most discs wins.

## Features
- **Standard 8x8 Board**: Classic Othello rules.
- **Visual Feedback**: Valid moves are not explicitly highlighted to keep it classic, but the cursor changes on hover over valid cells (implemented as hover effect on all empty cells currently, logic enforces validity). *Note: Logic enforces valid moves strictly.*
- **Score Board**: Tracks the number of Black and White discs.
- **Turn Indicator**: Shows whose turn it is.
- **Reset Game**: Restart the match at any time.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript

## License
MIT

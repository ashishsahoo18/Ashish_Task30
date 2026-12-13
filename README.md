# ♟️ Chess Master – React.js Mini Project

## Project Overview

Chess Master is an offline, two-player chess game developed using React.js. It allows two players to play chess on the same device, taking turns and following chess rules.

The application provides an interactive chessboard, piece movement, turn management, timers, and move tracking.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Hooks (`useState`, `useEffect`)

## Features

### 1. Chessboard and Pieces
- Interactive 8×8 chessboard.
- Displays all chess pieces in their initial positions.
- Alternating light and dark squares.

### 2. Legal Moves
- Select chess pieces and move them across the board.
- Highlights available moves for the selected piece.
- Prevents invalid moves according to the implemented chess rules.

### 3. Turn-Based Gameplay
- Two-player offline gameplay.
- Alternates turns between White and Black.
- Displays the current player's turn.

### 4. Check and Checkmate
- Detects check and checkmate conditions, if implemented in the game logic.
- Displays game status and notifications.

### 5. Timers
- Countdown timers for both players.
- Tracks the active player's remaining time.

### 6. Move History
- Records moves made during the game.
- Displays moves in standard chess notation.

### 7. Additional Features
- Undo previous moves.
- Highlights legal moves.
- Displays captured pieces.
- Reset game functionality.

## Installation and Setup

Follow these steps to run the project locally.

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd Ashish_Task30
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open in browser**

Visit:

```text
http://localhost:5173/
```

## Project Structure

```text
Ashish_Task30/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## How to Play

1. Open the application in your browser.
2. White player starts the game.
3. Select a chess piece.
4. Choose a highlighted legal destination square.
5. Players alternate turns.
6. Continue playing until checkmate, a draw, or the game ends.

## Project Information

- **Project Name:** Chess Master
- **Task Number:** 30
- **Project Type:** React.js Mini Project
- **Developer:** Ashish Sahoo
- **Game Mode:** Two Player Offline Chess

## Conclusion

Chess Master is a React.js-based chess application designed to demonstrate interactive UI development, component-based architecture, state management, and game logic using JavaScript.


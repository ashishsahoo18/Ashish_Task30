
import { useState, useEffect } from "react";
import { initialBoard } from "./utils/initialBoard";
import {
  getPieceColor,
  getLegalMoves,
  makeMove,
  isInCheck,
  isCheckmate,
} from "./utils/chessLogic";
import "./App.css";

const formatTime = (seconds) => {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

const getNotation = (piece, from, to, captured) => {
  const notation = {
    "♔": "K", "♚": "K",
    "♕": "Q", "♛": "Q",
    "♖": "R", "♜": "R",
    "♗": "B", "♝": "B",
    "♘": "N", "♞": "N",
    "♙": "", "♟": "",
  };

  const files = "abcdefgh";
  const destination = files[to[1]] + (8 - to[0]);
  const isPawn = piece === "♙" || piece === "♟";

  const prefix = isPawn
    ? captured ? files[from[1]] : ""
    : notation[piece];

  return prefix + (captured ? "x" : "") + destination;
};

function App() {
  const [board, setBoard] = useState(
    initialBoard.map((row) => [...row])
  );

  const [turn, setTurn] = useState("White");
  const [selected, setSelected] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [message, setMessage] = useState("White's turn to move");
  const [gameOver, setGameOver] = useState(false);

  const [whiteTime, setWhiteTime] = useState(600);
  const [blackTime, setBlackTime] = useState(600);

  const [moveHistory, setMoveHistory] = useState([]);

  const [undoStack, setUndoStack] = useState([]);

  const [capturedByWhite, setCapturedByWhite] = useState([]);
  const [capturedByBlack, setCapturedByBlack] = useState([]);


  // Countdown timer
  useEffect(() => {
    if (gameOver) return;

    const timer = setInterval(() => {
      if (turn === "White") {
        setWhiteTime((time) => Math.max(0, time - 1));
      } else {
        setBlackTime((time) => Math.max(0, time - 1));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [turn, gameOver]);

  // Detect timeout
  useEffect(() => {
    if (whiteTime === 0 && !gameOver) {
      setMessage("Time out! Black wins!");
      setGameOver(true);
    }

    if (blackTime === 0 && !gameOver) {
      setMessage("Time out! White wins!");
      setGameOver(true);
    }
  }, [whiteTime, blackTime, gameOver]);

  const handleSquareClick = (row, col) => {
    if (gameOver) return;

    const piece = board[row][col];

    if (selected) {
      const isValid = legalMoves.some(
        ([r, c]) => r === row && c === col
      );

      if (isValid) {
        const [fromRow, fromCol] = selected;
        const movingPiece = board[fromRow][fromCol];
        const captured = board[row][col];

        if (captured) {
          if (turn === "White") {
              setCapturedByWhite((items) => [...items, captured]);
          } else {
              setCapturedByBlack((items) => [...items, captured]);
          }
        }


// Save current game state before making a move
      setUndoStack((stack) => [
        ...stack,
        {
          board: board.map((row) => [...row]),
          turn,
          whiteTime,
          blackTime,
          moveHistory: [...moveHistory],
          capturedByWhite: [...capturedByWhite],
          capturedByBlack: [...capturedByBlack],
          message,
          gameOver,
        },
      ]);


        const notation = getNotation(
          movingPiece,
          selected,
          [row, col],
          captured
        );

        const nextBoard = makeMove(
          board,
          selected,
          [row, col]
        );

        const nextTurn = turn === "White" ? "Black" : "White";

        const checkmate = isCheckmate(nextBoard, nextTurn);
        const check = isInCheck(nextBoard, nextTurn);

        const finalNotation =
          notation + (checkmate ? "#" : check ? "+" : "");

        setMoveHistory((history) => [
          ...history,
          finalNotation,
        ]);

        setBoard(nextBoard);
        setSelected(null);
        setLegalMoves([]);
        setTurn(nextTurn);

        if (checkmate) {
          setMessage(`Checkmate! ${turn} wins!`);
          setGameOver(true);
        } else if (check) {
          setMessage(`${nextTurn} is in CHECK!`);
        } else {
          setMessage(`${nextTurn}'s turn to move`);
        }

        return;
      }
    }

{/* Captured Pieces */}
<div className="captured-container">
  <h2>Captured Pieces</h2>

  <div className="captured-player">
    <h3>White captured</h3>
    <div className="captured-list">
      {capturedByWhite.length > 0
        ? capturedByWhite.join(" ")
        : "No pieces captured"}
    </div>
  </div>

  <div className="captured-player">
    <h3>Black captured</h3>
    <div className="captured-list">
      {capturedByBlack.length > 0
        ? capturedByBlack.join(" ")
        : "No pieces captured"}
    </div>
  </div>
</div>

    if (piece && getPieceColor(piece) === turn) {
      setSelected([row, col]);
      setLegalMoves(getLegalMoves(board, row, col, turn));
    } else {
      setSelected(null);
      setLegalMoves([]);
    }
  };

const undoMove = () => {
  if (undoStack.length === 0) return;

  const previous = undoStack[undoStack.length - 1];

  setBoard(previous.board);
  setTurn(previous.turn);
  setWhiteTime(previous.whiteTime);
  setBlackTime(previous.blackTime);
  setMoveHistory(previous.moveHistory);
  setCapturedByWhite(previous.capturedByWhite);
  setCapturedByBlack(previous.capturedByBlack);
  setMessage(previous.message);
  setGameOver(previous.gameOver);

  setUndoStack([]);
  setCapturedByWhite([]);
  setCapturedByBlack([]);

  setSelected(null);
  setLegalMoves([]);

  setUndoStack((stack) => stack.slice(0, -1));
};


  const resetGame = () => {
    setBoard(initialBoard.map((row) => [...row]));
    setTurn("White");
    setSelected(null);
    setLegalMoves([]);
    setMessage("White's turn to move");
    setGameOver(false);
    setWhiteTime(600);
    setBlackTime(600);
    setMoveHistory([]);
  };

  return (
    <div className="chess-app">
      <header className="header">
        <h1>♟ CHESS MASTER</h1>
        <p>Two Player Offline Chess Game</p>
      </header>

      <div className="game-container">
        <div className="game-info">
          <h2>Chess Arena</h2>

          <p>
            Current Turn: <strong>{turn}</strong>
          </p>

          <p className="game-message">{message}</p>
        </div>

        {/* Player Timers */}
        <div className="timer-container">
          <div className={`timer ${turn === "Black" ? "active-timer" : ""}`}>
            <span>♟ Black</span>
            <strong>{formatTime(blackTime)}</strong>
          </div>

          <div className={`timer ${turn === "White" ? "active-timer" : ""}`}>
            <span>♙ White</span>
            <strong>{formatTime(whiteTime)}</strong>
          </div>
        </div>

        {/* Chess Board */}
        <div className="chess-board">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isLight =
                (rowIndex + colIndex) % 2 === 0;

              const isSelected =
                selected?.[0] === rowIndex &&
                selected?.[1] === colIndex;

              const isLegal = legalMoves.some(
                ([r, c]) =>
                  r === rowIndex && c === colIndex
              );

              const isBlack = [
                "♜", "♞", "♝", "♛", "♚", "♟",
              ].includes(piece);

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`square
                    ${isLight ? "light" : "dark"}
                    ${isSelected ? "selected" : ""}
                    ${isLegal ? "legal-move" : ""}
                  `}
                  onClick={() =>
                    handleSquareClick(rowIndex, colIndex)
                  }
                >
                  {piece && (
                    <span
                      className={
                        isBlack
                          ? "chess-piece black-piece"
                          : "chess-piece white-piece"
                      }
                    >
                      {piece}
                    </span>
                  )}

                  {isLegal && !piece && (
                    <span className="move-dot"></span>
                  )}

                  {isLegal && piece && (
                    <span className="capture-marker"></span>
                  )}

                  {colIndex === 0 && (
                    <small className="rank">
                      {8 - rowIndex}
                    </small>
                  )}

                  {rowIndex === 7 && (
                    <small className="file">
                      {"abcdefgh"[colIndex]}
                    </small>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Move History */}
        <div className="move-history">
          <h2>♟ Move History</h2>

          {moveHistory.length === 0 ? (
            <p className="empty-history">
              No moves yet. Start playing!
            </p>
          ) : (
            <div className="history-list">
              {Array.from(
                { length: Math.ceil(moveHistory.length / 2) },
                (_, index) => (
                  <div className="history-row" key={index}>
                    <span>{index + 1}.</span>
                    <span>{moveHistory[index * 2]}</span>
                    <span>
                      {moveHistory[index * 2 + 1] || "..."}
                    </span>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          Reset Game
        </button>
      </div>

      <footer>
        <p>CHESS MASTER | TASK 30</p>
      </footer>
    </div>
  );
}

export default App;

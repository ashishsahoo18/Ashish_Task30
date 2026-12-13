
const WHITE = new Set(["♙", "♖", "♘", "♗", "♕", "♔"]);
const BLACK = new Set(["♟", "♜", "♞", "♝", "♛", "♚"]);

export const getPieceColor = (piece) => {
  if (WHITE.has(piece)) return "White";
  if (BLACK.has(piece)) return "Black";
  return null;
};

const inside = (r, c) =>
  r >= 0 && r < 8 && c >= 0 && c < 8;

const isEnemy = (piece, color) =>
  piece && getPieceColor(piece) !== color;

function getPseudoMoves(board, row, col) {
  const piece = board[row][col];
  if (!piece) return [];

  const color = getPieceColor(piece);
  const type = piece;
  const moves = [];

  const add = (r, c) => {
    if (!inside(r, c)) return false;

    const target = board[r][c];

    if (!target) {
      moves.push([r, c]);
      return true;
    }

    if (isEnemy(target, color)) {
      moves.push([r, c]);
    }

    return false;
  };

  // Pawn
  if (type === "♙" || type === "♟") {
    const direction = color === "White" ? -1 : 1;
    const startRow = color === "White" ? 6 : 1;

    if (inside(row + direction, col) &&
        !board[row + direction][col]) {
      moves.push([row + direction, col]);

      if (
        row === startRow &&
        !board[row + 2 * direction][col]
      ) {
        moves.push([row + 2 * direction, col]);
      }
    }

    for (const dc of [-1, 1]) {
      const r = row + direction;
      const c = col + dc;

      if (inside(r, c) && isEnemy(board[r][c], color)) {
        moves.push([r, c]);
      }
    }
  }

  // Knight
  else if (type === "♘" || type === "♞") {
    const jumps = [
      [-2, -1], [-2, 1],
      [-1, -2], [-1, 2],
      [1, -2], [1, 2],
      [2, -1], [2, 1],
    ];

    jumps.forEach(([dr, dc]) => {
      const r = row + dr;
      const c = col + dc;

      if (inside(r, c) &&
          (!board[r][c] || isEnemy(board[r][c], color))) {
        moves.push([r, c]);
      }
    });
  }

  // Rook, Bishop and Queen
  else if (
    ["♖", "♜", "♗", "♝", "♕", "♛"].includes(type)
  ) {
    let directions = [];

    if (["♖", "♜"].includes(type)) {
      directions = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
      ];
    } else if (["♗", "♝"].includes(type)) {
      directions = [
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
    } else {
      directions = [
        [-1, 0], [1, 0], [0, -1], [0, 1],
        [-1, -1], [-1, 1], [1, -1], [1, 1],
      ];
    }

    directions.forEach(([dr, dc]) => {
      let r = row + dr;
      let c = col + dc;

      while (inside(r, c)) {
        if (!add(r, c)) break;
        r += dr;
        c += dc;
      }
    });
  }

  // King
  else if (type === "♔" || type === "♚") {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;

        const r = row + dr;
        const c = col + dc;

        if (inside(r, c) &&
            (!board[r][c] || isEnemy(board[r][c], color))) {
          moves.push([r, c]);
        }
      }
    }
  }

  return moves;
}

function isSquareAttacked(board, row, col, attackerColor) {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];

      if (!piece || getPieceColor(piece) !== attackerColor) {
        continue;
      }

      // Pawn attacks diagonally, not forward
      if (piece === "♙" || piece === "♟") {
        const direction = attackerColor === "White" ? -1 : 1;

        if (
          r + direction === row &&
          (c - 1 === col || c + 1 === col)
        ) {
          return true;
        }
      } else {
        if (
          getPseudoMoves(board, r, c).some(
            ([mr, mc]) => mr === row && mc === col
          )
        ) {
          return true;
        }
      }
    }
  }

  return false;
}

export function isInCheck(board, color) {
  const king = color === "White" ? "♔" : "♚";
  let kingPosition = null;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === king) {
        kingPosition = [r, c];
        break;
      }
    }
    if (kingPosition) break;
  }

  if (!kingPosition) return true;

  const enemy = color === "White" ? "Black" : "White";

  return isSquareAttacked(
    board,
    kingPosition[0],
    kingPosition[1],
    enemy
  );
}

function simulateMove(board, fromRow, fromCol, toRow, toCol) {
  const copy = board.map((row) => [...row]);

  copy[toRow][toCol] = copy[fromRow][fromCol];
  copy[fromRow][fromCol] = null;

  // Automatic queen promotion
  if (copy[toRow][toCol] === "♙" && toRow === 0) {
    copy[toRow][toCol] = "♕";
  }

  if (copy[toRow][toCol] === "♟" && toRow === 7) {
    copy[toRow][toCol] = "♛";
  }

  return copy;
}

export function getLegalMoves(board, row, col, color) {
  const piece = board[row][col];

  if (!piece || getPieceColor(piece) !== color) {
    return [];
  }

  return getPseudoMoves(board, row, col).filter(([r, c]) => {
    const nextBoard = simulateMove(board, row, col, r, c);
    return !isInCheck(nextBoard, color);
  });
}

export function makeMove(board, from, to) {
  return simulateMove(
    board,
    from[0],
    from[1],
    to[0],
    to[1]
  );
}

export function isCheckmate(board, color) {
  if (!isInCheck(board, color)) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (
        getPieceColor(board[r][c]) === color &&
        getLegalMoves(board, r, c, color).length > 0
      ) {
        return false;
      }
    }
  }

  return true;
}

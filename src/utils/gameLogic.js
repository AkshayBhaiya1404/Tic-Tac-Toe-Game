/**
 * Game logic utilities for Tic-Tac-Toe
 * Handles win detection, game state management, and AI logic
 */

// Winning combinations (indices of the board array)
export const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

/**
 * Check if there's a winner
 * @param {Array} board - Current board state
 * @returns {Object} - Winner info { winner: 'X'/'O'/null, winningLine: array/null }
 */
export const checkWinner = (board) => {
  for (let combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        winningLine: combination,
      };
    }
  }
  return {
    winner: null,
    winningLine: null,
  };
};

/**
 * Check if the game is a draw
 * @param {Array} board - Current board state
 * @returns {boolean} - True if draw, false otherwise
 */
export const checkDraw = (board) => {
  return board.every(cell => cell !== null) && !checkWinner(board).winner;
};

/**
 * Get available moves on the board
 * @param {Array} board - Current board state
 * @returns {Array} - Array of available indices
 */
export const getAvailableMoves = (board) => {
  return board.reduce((moves, cell, index) => {
    if (cell === null) moves.push(index);
    return moves;
  }, []);
};

/**
 * Minimax algorithm for AI player
 * @param {Array} board - Current board state
 * @param {string} player - Current player ('X' or 'O')
 * @param {string} aiPlayer - AI player symbol
 * @param {string} humanPlayer - Human player symbol
 * @returns {Object} - Best move { index, score }
 */
export const minimax = (board, player, aiPlayer, humanPlayer) => {
  const availableMoves = getAvailableMoves(board);
  const { winner } = checkWinner(board);

  // Terminal states
  if (winner === aiPlayer) return { score: 10 };
  if (winner === humanPlayer) return { score: -10 };
  if (availableMoves.length === 0) return { score: 0 };

  const moves = [];

  // Loop through available moves
  for (let i = 0; i < availableMoves.length; i++) {
    const move = {};
    move.index = availableMoves[i];

    // Make the move
    board[availableMoves[i]] = player;

    // Recursively calculate score
    if (player === aiPlayer) {
      const result = minimax(board, humanPlayer, aiPlayer, humanPlayer);
      move.score = result.score;
    } else {
      const result = minimax(board, aiPlayer, aiPlayer, humanPlayer);
      move.score = result.score;
    }

    // Undo the move
    board[availableMoves[i]] = null;

    moves.push(move);
  }

  // Find the best move
  let bestMove;
  if (player === aiPlayer) {
    let bestScore = -Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score > bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].score < bestScore) {
        bestScore = moves[i].score;
        bestMove = i;
      }
    }
  }

  return moves[bestMove];
};

/**
 * Get AI move based on difficulty
 * @param {Array} board - Current board state
 * @param {string} aiPlayer - AI player symbol
 * @param {string} humanPlayer - Human player symbol
 * @param {string} difficulty - AI difficulty ('easy', 'medium', 'hard')
 * @returns {number} - Index of the AI's move
 */
export const getAIMove = (board, aiPlayer, humanPlayer, difficulty = 'hard') => {
  const availableMoves = getAvailableMoves(board);

  if (difficulty === 'easy') {
    // Random move
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
  } else if (difficulty === 'medium') {
    // 50% chance of optimal move, 50% random
    if (Math.random() < 0.5) {
      return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }
  }

  // Hard difficulty - always use minimax
  const bestMove = minimax([...board], aiPlayer, aiPlayer, humanPlayer);
  return bestMove.index;
};

/**
 * Initialize empty board
 * @returns {Array} - Empty board array
 */
export const initializeBoard = () => {
  return Array(9).fill(null);
};

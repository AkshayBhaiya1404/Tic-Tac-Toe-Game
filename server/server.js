const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Configure CORS for Socket.IO
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Game rooms storage
const gameRooms = new Map();

/**
 * Generate a random room ID
 */
const generateRoomId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let roomId = '';
  for (let i = 0; i < 6; i++) {
    roomId += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return roomId;
};

/**
 * Initialize game state
 */
const initializeGameState = () => ({
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  winningLine: null,
  isDraw: false,
  players: {}
});

/**
 * Check for winner
 */
const checkWinner = (board) => {
  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  for (let combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        winningLine: combination
      };
    }
  }

  return { winner: null, winningLine: null };
};

/**
 * Check for draw
 */
const checkDraw = (board) => {
  return board.every(cell => cell !== null) && !checkWinner(board).winner;
};

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  /**
   * Create a new game room
   */
  socket.on('createRoom', () => {
    let roomId = generateRoomId();
    
    // Ensure unique room ID
    while (gameRooms.has(roomId)) {
      roomId = generateRoomId();
    }

    const gameState = initializeGameState();
    gameState.players[socket.id] = {
      symbol: 'X',
      name: `Player 1`
    };

    gameRooms.set(roomId, gameState);
    socket.join(roomId);
    socket.roomId = roomId;

    socket.emit('roomCreated', {
      roomId,
      playerSymbol: 'X'
    });

    console.log(`Room ${roomId} created by ${socket.id}`);
  });

  /**
   * Join an existing game room
   */
  socket.on('joinRoom', (roomId) => {
    roomId = roomId.toUpperCase();
    
    if (!gameRooms.has(roomId)) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    const gameState = gameRooms.get(roomId);
    const playerCount = Object.keys(gameState.players).length;

    if (playerCount >= 2) {
      socket.emit('error', { message: 'Room is full' });
      return;
    }

    gameState.players[socket.id] = {
      symbol: 'O',
      name: `Player 2`
    };

    socket.join(roomId);
    socket.roomId = roomId;

    // Notify the joiner
    socket.emit('roomJoined', {
      roomId,
      playerSymbol: 'O',
      opponentName: gameState.players[Object.keys(gameState.players)[0]].name
    });

    // Notify the creator
    socket.to(roomId).emit('playerJoined', {
      opponentName: gameState.players[socket.id].name
    });

    // Send current game state
    io.to(roomId).emit('gameUpdate', gameState);

    console.log(`Player ${socket.id} joined room ${roomId}`);
  });

  /**
   * Handle player move
   */
  socket.on('makeMove', ({ roomId, index }) => {
    if (!gameRooms.has(roomId)) {
      socket.emit('error', { message: 'Room not found' });
      return;
    }

    const gameState = gameRooms.get(roomId);
    const player = gameState.players[socket.id];

    if (!player) {
      socket.emit('error', { message: 'You are not in this room' });
      return;
    }

    // Validate it's the player's turn
    if (player.symbol !== gameState.currentPlayer) {
      socket.emit('error', { message: 'Not your turn' });
      return;
    }

    // Validate the move
    if (gameState.board[index] !== null || gameState.winner || gameState.isDraw) {
      socket.emit('error', { message: 'Invalid move' });
      return;
    }

    // Make the move
    gameState.board[index] = gameState.currentPlayer;

    // Check for winner
    const { winner, winningLine } = checkWinner(gameState.board);
    if (winner) {
      gameState.winner = winner;
      gameState.winningLine = winningLine;
    } else if (checkDraw(gameState.board)) {
      gameState.isDraw = true;
    } else {
      // Switch player
      gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    }

    // Broadcast updated game state
    io.to(roomId).emit('gameUpdate', gameState);

    console.log(`Move made in room ${roomId}: Player ${player.symbol} at position ${index}`);
  });

  /**
   * Handle player leaving room
   */
  socket.on('leaveRoom', (roomId) => {
    if (gameRooms.has(roomId)) {
      const gameState = gameRooms.get(roomId);
      delete gameState.players[socket.id];

      socket.leave(roomId);
      socket.to(roomId).emit('playerLeft');

      // Delete room if empty
      if (Object.keys(gameState.players).length === 0) {
        gameRooms.delete(roomId);
        console.log(`Room ${roomId} deleted (empty)`);
      }
    }
  });

  /**
   * Handle disconnection
   */
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);

    // Remove player from any room they were in
    if (socket.roomId && gameRooms.has(socket.roomId)) {
      const gameState = gameRooms.get(socket.roomId);
      delete gameState.players[socket.id];

      socket.to(socket.roomId).emit('playerLeft');

      // Delete room if empty
      if (Object.keys(gameState.players).length === 0) {
        gameRooms.delete(socket.roomId);
        console.log(`Room ${socket.roomId} deleted (empty)`);
      }
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', rooms: gameRooms.size });
});

// Start server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

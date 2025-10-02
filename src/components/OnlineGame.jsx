import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';

/**
 * OnlineGame Component
 * Handles online multiplayer functionality
 */
const OnlineGame = ({ onGameUpdate, onConnectionStatus }) => {
  const [socket, setSocket] = useState(null);
  const [roomId, setRoomId] = useState('');
  const [inputRoomId, setInputRoomId] = useState('');
  const [playerSymbol, setPlayerSymbol] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);
  const [opponentName, setOpponentName] = useState('');

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:3001', {
      transports: ['websocket'],
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
      onConnectionStatus(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
      onConnectionStatus(false);
    });

    newSocket.on('roomCreated', ({ roomId, playerSymbol }) => {
      setRoomId(roomId);
      setPlayerSymbol(playerSymbol);
      setIsWaiting(true);
    });

    newSocket.on('roomJoined', ({ roomId, playerSymbol, opponentName }) => {
      setRoomId(roomId);
      setPlayerSymbol(playerSymbol);
      setOpponentName(opponentName);
      setIsWaiting(false);
    });

    newSocket.on('playerJoined', ({ opponentName }) => {
      setOpponentName(opponentName);
      setIsWaiting(false);
      onGameUpdate({ type: 'start', playerSymbol });
    });

    newSocket.on('gameUpdate', (gameState) => {
      onGameUpdate({ type: 'update', gameState });
    });

    newSocket.on('playerLeft', () => {
      setIsWaiting(true);
      setOpponentName('');
      onGameUpdate({ type: 'playerLeft' });
    });

    newSocket.on('error', (error) => {
      console.error('Socket error:', error);
      alert(error.message);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [onGameUpdate, onConnectionStatus]);

  /**
   * Create a new room
   */
  const createRoom = () => {
    if (socket && isConnected) {
      socket.emit('createRoom');
    }
  };

  /**
   * Join an existing room
   */
  const joinRoom = () => {
    if (socket && isConnected && inputRoomId) {
      socket.emit('joinRoom', inputRoomId);
    }
  };

  /**
   * Leave current room
   */
  const leaveRoom = () => {
    if (socket && roomId) {
      socket.emit('leaveRoom', roomId);
      setRoomId('');
      setPlayerSymbol(null);
      setIsWaiting(false);
      setOpponentName('');
    }
  };

  /**
   * Make a move
   */
  const makeMove = (index) => {
    if (socket && roomId) {
      socket.emit('makeMove', { roomId, index });
    }
  };

  // Expose makeMove function to parent
  useEffect(() => {
    if (onGameUpdate) {
      onGameUpdate({ type: 'setMakeMove', makeMove });
    }
  }, [socket, roomId]);

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 mb-6 animate-fade-in">
      <h3 className="text-white text-xl font-bold mb-4">Online Multiplayer</h3>
      
      {!isConnected ? (
        <div className="text-center">
          <div className="text-yellow-300 mb-2">⚠️ Connecting to server...</div>
          <p className="text-white text-sm">Make sure the game server is running</p>
        </div>
      ) : !roomId ? (
        <div className="space-y-4">
          <div>
            <button
              onClick={createRoom}
              className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-200"
            >
              🏠 Create New Room
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-white">OR</span>
          </div>
          
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputRoomId}
              onChange={(e) => setInputRoomId(e.target.value.toUpperCase())}
              placeholder="Enter Room ID"
              className="flex-1 px-4 py-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
              maxLength={6}
            />
            <button
              onClick={joinRoom}
              disabled={!inputRoomId}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200"
            >
              Join
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-white">
                Room ID: <span className="font-mono font-bold text-yellow-300">{roomId}</span>
              </p>
              <p className="text-white text-sm">
                You are: <span className="font-bold">{playerSymbol}</span>
              </p>
            </div>
            <button
              onClick={leaveRoom}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-200"
            >
              Leave
            </button>
          </div>
          
          {isWaiting ? (
            <div className="text-center py-4">
              <div className="text-yellow-300 animate-pulse">⏳ Waiting for opponent...</div>
              <p className="text-white text-sm mt-2">Share the room ID with your friend</p>
            </div>
          ) : (
            <div className="text-center py-2">
              <p className="text-green-300">✅ Playing against: {opponentName || 'Opponent'}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OnlineGame;

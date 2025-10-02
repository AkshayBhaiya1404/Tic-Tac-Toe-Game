import React from 'react';

/**
 * GameControls Component
 * Provides game mode selection and control buttons
 */
const GameControls = ({ gameMode, onModeChange, onReset, onNewGame, gameStarted }) => {
  return (
    <div className="flex flex-col items-center space-y-4 animate-fade-in">
      {/* Game Mode Selection */}
      {!gameStarted && (
        <div className="flex flex-col items-center space-y-3">
          <h3 className="text-white text-lg font-semibold">Select Game Mode</h3>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onModeChange('local')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                gameMode === 'local'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              👥 Two Players
            </button>
            <button
              onClick={() => onModeChange('ai')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                gameMode === 'ai'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              🤖 vs AI
            </button>
            <button
              onClick={() => onModeChange('online')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
                gameMode === 'online'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              🌐 Online
            </button>
          </div>
        </div>
      )}

      {/* Game Control Buttons */}
      <div className="flex gap-3">
        {gameStarted && (
          <button
            onClick={onReset}
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            🔄 Reset Game
          </button>
        )}
        <button
          onClick={onNewGame}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          🎮 {gameStarted ? 'New Game' : 'Start Game'}
        </button>
      </div>
    </div>
  );
};

export default GameControls;

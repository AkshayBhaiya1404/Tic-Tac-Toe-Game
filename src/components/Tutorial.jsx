import React, { useState, useEffect } from 'react';

/**
 * Tutorial Component
 * Shows game rules and controls
 */
const Tutorial = () => {
  const [showTutorial, setShowTutorial] = useState(false);
  const [hasSeenTutorial, setHasSeenTutorial] = useState(false);

  useEffect(() => {
    // Check if user has seen tutorial
    const seen = localStorage.getItem('hasSeenTutorial');
    if (!seen) {
      setShowTutorial(true);
      setHasSeenTutorial(false);
    } else {
      setHasSeenTutorial(true);
    }
  }, []);

  const closeTutorial = () => {
    setShowTutorial(false);
    setHasSeenTutorial(true);
    localStorage.setItem('hasSeenTutorial', 'true');
  };

  if (!showTutorial && hasSeenTutorial) {
    return (
      <button
        onClick={() => setShowTutorial(true)}
        className="fixed top-4 left-4 z-40 p-3 bg-white bg-opacity-20 backdrop-blur-md rounded-full hover:bg-opacity-30 transition-all duration-200 transform hover:scale-110"
        aria-label="Help"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
    );
  }

  if (!showTutorial) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in p-4">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto transform animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">How to Play</h2>
          <button
            onClick={closeTutorial}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Game Rules */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">📜 Rules</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              Players take turns placing their symbol (X or O) on the 3×3 grid
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              The first player to get 3 symbols in a row wins (horizontal, vertical, or diagonal)
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              If all 9 squares are filled and no player has won, it's a draw
            </li>
          </ul>
        </div>

        {/* Game Modes */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">🎮 Game Modes</h3>
          <div className="space-y-3">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h4 className="font-semibold text-blue-700">👥 Two Players</h4>
              <p className="text-sm text-gray-600">Play with a friend on the same device</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <h4 className="font-semibold text-purple-700">🤖 vs AI</h4>
              <p className="text-sm text-gray-600">Challenge the computer (3 difficulty levels)</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h4 className="font-semibold text-green-700">🌐 Online</h4>
              <p className="text-sm text-gray-600">Play with friends online using room codes</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">🎯 Controls</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              Click/tap on any empty cell to make your move
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              Use the Reset button to restart the current game
            </li>
            <li className="flex items-start">
              <span className="text-purple-500 mr-2">•</span>
              Use the New Game button to start fresh
            </li>
          </ul>
        </div>

        {/* Tips */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">💡 Tips</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="text-yellow-500 mr-2">★</span>
              Control the center square for strategic advantage
            </li>
            <li className="flex items-start">
              <span className="text-yellow-500 mr-2">★</span>
              Block your opponent's winning moves
            </li>
            <li className="flex items-start">
              <span className="text-yellow-500 mr-2">★</span>
              Try different AI difficulty levels to improve your skills
            </li>
          </ul>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">⌨️ Shortcuts</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-gray-50 p-2 rounded">
              <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">R</kbd>
              <span className="ml-2 text-gray-600">Reset game</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">N</kbd>
              <span className="ml-2 text-gray-600">New game</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">S</kbd>
              <span className="ml-2 text-gray-600">Toggle sound</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">H</kbd>
              <span className="ml-2 text-gray-600">Show help</span>
            </div>
          </div>
        </div>

        <button
          onClick={closeTutorial}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-200"
        >
          Got it, let's play!
        </button>
      </div>
    </div>
  );
};

export default Tutorial;

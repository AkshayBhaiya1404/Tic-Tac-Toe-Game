import React from 'react';

/**
 * ResultModal Component
 * Displays game result in a modal overlay
 */
const ResultModal = ({ winner, isDraw, onClose, onNewGame, gameMode }) => {
  if (!winner && !isDraw) return null;

  /**
   * Get result message
   */
  const getResultMessage = () => {
    if (isDraw) {
      return {
        title: "It's a Draw! 🤝",
        subtitle: "Well played! No one wins this round.",
        emoji: "😅"
      };
    }

    if (gameMode === 'ai' && winner === 'O') {
      return {
        title: "AI Wins! 🤖",
        subtitle: "The AI has defeated you. Try again!",
        emoji: "🤖"
      };
    }

    if (gameMode === 'ai' && winner === 'X') {
      return {
        title: "You Win! 🎉",
        subtitle: "Congratulations! You beat the AI!",
        emoji: "🏆"
      };
    }

    return {
      title: `Player ${winner} Wins! 🎉`,
      subtitle: "Excellent game!",
      emoji: winner === 'X' ? "💙" : "💗"
    };
  };

  const result = getResultMessage();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 transform animate-slide-up shadow-2xl">
        <div className="text-center">
          <div className="text-6xl mb-4">{result.emoji}</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{result.title}</h2>
          <p className="text-gray-600 mb-6">{result.subtitle}</p>
          
          <div className="flex gap-3 justify-center">
            <button
              onClick={onNewGame}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Play Again
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;

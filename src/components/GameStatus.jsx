import React from 'react';

/**
 * GameStatus Component
 * Displays current game status, turn indicator, and winner announcement
 */
const GameStatus = ({ currentPlayer, winner, isDraw, gameMode }) => {
  /**
   * Get status message based on game state
   */
  const getStatusMessage = () => {
    if (winner) {
      if (gameMode === 'ai' && winner === 'O') {
        return '🤖 AI Wins!';
      }
      return `🎉 Player ${winner} Wins!`;
    }
    
    if (isDraw) {
      return "🤝 It's a Draw!";
    }
    
    if (gameMode === 'ai' && currentPlayer === 'O') {
      return '🤖 AI is thinking...';
    }
    
    return `Player ${currentPlayer}'s Turn`;
  };

  /**
   * Get status styling based on game state
   */
  const getStatusClass = () => {
    const baseClass = "text-2xl md:text-3xl font-bold text-white mb-6 animate-slide-up";
    
    if (winner) {
      return `${baseClass} text-green-300 animate-pulse`;
    }
    
    if (isDraw) {
      return `${baseClass} text-yellow-300`;
    }
    
    return baseClass;
  };

  /**
   * Get player indicator styling
   */
  const getPlayerIndicatorClass = (player) => {
    const baseClass = "inline-block mx-2 px-4 py-2 rounded-lg transition-all duration-300";
    const isActive = currentPlayer === player && !winner && !isDraw;
    
    if (isActive) {
      return `${baseClass} bg-white bg-opacity-30 transform scale-110 shadow-lg`;
    }
    
    return `${baseClass} bg-white bg-opacity-10`;
  };

  return (
    <div className="text-center">
      <h2 className={getStatusClass()}>
        {getStatusMessage()}
      </h2>
      
      {!winner && !isDraw && (
        <div className="flex justify-center items-center space-x-4 mb-4">
          <div className={getPlayerIndicatorClass('X')}>
            <span className="text-blue-400 font-bold text-xl">X</span>
          </div>
          <span className="text-white text-lg">vs</span>
          <div className={getPlayerIndicatorClass('O')}>
            <span className="text-pink-400 font-bold text-xl">
              {gameMode === 'ai' ? '🤖' : 'O'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameStatus;

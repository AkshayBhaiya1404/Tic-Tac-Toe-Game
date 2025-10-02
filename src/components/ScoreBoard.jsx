import React, { useEffect, useState } from 'react';

/**
 * ScoreBoard Component
 * Tracks and displays game scores across sessions
 */
const ScoreBoard = ({ gameMode, winner, isDraw }) => {
  const [scores, setScores] = useState({
    playerX: 0,
    playerO: 0,
    draws: 0
  });

  // Load scores from localStorage on mount
  useEffect(() => {
    const savedScores = localStorage.getItem(`scores_${gameMode}`);
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, [gameMode]);

  // Update scores when game ends
  useEffect(() => {
    if (winner || isDraw) {
      const newScores = { ...scores };
      
      if (winner === 'X') {
        newScores.playerX += 1;
      } else if (winner === 'O') {
        newScores.playerO += 1;
      } else if (isDraw) {
        newScores.draws += 1;
      }
      
      setScores(newScores);
      localStorage.setItem(`scores_${gameMode}`, JSON.stringify(newScores));
    }
  }, [winner, isDraw]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Reset scores for current game mode
   */
  const resetScores = () => {
    const newScores = { playerX: 0, playerO: 0, draws: 0 };
    setScores(newScores);
    localStorage.setItem(`scores_${gameMode}`, JSON.stringify(newScores));
  };

  /**
   * Get player labels based on game mode
   */
  const getPlayerLabels = () => {
    if (gameMode === 'ai') {
      return { playerX: 'You', playerO: 'AI' };
    }
    return { playerX: 'Player X', playerO: 'Player O' };
  };

  const labels = getPlayerLabels();

  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-4 mb-6 animate-fade-in">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-white text-lg font-bold">Score Board</h3>
        <button
          onClick={resetScores}
          className="text-xs px-3 py-1 bg-red-500 bg-opacity-50 hover:bg-opacity-70 text-white rounded-lg transition-all duration-200"
          title="Reset Scores"
        >
          Reset
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-blue-500 bg-opacity-20 rounded-lg p-3">
          <div className="text-blue-300 text-2xl font-bold">{scores.playerX}</div>
          <div className="text-white text-sm">{labels.playerX}</div>
        </div>
        
        <div className="bg-yellow-500 bg-opacity-20 rounded-lg p-3">
          <div className="text-yellow-300 text-2xl font-bold">{scores.draws}</div>
          <div className="text-white text-sm">Draws</div>
        </div>
        
        <div className="bg-pink-500 bg-opacity-20 rounded-lg p-3">
          <div className="text-pink-300 text-2xl font-bold">{scores.playerO}</div>
          <div className="text-white text-sm">{labels.playerO}</div>
        </div>
      </div>
      
      {scores.playerX + scores.playerO + scores.draws > 0 && (
        <div className="mt-3 text-center text-white text-xs opacity-75">
          Total Games: {scores.playerX + scores.playerO + scores.draws}
        </div>
      )}
    </div>
  );
};

export default ScoreBoard;

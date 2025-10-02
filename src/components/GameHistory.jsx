import React, { useState, useEffect } from 'react';

/**
 * GameHistory Component
 * Displays recent game history
 */
const GameHistory = ({ gameMode, winner, isDraw, gameStarted }) => {
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('gameHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Add game to history when it ends
  useEffect(() => {
    if ((winner || isDraw) && gameStarted) {
      const newEntry = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        mode: gameMode,
        result: isDraw ? 'Draw' : `${winner} Won`,
        winner: winner,
        isDraw: isDraw
      };

      const updatedHistory = [newEntry, ...history].slice(0, 10); // Keep last 10 games
      setHistory(updatedHistory);
      localStorage.setItem('gameHistory', JSON.stringify(updatedHistory));
    }
  }, [winner, isDraw]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Clear history
   */
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('gameHistory');
  };

  /**
   * Get mode icon
   */
  const getModeIcon = (mode) => {
    switch(mode) {
      case 'ai': return '🤖';
      case 'online': return '🌐';
      default: return '👥';
    }
  };

  /**
   * Get result color
   */
  const getResultColor = (entry) => {
    if (entry.isDraw) return 'text-yellow-300';
    if (entry.mode === 'ai') {
      return entry.winner === 'X' ? 'text-green-300' : 'text-red-300';
    }
    return entry.winner === 'X' ? 'text-blue-300' : 'text-pink-300';
  };

  if (history.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-30">
      {/* Toggle Button */}
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="mb-2 p-3 bg-white bg-opacity-20 backdrop-blur-md rounded-full hover:bg-opacity-30 transition-all duration-200 transform hover:scale-110 float-right"
        aria-label="Game History"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {/* History Panel */}
      {showHistory && (
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-4 w-80 max-h-96 overflow-y-auto animate-slide-up">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white text-lg font-bold">Recent Games</h3>
            <button
              onClick={clearHistory}
              className="text-xs px-2 py-1 bg-red-500 bg-opacity-50 hover:bg-opacity-70 text-white rounded transition-all duration-200"
            >
              Clear
            </button>
          </div>
          
          <div className="space-y-2">
            {history.map((entry) => (
              <div key={entry.id} className="bg-white bg-opacity-10 rounded-lg p-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-white">
                    {getModeIcon(entry.mode)} {entry.mode === 'ai' ? 'vs AI' : entry.mode === 'online' ? 'Online' : 'Local'}
                  </span>
                  <span className={`font-bold ${getResultColor(entry)}`}>
                    {entry.result}
                  </span>
                </div>
                <div className="text-xs text-gray-300 mt-1">
                  {entry.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GameHistory;

import React from 'react';

/**
 * GameBoard Component
 * Renders the 3x3 grid for Tic-Tac-Toe
 */
const GameBoard = ({ board, onCellClick, winningLine, disabled }) => {
  /**
   * Determine if a cell is part of the winning line
   */
  const isWinningCell = (index) => {
    return winningLine && winningLine.includes(index);
  };

  /**
   * Get cell styling based on state
   */
  const getCellClass = (index, value) => {
    const baseClass = "w-24 h-24 md:w-28 md:h-28 border-4 border-purple-300 flex items-center justify-center text-4xl md:text-5xl font-bold cursor-pointer transition-all duration-200 hover:bg-purple-100 hover:bg-opacity-20";
    const winningClass = isWinningCell(index) ? "bg-green-400 bg-opacity-30 animate-pulse-win" : "";
    const disabledClass = disabled || value ? "cursor-not-allowed" : "";
    const playerClass = value === 'X' ? "text-blue-400" : value === 'O' ? "text-pink-400" : "";
    
    return `${baseClass} ${winningClass} ${disabledClass} ${playerClass}`;
  };

  /**
   * Get border styling for cells
   */
  const getBorderClass = (index) => {
    let borderClass = "";
    
    // Remove borders for edge cells
    if (index % 3 === 0) borderClass += " border-l-0"; // Left column
    if (index % 3 === 2) borderClass += " border-r-0"; // Right column
    if (index < 3) borderClass += " border-t-0"; // Top row
    if (index > 5) borderClass += " border-b-0"; // Bottom row
    
    return borderClass;
  };

  return (
    <div className="grid grid-cols-3 gap-0 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-4 shadow-2xl animate-fade-in">
      {board.map((cell, index) => (
        <button
          key={index}
          className={`${getCellClass(index, cell)} ${getBorderClass(index)}`}
          onClick={() => onCellClick(index)}
          disabled={disabled || cell !== null}
          aria-label={`Cell ${index + 1}`}
        >
          <span className="transform transition-transform duration-200 hover:scale-110">
            {cell}
          </span>
        </button>
      ))}
    </div>
  );
};

export default GameBoard;

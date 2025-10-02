import React, { useState, useCallback, useEffect } from 'react';
import GameBoard from './components/GameBoard';
import GameStatus from './components/GameStatus';
import GameControls from './components/GameControls';
import ResultModal from './components/ResultModal';
import OnlineGame from './components/OnlineGame';
import ScoreBoard from './components/ScoreBoard';
import Settings from './components/Settings';
import GameHistory from './components/GameHistory';
import Tutorial from './components/Tutorial';
import soundManager from './utils/soundEffects';
import {
  initializeBoard,
  checkWinner,
  checkDraw,
  getAIMove,
} from './utils/gameLogic';
import './index.css';

/**
 * Main App Component
 * Manages the entire game state and logic
 */
function App() {
  // Game state
  const [board, setBoard] = useState(initializeBoard());
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameMode, setGameMode] = useState('local'); // 'local', 'ai', 'online'
  const [gameStarted, setGameStarted] = useState(false);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [aiDifficulty, setAiDifficulty] = useState('hard');
  
  // Online game specific
  const [onlineMakeMove, setOnlineMakeMove] = useState(null);
  const [onlinePlayerSymbol, setOnlinePlayerSymbol] = useState(null);

  // Initialize sound on first user interaction
  useEffect(() => {
    const initSound = () => {
      soundManager.init();
      document.removeEventListener('click', initSound);
    };
    document.addEventListener('click', initSound);
    return () => document.removeEventListener('click', initSound);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ignore if user is typing in an input
      if (e.target.tagName === 'INPUT') return;
      
      switch(e.key.toLowerCase()) {
        case 'r':
          if (gameStarted) {
            resetGame();
            soundManager.play('click');
          }
          break;
        case 'n':
          newGame();
          break;
        case 's':
          soundManager.toggle();
          soundManager.play('click');
          break;
        case 'h':
          // Tutorial will handle this
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStarted]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Handle cell click
   */
  const handleCellClick = useCallback((index) => {
    // Prevent moves if game is over or cell is occupied
    if (board[index] || winner || isDraw || !gameStarted || isThinking) return;

    // Prevent moves in online mode if not your turn
    if (gameMode === 'online') {
      if (!onlinePlayerSymbol || currentPlayer !== onlinePlayerSymbol) return;
      if (onlineMakeMove) {
        onlineMakeMove(index);
      }
      return;
    }

    // Make the move
    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    soundManager.play('move');

    // Check for winner or draw
    const { winner: gameWinner, winningLine: line } = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setWinningLine(line);
      setShowResultModal(true);
      soundManager.play('win');
      return;
    }

    if (checkDraw(newBoard)) {
      setIsDraw(true);
      setShowResultModal(true);
      soundManager.play('draw');
      return;
    }

    // Switch player
    const nextPlayer = currentPlayer === 'X' ? 'O' : 'X';
    setCurrentPlayer(nextPlayer);

    // AI move if in AI mode
    if (gameMode === 'ai' && nextPlayer === 'O') {
      setIsThinking(true);
      setTimeout(() => {
        makeAIMove(newBoard);
      }, 500);
    }
  }, [board, currentPlayer, winner, isDraw, gameStarted, gameMode, isThinking, onlinePlayerSymbol, onlineMakeMove]);

  /**
   * Make AI move
   */
  const makeAIMove = useCallback((currentBoard) => {
    const aiMove = getAIMove(currentBoard, 'O', 'X', aiDifficulty);
    
    if (aiMove !== undefined) {
      const newBoard = [...currentBoard];
      newBoard[aiMove] = 'O';
      setBoard(newBoard);

      // Check for winner or draw
      const { winner: gameWinner, winningLine: line } = checkWinner(newBoard);
      if (gameWinner) {
        setWinner(gameWinner);
        setWinningLine(line);
        setShowResultModal(true);
        soundManager.play('win');
      } else if (checkDraw(newBoard)) {
        setIsDraw(true);
        setShowResultModal(true);
        soundManager.play('draw');
      } else {
        setCurrentPlayer('X');
      }
    }
    setIsThinking(false);
  }, [aiDifficulty]);

  /**
   * Reset the current game
   */
  const resetGame = () => {
    setBoard(initializeBoard());
    setCurrentPlayer('X');
    setWinner(null);
    setWinningLine(null);
    setIsDraw(false);
    setShowResultModal(false);
    setIsThinking(false);
  };

  /**
   * Start a new game
   */
  const newGame = () => {
    resetGame();
    setGameStarted(true);
    soundManager.play('click');
  };

  /**
   * Change game mode
   */
  const changeGameMode = (mode) => {
    setGameMode(mode);
    resetGame();
    setGameStarted(false);
    soundManager.play('click');
  };

  /**
   * Handle online game updates
   */
  const handleOnlineGameUpdate = useCallback((update) => {
    if (update.type === 'start') {
      setOnlinePlayerSymbol(update.playerSymbol);
      setGameStarted(true);
      resetGame();
    } else if (update.type === 'update') {
      const { board: newBoard, currentPlayer: newPlayer, winner: gameWinner, winningLine: line, isDraw: gameDraw } = update.gameState;
      setBoard(newBoard);
      setCurrentPlayer(newPlayer);
      setWinner(gameWinner);
      setWinningLine(line);
      setIsDraw(gameDraw);
      if (gameWinner || gameDraw) {
        setShowResultModal(true);
      }
    } else if (update.type === 'playerLeft') {
      alert('Your opponent has left the game');
      resetGame();
      setGameStarted(false);
    } else if (update.type === 'setMakeMove') {
      setOnlineMakeMove(() => update.makeMove);
    }
  }, []);

  /**
   * Handle AI difficulty change
   */
  const handleDifficultyChange = (difficulty) => {
    setAiDifficulty(difficulty);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Settings Button */}
      <Settings 
        onDifficultyChange={gameMode === 'ai' ? handleDifficultyChange : null}
        currentDifficulty={aiDifficulty}
      />
      
      {/* Tutorial */}
      <Tutorial />
      
      {/* Game History */}
      <GameHistory 
        gameMode={gameMode}
        winner={winner}
        isDraw={isDraw}
        gameStarted={gameStarted}
      />
      
      <div className="max-w-4xl w-full">
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-white text-center mb-8 animate-fade-in">
          Tic-Tac-Toe
        </h1>

        {/* Score Board */}
        {gameStarted && (
          <ScoreBoard 
            gameMode={gameMode}
            winner={winner}
            isDraw={isDraw}
          />
        )}

        {/* Online Game Controls */}
        {gameMode === 'online' && (
          <OnlineGame
            onGameUpdate={handleOnlineGameUpdate}
            onConnectionStatus={() => {}}
          />
        )}

        {/* Game Status */}
        {gameStarted && (
          <GameStatus
            currentPlayer={currentPlayer}
            winner={winner}
            isDraw={isDraw}
            gameMode={gameMode}
          />
        )}

        {/* Game Board */}
        {gameStarted && (
          <div className="flex justify-center mb-8">
            <GameBoard
              board={board}
              onCellClick={handleCellClick}
              winningLine={winningLine}
              disabled={winner || isDraw || isThinking || (gameMode === 'online' && (!onlinePlayerSymbol || currentPlayer !== onlinePlayerSymbol))}
            />
          </div>
        )}

        {/* Game Controls */}
        <GameControls
          gameMode={gameMode}
          onModeChange={changeGameMode}
          onReset={resetGame}
          onNewGame={newGame}
          gameStarted={gameStarted}
        />

        {/* Result Modal */}
        <ResultModal
          winner={winner}
          isDraw={isDraw}
          onClose={() => setShowResultModal(false)}
          onNewGame={newGame}
          gameMode={gameMode}
        />

        {/* Footer */}
        <footer className="text-center text-white text-sm mt-8 opacity-75">
          <p>Made with ❤️ using React & Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

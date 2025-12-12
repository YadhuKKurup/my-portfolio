import React, { useState, useEffect } from 'react';
import { X, Circle, RefreshCw, Zap, Trophy, Sparkles, Cpu, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TicTacToe = ({ isDarkMode }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [gameMode, setGameMode] = useState('friend'); // 'friend' or 'ai'

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        setWinningLine(line);
        return squares[a];
      }
    }
    return null;
  };

  // AI move logic
  const makeAiMove = (squares) => {
    // Simple AI: First try to win, then block, then random
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    // Try to win
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] === 'O' && squares[b] === 'O' && squares[c] === null) return c;
      if (squares[a] === 'O' && squares[c] === 'O' && squares[b] === null) return b;
      if (squares[b] === 'O' && squares[c] === 'O' && squares[a] === null) return a;
    }

    // Try to block
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] === 'X' && squares[b] === 'X' && squares[c] === null) return c;
      if (squares[a] === 'X' && squares[c] === 'X' && squares[b] === null) return b;
      if (squares[b] === 'X' && squares[c] === 'X' && squares[a] === null) return a;
    }

    // Take center if available
    if (squares[4] === null) return 4;

    // Take corners
    const corners = [0, 2, 6, 8];
    const emptyCorners = corners.filter(corner => squares[corner] === null);
    if (emptyCorners.length > 0) {
      return emptyCorners[Math.floor(Math.random() * emptyCorners.length)];
    }

    // Random move
    const emptySquares = squares
      .map((square, index) => square === null ? index : null)
      .filter(val => val !== null);
    
    if (emptySquares.length > 0) {
      return emptySquares[Math.floor(Math.random() * emptySquares.length)];
    }
    
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    
    setBoard(newBoard);
    
    const gameWinner = calculateWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setIsXNext(!isXNext);
      
      // If playing against AI and it's AI's turn
      if (gameMode === 'ai' && !isXNext && !gameWinner) {
        setTimeout(() => {
          const aiIndex = makeAiMove(newBoard);
          if (aiIndex !== null) {
            const aiBoard = [...newBoard];
            aiBoard[aiIndex] = 'O';
            setBoard(aiBoard);
            
            const aiWinner = calculateWinner(aiBoard);
            if (aiWinner) {
              setWinner(aiWinner);
            } else {
              setIsXNext(true);
            }
          }
        }, 500);
      }
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
  };

  const changeGameMode = (mode) => {
    setGameMode(mode);
    resetGame();
  };

  const renderSquare = (index) => {
    const isWinningSquare = winningLine.includes(index);
    const isEmpty = !board[index];
    
    return (
      <motion.button
        whileHover={{ scale: isEmpty && !winner ? 1.08 : 1 }}
        whileTap={{ scale: isEmpty && !winner ? 0.95 : 1 }}
        onClick={() => handleClick(index)}
        className={`w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl relative overflow-hidden
          transition-all duration-300 ${isDarkMode
            ? isEmpty 
              ? 'bg-gray-900/40 hover:bg-gray-800/60 border-gray-800'
              : 'bg-gray-800/80 border-gray-700'
            : isEmpty
              ? 'bg-white/60 hover:bg-white/80 border-gray-200'
              : 'bg-white/90 border-gray-300'
          } border-2 ${isWinningSquare ? 'border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : ''}`}
      >
        {/* Animated background for winning squares */}
        {isWinningSquare && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
            className="absolute inset-0 bg-emerald-500/20 rounded-full"
          />
        )}
        
        {/* Hover effect */}
        {isEmpty && !winner && (
          <motion.div
            className={`absolute inset-0 ${isDarkMode ? 'bg-gradient-to-br from-gray-800/50 to-transparent' : 'bg-gradient-to-br from-gray-100/50 to-transparent'}`}
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        )}
        
        {/* X Symbol */}
        {board[index] === 'X' && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ 
              scale: 1, 
              rotate: 0,
              color: isWinningSquare 
                ? isDarkMode ? '#10b981' : '#059669'
                : isDarkMode ? '#3b82f6' : '#2563eb'
            }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="relative"
          >
            <X className="w-8 h-8" />
            {isWinningSquare && (
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-pulse" />
            )}
          </motion.div>
        )}
        
        {/* O Symbol */}
        {board[index] === 'O' && (
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ 
              scale: 1, 
              rotate: 0,
              color: isWinningSquare 
                ? isDarkMode ? '#10b981' : '#059669'
                : isDarkMode ? '#ec4899' : '#db2777'
            }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="relative"
          >
            <Circle className="w-8 h-8" />
            {isWinningSquare && (
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-400 animate-pulse" />
            )}
          </motion.div>
        )}
        
        {/* Subtle grid number (for empty squares) */}
        {isEmpty && (
          <span className={`absolute text-xs ${isDarkMode ? 'text-gray-700' : 'text-gray-300'}`}>
            {index + 1}
          </span>
        )}
      </motion.button>
    );
  };

  return (
    <div className="flex flex-col items-center p-3 w-full">
      {/* Enhanced Header with Mode Selection */}
      <div className="w-full mb-4 px-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20' : 'bg-gradient-to-br from-blue-100 to-purple-100'}`}>
              <Zap className={`w-4 h-4 ${isDarkMode ? 'text-amber-400' : 'text-amber-500'}`} />
            </div>
            <div>
              <h3 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Tic Tac Toe
              </h3>
              <p className={`text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {gameMode === 'ai' ? 'Play vs AI' : 'Play with Friend'}
              </p>
            </div>
          </div>
          
          {/* Mode Selection */}
          <div className={`flex items-center gap-1 p-1 rounded-lg ${isDarkMode ? 'bg-gray-800/60' : 'bg-gray-100/60'}`}>
            <button
              onClick={() => changeGameMode('friend')}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${gameMode === 'friend'
                ? isDarkMode 
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                : isDarkMode 
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Users className="w-3 h-3 inline mr-1" />
              Friend
            </button>
            <button
              onClick={() => changeGameMode('ai')}
              className={`px-2 py-1 rounded-md text-xs font-medium transition-all ${gameMode === 'ai'
                ? isDarkMode 
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                  : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                : isDarkMode 
                  ? 'text-gray-400 hover:text-gray-300'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Cpu className="w-3 h-3 inline mr-1" />
              AI
            </button>
          </div>
        </div>

        {/* Dynamic Status */}
        <AnimatePresence mode="wait">
          <motion.div
            key={winner ? 'winner' : 'turn'}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className={`px-3 py-1.5 rounded-full flex items-center gap-2 ${
              isDarkMode 
                ? winner 
                  ? 'bg-gradient-to-r from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30'
                  : 'bg-gray-800/60'
                : winner
                  ? 'bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-200'
                  : 'bg-gray-100/60'
            }`}
          >
            {winner ? (
              <>
                <Trophy className={`w-3.5 h-3.5 ${winner === 'X' 
                  ? isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  : isDarkMode ? 'text-pink-400' : 'text-pink-600'
                }`} />
                <span className={`text-xs font-semibold ${
                  winner === 'X'
                    ? isDarkMode ? 'text-blue-400' : 'text-blue-600'
                    : isDarkMode ? 'text-pink-400' : 'text-pink-600'
                }`}>
                  {winner} Wins!
                </span>
              </>
            ) : (
              <>
                <div className={`w-2 h-2 rounded-full animate-pulse ${
                  isXNext 
                    ? isDarkMode ? 'bg-blue-500' : 'bg-blue-600'
                    : isDarkMode ? 'bg-pink-500' : 'bg-pink-600'
                }`} />
                <span className={`text-xs font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {gameMode === 'ai' && !isXNext ? 'AI Thinking...' : `${isXNext ? 'X' : 'O'}'s Turn`}
                </span>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Enhanced Game Board */}
      <div className="relative w-full max-w-xs mb-5">
        {/* Decorative background grid */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1.5 -z-10">
          {[...Array(9)].map((_, i) => (
            <div key={i} className={`${isDarkMode ? 'bg-gray-900/20' : 'bg-gray-100/30'} rounded-lg`} />
          ))}
        </div>
        
        {/* Main grid with subtle glow */}
        <div className="grid grid-cols-3 gap-2 relative z-10">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
            <div key={index} className="relative">
              {renderSquare(index)}
            </div>
          ))}
        </div>
        
        {/* Winning line overlay */}
        {winningLine.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            className="absolute inset-0 pointer-events-none"
          />
        )}
      </div>

      {/* Enhanced Controls */}
      <div className="flex flex-col items-center gap-3 w-full">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetGame}
          className={`px-4 py-2.5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all 
            ${isDarkMode
              ? 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-gray-300 border border-gray-700'
              : 'bg-gradient-to-r from-gray-50 to-white hover:from-gray-100 hover:to-gray-50 text-gray-800 border border-gray-200 shadow-sm'
            }`}
        >
          <RefreshCw className="w-4 h-4" />
          New Game
        </motion.button>
      </div>
    </div>
  );
};

export default TicTacToe;
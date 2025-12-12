import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Game2 = ({ isDarkMode }) => {
  const [puzzle, setPuzzle] = useState([]);
  const [emptyIndex, setEmptyIndex] = useState(8);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    resetPuzzle();
  }, []);

  useEffect(() => {
    if (puzzle.length > 0) {
      setIsWon(checkWin());
    }
  }, [puzzle]);

  const resetPuzzle = () => {
    let shuffled;
    do {
      const numbers = [1, 2, 3, 4, 5, 6, 7, 8, null];
      shuffled = [...numbers].sort(() => Math.random() - 0.5);
    } while (shuffled.slice(0, 8).every((val, idx) => val === idx + 1));
    
    setPuzzle(shuffled);
    setEmptyIndex(shuffled.indexOf(null));
    setMoves(0);
    setIsWon(false);
  };

  const handleClick = (index) => {
    if (isWon) return;
    
    const row = Math.floor(index / 3);
    const col = index % 3;
    const emptyRow = Math.floor(emptyIndex / 3);
    const emptyCol = emptyIndex % 3;

    const isAdjacent = 
      (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1);

    if (isAdjacent) {
      const newPuzzle = [...puzzle];
      [newPuzzle[index], newPuzzle[emptyIndex]] = [newPuzzle[emptyIndex], newPuzzle[index]];
      setPuzzle(newPuzzle);
      setEmptyIndex(index);
      setMoves(moves + 1);
    }
  };

  const checkWin = () => {
    return puzzle.slice(0, 8).every((val, idx) => val === idx + 1);
  };

  return (
    <div className="relative max-w-xs mx-auto">
      {/* Moves Counter */}
      <div className={`text-center mb-3 text-sm font-medium ${
        isDarkMode ? 'text-gray-400' : 'text-gray-600'
      }`}>
        Moves: {moves}
      </div>

      {/* Puzzle Grid */}
      <div className={`grid grid-cols-3 gap-2 aspect-square mb-4 p-3 rounded-lg ${
        isDarkMode ? 'bg-gray-800/30' : 'bg-gray-200/30'
      }`}>
        {puzzle.map((number, index) => (
          <motion.button
            key={index}
            layout
            whileHover={number && !isWon ? { scale: 1.05 } : {}}
            whileTap={number && !isWon ? { scale: 0.95 } : {}}
            onClick={() => number && handleClick(index)}
            className={`aspect-square rounded-lg flex items-center justify-center text-2xl font-bold transition-all
              ${number
                ? isWon
                  ? isDarkMode
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-green-500 text-white shadow-lg'
                  : isDarkMode 
                    ? 'bg-gray-700 text-white hover:bg-gray-600 shadow-md'
                    : 'bg-white text-gray-800 hover:bg-gray-50 shadow-md'
                : ''
              } ${number && !isWon ? 'cursor-pointer' : ''}`}
            disabled={!number || isWon}
          >
            {number}
          </motion.button>
        ))}
      </div>

      {/* Win Message */}
      <AnimatePresence>
        {isWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mb-4"
          >
            <div className={`p-4 rounded-lg text-center ${
              isDarkMode 
                ? 'bg-gray-800 border border-gray-700' 
                : 'bg-white border border-gray-200'
            }`}>
              <div className="text-3xl mb-2">🎉</div>
              <h3 className={`font-bold text-lg ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Puzzle Solved!
              </h3>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Completed in {moves} moves
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reset Button */}
      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetPuzzle}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            isDarkMode 
              ? 'bg-gray-700 text-white hover:bg-gray-600' 
              : 'bg-gray-800 text-white hover:bg-gray-700'
          }`}
        >
          {isWon ? 'New Game' : 'Reset'}
        </motion.button>
      </div>
    </div>
  );
};

export default Game2;
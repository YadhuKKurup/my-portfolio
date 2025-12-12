import React, { useState, useEffect } from 'react';
import { Star, Trophy, RefreshCw, Heart, Timer, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const MemoryGame = ({ isDarkMode }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const symbols = [
    { emoji: '🌟', color: 'from-yellow-400 to-amber-500', name: 'Star' },
    { emoji: '🚀', color: 'from-blue-400 to-purple-500', name: 'Rocket' },
    { emoji: '🎯', color: 'from-red-400 to-pink-500', name: 'Target' },
    { emoji: '⚡', color: 'from-cyan-400 to-blue-500', name: 'Zap' },
    { emoji: '🌈', color: 'from-green-400 to-teal-500', name: 'Rainbow' },
    { emoji: '🎨', color: 'from-pink-400 to-rose-500', name: 'Palette' },
    { emoji: '💻', color: 'from-gray-400 to-indigo-500', name: 'Computer' },
    { emoji: '🎮', color: 'from-violet-400 to-purple-500', name: 'Controller' }
  ];

  // Timer effect
  useEffect(() => {
    let interval;
    if (isPlaying && !gameCompleted) {
      interval = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameCompleted]);

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const gameSymbols = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5);

    const gameCards = gameSymbols.map((symbol, index) => ({
      id: index,
      ...symbol,
      isFlipped: false
    }));

    setCards(gameCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setScore(0);
    setLives(3);
    setTime(0);
    setGameCompleted(false);
    setIsPlaying(true);
  };

  const handleCardClick = (id) => {
    if (!isPlaying || flipped.length === 2 || matched.includes(id) || flipped.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      setIsPlaying(false);

      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        // Match found
        const newScore = score + 100 + Math.max(0, 50 - moves);
        setScore(newScore);
        setMatched([...matched, first, second]);

        if (matched.length + 2 === symbols.length * 2) {
          setGameCompleted(true);
          setIsPlaying(false);
        }

        setTimeout(() => {
          setFlipped([]);
          setIsPlaying(true);
        }, 600);
      } else {
        // No match
        setTimeout(() => {
          setLives(prev => prev - 1);
          setFlipped([]);
          setIsPlaying(true);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="flex flex-col items-center  w-full max-w-md mx-auto">
      {/* Game Header */}
      <div className="w-full mb-2">
        {/* Stats Bar */}
        <div className={`grid grid-cols-3 gap-4 p-3 rounded-xl ${isDarkMode
          ? 'bg-gray-800/50 backdrop-blur-sm'
          : 'bg-white/50 backdrop-blur-sm border border-gray-200'}`}>

          <div className="flex items-center justify-center gap-2">
            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <Zap className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`} />
            </div>
            <div>
              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Moves</div>
              <div className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{moves}</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <Timer className={`w-4 h-4 ${isDarkMode ? 'text-amber-400' : 'text-amber-500'}`} />
            </div>
            <div>
              <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Time</div>
              <div className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{formatTime(time)}</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={initializeGame}
              className={`px-2 py-2.5 rounded-xl flex items-center gap-2 text-sm font-semibold transition-all ${isDarkMode
                  ? 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-gray-300 border border-gray-700'
                  : 'bg-gradient-to-r from-gray-50 to-white hover:from-gray-100 hover:to-gray-50 text-gray-800 border border-gray-200'
                }`}
            >
              <RefreshCw className="w-4 h-4" />
              New Game
            </motion.button>

          </div>
        </div>
      </div>

      {/* Game Board */}
      <div className="grid grid-cols-4 gap-3 ">
        {cards.map((card) => {
          const isFlipped = flipped.includes(card.id) || matched.includes(card.id);
          const isMatched = matched.includes(card.id);

          return (
            <motion.div
              key={card.id}
              layout
              initial={false}
              whileHover={{ scale: isFlipped || !isPlaying ? 1 : 1.08 }}
              whileTap={{ scale: isFlipped || !isPlaying ? 1 : 0.95 }}
              onClick={() => handleCardClick(card.id)}
              className={`relative w-14 h-16 sm:w-16 sm:h-20 rounded-xl cursor-pointer overflow-hidden transition-all duration-300 ${isFlipped
                  ? `shadow-lg ${isDarkMode ? 'shadow-black/30' : 'shadow-gray-400/30'}`
                  : 'shadow-md'
                }`}
            >
              {/* Card Back */}
              {!isFlipped ? (
                <motion.div
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 0 }}
                  className={`absolute inset-0 flex items-center justify-center ${isDarkMode
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900'
                    : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}
                >
                  <div className={`w-8 h-8 rounded-full ${isDarkMode
                    ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
                    : 'bg-gradient-to-br from-blue-200 to-purple-200'}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Star className={`w-4 h-4 ${isDarkMode ? 'text-blue-400/30' : 'text-blue-400/40'}`} />
                  </div>
                </motion.div>
              ) : (
                /* Card Front */
                <motion.div
                  initial={{ scale: 0.8, rotateY: 180 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`absolute inset-0 flex flex-col items-center justify-center p-2 ${isMatched
                      ? `bg-gradient-to-br ${card.color} ${isDarkMode ? 'text-white' : 'text-white'}`
                      : isDarkMode
                        ? 'bg-gradient-to-br from-gray-700 to-gray-800 text-white'
                        : 'bg-gradient-to-br from-white to-gray-100 text-gray-900'
                    }`}
                >
                  {isMatched && (
                    <div className="absolute top-1 right-1">
                      <div className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-white/20' : 'bg-black/10'}`} />
                    </div>
                  )}

                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-2xl sm:text-3xl mb-1"
                  >
                    {card.emoji}
                  </motion.span>

                  {isMatched && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-[10px] font-medium ${isDarkMode ? 'text-white/90' : 'text-white/90'}`}
                    >
                      Matched!
                    </motion.div>
                  )}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MemoryGame;
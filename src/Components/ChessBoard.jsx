import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad2, Sparkles as SparklesIcon
} from 'lucide-react';

const ChessBoard = ({ isDarkMode }) => {
  const [board, setBoard] = useState([]);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [possibleMoves, setPossibleMoves] = useState([]);
  const [gameState, setGameState] = useState('playing');
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [moveHistory, setMoveHistory] = useState([]);
  const [isWhiteTurn, setIsWhiteTurn] = useState(true);

  // Initialize chess board
  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const initialBoard = Array(8).fill().map((_, row) => 
      Array(8).fill().map((_, col) => {
        const isLight = (row + col) % 2 === 0;
        
        // Set up pieces
        let piece = null;
        if (row === 1) piece = { type: 'pawn', color: 'black', value: 1 };
        if (row === 6) piece = { type: 'pawn', color: 'white', value: 1 };
        
        if (row === 0 || row === 7) {
          const pieceRow = row === 0 ? 'black' : 'white';
          const pieces = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
          piece = { 
            type: pieces[col], 
            color: pieceRow, 
            value: pieces[col] === 'pawn' ? 1 :
                   pieces[col] === 'knight' || pieces[col] === 'bishop' ? 3 :
                   pieces[col] === 'rook' ? 5 :
                   pieces[col] === 'queen' ? 9 :
                   pieces[col] === 'king' ? 0 : 0
          };
        }
        
        return {
          id: `${row}-${col}`,
          position: { row, col },
          isLight,
          piece,
          highlight: false
        };
      })
    );
    
    setBoard(initialBoard);
    setSelectedPiece(null);
    setPossibleMoves([]);
    setGameState('playing');
    setPlayerScore(0);
    setAiScore(0);
    setMoveHistory([]);
    setIsWhiteTurn(true);
  };

  const getPieceIcon = (piece) => {
    if (!piece) return null;
    
    const icons = {
      pawn: '♙',
      rook: '♖',
      knight: '♘',
      bishop: '♗',
      queen: '♕',
      king: '♔'
    };
    
    return piece.color === 'black' ? icons[piece.type] : 
           piece.color === 'white' ? icons[piece.type].toLowerCase() : icons[piece.type];
  };

  // Helper function to check if path is clear for sliding pieces
  const isPathClear = (from, to, board) => {
    const rowDiff = to.row - from.row;
    const colDiff = to.col - from.col;
    
    // Determine direction
    const rowStep = rowDiff === 0 ? 0 : rowDiff > 0 ? 1 : -1;
    const colStep = colDiff === 0 ? 0 : colDiff > 0 ? 1 : -1;
    
    let currentRow = from.row + rowStep;
    let currentCol = from.col + colStep;
    
    // Check each square along the path (excluding the destination)
    while (currentRow !== to.row || currentCol !== to.col) {
      if (board[currentRow][currentCol].piece) {
        return false; // Path is blocked
      }
      currentRow += rowStep;
      currentCol += colStep;
    }
    
    return true;
  };

  const calculateMoves = (position, piece, boardState) => {
    const { row, col } = position;
    const moves = [];
    
    switch (piece.type) {
      case 'pawn':
        if (piece.color === 'white') {
          // Forward move (only if square is empty)
          if (row - 1 >= 0 && !boardState[row - 1][col].piece) {
            moves.push({ row: row - 1, col });
            // First move can move two squares (only if both squares are empty)
            if (row === 6 && !boardState[row - 2][col].piece) {
              moves.push({ row: row - 2, col });
            }
          }
          // Capture moves (only if opponent piece exists)
          if (row - 1 >= 0 && col - 1 >= 0 && 
              boardState[row - 1][col - 1].piece && 
              boardState[row - 1][col - 1].piece.color === 'black') {
            moves.push({ row: row - 1, col: col - 1 });
          }
          if (row - 1 >= 0 && col + 1 < 8 && 
              boardState[row - 1][col + 1].piece && 
              boardState[row - 1][col + 1].piece.color === 'black') {
            moves.push({ row: row - 1, col: col + 1 });
          }
        } else { // black pawn
          if (row + 1 < 8 && !boardState[row + 1][col].piece) {
            moves.push({ row: row + 1, col });
            if (row === 1 && !boardState[row + 2][col].piece) {
              moves.push({ row: row + 2, col });
            }
          }
          if (row + 1 < 8 && col - 1 >= 0 && 
              boardState[row + 1][col - 1].piece && 
              boardState[row + 1][col - 1].piece.color === 'white') {
            moves.push({ row: row + 1, col: col - 1 });
          }
          if (row + 1 < 8 && col + 1 < 8 && 
              boardState[row + 1][col + 1].piece && 
              boardState[row + 1][col + 1].piece.color === 'white') {
            moves.push({ row: row + 1, col: col + 1 });
          }
        }
        break;
        
      case 'knight':
        // Knight can jump over pieces, only check if destination has own piece
        const knightMoves = [
          { row: row - 2, col: col - 1 }, { row: row - 2, col: col + 1 },
          { row: row - 1, col: col - 2 }, { row: row - 1, col: col + 2 },
          { row: row + 1, col: col - 2 }, { row: row + 1, col: col + 2 },
          { row: row + 2, col: col - 1 }, { row: row + 2, col: col + 1 }
        ];
        
        knightMoves.forEach(move => {
          if (move.row >= 0 && move.row < 8 && move.col >= 0 && move.col < 8) {
            const targetSquare = boardState[move.row][move.col];
            if (!targetSquare.piece || targetSquare.piece.color !== piece.color) {
              moves.push(move);
            }
          }
        });
        break;
        
      case 'bishop':
        const bishopDirections = [
          { row: -1, col: -1 }, { row: -1, col: 1 },
          { row: 1, col: -1 }, { row: 1, col: 1 }
        ];
        
        bishopDirections.forEach(dir => {
          let currentRow = row + dir.row;
          let currentCol = col + dir.col;
          
          while (currentRow >= 0 && currentRow < 8 && currentCol >= 0 && currentCol < 8) {
            const targetSquare = boardState[currentRow][currentCol];
            if (!targetSquare.piece) {
              moves.push({ row: currentRow, col: currentCol });
            } else {
              if (targetSquare.piece.color !== piece.color) {
                moves.push({ row: currentRow, col: currentCol });
              }
              break; // Stop at first piece
            }
            currentRow += dir.row;
            currentCol += dir.col;
          }
        });
        break;
        
      case 'rook':
        const rookDirections = [
          { row: -1, col: 0 }, { row: 1, col: 0 },
          { row: 0, col: -1 }, { row: 0, col: 1 }
        ];
        
        rookDirections.forEach(dir => {
          let currentRow = row + dir.row;
          let currentCol = col + dir.col;
          
          while (currentRow >= 0 && currentRow < 8 && currentCol >= 0 && currentCol < 8) {
            const targetSquare = boardState[currentRow][currentCol];
            if (!targetSquare.piece) {
              moves.push({ row: currentRow, col: currentCol });
            } else {
              if (targetSquare.piece.color !== piece.color) {
                moves.push({ row: currentRow, col: currentCol });
              }
              break;
            }
            currentRow += dir.row;
            currentCol += dir.col;
          }
        });
        break;
        
      case 'queen':
        // Queen = Rook + Bishop
        const queenDirections = [
          { row: -1, col: 0 }, { row: 1, col: 0 },
          { row: 0, col: -1 }, { row: 0, col: 1 },
          { row: -1, col: -1 }, { row: -1, col: 1 },
          { row: 1, col: -1 }, { row: 1, col: 1 }
        ];
        
        queenDirections.forEach(dir => {
          let currentRow = row + dir.row;
          let currentCol = col + dir.col;
          
          while (currentRow >= 0 && currentRow < 8 && currentCol >= 0 && currentCol < 8) {
            const targetSquare = boardState[currentRow][currentCol];
            if (!targetSquare.piece) {
              moves.push({ row: currentRow, col: currentCol });
            } else {
              if (targetSquare.piece.color !== piece.color) {
                moves.push({ row: currentRow, col: currentCol });
              }
              break;
            }
            currentRow += dir.row;
            currentCol += dir.col;
          }
        });
        break;
        
      case 'king':
        const kingMoves = [
          { row: row - 1, col: col - 1 }, { row: row - 1, col: col },
          { row: row - 1, col: col + 1 }, { row: row, col: col - 1 },
          { row: row, col: col + 1 }, { row: row + 1, col: col - 1 },
          { row: row + 1, col: col }, { row: row + 1, col: col + 1 }
        ];
        
        kingMoves.forEach(move => {
          if (move.row >= 0 && move.row < 8 && move.col >= 0 && move.col < 8) {
            const targetSquare = boardState[move.row][move.col];
            if (!targetSquare.piece || targetSquare.piece.color !== piece.color) {
              moves.push(move);
            }
          }
        });
        break;
        
      default:
        break;
    }
    
    return moves.filter(move => 
      move.row >= 0 && move.row < 8 && move.col >= 0 && move.col < 8
    );
  };

  const handleSquareClick = (square) => {
    if (gameState !== 'playing' || !isWhiteTurn) return;

    // If a piece is selected and we click on a possible move
    if (selectedPiece && possibleMoves.some(move => 
      move.row === square.position.row && move.col === square.position.col
    )) {
      // Move piece
      const newBoard = board.map(row => [...row]);
      const fromSquare = newBoard[selectedPiece.row][selectedPiece.col];
      const toSquare = newBoard[square.position.row][square.position.col];
      
      // Don't allow capturing own pieces
      if (toSquare.piece && toSquare.piece.color === 'white') {
        return; // Can't capture own piece
      }
      
      // Capture piece if exists
      if (toSquare.piece) {
        if (toSquare.piece.color === 'black') {
          setPlayerScore(prev => prev + toSquare.piece.value);
        }
        
        // Add to move history with capture
        setMoveHistory(prev => [...prev, {
          from: selectedPiece,
          to: square.position,
          capture: toSquare.piece
        }]);
      } else {
        setMoveHistory(prev => [...prev, {
          from: selectedPiece,
          to: square.position
        }]);
      }
      
      // Move piece
      toSquare.piece = fromSquare.piece;
      fromSquare.piece = null;
      
      // Clear highlights
      newBoard.forEach(row => row.forEach(sq => sq.highlight = false));
      
      setBoard(newBoard);
      setSelectedPiece(null);
      setPossibleMoves([]);
      setIsWhiteTurn(false); // Switch to AI's turn
      
      // Simple AI move after delay
      setTimeout(makeAiMove, 800);
      return;
    }

    // If clicking on a white piece (player's turn)
    if (square.piece && square.piece.color === 'white' && isWhiteTurn) {
      const newBoard = board.map(row => [...row]);
      
      // Clear previous highlights
      newBoard.forEach(row => row.forEach(sq => sq.highlight = false));
      
      // Highlight selected square
      newBoard[square.position.row][square.position.col].highlight = true;
      
      // Calculate possible moves with current board state
      const moves = calculateMoves(square.position, square.piece, newBoard);
      moves.forEach(({ row, col }) => {
        if (row >= 0 && row < 8 && col >= 0 && col < 8) {
          newBoard[row][col].highlight = true;
        }
      });
      
      setBoard(newBoard);
      setSelectedPiece(square.position);
      setPossibleMoves(moves);
    } else {
      // Clear selection if clicking elsewhere
      const newBoard = board.map(row => [...row]);
      newBoard.forEach(row => row.forEach(sq => sq.highlight = false));
      setBoard(newBoard);
      setSelectedPiece(null);
      setPossibleMoves([]);
    }
  };

  const makeAiMove = () => {
    const aiPieces = [];
    const newBoard = board.map(row => [...row]);
    
    // Find all AI pieces
    newBoard.forEach((row, rowIndex) => {
      row.forEach((square, colIndex) => {
        if (square.piece && square.piece.color === 'black') {
          aiPieces.push({
            position: { row: rowIndex, col: colIndex },
            piece: square.piece
          });
        }
      });
    });
    
    if (aiPieces.length === 0) {
      setIsWhiteTurn(true);
      return;
    }
    
    // Find all possible AI moves
    const allMoves = [];
    aiPieces.forEach(({ position, piece }) => {
      const moves = calculateMoves(position, piece, newBoard);
      moves.forEach(move => {
        allMoves.push({
          from: position,
          to: move,
          piece
        });
      });
    });
    
    if (allMoves.length === 0) {
      setIsWhiteTurn(true);
      return;
    }
    
    // Filter moves that capture pieces first
    const captureMoves = allMoves.filter(move => {
      const targetSquare = newBoard[move.to.row][move.to.col];
      return targetSquare.piece && targetSquare.piece.color === 'white';
    });
    
    // Prefer capture moves, otherwise use random move
    const selectedMove = captureMoves.length > 0 
      ? captureMoves[Math.floor(Math.random() * captureMoves.length)]
      : allMoves[Math.floor(Math.random() * allMoves.length)];
    
    const fromSquare = newBoard[selectedMove.from.row][selectedMove.from.col];
    const toSquare = newBoard[selectedMove.to.row][selectedMove.to.col];
    
    // Capture piece if exists
    if (toSquare.piece) {
      if (toSquare.piece.color === 'white') {
        setAiScore(prev => prev + toSquare.piece.value);
      }
      setMoveHistory(prev => [...prev, {
        from: selectedMove.from,
        to: selectedMove.to,
        capture: toSquare.piece,
        ai: true
      }]);
    } else {
      setMoveHistory(prev => [...prev, {
        from: selectedMove.from,
        to: selectedMove.to,
        ai: true
      }]);
    }
    
    // Move piece
    toSquare.piece = fromSquare.piece;
    fromSquare.piece = null;
    
    // Clear any highlights
    newBoard.forEach(row => row.forEach(sq => sq.highlight = false));
    
    setBoard(newBoard);
    setIsWhiteTurn(true); // Switch back to player's turn
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="flex-1 max-w-md p-10"
    >
      {/* Chess Board Container */}
      <div className={`rounded-2xl overflow-hidden border-4 ${
        isDarkMode 
          ? 'border-gray-800 bg-gradient-to-br from-gray-900 to-gray-800' 
          : 'border-gray-300 bg-gradient-to-br from-gray-100 to-gray-200'
      } p-4 shadow-2xl`}>
        
        {/* Game Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${
              isDarkMode 
                ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20' 
                : 'bg-gradient-to-br from-blue-100 to-cyan-100'
            }`}>
              <Gamepad2 className={`w-6 h-6 ${
                isDarkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
            </div>
            <div>
              <h3 className={`text-lg font-bold ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Strategic Chess
              </h3>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Think ahead, play smart
              </p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetGame}
            className={`px-4 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg' 
                : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg'
            }`}
          >
            <SparklesIcon className="w-4 h-4" />
            New Game
          </motion.button>
        </div>

       

        {/* Chess Board */}
        <div className="relative mx-auto">
          {/* Board Grid */}
          <div className="grid grid-cols-8 gap-0.5 rounded-lg overflow-hidden border-2 border-gray-700/50 shadow-2xl">
            {board.map((row, rowIndex) => (
              row.map((square, colIndex) => (
                <motion.div
                  key={square.id}
                  whileHover={{ scale: isWhiteTurn ? 1.05 : 1 }}
                  whileTap={{ scale: isWhiteTurn ? 0.95 : 1 }}
                  onClick={() => handleSquareClick(square)}
                  className={`relative aspect-square flex items-center justify-center cursor-pointer transition-all duration-200 ${
                    !isWhiteTurn ? 'cursor-not-allowed opacity-80' : ''
                  } ${
                    square.highlight
                      ? isDarkMode 
                        ? 'bg-gradient-to-br from-blue-500/40 to-cyan-500/40' 
                        : 'bg-gradient-to-br from-blue-200 to-cyan-200'
                      : square.isLight
                      ? isDarkMode 
                        ? 'bg-gradient-to-br from-amber-100/20 to-amber-200/10' 
                        : 'bg-gradient-to-br from-amber-100 to-amber-50'
                      : isDarkMode 
                        ? 'bg-gradient-to-br from-amber-800/40 to-amber-900/30' 
                        : 'bg-gradient-to-br from-amber-600 to-amber-700'
                  } ${selectedPiece?.row === rowIndex && selectedPiece?.col === colIndex ? 'ring-2 ring-blue-500 ring-offset-1' : ''}`}
                >
                  {/* Chess Piece */}
                  {square.piece && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className={`text-3xl font-bold drop-shadow-lg ${
                        square.piece.color === 'white' 
                          ? 'text-white' 
                          : isDarkMode ? 'text-gray-900' : 'text-gray-900'
                      }`}
                    >
                      {getPieceIcon(square.piece)}
                    </motion.div>
                  )}

                  {/* Move Indicator */}
                  {possibleMoves.some(move => 
                    move.row === rowIndex && move.col === colIndex
                  ) && !square.piece && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute w-4 h-4 rounded-full bg-blue-500/50"
                    />
                  )}

                  {/* Capture Indicator */}
                  {possibleMoves.some(move => 
                    move.row === rowIndex && move.col === colIndex
                  ) && square.piece && square.piece.color === 'black' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 border-4 border-red-500/50 rounded"
                    />
                  )}
                </motion.div>
              ))
            ))}
          </div>

          {/* Board Border Effects */}
          <div className="absolute -inset-4 border-2 border-transparent rounded-xl pointer-events-none">
            <div className={`absolute inset-0 rounded-xl border ${
              isDarkMode 
                ? 'border-blue-500/20' 
                : 'border-blue-400/20'
            } blur-sm`} />
          </div>
        </div>     
      </div>
    </motion.div>
  );
};

export default ChessBoard;
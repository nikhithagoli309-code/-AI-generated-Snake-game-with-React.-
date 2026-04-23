import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED } from '../constants';
import { useInterval } from '../hooks/useInterval';
import { Trophy, RefreshCw, Play } from 'lucide-react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food spawned on snake
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
    setGameStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || !gameStarted) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, isGameOver, gameStarted, food, generateFood, score, highScore]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useInterval(moveSnake, gameStarted && !isGameOver ? Math.max(70, INITIAL_SPEED - (score / 2)) : null);

  return (
    <div className="flex flex-col items-center space-y-6 w-full max-w-md mx-auto">
      {/* HUD */}
      <div className="flex justify-between w-full px-4 glass-card p-4 rounded-xl neon-border-cyan">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-widest text-white/50">Score</span>
          <span className="text-3xl font-mono neon-text-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-widest text-white/50">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-neon-lime" />
            <span className="text-xl font-mono text-white/80">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative aspect-square w-full glass-card rounded-lg overflow-hidden grid neon-border-pink"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {/* Snake & Food are rendered relative to the board */}
        <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}>
          {/* Food */}
          <motion.div
            layoutId="food"
            className="rounded-full bg-neon-pink shadow-[0_0_15px_#ff00ff]"
            style={{ 
              gridColumnStart: food.x + 1, 
              gridRowStart: food.y + 1 
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          />

          {/* Snake */}
          {snake.map((segment, index) => (
            <div
              key={`${index}-${segment.x}-${segment.y}`}
              className={`
                z-10 bg-neon-cyan shadow-[0_0_8px_#00ffff]
                ${index === 0 ? 'rounded-sm z-20' : 'rounded-xs bg-opacity-80 scale-90'}
              `}
              style={{ 
                gridColumnStart: segment.x + 1, 
                gridRowStart: segment.y + 1 
              }}
            />
          ))}
        </div>

        {/* Overlay Screens */}
        <AnimatePresence>
          {(!gameStarted || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            >
              <div className="text-center space-y-6 p-8">
                {isGameOver ? (
                  <>
                    <h2 className="text-5xl font-black neon-text-pink uppercase italic tracking-tighter">System Error</h2>
                    <p className="text-white/60 tracking-widest uppercase text-sm">Snake Desynced</p>
                    <button 
                      onClick={resetGame}
                      className="group relative flex items-center gap-3 mx-auto px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-full transition-all hover:scale-105 active:scale-95"
                    >
                      <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                      Reboot
                    </button>
                  </>
                ) : (
                  <>
                    <h1 className="text-6xl font-black neon-text-cyan uppercase italic tracking-tighter">CyberSnake</h1>
                    <p className="text-white/60 tracking-widest uppercase text-sm">Insert Token to Begin</p>
                    <button 
                      onClick={resetGame}
                      className="group flex items-center gap-3 mx-auto px-10 py-4 bg-neon-cyan text-black font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all hover:scale-110 active:scale-95"
                    >
                      <Play className="w-6 h-6 fill-black" />
                      Start
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] text-center">
        Use Arrows to Navigate the Grid
      </div>
    </div>
  );
}

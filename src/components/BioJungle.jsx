import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Star } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';

const ITEMS_DATA = [
  { id: 1, name: 'Lion', type: 'living', icon: '🦁' },
  { id: 2, name: 'Rock', type: 'non-living', icon: '🪨' },
  { id: 3, name: 'Tree', type: 'living', icon: '🌳' },
  { id: 4, name: 'Robot', type: 'non-living', icon: '🤖' },
  { id: 5, name: 'Butterfly', type: 'living', icon: '🦋' },
  { id: 6, name: 'Car', type: 'non-living', icon: '🚗' },
  { id: 7, name: 'Flower', type: 'living', icon: '🌻' },
  { id: 8, name: 'Phone', type: 'non-living', icon: '📱' },
];

const RobotMonkey = ({ feedback }) => (
  <div className="relative w-32 h-40">
      <motion.div 
        animate={feedback === 'correct' ? { y: [0, -20, 0], rotate: [0, -10, 10, 0] } : feedback === 'incorrect' ? { rotate: [0, -10, 10, -10, 10, 0] } : { y: 0 }}
        className="text-[8rem] leading-none filter drop-shadow-xl"
      >
        🐵
      </motion.div>
      {/* Robot Antenna Overlay */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-10 bg-slate-400 rounded-full" />
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full animate-ping" />
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
      
      {/* Robot Eyes (Sunglasses/Visor) */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-16 h-6 bg-slate-800 rounded-full border-2 border-slate-300 opacity-80" />
      
      <AnimatePresence>
        {feedback === 'correct' && (
            <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-16 -right-16 bg-white p-3 rounded-xl rounded-bl-none shadow-md font-bold text-emerald-600 whitespace-nowrap z-10 border-2 border-emerald-200"
            >
            Correct! +1 ⚡
            </motion.div>
        )}
        {feedback === 'incorrect' && (
            <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -top-16 -right-16 bg-white p-3 rounded-xl rounded-bl-none shadow-md font-bold text-red-500 whitespace-nowrap z-10 border-2 border-red-200"
            >
            Try Again! Bzzt! ⚡
            </motion.div>
        )}
      </AnimatePresence>
  </div>
);

const DraggableCard = ({ item, onSwipe }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  const bg = useTransform(x, [-150, 0, 150], ['#86efac', '#ffffff', '#cbd5e1']); // Green to White to Slate

  const handleDragEnd = (event, info) => {
    if (info.offset.x < -100) {
      onSwipe('living');
    } else if (info.offset.x > 100) {
      onSwipe('non-living');
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      style={{ x, rotate, opacity, backgroundColor: bg }}
      onDragEnd={handleDragEnd}
      className="absolute w-64 h-80 rounded-[2rem] shadow-2xl border-8 border-white flex flex-col items-center justify-center cursor-grab active:cursor-grabbing touch-none"
      whileTap={{ scale: 1.05 }}
    >
      <div className="text-8xl mb-4 pointer-events-none">{item.icon}</div>
      <h3 className="text-3xl font-black text-slate-700 pointer-events-none">{item.name}</h3>
      <div className="mt-8 text-slate-400 font-bold text-sm pointer-events-none uppercase tracking-widest">
        Drag to Sort
      </div>
    </motion.div>
  );
};

const BioJungle = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('start'); // start, playing, won
  const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect'
  const [bioBolts, setBioBolts] = useState(() => {
    return parseInt(localStorage.getItem('bioBolts') || '0');
  });

  useEffect(() => {
    if (gameState === 'playing') {
      // Shuffle items
      setItems([...ITEMS_DATA].sort(() => Math.random() - 0.5));
      setScore(0);
      setFeedback(null);
    }
  }, [gameState]);

  const handleSwipe = (direction) => {
    const currentItem = items[0];
    if (!currentItem) return;

    if (currentItem.type === direction) {
      // Correct
      setScore(s => s + 1);
      setFeedback('correct');
      setTimeout(() => setFeedback(null), 1500);
      
      const newBolts = bioBolts + 1;
      setBioBolts(newBolts);
      localStorage.setItem('bioBolts', newBolts.toString());

      // Remove item
      setItems(prev => prev.slice(1));
      
      // Win check
      if (items.length <= 1) { // Last item just swiped
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4ade80', '#facc15'] // Green and Yellow
        });
        setTimeout(() => setGameState('won'), 500);
      }
    } else {
      // Incorrect
      setFeedback('incorrect');
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-emerald-100 overflow-hidden relative font-sans">
        {/* Background Vines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#065f46 2px, transparent 2px)', backgroundSize: '40px 40px' }} 
        />
        
        {/* Navigation */}
        <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 z-50 bg-white/50 backdrop-blur-md py-3 px-6 rounded-3xl hover:bg-white text-emerald-800 font-black text-xl flex items-center gap-3 transition-all shadow-sm border-2 border-white/50 btn-push"
        >
            <ArrowLeft size={28} strokeWidth={3} />
            <span>Map</span>
        </button>

        {/* Bio-Bolts Counter */}
        <div className="absolute top-6 right-6 z-50 bg-white/50 backdrop-blur-md p-3 rounded-full flex items-center gap-2 shadow-lg border-2 border-white">
            <span className="text-3xl animate-pulse">⚡</span>
            <span className="text-2xl font-black text-amber-500">{bioBolts}</span>
        </div>

        {/* Header */}
        <div className="absolute top-6 w-full text-center pointer-events-none z-10">
             <h1 className="text-4xl font-black text-emerald-600 drop-shadow-sm tracking-wider">
                Bio Jungle
            </h1>
            <p className="text-emerald-700/80 font-bold">Sort: Living vs Non-Living</p>
        </div>

        {/* Game Area */}
        <div className="flex flex-col items-center justify-center min-h-screen relative z-10">
            
            {/* Zones Background Indicators */}
            <div className="absolute inset-0 flex">
                <div className="w-1/2 h-full flex items-center justify-start pl-10 opacity-30">
                    <div className="border-4 border-dashed border-emerald-500 rounded-3xl p-10 -rotate-12">
                        <span className="text-6xl">🌿</span>
                        <h2 className="text-4xl font-black text-emerald-700">Living</h2>
                    </div>
                </div>
                <div className="w-1/2 h-full flex items-center justify-end pr-10 opacity-30">
                     <div className="border-4 border-dashed border-slate-500 rounded-3xl p-10 rotate-12">
                        <span className="text-6xl">🪨</span>
                        <h2 className="text-4xl font-black text-slate-700">Non-Living</h2>
                    </div>
                </div>
            </div>

            {gameState === 'start' && (
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-10 rounded-3xl shadow-2xl text-center border-b-8 border-emerald-300 max-w-md z-20"
                >
                    <div className="text-8xl mb-6">🤖🌴</div>
                    <h2 className="text-3xl font-black text-emerald-600 mb-4">Jungle Sort!</h2>
                    <p className="text-lg text-slate-500 mb-8 font-bold">Help Robo-Monkey organize the jungle items.</p>
                    <button 
                        onClick={() => setGameState('playing')}
                        className="bg-emerald-500 text-white text-2xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#059669] btn-push w-full"
                    >
                        Start Sorting!
                    </button>
                </motion.div>
            )}

            {gameState === 'playing' && (
                <div className="relative w-64 h-80 z-20">
                    <AnimatePresence>
                         {items.map((item, index) => {
                             if (index > 1) return null; // Only render top 2 cards for performance/visuals
                             const isTop = index === 0;
                             return (
                                 <div 
                                    key={item.id} 
                                    className={`absolute inset-0 ${isTop ? 'z-20' : 'z-10 scale-95 opacity-50 translate-y-4'}`}
                                >
                                     {isTop ? (
                                         <DraggableCard item={item} onSwipe={handleSwipe} />
                                     ) : (
                                        <div className="w-full h-full bg-white rounded-[2rem] shadow-xl border-4 border-emerald-100 flex items-center justify-center">
                                            <div className="text-6xl opacity-30">{item.icon}</div>
                                        </div>
                                     )}
                                 </div>
                             );
                         })}
                    </AnimatePresence>

                    {items.length === 0 && (
                        <div className="w-full h-full flex items-center justify-center">
                             <span className="text-4xl animate-bounce">✨</span>
                        </div>
                    )}
                </div>
            )}

            {gameState === 'won' && (
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-10 rounded-3xl shadow-2xl text-center border-b-8 border-yellow-300 max-w-md z-20"
                >
                     <div className="text-8xl mb-6 animate-bounce">🏆</div>
                    <h2 className="text-4xl font-black text-emerald-600 mb-4">Sorted!</h2>
                    <p className="text-xl text-slate-500 mb-8 font-bold">Nature is in balance again.</p>
                    <div className="flex flex-col gap-4">
                        <button 
                            onClick={() => setGameState('playing')}
                            className="flex items-center justify-center gap-3 bg-emerald-500 text-white text-xl font-black py-4 px-8 rounded-full shadow-[0_6px_0_#059669] btn-push"
                        >
                            <RefreshCw size={24} strokeWidth={3} />
                            Play Again
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Robot Character */}
            <div className="absolute bottom-10 z-20 pointer-events-none">
                <RobotMonkey feedback={feedback} />
            </div>

        </div>
    </div>
  );
};

export default BioJungle;

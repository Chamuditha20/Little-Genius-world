import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const PATTERNS = [
  { 
    id: 1, 
    sequence: ["🍎", "🍌", "🍎", "🍌", "🍎", "?"], 
    options: ["🍌", "🍎", "🍇"], 
    answer: "🍌" 
  },
  { 
    id: 2, 
    sequence: ["🔴", "🔵", "🔴", "🔵", "?"], 
    options: ["🔴", "🔵", "🟢"], 
    answer: "🔴" 
  },
  { 
    id: 3, 
    sequence: ["⭐", "⭐", "🌙", "⭐", "⭐", "?"], 
    options: ["⭐", "🌙", "☀️"], 
    answer: "🌙" 
  },
  { 
    id: 4, 
    sequence: ["🔺", "🔻", "🔺", "🔻", "?"], 
    options: ["🔺", "🟥", "🔵"], 
    answer: "🔺" 
  },
  { 
    id: 5, 
    sequence: ["🐶", "🐱", "🐶", "🐱", "?"], 
    options: ["🐱", "🐭", "🐶"], 
    answer: "🐶" 
  }
];

const Owl = ({ pose }) => (
  <div className="relative w-32 h-40">
      <motion.div 
        animate={pose === 'flying' ? { y: [0, -20, 0], rotate: [0, 5, -5, 0] } : { y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-[8rem] leading-none filter drop-shadow-xl"
      >
        🦉
      </motion.div>
      
      {/* Glasses */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-20 h-8 flex justify-between px-1">
           <div className="w-8 h-8 rounded-full border-4 border-slate-800 bg-white/20" />
           <div className="w-2 bg-slate-800 h-1 mt-4" />
           <div className="w-8 h-8 rounded-full border-4 border-slate-800 bg-white/20" />
      </div>

      {/* Graduation Cap */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl filter drop-shadow-md rotate-12">
        🎓
      </div>

       <AnimatePresence>
        {pose === 'happy' && (
            <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-16 -right-20 bg-white p-3 rounded-xl rounded-bl-none shadow-md font-bold text-sky-600 whitespace-nowrap z-10 border-2 border-sky-200"
            >
                Hoo-ray! +1 💎
            </motion.div>
        )}
        {pose === 'sad' && (
            <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute -top-16 -right-20 bg-white p-3 rounded-xl rounded-bl-none shadow-md font-bold text-slate-500 whitespace-nowrap z-10 border-2 border-slate-200"
            >
                Who? Who? Try again!
            </motion.div>
        )}
      </AnimatePresence>
  </div>
);

const LogicIsland = () => {
  const navigate = useNavigate();
  const [currentPIndex, setCurrentPIndex] = useState(0);
  const [gameState, setGameState] = useState('start'); // start, playing, won
  const [owlPose, setOwlPose] = useState('idle'); // idle, happy, sad, flying
  const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect'
  const [mindGems, setMindGems] = useState(() => {
    return parseInt(localStorage.getItem('mindGems') || '0');
  });

  const currentPattern = PATTERNS[currentPIndex];

  useEffect(() => {
    if (gameState === 'playing') {
      setCurrentPIndex(0);
      setFeedback(null);
      setOwlPose('idle');
    }
  }, [gameState]);

  const handleAnswer = (selectedOption) => {
    if (feedback) return;

    if (selectedOption === currentPattern.answer) {
      // Correct
      setOwlPose('happy');
      setFeedback('correct');
      
      const newGems = mindGems + 1;
      setMindGems(newGems);
      localStorage.setItem('mindGems', newGems.toString());

      setTimeout(() => {
        setOwlPose('idle');
        setFeedback(null);
        
        if (currentPIndex < PATTERNS.length - 1) {
          setCurrentPIndex(prev => prev + 1);
        } else {
          // Win
          confetti({
            particleCount: 150,
            spread: 100,
            colors: ['#38bdf8', '#c084fc'] // Sky and Purple
          });
          setGameState('won');
        }
      }, 1500);

    } else {
      // Incorrect
      setOwlPose('sad');
      setFeedback('incorrect');
      setTimeout(() => {
        setOwlPose('idle');
        setFeedback(null);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-sky-300 overflow-hidden relative font-sans">
        {/* Sky Background with Clouds */}
        <div className="absolute inset-0">
             {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-9xl opacity-40 select-none"
                    style={{
                        top: Math.random() * 80 + '%',
                        left: -20 + '%',
                    }}
                    animate={{ x: '120vw' }}
                    transition={{
                        duration: Math.random() * 20 + 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 10
                    }}
                >
                    ☁️
                </motion.div>
             ))}
        </div>

        {/* Navigation */}
        <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 z-50 bg-white/50 backdrop-blur-md py-3 px-6 rounded-3xl hover:bg-white text-sky-700 font-bold text-xl flex items-center gap-3 transition-all shadow-lg border-2 border-white/50 btn-push"
        >
            <ArrowLeft size={28} strokeWidth={3} />
            <span>Map</span>
        </button>

         {/* Mind Gems Counter */}
         <div className="absolute top-6 right-6 z-50 bg-white/50 backdrop-blur-md p-3 rounded-full flex items-center gap-2 shadow-lg border-2 border-white/50">
            <span className="text-3xl animate-bounce">💎</span>
            <span className="text-2xl font-black text-sky-600">{mindGems}</span>
        </div>

        {/* Game Content */}
        <div className="flex flex-col items-center justify-center min-h-screen relative z-10 p-4">
            
            <h1 className="text-5xl font-black text-white mb-8 drop-shadow-md tracking-wider">
                Logic Island
            </h1>

            {gameState === 'start' && (
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white/80 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl text-center border-4 border-sky-400 max-w-lg"
                >
                    <div className="text-8xl mb-6">🏝️</div>
                    <h2 className="text-3xl font-bold text-sky-600 mb-4">Pattern Puzzle!</h2>
                    <p className="text-lg text-slate-500 mb-8 font-bold">What comes next in the sequence?</p>
                    <button 
                        onClick={() => setGameState('playing')}
                        className="bg-sky-500 text-white text-2xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#0284c7] btn-push w-full"
                    >
                        Start Thinking!
                    </button>
                </motion.div>
            )}

            {gameState === 'playing' && (
                <div className="flex flex-col items-center w-full max-w-4xl">
                    
                    {/* Floating Island Stage */}
                    <div className="relative">
                         {/* Island Base */}
                         <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] h-20 bg-stone-300 rounded-[50%] z-0" />
                         <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[100%] h-20 bg-stone-400 rounded-[50%] z-0" />
                         
                         {/* Pattern Container */}
                        <div className="relative z-10 bg-white rounded-[2rem] shadow-xl border-4 border-sky-100 p-8 flex gap-4 min-h-[160px] items-center justify-center min-w-[600px]">
                            <AnimatePresence mode="popLayout">
                                {currentPattern.sequence.map((item, idx) => (
                                    <motion.div
                                        key={`${currentPattern.id}-${idx}`}
                                        initial={{ scale: 0, y: -50 }}
                                        animate={{ scale: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1, type: "spring" }}
                                        className={`w-24 h-24 flex items-center justify-center text-6xl rounded-2xl ${
                                            item === '?' 
                                                ? 'bg-sky-100 border-4 border-dashed border-sky-300 text-sky-300' 
                                                : 'bg-slate-50 border-2 border-slate-100 shadow-sm'
                                        }`}
                                    >
                                        {item === '?' && feedback === 'correct' ? currentPattern.answer : item}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Checkers Pattern on Island Top? maybe just green grass top */}
                    <div className="w-[800px] h-12 bg-green-400 rounded-full mt-[-20px] mb-10 z-0 shadow-inner" />


                    {/* Options */}
                    <div className="grid grid-cols-3 gap-8 z-20">
                        {currentPattern.options.map((opt, idx) => (
                             <button
                                key={idx}
                                onClick={() => handleAnswer(opt)}
                                disabled={feedback !== null}
                                className={`w-32 h-32 rounded-3xl text-6xl shadow-[0_8px_0_rgba(0,0,0,0.1)] transition-all flex items-center justify-center border-4 btn-push ${
                                    feedback === 'correct' && opt === currentPattern.answer
                                        ? 'bg-green-400 border-green-500'
                                        : feedback === 'incorrect' 
                                            ? 'bg-slate-200 border-slate-300 opacity-50'
                                            : 'bg-white border-white hover:border-sky-200'
                                }`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            )}

             {gameState === 'won' && (
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white/90 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl text-center border-4 border-sky-400 max-w-lg z-20"
                >
                     <div className="text-8xl mb-6 animate-bounce">🧠</div>
                    <h2 className="text-4xl font-black text-sky-600 mb-4">Big Brain!</h2>
                    <p className="text-xl text-slate-500 mb-8 font-bold">You solved all the patterns!</p>
                    <div className="flex flex-col gap-4">
                        <button 
                            onClick={() => setGameState('playing')}
                            className="flex items-center justify-center gap-3 bg-sky-500 text-white text-xl font-black py-4 px-8 rounded-full shadow-[0_6px_0_#0284c7] btn-push"
                        >
                            <RefreshCw size={24} strokeWidth={3} />
                            Play Again
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Owl Character */}
            <div className="absolute bottom-10 right-10 md:right-32 pointer-events-none z-30">
                <Owl pose={owlPose} />
            </div>

        </div>
    </div>
  );
};

export default LogicIsland;

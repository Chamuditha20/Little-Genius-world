import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const QUESTIONS = [
  { 
    id: 1, 
    sentence: "The cat sat on the ______.", 
    options: ["bat", "mat", "hat"], 
    answer: "mat" 
  },
  { 
    id: 2, 
    sentence: "I like to ______ apples.", 
    options: ["fly", "eat", "run"], 
    answer: "eat" 
  },
  { 
    id: 3, 
    sentence: "The ______ shines in the sky.", 
    options: ["bun", "fun", "sun"], 
    answer: "sun" 
  },
  { 
    id: 4, 
    sentence: "A dog can ______ very fast.", 
    options: ["read", "run", "sing"], 
    answer: "run" 
  },
  { 
    id: 5, 
    sentence: "Determined ______ win the race.", 
    options: ["to", "two", "too"], 
    answer: "to" 
  },
  {
    id: 6,
    sentence: "Birds ______ in the sky.",
    options: ["swim", "fly", "walk"],
    answer: "fly"
  },
  {
    id: 7,
    sentence: "Fish live in the ______.",
    options: ["air", "water", "sand"],
    answer: "water"
  },
  {
    id: 8,
    sentence: "I ______ my hands with soap.",
    options: ["watch", "wish", "wash"],
    answer: "wash"
  },
  {
    id: 9, 
    sentence: "The grass is ______.",
    options: ["red", "green", "blue"],
    answer: "green"
  },
  {
    id: 10,
    sentence: "I sleep in a ______.",
    options: ["fed", "bed", "red"],
    answer: "bed"
  }
];

const Wizard = ({ pose }) => (
  <div className="relative w-40 h-48 transition-all duration-500">
      <motion.div 
        animate={pose === 'casting' ? { scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] } : { scale: 1 }}
        className="text-[9rem] leading-none filter drop-shadow-2xl"
      >
        🧙‍♂️
      </motion.div>
      
      {/* Magic Staff Glow */}
      <div className="absolute top-2 right-2 w-4 h-4 bg-yellow-300 rounded-full animate-ping opacity-75" />
      
      {pose === 'casting' && (
        <>
            <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 2, rotate: 180 }}
                exit={{ opacity: 0 }}
                className="absolute -top-10 -right-10 text-6xl z-50"
            >
                ✨
            </motion.div>
             <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1.5, rotate: -90 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.1 }}
                className="absolute top-10 -right-16 text-5xl z-50"
            >
                🌟
            </motion.div>
        </>
      )}

      {/* Floating Spellbook */}
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="absolute bottom-10 -left-4 text-5xl filter drop-shadow-lg"
      >
        📖
      </motion.div>
  </div>
);

const StorybookForest = () => {
  const navigate = useNavigate();
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState('start'); // start, playing, won
  const [wizardPose, setWizardPose] = useState('idle'); // idle, casting, happy
  const [feedback, setFeedback] = useState(null); // 'correct', 'incorrect'
  const [magicInk, setMagicInk] = useState(() => {
    return parseInt(localStorage.getItem('magicInk') || '0');
  });

  const currentQuestion = QUESTIONS[currentQIndex];

  useEffect(() => {
    if (gameState === 'playing') {
      setCurrentQIndex(0);
      setScore(0);
      setFeedback(null);
      setWizardPose('idle');
    }
  }, [gameState]);

  const handleAnswer = (selectedOption) => {
    if (feedback) return; // Prevent double clicks during feedback

    if (selectedOption === currentQuestion.answer) {
      // Correct
      setWizardPose('casting');
      setFeedback('correct');
      
      const newInk = magicInk + 1;
      setMagicInk(newInk);
      localStorage.setItem('magicInk', newInk.toString());

      setTimeout(() => {
        setWizardPose('idle');
        setFeedback(null);
        
        if (currentQIndex < QUESTIONS.length - 1) {
          setCurrentQIndex(prev => prev + 1);
        } else {
          // Win
          confetti({
            particleCount: 150,
            spread: 100,
            colors: ['#c084fc', '#fcd34d'] // Purple and Gold
          });
          setGameState('won');
        }
      }, 1500);

    } else {
      // Incorrect
      setFeedback('incorrect');
      setWizardPose('idle'); // Maybe a "hmm" pose?
      setTimeout(() => setFeedback(null), 1500);
    }
  };

  return (
    <div className="min-h-screen bg-purple-900 overflow-hidden relative font-sans">
        {/* Magical Background Particles */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
             {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                        width: Math.random() * 4 + 2 + 'px',
                        height: Math.random() * 4 + 2 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                    }}
                    animate={{
                        y: [0, -100],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                    }}
                />
             ))}
        </div>

        {/* Navigation */}
        <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 z-50 bg-purple-800/50 backdrop-blur-md py-3 px-6 rounded-3xl hover:bg-purple-700 text-purple-200 font-bold text-xl flex items-center gap-3 transition-all shadow-lg border border-purple-500/30 btn-push"
        >
            <ArrowLeft size={28} strokeWidth={3} />
            <span>Map</span>
        </button>

         {/* Magic Ink Counter */}
         <div className="absolute top-6 right-6 z-50 bg-purple-800/50 backdrop-blur-md p-3 rounded-full flex items-center gap-2 shadow-lg border border-purple-500/30">
            <span className="text-3xl animate-pulse">🖋️✨</span>
            <span className="text-2xl font-black text-pink-300">{magicInk}</span>
        </div>

        {/* Game Content */}
        <div className="flex flex-col items-center justify-center min-h-screen relative z-10 p-4">
            
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-300 mb-8 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                Storybook Forest
            </h1>

            {gameState === 'start' && (
                 <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-purple-950/80 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl text-center border-4 border-purple-500 max-w-lg"
                >
                    <div className="text-8xl mb-6">🏰</div>
                    <h2 className="text-3xl font-bold text-purple-200 mb-4">Magic Words!</h2>
                    <p className="text-lg text-purple-300 mb-8">Fill in the blanks to cast the spell.</p>
                    <button 
                        onClick={() => setGameState('playing')}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-purple-500/50 btn-push w-full"
                    >
                        Open Book
                    </button>
                </motion.div>
            )}

            {gameState === 'playing' && (
                <div className="flex flex-col items-center w-full max-w-3xl">
                    {/* Glowing Book Container */}
                    <div className="relative w-full aspect-[16/9] md:aspect-[2/1] bg-[#3e1f47] rounded-[2rem] shadow-2xl border-8 border-[#581c87] flex overflow-hidden">
                        {/* Pages Background */}
                        <div className="absolute inset-4 bg-[#fdf4e3] rounded-xl shadow-inner flex">
                            <div className="w-1/2 h-full border-r border-amber-200/50 bg-gradient-to-r from-transparent to-black/5" />
                            <div className="w-1/2 h-full bg-gradient-to-l from-transparent to-black/5" />
                        </div>

                        {/* Text Content */}
                        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 text-center">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentQIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="text-4xl md:text-5xl font-sans font-bold text-slate-800 leading-relaxed"
                                >
                                    {currentQuestion.sentence.split('______').map((part, i, arr) => (
                                        <React.Fragment key={i}>
                                            {part}
                                            {i < arr.length - 1 && (
                                                <span className="inline-block mx-2">
                                                    {feedback === 'correct' ? (
                                                        <motion.span 
                                                            initial={{ scale: 0, color: '#facc15' }}
                                                            animate={{ scale: 1.2, color: '#16a34a' }}
                                                            transition={{ type: "spring", stiffness: 200 }}
                                                            className="inline-block border-b-4 border-green-500 font-black text-green-600"
                                                        >
                                                            {currentQuestion.answer}
                                                        </motion.span>
                                                    ) : (
                                                        <span className="inline-block min-w-[100px] border-b-4 border-dashed border-slate-400 text-slate-400">
                                                            ?
                                                        </span>
                                                    )}
                                                </span>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Options */}
                    <div className="grid grid-cols-3 gap-6 mt-10 w-full">
                        {currentQuestion.options.map((opt, idx) => (
                             <button
                                key={idx}
                                onClick={() => handleAnswer(opt)}
                                disabled={feedback !== null}
                                className={`py-4 px-6 rounded-2xl text-2xl font-bold shadow-lg transition-all border-b-4 btn-push ${
                                    feedback === 'correct' && opt === currentQuestion.answer
                                        ? 'bg-green-500 border-green-700 text-white'
                                        : feedback === 'incorrect' 
                                            ? 'bg-slate-700 border-slate-900 text-slate-500 opacity-50 cursor-not-allowed'
                                            : 'bg-white border-purple-200 text-purple-900 hover:bg-purple-50'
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
                    className="bg-purple-950/80 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl text-center border-4 border-purple-500 max-w-lg z-20"
                >
                     <div className="text-8xl mb-6 animate-pulse">✨</div>
                    <h2 className="text-4xl font-bold text-purple-200 mb-4">Spell Caster!</h2>
                    <p className="text-xl text-purple-300 mb-8">You completed the storybook!</p>
                    <div className="flex flex-col gap-4">
                        <button 
                            onClick={() => setGameState('playing')}
                            className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg hover:brightness-110 transition-all btn-push"
                        >
                            <RefreshCw size={24} strokeWidth={3} />
                            Read Again
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Wizard Character (Fixed position) */}
            <div className="absolute bottom-4 right-4 md:right-20 pointer-events-none z-20">
                <Wizard pose={wizardPose} />
                 <AnimatePresence>
                    {feedback === 'correct' && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="absolute -top-10 -left-20 bg-pink-100 text-pink-800 p-4 rounded-xl font-bold shadow-xl border-2 border-pink-400 whitespace-nowrap"
                        >
                            +1 Magic Ink! ✨
                        </motion.div>
                    )}
                 </AnimatePresence>
            </div>

        </div>
    </div>
  );
};

export default StorybookForest;

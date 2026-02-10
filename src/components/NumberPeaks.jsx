import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const GENERATE_QUESTION = () => {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  
  const question = `${num1} + ${num2}`;
  const answer = num1 + num2;

  // Generate 2 random wrong answers (total 3 options)
  const options = new Set([answer]);
  while (options.size < 3) {
    const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const wrong = answer + offset;
    if (wrong >= 0 && wrong !== answer) options.add(wrong);
  }

  return {
    text: question,
    answer: answer,
    options: Array.from(options).sort(() => Math.random() - 0.5)
  };
};

const Yeti = ({ pose }) => {
  // Simple CSS/SVG Yeti
  return (
    <div className="relative w-32 h-40 transition-all duration-300">
        <motion.div 
            animate={pose === 'jump' ? { y: -20 } : { y: 0 }}
            className="w-full h-full"
        >
             <div className="text-[8rem] leading-none filter drop-shadow-xl">
                {pose === 'happy' ? '🦍' : pose === 'sad' ? '🦍' : '🦍'} 
                {/* Using Gorilla as base, simulating Yeti with color filter */}
             </div>
             {/* Yeti Fur Color Override hack using mix-blend-mode or just emoji choice. 
                 Actually, let's use a custom SVG for better "Blue Yeti" look or just styling.
                 For now, let's stick to a Blue Filtered Emoji for simplicity/reliability or a Snowman ☃️ if preferred. 
                 The prompt asked for a "Blue Yeti", let's try to style a div or use an image if we had one.
                 Let's build a pure CSS Yeti for fun!
             */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                    {/* Body */}
                    <path d="M20,100 Q10,50 30,30 Q50,10 70,30 Q90,50 80,100 Z" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="3" />
                    {/* Face */}
                    <circle cx="50" cy="40" r="15" fill="#bae6fd" />
                    {/* Eyes */}
                    <circle cx="45" cy="38" r="2" fill="#0f172a" />
                    <circle cx="55" cy="38" r="2" fill="#0f172a" />
                    {/* Mouth */}
                    {pose === 'sad' ? (
                        <path d="M45,45 Q50,42 55,45" fill="none" stroke="#0f172a" strokeWidth="2" />
                    ) : (
                        <path d="M45,45 Q50,48 55,45" fill="none" stroke="#0f172a" strokeWidth="2" />
                    )}
                    {/* Arms */}
                     <path d="M20,60 Q10,70 15,80" fill="none" stroke="#E0F2FE" strokeWidth="8" strokeLinecap="round" />
                     <path d="M80,60 Q90,70 85,80" fill="none" stroke="#E0F2FE" strokeWidth="8" strokeLinecap="round" />
                </svg>
             </div>
        </motion.div>
    </div>
  );
};

const NumberPeaks = () => {
  const navigate = useNavigate();
  const [gameState, setGameState] = useState('start'); // start, playing, won
  const [question, setQuestion] = useState(null);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [yetiPose, setYetiPose] = useState('idle'); // idle, happy, sad, jump
  const [feedback, setFeedback] = useState(null); // null, 'correct', 'incorrect'
  const [feedbackText, setFeedbackText] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);
  const [iceCrystals, setIceCrystals] = useState(() => {
    return parseInt(localStorage.getItem('iceCrystals') || '0');
  });

  const MAX_QUESTIONS = 5;
  const STEP_SIZE = 100 / MAX_QUESTIONS;

  const FUNNY_MESSAGES = [
    "Whoopsie daisy! 🌼",
    "Not quite, try again! 🙈",
    "Almost there! 🚀",
    "Give it another go! 🎈",
    "Yeti believes in you! 🦍"
  ];

  useEffect(() => {
    if (gameState === 'playing') {
      nextQuestion();
    }
  }, [gameState]);

  const nextQuestion = () => {
    setQuestion(GENERATE_QUESTION());
    setYetiPose('idle');
    setFeedback(null);
    setFeedbackText('');
    setIsAnswering(false);
  };

  const handleAnswer = (selected) => {
    if (isAnswering) return;
    setIsAnswering(true);

    if (selected === question.answer) {
      // Correct
      setYetiPose('jump');
      setFeedback('correct');
      setFeedbackText('Great job! 🎉');
      
      const newProgress = progress + STEP_SIZE;
      setProgress(newProgress);
      
      const newCrystals = iceCrystals + 1;
      setIceCrystals(newCrystals);
      localStorage.setItem('iceCrystals', newCrystals.toString());
      
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#4DA6FF', '#ffffff'] // Blue and White
      });

      if (newProgress >= 99) { // Float precision safety
        setTimeout(() => setGameState('won'), 1000);
      } else {
        setTimeout(nextQuestion, 2000); // Longer wait to see animation
      }
    } else {
      // Incorrect - Friendly retry
      setYetiPose('sad');
      setFeedback('incorrect');
      setFeedbackText(FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)]);
      
      setTimeout(() => {
        setYetiPose('idle');
        setFeedback(null);
        setFeedbackText('');
        setIsAnswering(false);
      }, 2000);
    }
  };

  const restartGame = () => {
    setProgress(0);
    setGameState('playing');
    setYetiPose('idle');
    setFeedback(null);
    setFeedbackText('');
    setIsAnswering(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#29b6f6] to-[#e1f5fe] overflow-hidden relative font-comic">
        {/* Background Mountains */}
        <div className="absolute bottom-0 w-full h-1/2 bg-white rounded-t-[50%] scale-150 translate-y-20 opacity-90" />
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[#f0f9ff] rounded-t-[30%] scale-125 translate-y-10" />
        
        {/* Navigation */}
        <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 z-50 bg-white/50 backdrop-blur-md py-3 px-6 rounded-3xl hover:bg-white text-slate-700 font-black text-xl flex items-center gap-3 transition-all shadow-sm border-2 border-white/50 hover:scale-105 active:scale-95"
        >
            <ArrowLeft size={28} strokeWidth={3} />
            <span>Map</span>
        </button>

        {/* Ice Crystal Counter */}
        <div className="absolute top-6 right-6 z-50 bg-white/50 backdrop-blur-md p-3 rounded-full flex items-center gap-2 shadow-lg border-2 border-white">
            <span className="text-3xl">❄️</span>
            <span className="text-2xl font-black text-sky-600">{iceCrystals}</span>
        </div>

        {/* Game Area */}
        <div className="relative z-10 flex flex-col items-center justify-between h-screen py-10">
            
            {/* Header */}
            <div className="w-full max-w-2xl px-6 relative z-20">
                <h1 className="text-4xl font-black text-white text-center mb-2 drop-shadow-md tracking-wider">
                    Number Peaks
                </h1>
                <p className="text-center text-white/90 font-bold mb-6">Reach the summit!</p>
            </div>

            {/* Vertical Mountain Progress */}
            <div className="absolute left-6 top-1/2 -translate-y-1/2 h-3/4 w-16 bg-white/30 backdrop-blur-sm rounded-full border-4 border-white flex flex-col justify-end p-2 shadow-xl z-20">
                {/* Mountain Peak Icon */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-5xl filter drop-shadow-lg">
                    🚩
                </div>
                
                {/* Progress Fill */}
                <div className="relative w-full h-full bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-sky-500 to-indigo-500 rounded-full"
                        initial={{ height: 0 }}
                        animate={{ height: `${progress}%` }}
                        transition={{ type: "spring", stiffness: 50 }}
                    />
                </div>

                {/* Milestones / Ticks */}
                <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
                     {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-full h-0.5 bg-white/50" />
                    ))}
                </div>

                {/* Climber Icon (Yeti Face) moving with progress */}
                <motion.div 
                    className="absolute left-1/2 -translate-x-1/2 text-3xl z-30"
                    initial={{ bottom: '0%' }}
                    animate={{ bottom: `calc(${progress}% - 15px)` }}
                    transition={{ type: "spring", stiffness: 50 }}
                >
                    🦍
                </motion.div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-4xl relative pl-24 pr-4">
                
                {gameState === 'start' && (
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-10 rounded-3xl shadow-2xl text-center border-b-8 border-sky-200 max-w-md"
                    >
                        <div className="text-8xl mb-6">🏔️</div>
                        <h2 className="text-3xl font-black text-sky-600 mb-4">Ready to Climb?</h2>
                        <p className="text-lg text-slate-500 mb-8 font-bold">Answer 5 sums to reach the top!</p>
                        <button 
                            onClick={() => setGameState('playing')}
                            className="bg-sky-500 text-white text-2xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#0284c7] active:shadow-none active:translate-y-[6px] hover:scale-105 transition-all w-full"
                        >
                            Start Climbing!
                        </button>
                    </motion.div>
                )}

                {gameState === 'playing' && question && (
                    <div className="w-full flex flex-col items-center">
                        {/* Question Card */}
                        <motion.div 
                            key={question.text}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="bg-white px-16 py-12 rounded-[3rem] shadow-xl border-4 border-sky-100 mb-10 text-center relative"
                        >
                             <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-sky-200 text-sky-800 font-bold px-6 py-2 rounded-full border-2 border-white">
                                Question {Math.round(progress / STEP_SIZE) + 1}
                             </div>
                            <h2 className="text-7xl font-black text-slate-700">{question.text} = ?</h2>
                        </motion.div>

                        {/* Options Grid */}
                        <div className="flex flex-wrap justify-center gap-6 w-full max-w-lg px-4">
                            {question.options.map((opt, idx) => (
                                <motion.button
                                    key={idx}
                                    whileHover={!isAnswering ? { scale: 1.05 } : {}}
                                    whileTap={!isAnswering ? { scale: 0.95 } : {}}
                                    onClick={() => handleAnswer(opt)}
                                    disabled={isAnswering}
                                    className={`bg-white text-4xl font-black text-sky-500 py-6 px-10 rounded-2xl shadow-[0_6px_0_#cbd5e1] border-2 border-slate-100 transition-colors min-w-[140px] ${
                                        isAnswering ? 'opacity-90 cursor-default' : 'hover:bg-sky-50 cursor-pointer'
                                    }`}
                                >
                                    {opt}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                )}

                {gameState === 'won' && (
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white p-10 rounded-3xl shadow-2xl text-center border-b-8 border-yellow-300 max-w-md"
                    >
                         <div className="flex justify-center gap-2 mb-6">
                            <Star size={48} className="text-yellow-400 fill-yellow-400 animate-bounce" />
                            <Star size={64} className="text-yellow-400 fill-yellow-400 animate-bounce delay-100" />
                            <Star size={48} className="text-yellow-400 fill-yellow-400 animate-bounce delay-200" />
                         </div>
                        <h2 className="text-4xl font-black text-sky-600 mb-4">You Did It!</h2>
                        <p className="text-xl text-slate-500 mb-8 font-bold">You reached the peak!</p>
                        <div className="flex flex-col gap-4">
                            <button 
                                onClick={restartGame}
                                className="flex items-center justify-center gap-3 bg-sky-500 text-white text-xl font-black py-4 px-8 rounded-full shadow-[0_6px_0_#0284c7] active:shadow-none active:translate-y-[6px] hover:brightness-110 transition-all"
                            >
                                <RefreshCw size={24} strokeWidth={3} />
                                Play Again
                            </button>
                             <button 
                                onClick={() => navigate('/')}
                                className="text-sky-400 font-bold hover:underline"
                            >
                                Back to Map
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Yeti Character */}
            <div className="absolute right-4 bottom-4 md:right-20 md:bottom-10 pointer-events-none">
                <Yeti pose={yetiPose} />
                
                {/* Speech Bubble */}
                {(yetiPose === 'idle' && gameState === 'playing' && !feedback) && (
                    <div className="absolute -top-8 -left-10 bg-white p-3 rounded-xl rounded-br-none shadow-md text-slate-600 font-bold animate-bounce-jump whitespace-nowrap">
                        You can do it!
                    </div>
                )}
                
                {feedback && (
                    <div className={`absolute -top-12 -left-16 p-4 rounded-2xl rounded-br-none shadow-xl font-black whitespace-nowrap text-xl border-4 border-white ${
                        feedback === 'correct' 
                            ? 'bg-green-400 text-white animate-pop-in' 
                            : 'bg-orange-400 text-white animate-shake'
                    }`}>
                        {feedbackText}
                    </div>
                )}
            </div>
        </div>
    </div>
  );
};

export default NumberPeaks;

import React from 'react';
import { worlds } from '../data/worlds';
import WorldNode from './WorldNode';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const WorldMap = () => {
    const navigate = useNavigate();
    const [streak, setStreak] = React.useState(0);
    const [showStreakAnim, setShowStreakAnim] = React.useState(false);

    React.useEffect(() => {
        const checkStreak = () => {
            const today = new Date().toISOString().split('T')[0];
            const lastLogin = localStorage.getItem('lastLoginDate');
            const currentStreak = parseInt(localStorage.getItem('dailyStreak') || '0');

            if (lastLogin === today) {
                setStreak(currentStreak);
                return;
            }

            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            let newStreak = 1;
            if (lastLogin === yesterdayStr) {
                newStreak = currentStreak + 1;
            }

            setStreak(newStreak);
            localStorage.setItem('dailyStreak', newStreak.toString());
            localStorage.setItem('lastLoginDate', today);
            
            // Trigger animation for new day login
            setShowStreakAnim(true);
            setTimeout(() => setShowStreakAnim(false), 3000);
        };

        checkStreak();
    }, []);

    const handleWorldClick = (world) => {
        if (world.path) {
            navigate(world.path);
        }
    };

    return (
        <div className="relative w-full h-screen bg-[#87CEEB] overflow-hidden">
            {/* Background Decor - Clouds */}
            <motion.div 
                className="absolute top-10 left-10 text-6xl opacity-80"
                animate={{ x: [0, 50, 0] }}
                transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            >
                ☁️
            </motion.div>
            <motion.div 
                className="absolute top-20 right-20 text-6xl opacity-80"
                animate={{ x: [0, -30, 0] }}
                transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
            >
                ☁️
            </motion.div>
             <motion.div 
                className="absolute top-40 left-1/3 text-4xl opacity-60"
                animate={{ x: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
            >
                ☁️
            </motion.div>

            {/* Ground / Hills */}
            <div className="absolute bottom-0 w-full h-1/3 bg-[#5DBC47] rounded-t-[100px] border-t-8 border-[#4DA03D]" />
            <div className="absolute bottom-0 -left-20 w-2/3 h-1/2 bg-[#70D459] rounded-t-[150px] border-t-8 border-[#5DBC47] z-0" />
            
            {/* Winding Path SVG (Abstract representation) */}
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path 
                    d="M 20 20 Q 50 50 50 50 T 80 20" 
                    fill="none" 
                    stroke="#D9A86C" 
                    strokeWidth="4" 
                    strokeDasharray="5,5"
                    className="opacity-50"
                />
                 <path 
                    d="M 50 50 Q 50 80 30 75" 
                    fill="none" 
                    stroke="#D9A86C" 
                    strokeWidth="4" 
                    strokeDasharray="5,5"
                    className="opacity-50"
                />
            </svg>

            {/* Title */}
            <div className="absolute top-5 w-full text-center z-20 pointer-events-none">
                <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.2)] tracking-wider">
                    Little Genius World
                </h1>
            </div>

            {/* World Nodes */}
            <div className="relative w-full h-full max-w-4xl mx-auto">
                 {worlds.map((world) => (
                    <WorldNode 
                        key={world.id} 
                        world={world} 
                        onClick={handleWorldClick} 
                    />
                ))}
            </div>

            {/* Daily Streak Counter */}
            <div className="absolute top-6 left-6 z-50 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg border-4 border-orange-400 flex items-center gap-2">
                <span className="text-3xl animate-pulse">🔥</span>
                <div className="flex flex-col leading-none">
                    <span className="font-black text-orange-600 text-xl">{streak}</span>
                    <span className="text-[0.6rem] font-bold text-orange-400 uppercase tracking-wider">Day Streak</span>
                </div>
            </div>

            {/* Streak Animation Overlay */}
            {showStreakAnim && (
                <div className="absolute inset-0 flex items-center justify-center z-[100] pointer-events-none">
                    <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: [1, 1.2, 1], opacity: 1, rotate: [0, -10, 10, 0] }}
                        exit={{ opacity: 0 }}
                        className="bg-orange-500 text-white p-8 rounded-3xl shadow-2xl flex flex-col items-center border-4 border-yellow-300"
                    >
                        <div className="text-8xl mb-4">🔥</div>
                        <h2 className="text-4xl font-black">Streak Up!</h2>
                        <p className="text-2xl font-bold">{streak} Days in a row!</p>
                    </motion.div>
                </div>
            )}

            {/* Decorative Props */}
            <div className="absolute bottom-10 left-10 text-5xl z-10">🌲</div>
            <div className="absolute bottom-20 right-10 text-5xl z-10">🍄</div>
            <div className="absolute bottom-32 left-1/4 text-4xl z-10 opacity-80">🌻</div>

            {/* Avatar Studio Button */}
            <button
                onClick={() => navigate('/avatar-studio')}
                className="absolute top-6 right-6 z-50 bg-white p-3 rounded-full shadow-lg border-4 border-rose-300 btn-push transition-all"
                title="Avatar Studio"
            >
                <div className="text-3xl">🧢</div>
            </button>

            {/* Parent Dashboard Button */}
            <button
                onClick={() => navigate('/parent-dashboard')}
                className="absolute top-6 right-24 z-50 bg-white p-3 rounded-full shadow-lg border-4 border-slate-300 btn-push transition-all w-16 h-16 flex items-center justify-center"
                title="Parents Area"
            >
                <div className="text-2xl">⚙️</div>
            </button>
        </div>
    );
};

export default WorldMap;

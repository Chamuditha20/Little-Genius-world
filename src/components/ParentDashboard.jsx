import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Clock, TrendingUp, Award } from 'lucide-react';

const ParentDashboard = () => {
    const navigate = useNavigate();
    const [isLocked, setIsLocked] = useState(true);
    const [mathProblem, setMathProblem] = useState({ q: '', a: 0 });
    const [userAnswer, setUserAnswer] = useState('');
    const [error, setError] = useState(false);

    // Stats State
    const [stats, setStats] = useState({
        streak: 0,
        playtime: 0,
        crystals: 0,
        bolts: 0,
        ink: 0,
        gems: 0,
        unlockedItems: 0
    });

    useEffect(() => {
        // Generate simple math problem for gate
        const n1 = Math.floor(Math.random() * 10) + 10; // 10-19
        const n2 = Math.floor(Math.random() * 9) + 2;   // 2-10
        setMathProblem({ q: `${n1} + ${n2}`, a: n1 + n2 });

        // Load Stats
        setStats({
            streak: parseInt(localStorage.getItem('dailyStreak') || '0'),
            playtime: parseInt(localStorage.getItem('dailyPlaytime') || '0'),
            crystals: parseInt(localStorage.getItem('iceCrystals') || '0'),
            bolts: parseInt(localStorage.getItem('bioBolts') || '0'),
            ink: parseInt(localStorage.getItem('magicInk') || '0'),
            gems: parseInt(localStorage.getItem('mindGems') || '0'),
            unlockedItems: JSON.parse(localStorage.getItem('unlockedItems') || '["none", "tshirt"]').length - 2 // Subtract defaults
        });
    }, []);

    const handleUnlock = (e) => {
        e.preventDefault();
        if (parseInt(userAnswer) === mathProblem.a) {
            setIsLocked(false);
        } else {
            setError(true);
            setTimeout(() => setError(false), 1000);
            setUserAnswer('');
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        return `${mins} min${mins !== 1 ? 's' : ''}`;
    };

    if (isLocked) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-200">
                    <div className="mb-6 flex justify-center text-slate-400">
                        <Lock size={48} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-700 mb-2">Parent Gate</h2>
                    <p className="text-slate-500 mb-6">Please solve to access dashboard:</p>
                    
                    <div className="text-3xl font-bold text-slate-800 mb-6 font-mono bg-slate-100 py-4 rounded-xl">
                        {mathProblem.q} = ?
                    </div>

                    <form onSubmit={handleUnlock} className="flex gap-2">
                        <input
                            type="number"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            className={`w-full p-4 text-xl rounded-xl border-2 focus:outline-none transition-all text-center font-bold ${
                                error ? 'border-red-400 bg-red-50 text-red-500' : 'border-slate-200 focus:border-blue-400 text-slate-700'
                            }`}
                            placeholder="Answer"
                            autoFocus
                        />
                        <button 
                            type="submit"
                            className="bg-blue-600 text-white px-6 rounded-xl font-bold hover:bg-blue-700 transition-colors btn-push"
                        >
                            Go
                        </button>
                    </form>
                    
                    <button 
                        onClick={() => navigate('/')} 
                        className="mt-6 text-slate-400 hover:text-slate-600 text-sm font-semibold btn-push"
                    >
                        Back to Game
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-700">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate('/')}
                            className="p-2 hover:bg-slate-100 rounded-full transition-colors btn-push"
                        >
                            <ArrowLeft size={24} className="text-slate-500" />
                        </button>
                        <h1 className="text-xl font-bold text-slate-800">Parent Dashboard</h1>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                        <span>Little Genius World</span>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-6 py-10">
                
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{stats.streak} Days</div>
                            <div className="text-sm text-slate-500 font-medium">Daily Streak</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                            <Clock size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{formatTime(stats.playtime)}</div>
                            <div className="text-sm text-slate-500 font-medium">Played Today</div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
                            <Award size={24} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-800">{stats.unlockedItems} Items</div>
                            <div className="text-sm text-slate-500 font-medium">Unlocked</div>
                        </div>
                    </div>
                </div>

                {/* Progress Details */}
                <h2 className="text-lg font-bold text-slate-800 mb-6">Learning Progress</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Math */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800">Number Peaks (Math)</h3>
                                <p className="text-sm text-slate-500">Addition & Counting</p>
                            </div>
                            <span className="text-2xl">🏔️</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                <div className="bg-blue-400 h-full rounded-full" style={{ width: `${Math.min(stats.crystals * 2, 100)}%` }} />
                            </div>
                            <span className="font-bold text-blue-600">{stats.crystals} ❄️</span>
                        </div>
                    </div>

                    {/* Science */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800">Bio Jungle (Science)</h3>
                                <p className="text-sm text-slate-500">Living vs Non-Living</p>
                            </div>
                            <span className="text-2xl">🌿</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                <div className="bg-green-400 h-full rounded-full" style={{ width: `${Math.min(stats.bolts * 2, 100)}%` }} />
                            </div>
                            <span className="font-bold text-green-600">{stats.bolts} ⚡</span>
                        </div>
                    </div>

                    {/* English */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800">Storybook Forest (English)</h3>
                                <p className="text-sm text-slate-500">Reading & Vocabulary</p>
                            </div>
                            <span className="text-2xl">🏰</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                <div className="bg-pink-400 h-full rounded-full" style={{ width: `${Math.min(stats.ink * 2, 100)}%` }} />
                            </div>
                            <span className="font-bold text-pink-600">{stats.ink} 🖋️</span>
                        </div>
                    </div>

                     {/* Logic */}
                     <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-800">Logic Island (Logic)</h3>
                                <p className="text-sm text-slate-500">Patterns & Reasoning</p>
                            </div>
                            <span className="text-2xl">🏝️</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
                                <div className="bg-sky-400 h-full rounded-full" style={{ width: `${Math.min(stats.gems * 2, 100)}%` }} />
                            </div>
                            <span className="font-bold text-sky-600">{stats.gems} 💎</span>
                        </div>
                    </div>

                </div>

                <div className="mt-10 p-6 bg-slate-100 rounded-2xl border border-slate-200 text-center">
                    <p className="text-slate-500 text-sm">
                        This dashboard is stored locally on this device. Clearing browser data will reset progress.
                    </p>
                </div>

            </main>
        </div>
    );
};

export default ParentDashboard;

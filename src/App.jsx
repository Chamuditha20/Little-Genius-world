import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WorldMap from './components/WorldMap';
import NumberPeaks from './components/NumberPeaks';
import BioJungle from './components/BioJungle';
import StorybookForest from './components/StorybookForest';
import LogicIsland from './components/LogicIsland';
import AvatarStudio from './components/AvatarStudio';
import ParentDashboard from './components/ParentDashboard';

function App() {
  const [playtime, setPlaytime] = React.useState(0);
  const [isLocked, setIsLocked] = React.useState(false);
  const MAX_TIME = 30 * 60; // 30 minutes in seconds

  React.useEffect(() => {
    // value checking
    const today = new Date().toISOString().split('T')[0];
    const lastDate = localStorage.getItem('playDate');
    const storedTime = parseInt(localStorage.getItem('dailyPlaytime') || '0');

    if (lastDate !== today) {
      // New day, reset
      setPlaytime(0);
      localStorage.setItem('playDate', today);
      localStorage.setItem('dailyPlaytime', '0');
      setIsLocked(false);
    } else {
      setPlaytime(storedTime);
      if (storedTime >= MAX_TIME) {
        setIsLocked(true);
      }
    }

    const timer = setInterval(() => {
      setPlaytime(prev => {
        const newTime = prev + 1;
        localStorage.setItem('dailyPlaytime', newTime.toString());
        localStorage.setItem('playDate', today); // Ensure date is kept current
        
        if (newTime >= MAX_TIME) {
          setIsLocked(true);
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isLocked) {
    return (
      <div className="w-full h-screen bg-slate-900 flex flex-col items-center justify-center text-white p-8 text-center">
        <div className="text-9xl mb-8 animate-bounce">😴</div>
        <h1 className="text-5xl font-black text-rose-400 mb-6">Time for a Break!</h1>
        <p className="text-2xl text-slate-300 max-w-md leading-relaxed">
            You've played a lot today! The Little Genius World is taking a nap. 
            <br/><br/>
            Come back tomorrow for more adventures! 🌙
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen">
      <Routes>
        <Route path="/" element={<WorldMap />} />
        <Route path="/number-peaks" element={<NumberPeaks />} />
        <Route path="/bio-jungle" element={<BioJungle />} />
        <Route path="/storybook-forest" element={<StorybookForest />} />
        <Route path="/logic-island" element={<LogicIsland />} />
        <Route path="/avatar-studio" element={<AvatarStudio />} />
        <Route path="/parent-dashboard" element={<ParentDashboard />} />
      </Routes>
    </div>
  );
}

export default App;

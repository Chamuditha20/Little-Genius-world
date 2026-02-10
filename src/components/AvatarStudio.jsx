import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Check } from 'lucide-react';
import { motion } from 'framer-motion';

// Item Data
const HATS = [
  { id: 'none', name: 'No Hat', icon: '❌', cost: 0, type: 'free' },
  { id: 'cap', name: 'Blue Cap', icon: '🧢', cost: 5, type: 'crystals' },
  { id: 'crown', name: 'Gold Crown', icon: '👑', cost: 10, type: 'gems' },
  { id: 'wizard', name: 'Wizard Hat', icon: '🧙‍♂️', cost: 8, type: 'ink' },
  { id: 'helmet', name: 'Space Helmet', icon: '👩‍🚀', cost: 8, type: 'bolts' },
];

const OUTFITS = [
  { id: 'tshirt', name: 'Classic Tee', icon: '👕', cost: 0, type: 'free' },
  { id: 'suit', name: 'Fancy Suit', icon: '👔', cost: 10, type: 'crystals' },
  { id: 'dress', name: 'Sparkle Dress', icon: '👗', cost: 10, type: 'gems' },
  { id: 'labcoat', name: 'Lab Coat', icon: '🥼', cost: 8, type: 'bolts' },
  { id: 'robe', name: 'Magic Robe', icon: '👘', cost: 8, type: 'ink' },
];

const Avatar = ({ hat, outfit }) => (
  <div className="relative w-48 h-64 flex items-center justify-center">
    {/* Body */}
    <div className="w-32 h-32 bg-amber-200 rounded-full absolute top-16 z-0" />
    <div className="w-40 h-24 bg-blue-500 rounded-t-full absolute bottom-0 z-10" />
    
    {/* Face */}
    <div className="absolute top-20 z-10 flex gap-4">
        <div className="w-3 h-3 bg-black rounded-full" />
        <div className="w-3 h-3 bg-black rounded-full" />
    </div>
    <div className="absolute top-28 z-10 w-8 h-4 border-b-4 border-black/50 rounded-full" />

    {/* Dynamic Outfit */}
    <div className="absolute bottom-2 text-6xl z-20 pointer-events-none">
        {OUTFITS.find(o => o.id === outfit)?.icon}
    </div>

    {/* Dynamic Hat */}
    <div className="absolute -top-6 text-8xl z-20 pointer-events-none">
        {HATS.find(h => h.id === hat)?.icon}
    </div>
  </div>
);

const AvatarStudio = () => {
  const navigate = useNavigate();
  
  // Currency State
  const [iceCrystals, setIceCrystals] = useState(() => parseInt(localStorage.getItem('iceCrystals') || '0'));
  const [bioBolts, setBioBolts] = useState(() => parseInt(localStorage.getItem('bioBolts') || '0'));
  const [magicInk, setMagicInk] = useState(() => parseInt(localStorage.getItem('magicInk') || '0'));
  const [mindGems, setMindGems] = useState(() => parseInt(localStorage.getItem('mindGems') || '0'));

  // Avatar State
  const [selectedHat, setSelectedHat] = useState(() => localStorage.getItem('avatarHat') || 'none');
  const [selectedOutfit, setSelectedOutfit] = useState(() => localStorage.getItem('avatarOutfit') || 'tshirt');
  const [unlockedItems, setUnlockedItems] = useState(() => JSON.parse(localStorage.getItem('unlockedItems') || '["none", "tshirt"]'));

  useEffect(() => {
    localStorage.setItem('avatarHat', selectedHat);
    localStorage.setItem('avatarOutfit', selectedOutfit);
    localStorage.setItem('unlockedItems', JSON.stringify(unlockedItems));
    
    // Update currencies
    localStorage.setItem('iceCrystals', iceCrystals);
    localStorage.setItem('bioBolts', bioBolts);
    localStorage.setItem('magicInk', magicInk);
    localStorage.setItem('mindGems', mindGems);
  }, [selectedHat, selectedOutfit, unlockedItems, iceCrystals, bioBolts, magicInk, mindGems]);

  const handleUnlock = (item) => {
    if (unlockedItems.includes(item.id)) {
      if (HATS.find(h => h.id === item.id)) setSelectedHat(item.id);
      if (OUTFITS.find(o => o.id === item.id)) setSelectedOutfit(item.id);
      return;
    }

    // Check cost
    let canAfford = false;
    if (item.type === 'crystals' && iceCrystals >= item.cost) canAfford = true;
    if (item.type === 'bolts' && bioBolts >= item.cost) canAfford = true;
    if (item.type === 'ink' && magicInk >= item.cost) canAfford = true;
    if (item.type === 'gems' && mindGems >= item.cost) canAfford = true;

    if (canAfford) {
      if (item.type === 'crystals') setIceCrystals(p => p - item.cost);
      if (item.type === 'bolts') setBioBolts(p => p - item.cost);
      if (item.type === 'ink') setMagicInk(p => p - item.cost);
      if (item.type === 'gems') setMindGems(p => p - item.cost);

      setUnlockedItems(prev => [...prev, item.id]);
      if (HATS.find(h => h.id === item.id)) setSelectedHat(item.id);
      if (OUTFITS.find(o => o.id === item.id)) setSelectedOutfit(item.id);
    } else {
        alert("Not enough rewards!");
    }
  };

  const getCurrencyIcon = (type) => {
    switch(type) {
        case 'crystals': return '❄️';
        case 'bolts': return '⚡';
        case 'ink': return '🖋️';
        case 'gems': return '💎';
        default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 overflow-hidden relative font-sans flex flex-col items-center">
        
        {/* Navigation */}
        <button 
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 z-50 bg-white shadow-md py-3 px-6 rounded-3xl hover:bg-rose-100 text-rose-500 font-bold text-xl flex items-center gap-3 transition-all btn-push"
        >
            <ArrowLeft size={28} strokeWidth={3} />
            <span>Map</span>
        </button>

        {/* Currency Display */}
        <div className="absolute top-6 right-6 flex gap-4 bg-white/80 p-3 rounded-2xl shadow-sm z-50">
            <div className="flex flex-col items-center">
                <span className="text-xl">❄️</span>
                <span className="font-bold text-emerald-500">{iceCrystals}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-xl">⚡</span>
                <span className="font-bold text-amber-500">{bioBolts}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-xl">🖋️</span>
                <span className="font-bold text-pink-500">{magicInk}</span>
            </div>
             <div className="flex flex-col items-center">
                <span className="text-xl">💎</span>
                <span className="font-bold text-sky-500">{mindGems}</span>
            </div>
        </div>

        <h1 className="text-4xl font-black text-rose-500 mt-20 mb-10 drop-shadow-sm">Avatar Studio</h1>

        <div className="flex flex-col md:flex-row gap-12 items-center">
            
            {/* Preview */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border-4 border-rose-200 relative">
                <div className="absolute inset-0 bg-rose-50 rounded-[2.5rem] m-4 -z-10" />
                <Avatar hat={selectedHat} outfit={selectedOutfit} />
            </div>

            {/* Customization Panel */}
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] shadow-lg max-h-[60vh] overflow-y-auto w-full max-w-md border-2 border-rose-100">
                
                <h3 className="text-xl font-bold text-slate-700 mb-4">Hats</h3>
                <div className="grid grid-cols-3 gap-4 mb-8">
                    {HATS.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleUnlock(item)}
                            className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all relative btn-push ${
                                selectedHat === item.id ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-rose-300'
                            }`}
                        >
                            <span className="text-3xl">{item.icon}</span>
                            {unlockedItems.includes(item.id) ? (
                                <div className="absolute top-1 right-1 text-green-500"><Check size={16} /></div>
                            ) : (
                                <div className="flex items-center gap-1 text-sm font-bold text-slate-500">
                                    <Lock size={12} /> {item.cost} {getCurrencyIcon(item.type)}
                                </div>
                            )}
                        </button>
                    ))}
                </div>

                <h3 className="text-xl font-bold text-slate-700 mb-4">Outfits</h3>
                <div className="grid grid-cols-3 gap-4">
                    {OUTFITS.map(item => (
                        <button
                            key={item.id}
                            onClick={() => handleUnlock(item)}
                            className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all relative btn-push ${
                                selectedOutfit === item.id ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-rose-300'
                            }`}
                        >
                            <span className="text-3xl">{item.icon}</span>
                            {unlockedItems.includes(item.id) ? (
                                <div className="absolute top-1 right-1 text-green-500"><Check size={16} /></div>
                            ) : (
                                <div className="flex items-center gap-1 text-sm font-bold text-slate-500">
                                    <Lock size={12} /> {item.cost} {getCurrencyIcon(item.type)}
                                </div>
                            )}
                        </button>
                    ))}
                </div>

            </div>
        </div>
    </div>
  );
};

export default AvatarStudio;

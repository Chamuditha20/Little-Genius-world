import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const StorybookForest = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-amber-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-[0_8px_0_rgba(0,0,0,0.1)] text-center max-w-md w-full border-4 border-amber-400">
        <h1 className="text-4xl md:text-5xl font-black text-amber-500 mb-4 tracking-wide">
          Storybook Forest
        </h1>
        <div className="text-6xl mb-6">📚🏰🐉</div>
        <p className="text-2xl font-bold text-slate-600 mb-8">
          Game coming soon!
        </p>
        
        <button 
          onClick={() => navigate('/')}
          className="
            flex items-center justify-center gap-2 w-full py-4 
            bg-amber-500 text-white rounded-2xl font-black text-xl 
            shadow-[0_4px_0_#d97706] active:shadow-none active:translate-y-[4px] 
            transition-all
          "
        >
          <ArrowLeft size={24} strokeWidth={3} />
          Back to Map
        </button>
      </div>
    </div>
  );
};

export default StorybookForest;

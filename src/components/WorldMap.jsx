import React from 'react';
import { worlds } from '../data/worlds';
import WorldNode from './WorldNode';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const WorldMap = () => {
    const navigate = useNavigate();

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

            {/* Decorative Props */}
            <div className="absolute bottom-10 left-10 text-5xl z-10">🌲</div>
            <div className="absolute bottom-20 right-10 text-5xl z-10">🍄</div>
            <div className="absolute bottom-32 left-1/4 text-4xl z-10 opacity-80">🌻</div>
        </div>
    );
};

export default WorldMap;

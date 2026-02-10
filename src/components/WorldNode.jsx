import React from 'react';
import PropTypes from 'prop-types';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

const WorldNode = ({ world, onClick }) => {
  const isLocked = world.status === 'locked';

  return (
    <motion.div
      className={`absolute flex flex-col items-center cursor-pointer select-none z-10`}
      style={{
        top: world.position.top,
        left: world.position.left,
        rotate: world.rotation,
      }}
      whileHover={!isLocked ? { scale: 1.1, rotate: 0 } : {}}
      whileTap={!isLocked ? { scale: 0.95 } : {}}
      onClick={() => !isLocked && onClick(world)}
    >
      {/* Button Body */}
      <div
        className={`
          relative w-24 h-24 rounded-full flex items-center justify-center
          border-4 ${isLocked ? 'border-slate-500' : world.borderColor}
          ${isLocked ? 'bg-slate-300' : world.color}
          ${isLocked ? 'shadow-[0_8px_0_#64748b]' : world.shadowColor}
          cartoon-button
        `}
      >
        {/* Shine Refection */}
        <div className="absolute top-2 left-4 w-6 h-3 bg-white opacity-30 rounded-full" />

        {/* Icon */}
        <div className={`text-4xl ${isLocked ? 'text-slate-500' : world.textColor}`}>
            {isLocked ? <Lock size={32} /> : <world.icon size={40} />}
        </div>
      </div>

      {/* Label */}
      <div 
        className={`
          mt-3 px-4 py-1 bg-white rounded-full border-2 
          ${isLocked ? 'border-slate-400 text-slate-400' : 'border-black text-black'}
          font-bold text-sm shadow-md whitespace-nowrap
        `}
      >
        {world.name} 
        {!isLocked && <span className="ml-1">{world.emoji}</span>}
      </div>
    </motion.div>
  );
};

WorldNode.propTypes = {
  world: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    color: PropTypes.string,
    borderColor: PropTypes.string,
    shadowColor: PropTypes.string,
    textColor: PropTypes.string,
    icon: PropTypes.elementType.isRequired,
    emoji: PropTypes.string,
    position: PropTypes.shape({
      top: PropTypes.string,
      left: PropTypes.string,
    }).isRequired,
    rotation: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

export default WorldNode;

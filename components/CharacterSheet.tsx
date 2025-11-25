import React from 'react';
import { Character } from '../types';
import StatsRadar from './StatsRadar';
import { X, PlayCircle, Cpu, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface CharacterSheetProps {
  character: Character;
  onClose: () => void;
  onPlayReel: () => void;
}

const CharacterSheet: React.FC<CharacterSheetProps> = ({ character, onClose, onPlayReel }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] md:w-[800px] h-[80%] max-h-[600px] z-50 flex flex-col md:flex-row bg-slate-900/80 backdrop-blur-xl border border-cyan-500/30 shadow-[0_0_50px_rgba(0,243,255,0.1)] rounded-sm overflow-hidden"
    >
      {/* Header / Close Button for Mobile */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-cyan-500 hover:text-white transition-colors"
      >
        <X size={24} />
      </button>

      {/* Left Column: Visuals & Bio */}
      <div className="w-full md:w-1/3 border-r border-cyan-500/20 p-6 flex flex-col items-center relative overflow-hidden bg-black/40">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        
        <div className="relative group cursor-pointer mb-6">
          <div className="absolute inset-0 bg-cyan-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <img 
            src={character.avatar} 
            alt={character.name} 
            className="w-32 h-32 rounded-full border-2 border-cyan-400 relative z-10 grayscale hover:grayscale-0 transition-all duration-500 object-cover"
          />
        </div>

        <h2 className="text-3xl font-bold text-white mb-1 tracking-widest uppercase">{character.name}</h2>
        <p className="text-cyan-400 text-sm mb-6 tracking-widest">CLASS :: {character.class}</p>

        <div className="w-full bg-slate-800/50 p-4 border-l-2 border-purple-500 mb-6">
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            {character.bio}
          </p>
        </div>

        <button 
            onClick={onPlayReel}
            className="mt-auto flex items-center justify-center gap-2 w-full py-3 bg-cyan-900/30 hover:bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 hover:text-white transition-all uppercase text-sm tracking-widest group"
        >
            <PlayCircle size={16} className="group-hover:text-cyan-200" />
            Play Veo Reel
        </button>
      </div>

      {/* Right Column: Stats & Data */}
      <div className="w-full md:w-2/3 p-6 flex flex-col relative">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00f3ff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

        <div className="flex-1 flex flex-col justify-center items-center relative z-10">
          <h3 className="text-cyan-500/50 text-xs absolute top-0 left-0 uppercase tracking-[0.2em]">Biometric Radar</h3>
          <StatsRadar stats={character.stats} />
        </div>

        <div className="h-1/3 border-t border-cyan-500/20 pt-4 z-10">
          <h3 className="text-purple-400 text-xs uppercase tracking-[0.2em] mb-4">Inventory Loadout</h3>
          <div className="grid grid-cols-3 gap-4">
            {character.inventory.map((item, idx) => (
              <div key={idx} className="bg-slate-950/80 border border-slate-700 p-3 flex flex-col items-center justify-center text-center hover:border-cyan-500/50 transition-colors group">
                {idx === 0 && <Zap size={16} className="mb-2 text-yellow-500 group-hover:scale-110 transition-transform" />}
                {idx === 1 && <Shield size={16} className="mb-2 text-blue-500 group-hover:scale-110 transition-transform" />}
                {idx === 2 && <Cpu size={16} className="mb-2 text-green-500 group-hover:scale-110 transition-transform" />}
                <span className="text-[10px] text-slate-400 uppercase tracking-wide group-hover:text-cyan-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CharacterSheet;
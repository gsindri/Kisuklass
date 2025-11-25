import React, { useState } from 'react';
import { Mission, Character } from '../types';
import StatsRadar from './StatsRadar';
import { X, Target, AlertTriangle, Users, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface MissionModalProps {
  mission: Mission;
  roster: Character[];
  onClose: () => void;
}

const MissionModal: React.FC<MissionModalProps> = ({ mission, roster, onClose }) => {
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  
  const selectedCat = roster.find(c => c.id === selectedCatId);
  
  // Calculate if the selected cat meets requirements
  const checkCompatibility = () => {
    if (!selectedCat) return false;
    let meetsRequirements = true;
    
    // Simple logic: if mission requires a stat, cat must have at least that much
    Object.entries(mission.requiredStats).forEach(([key, value]) => {
      const statKey = key as keyof typeof selectedCat.stats;
      if (selectedCat.stats[statKey] < (value || 0)) {
        meetsRequirements = false;
      }
    });
    return meetsRequirements;
  };

  const isCompatible = checkCompatibility();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="absolute inset-0 md:inset-12 z-40 bg-slate-900/95 flex flex-col md:flex-row border-y-2 border-cyan-500 shadow-2xl overflow-hidden"
    >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 text-slate-500 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"
        >
          <X size={20} />
        </button>

        {/* Left: Intel */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col border-r border-slate-800 relative">
             <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-cyan-500/20 pointer-events-none"></div>

            <div className="flex items-center gap-3 mb-2 text-cyan-400">
                <Target size={20} />
                <span className="text-xs tracking-widest uppercase">Mission Intel</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tighter shadow-cyan-500/50 drop-shadow-lg">
                {mission.name}
            </h1>

            <div className="flex items-center gap-4 mb-8">
                <div className={`px-3 py-1 text-xs uppercase font-bold tracking-wider rounded border ${
                    mission.riskLevel === 'Low' ? 'border-green-500 text-green-500' :
                    mission.riskLevel === 'Medium' ? 'border-yellow-500 text-yellow-500' :
                    'border-red-500 text-red-500'
                }`}>
                    Risk: {mission.riskLevel}
                </div>
                <div className="h-px bg-slate-700 flex-grow"></div>
            </div>

            <p className="text-slate-300 leading-relaxed mb-8 font-light text-lg">
                {mission.description}
            </p>

            <div className="mt-auto">
                <h3 className="text-xs uppercase text-slate-500 tracking-widest mb-2">Required Parameters</h3>
                <div className="flex gap-2 flex-wrap">
                    {Object.entries(mission.requiredStats).map(([key, val]) => (
                        <div key={key} className="bg-slate-800 px-3 py-2 rounded text-sm text-red-400 border border-red-900/50">
                            {key}: <span className="text-white font-bold">{val}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Right: Squad Select & Analysis */}
        <div className="w-full md:w-1/2 bg-black/40 p-8 md:p-12 flex flex-col relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            
            {/* The Comparative Chart */}
            <div className="flex-grow flex flex-col items-center justify-center relative mb-8">
                {selectedCat ? (
                    <>
                        <StatsRadar 
                            stats={selectedCat.stats} 
                            compareStats={mission.requiredStats} 
                            height={300}
                        />
                         <div className="absolute bottom-0 text-center w-full">
                            {isCompatible ? (
                                <div className="inline-flex items-center gap-2 text-green-400 bg-green-900/20 px-4 py-2 rounded border border-green-500/50">
                                    <CheckCircle2 size={16} />
                                    <span className="text-sm font-bold tracking-wider">COMPATIBLE</span>
                                </div>
                            ) : (
                                <div className="inline-flex items-center gap-2 text-red-400 bg-red-900/20 px-4 py-2 rounded border border-red-500/50">
                                    <AlertTriangle size={16} />
                                    <span className="text-sm font-bold tracking-wider">INSUFFICIENT STATS</span>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="text-slate-600 border border-dashed border-slate-700 p-12 rounded-full flex flex-col items-center">
                        <Users size={48} className="mb-4 opacity-50" />
                        <span className="text-sm uppercase tracking-widest">Select Agent</span>
                    </div>
                )}
            </div>

            {/* Roster List */}
            <div className="h-1/3 overflow-y-auto pr-2">
                <h3 className="text-xs uppercase text-cyan-500/50 tracking-widest mb-3 sticky top-0 bg-slate-900/0 backdrop-blur-sm py-2">Available Agents</h3>
                <div className="grid grid-cols-1 gap-2">
                    {roster.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCatId(cat.id)}
                            className={`flex items-center gap-4 p-3 rounded border transition-all ${
                                selectedCatId === cat.id 
                                ? 'bg-cyan-900/30 border-cyan-500' 
                                : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-500'
                            }`}
                        >
                            <img src={cat.avatar} alt={cat.name} className="w-10 h-10 rounded-full grayscale" />
                            <div className="text-left">
                                <div className={`text-sm font-bold ${selectedCatId === cat.id ? 'text-cyan-300' : 'text-slate-300'}`}>{cat.name}</div>
                                <div className="text-[10px] text-slate-500 uppercase">{cat.class}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    </motion.div>
  );
};

export default MissionModal;
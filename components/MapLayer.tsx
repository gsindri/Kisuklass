import React, { useState } from 'react';
import { Mission } from '../types';
import { MapPin } from 'lucide-react';
import { MAP_ASSET_URL } from '../constants';

interface MapLayerProps {
  missions: Mission[];
  onMissionSelect: (mission: Mission) => void;
}

const MapLayer: React.FC<MapLayerProps> = ({ missions, onMissionSelect }) => {
  const [imgSrc, setImgSrc] = useState(MAP_ASSET_URL);
  
  // High-quality dark abstract city fallback
  const fallbackSrc = "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2613&auto=format&fit=crop";

  return (
    <div className="absolute inset-0 overflow-hidden bg-slate-900">
      {/* 
         THE TACTICAL MAP IMAGE
      */}
      <div className="absolute inset-0 w-full h-full">
         <img 
            src={imgSrc}
            alt="Tactical Map"
            onError={() => {
                console.warn("Map asset failed to load, switching to fallback.");
                setImgSrc(fallbackSrc);
            }}
            className="w-full h-full object-cover transition-transform duration-[20s] ease-linear hover:scale-105"
            style={{
                // HOLOGRAM FILTERS:
                // These filters will take ANY normal image (like a screenshot) and make it look like a 
                // cool blue wireframe/night-vision tactical map.
                filter: "grayscale(100%) sepia(100%) hue-rotate(180deg) saturate(300%) contrast(130%) brightness(70%)"
            }}
         />
      </div>
      
      {/* Vignette Overlay (Dark edges, clear center) */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
            background: "radial-gradient(circle at center, rgba(0, 243, 255, 0.05) 0%, rgba(2, 6, 23, 0.4) 60%, #020617 100%)"
        }}
      />

      {/* Grid Overlay for Tactical Feel */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-30"
        style={{
            backgroundImage: "linear-gradient(rgba(0, 243, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px"
        }}
      />
      
      {/* Scanning Line Animation */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="w-full h-[2px] bg-cyan-500/30 shadow-[0_0_10px_#00f3ff] animate-[scan_4s_ease-in-out_infinite] opacity-50"></div>
      </div>

      {/* Interactive Pins */}
      <div className="relative w-full h-full z-20">
        {missions.map((mission) => (
          <button
            key={mission.id}
            onClick={() => onMissionSelect(mission)}
            className="absolute group flex flex-col items-center justify-center outline-none transform -translate-x-1/2 -translate-y-1/2"
            style={{ top: mission.coordinates.top, left: mission.coordinates.left }}
          >
            {/* Tooltip */}
            <div className="absolute bottom-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                 <div className="bg-slate-900/90 text-cyan-400 text-xs px-3 py-2 border border-cyan-500/50 whitespace-nowrap uppercase tracking-wider backdrop-blur-md shadow-[0_0_15px_rgba(0,243,255,0.4)] rounded-sm">
                    <span className="text-white font-bold mr-2">OBJ:</span>{mission.name}
                 </div>
                 {/* Little triangle connector */}
                 <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-cyan-500/50 mx-auto mt-[-1px]"></div>
            </div>

            {/* Pin Icon */}
            <div className="relative group-hover:scale-110 transition-transform duration-300">
                {/* Ping Animation */}
                <div className={`absolute inset-0 rounded-full animate-ping opacity-75 ${
                    mission.riskLevel === 'High' ? 'bg-red-500' : 'bg-cyan-400'
                }`}></div>
                
                {/* Core Icon */}
                <div className={`relative p-2 rounded-full border-2 transition-colors shadow-lg backdrop-blur-sm ${
                    mission.riskLevel === 'High' 
                    ? 'bg-slate-900/80 border-red-500 text-red-500 hover:bg-red-500 hover:text-black shadow-red-500/50' 
                    : 'bg-slate-900/80 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black shadow-cyan-500/50'
                }`}>
                    <MapPin size={24} strokeWidth={2.5} />
                </div>
            </div>
            
            {/* Connecting line to "ground" (aesthetic only) */}
            <div className={`h-16 w-[1px] bg-gradient-to-b from-current to-transparent opacity-60 ${
                 mission.riskLevel === 'High' ? 'text-red-500' : 'text-cyan-500'
            }`}></div>
            
            {/* Ground contact point */}
            <div className={`w-2 h-1 rounded-[50%] bg-current opacity-50 blur-[1px] absolute bottom-[-3rem] ${
                mission.riskLevel === 'High' ? 'text-red-500' : 'text-cyan-500'
            }`}></div>
          </button>
        ))}
      </div>
      
      <style>{`
        @keyframes scan {
            0% { transform: translateY(-10vh); opacity: 0; }
            10% { opacity: 0.5; }
            90% { opacity: 0.5; }
            100% { transform: translateY(110vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MapLayer;
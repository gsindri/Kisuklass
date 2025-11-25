
import React, { useState } from 'react';
import { CHARACTERS, MISSIONS } from './constants';
import { Character, Mission, ViewState } from './types';
import MapLayer from './components/MapLayer';
import CharacterSheet from './components/CharacterSheet';
import MissionModal from './components/MissionModal';
import VideoPlayer from './components/VideoPlayer';
import MainMenu from './components/MainMenu';
import Gallery from './components/Gallery';
import { Users, Radio, LogOut, Grid } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  // Start in MENU state
  const [viewState, setViewState] = useState<ViewState>('MENU');
  
  // Track where to return after video player closes (MAP or GALLERY)
  const [videoReturnState, setVideoReturnState] = useState<ViewState>('MAP');
  
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  // -- Navigation Handlers --

  const handleStartPatrol = () => {
    // Transition to map
    setViewState('MAP');
  };

  const handleOpenGallery = () => {
    setViewState('GALLERY');
  };

  const handlePlayReelFromCharacter = () => {
    setSelectedCharacter(null); // Close modal
    setVideoReturnState('MAP');
    setViewState('VIDEO');
  };

  const handlePlayReelFromGallery = () => {
      setVideoReturnState('GALLERY');
      setViewState('VIDEO');
  };

  const handleCloseVideo = () => {
      setViewState(videoReturnState);
  };

  const handleLogout = () => {
      setViewState('MENU');
      setSelectedCharacter(null);
      setSelectedMission(null);
  };

  return (
    <div className="relative w-screen h-screen bg-slate-950 overflow-hidden scanlines selection:bg-cyan-500 selection:text-black">
      
      <AnimatePresence mode="wait">
        
        {/* STATE: MAIN MENU */}
        {viewState === 'MENU' && (
             <MainMenu key="menu" onStart={handleStartPatrol} onOpenGallery={handleOpenGallery} />
        )}

        {/* STATE: GALLERY */}
        {viewState === 'GALLERY' && (
            <Gallery key="gallery" onBack={handleLogout} onPlay={handlePlayReelFromGallery} />
        )}

        {/* STATE: MAP (The Main Game Loop) */}
        {viewState === 'MAP' && (
            <React.Fragment key="map-interface">
                 {/* 1. LAYER: MAP */}
                <MapLayer 
                    missions={MISSIONS} 
                    onMissionSelect={setSelectedMission} 
                />

                {/* 1.5 LAYER: TOP HUD (New Navigation) */}
                <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-start pointer-events-none">
                    <div className="pointer-events-auto">
                        <button 
                            onClick={handleLogout}
                            className="group flex items-center gap-3 bg-black/40 backdrop-blur-sm p-2 pr-4 rounded-r-full border-l-2 border-cyan-500 hover:bg-cyan-900/30 transition-all"
                        >
                            <div className="w-8 h-8 flex items-center justify-center bg-cyan-500/20 rounded-full group-hover:bg-cyan-500 group-hover:text-black text-cyan-500 transition-colors">
                                <Grid size={16} />
                            </div>
                            <div className="flex flex-col items-start">
                                <span className="text-[10px] uppercase font-bold text-white tracking-widest leading-none mb-1">System</span>
                                <span className="text-[10px] text-cyan-500/70 leading-none group-hover:text-cyan-400">Return to Menu</span>
                            </div>
                        </button>
                    </div>

                     <div className="pointer-events-auto hidden md:block">
                        <div className="bg-black/40 backdrop-blur-sm px-4 py-2 border-r-2 border-cyan-500 text-right">
                             <div className="text-xs font-mono text-cyan-500 font-bold tracking-widest">REYKJAVÍK</div>
                             <div className="text-[10px] text-slate-400">SECURE CONNECTION</div>
                        </div>
                    </div>
                </div>

                {/* 2. LAYER: HUD (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex justify-between items-end pointer-events-none">
                    {/* System Status */}
                    <div className="hidden md:block">
                        <div className="flex items-center gap-2 text-cyan-500/50 font-mono text-xs">
                            <Radio size={14} className="animate-pulse" />
                            <span>NETWORK: SECURE // LATENCY: 4ms</span>
                        </div>
                    </div>

                    {/* Roster Quick Access (Center Bottom) */}
                    <div className="flex gap-4 pointer-events-auto bg-slate-900/80 p-2 rounded-full border border-slate-700 backdrop-blur-md shadow-lg shadow-black/50">
                        {CHARACTERS.map(char => (
                            <button 
                                key={char.id}
                                onClick={() => setSelectedCharacter(char)}
                                className="relative group w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-cyan-500 transition-all"
                            >
                                <img src={char.avatar} alt={char.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0" />
                            </button>
                        ))}
                        <div className="w-px bg-slate-700 mx-2"></div>
                        <button 
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                            onClick={() => setSelectedCharacter(CHARACTERS[0])} // Default open first char
                        >
                            <Users size={20} />
                        </button>
                    </div>

                    {/* Quit / Menu Button */}
                    <div className="pointer-events-auto">
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-slate-500 hover:text-red-400 transition-colors bg-black/50 px-3 py-1 rounded border border-transparent hover:border-red-900/50"
                        >
                            <span className="text-xs font-mono uppercase hidden md:inline">Abort</span>
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>

                {/* 3. LAYER: MODALS */}
                <AnimatePresence>
                    {selectedCharacter && (
                    <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm">
                        <CharacterSheet 
                            character={selectedCharacter} 
                            onClose={() => setSelectedCharacter(null)}
                            onPlayReel={handlePlayReelFromCharacter}
                        />
                    </div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {selectedMission && (
                    <div className="absolute inset-0 z-30 bg-black/60 backdrop-blur-sm">
                        <MissionModal 
                            mission={selectedMission}
                            roster={CHARACTERS}
                            onClose={() => setSelectedMission(null)}
                        />
                    </div>
                    )}
                </AnimatePresence>
            </React.Fragment>
        )}

        {/* STATE: FULL SCREEN VIDEO */}
        {viewState === 'VIDEO' && (
            <VideoPlayer key="videoplayer" onClose={handleCloseVideo} />
        )}

      </AnimatePresence>
    </div>
  );
};

export default App;

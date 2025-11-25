
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Disc, Film, Power, Volume2, VolumeX } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
  onOpenGallery: () => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStart, onOpenGallery }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // Force play on mount to ensure autoplay works across browsers
  useEffect(() => {
    // If we already errored, don't try to play
    if (videoError) return;

    const videoElement = videoRef.current;
    if (videoElement) {
        videoElement.defaultMuted = true; // Crucial for React video autoplay
        videoElement.muted = true; // Ensure strictly muted initially
        
        const playVideo = async () => {
            try {
                await videoElement.play();
            } catch (err: any) {
                // Ignore AbortError which is caused by unmounting or interruption
                if (err.name !== 'AbortError') {
                    console.warn("Autoplay prevented:", err.message);
                }
            }
        };
        playVideo();
    }
  }, [videoError]);

  // Sync mute state with button click
  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleStart = () => {
    setIsExiting(true);
    // Delay actual state change slightly to allow glitch animation to play
    setTimeout(onStart, 800);
  };

  const toggleAudio = () => {
    setIsMuted(!isMuted);
  };

  const handleVideoError = () => {
      console.warn("Video failed to load (intromenu.mp4). Falling back to static background.");
      setVideoError(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        filter: "invert(1) hue-rotate(90deg) blur(10px)",
        scale: 1.1,
        transition: { duration: 0.8 } 
      }}
      className="relative w-full h-full overflow-hidden bg-black font-['Share_Tech_Mono']"
    >
      {/* 
          COMPONENT 1: THE CINEMATIC BACKGROUND
          Using local 'intromenu.mp4' with robust fallback.
      */}
      <div className="absolute inset-0 z-0">
        {!videoError ? (
            <video
                ref={videoRef}
                src="./intromenu.mp4"
                loop
                muted={true} // React attribute
                playsInline
                poster="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2643&auto=format&fit=crop" 
                onError={handleVideoError}
                className="w-full h-full object-cover filter contrast-110 brightness-75 saturate-120"
            />
        ) : (
            <img 
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2643&auto=format&fit=crop"
                alt="Cyberpunk Background"
                className="w-full h-full object-cover filter contrast-110 brightness-75 saturate-120"
            />
        )}
      </div>

      {/* LAYER 3: GRADIENTS & VIGNETTE */}
      {/* Reduced opacity slightly to ensure video is visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10"></div>
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,1)] z-10"></div>

      {/* LAYER 4: SCANLINES */}
      <div className="absolute inset-0 pointer-events-none scanlines opacity-30 z-20"></div>

      {/* LAYER 5: GLITCH OVERLAY (On Transition) */}
      {isExiting && (
        <>
            <motion.div 
            className="absolute inset-0 z-50 bg-cyan-500/20 mix-blend-hard-light pointer-events-none"
            initial={{ x: 0 }}
            animate={{ x: [-20, 20, -10, 10, 0], opacity: [0, 0.8, 0, 0.5, 0] }}
            transition={{ duration: 0.2, ease: "easeInOut", repeat: Infinity }}
            />
            <motion.div 
            className="absolute inset-0 z-50 bg-purple-500/20 mix-blend-color-dodge pointer-events-none"
            initial={{ y: 0 }}
            animate={{ y: [10, -10, 5, -5, 0], opacity: [0, 0.5, 0, 0.8, 0] }}
            transition={{ duration: 0.3, ease: "linear", repeat: Infinity }}
            />
        </>
      )}

      {/* AUDIO CONTROL (Only show if video loaded successfully) */}
      {!videoError && (
          <div className="absolute top-8 right-8 z-40">
            <button 
                onClick={toggleAudio}
                className="text-cyan-500/50 hover:text-cyan-400 transition-colors p-2 border border-transparent hover:border-cyan-500/30 rounded-full"
            >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>
          </div>
      )}

      {/* COMPONENT 2: UI LAYER */}
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 z-30">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mb-16 relative"
        >
          {/* Main Title with Neon Glow */}
          <h1 className="text-8xl md:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 tracking-tighter leading-none filter drop-shadow-[0_0_20px_rgba(0,243,255,0.5)]">
            LOVÍSA
          </h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex items-center gap-4 mt-4 pl-2"
          >
            <div className="h-0.5 w-16 bg-cyan-500 shadow-[0_0_10px_#00f3ff]"></div>
            <h2 className="text-xl md:text-3xl text-cyan-400 tracking-[0.5em] font-mono uppercase">
              REYKJAVÍK REIGNS
            </h2>
          </motion.div>
        </motion.div>

        {/* COMPONENT 3: NAVIGATION MENU */}
        <div className="flex flex-col items-start gap-6 w-full max-w-md pl-2">
          
          <MenuButton 
            onClick={handleStart} 
            label="BEGIN PATROL" 
            delay={0.8}
            active={true}
            icon={<Play size={18} />}
          />
          
          <MenuButton 
            onClick={() => {}} 
            label="CONTINUE" 
            delay={0.9}
            active={false} // Greyed out
            icon={<Disc size={18} />}
          />
          
          <MenuButton 
            onClick={onOpenGallery} 
            label="MEMORY ARCHIVE" 
            delay={1.0}
            active={true}
            icon={<Film size={18} />}
          />
          
          <MenuButton 
            onClick={() => window.location.reload()} 
            label="SLEEP" 
            delay={1.1}
            active={true}
            icon={<Power size={18} />}
          />

        </div>
      </div>

      {/* Footer Info */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 right-12 text-right z-30"
      >
        <div className="text-[10px] text-cyan-500/50 font-mono tracking-[0.2em] mb-1">
          SYS.VER.2.0.4 // ONLINE
        </div>
        <div className="flex gap-2 justify-end">
             <span className="block w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_5px_#00f3ff]"></span>
             <span className="block w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse delay-75 shadow-[0_0_5px_#00f3ff]"></span>
             <span className="block w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse delay-150 shadow-[0_0_5px_#00f3ff]"></span>
        </div>
      </motion.div>

      {/* Decorative Border Lines */}
      <div className="absolute top-12 left-12 w-32 h-[1px] bg-gradient-to-r from-cyan-500 to-transparent z-30 opacity-50"></div>
      <div className="absolute top-12 left-12 w-[1px] h-32 bg-gradient-to-b from-cyan-500 to-transparent z-30 opacity-50"></div>
    </motion.div>
  );
};

interface MenuButtonProps {
  onClick: () => void;
  label: string;
  delay: number;
  active: boolean;
  icon: React.ReactNode;
}

const MenuButton: React.FC<MenuButtonProps> = ({ onClick, label, delay, active, icon }) => {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: active ? 1 : 0.3, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={active ? { x: 15, backgroundColor: "rgba(0, 243, 255, 0.05)" } : {}}
      onClick={active ? onClick : undefined}
      className={`
        group relative w-full md:w-96 flex items-center gap-6 px-6 py-4 
        border-l-2 transition-all duration-200
        ${active 
          ? 'cursor-pointer border-cyan-500/50 hover:border-cyan-400 text-slate-300 hover:text-white' 
          : 'cursor-not-allowed border-slate-800 text-slate-700'}
      `}
    >
      {/* Background Glow on Hover */}
      {active && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent -z-10"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
          style={{ originX: 0 }}
        />
      )}

      {/* Icon */}
      <span className={`transition-colors duration-200 ${active ? 'text-cyan-500 group-hover:text-cyan-300 group-hover:drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]' : ''}`}>
        {icon}
      </span>

      {/* Text */}
      <span className="font-mono text-xl tracking-[0.2em] uppercase z-10">
        {label}
      </span>

      {/* Glitch Text Duplicate (Visible on Hover) */}
      {active && (
        <div className="absolute left-[3.5rem] opacity-0 group-hover:opacity-60 text-cyan-400 mix-blend-overlay blur-[1px] select-none pointer-events-none translate-x-[3px] tracking-[0.2em] uppercase">
          {label}
        </div>
      )}
    </motion.button>
  );
};

export default MainMenu;

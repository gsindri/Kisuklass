import React, { useEffect, useState } from 'react';
import { Play, Pause, X, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface VideoPlayerProps {
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ onClose }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Simulate Veo generation/loading time
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-2 text-white">
             <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
             <span className="font-mono text-sm tracking-widest text-red-500">REC // VEO-3.1-PREVIEW</span>
        </div>
        <button onClick={onClose} className="text-white hover:text-cyan-400 transition-colors">
          <X size={32} />
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center w-full max-w-md p-6">
           <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden mb-4">
               <motion.div 
                 className="h-full bg-cyan-500 shadow-[0_0_15px_#00f3ff]"
                 style={{ width: `${progress}%` }}
               />
           </div>
           <p className="text-cyan-500 font-mono text-xs animate-pulse">GENERATING NEON SEQUENCE...</p>
        </div>
      ) : (
        <div className="relative w-full h-full">
            {/* Placeholder for the actual video content. In a real app, this would be the MP4 URL from Veo */}
            <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                <div className="absolute inset-0 opacity-40 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center"></div>
                <div className="z-10 text-center">
                     <Play size={64} className="mx-auto text-white opacity-80 mb-4" />
                     <p className="text-white font-mono text-xl tracking-[0.5em] uppercase">Playback Paused</p>
                </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="flex items-center justify-between">
                    <div className="flex gap-6">
                        <button className="text-white hover:text-cyan-400"><Play size={24} fill="currentColor" /></button>
                        <button className="text-slate-400 hover:text-white"><RefreshCw size={24} /></button>
                    </div>
                    <div className="text-slate-500 font-mono text-xs">00:00:15 / 00:00:15</div>
                </div>
            </div>
        </div>
      )}
    </motion.div>
  );
};

export default VideoPlayer;
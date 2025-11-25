
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, Lock } from 'lucide-react';

interface GalleryProps {
  onBack: () => void;
  onPlay: (videoUrl?: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onBack, onPlay }) => {
    // Mock archive data
    const archives = [
        { id: 1, title: "The Matriarch's Rise", duration: "02:14", locked: false, thumbnail: "https://picsum.photos/id/40/400/300" },
        { id: 2, title: "Harbor Incident", duration: "01:45", locked: false, thumbnail: "https://picsum.photos/id/20/400/300" },
        { id: 3, title: "Midnight Protocol", duration: "00:58", locked: false, thumbnail: "https://picsum.photos/id/16/400/300" },
        { id: 4, title: "Unknown Signal", duration: "??:??", locked: true, thumbnail: "https://picsum.photos/id/1/400/300" },
        { id: 5, title: "Project: NEON", duration: "??:??", locked: true, thumbnail: "https://picsum.photos/id/2/400/300" },
        { id: 6, title: "Diplomatic Immunity", duration: "??:??", locked: true, thumbnail: "https://picsum.photos/id/3/400/300" },
    ];

  return (
    <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        className="fixed inset-0 bg-slate-950 z-50 overflow-y-auto"
    >
        <div className="min-h-screen p-8 md:p-12 relative">
            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'radial-gradient(#00f3ff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <button
                onClick={onBack}
                className="relative z-10 flex items-center gap-2 text-cyan-500 hover:text-white mb-10 transition-colors group px-4 py-2 border border-transparent hover:border-cyan-500/30 rounded"
            >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                <span className="uppercase tracking-widest text-xs font-bold">Return to Menu</span>
            </button>

            <header className="mb-12 relative z-10">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                    Surveillance Archives
                </h1>
                <p className="text-slate-500 font-mono text-sm border-l-2 border-cyan-500 pl-4 py-1">
                    Decrypted footage from the Reykjavík network.
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {archives.map((item) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        onClick={() => !item.locked && onPlay()}
                        className={`relative group border bg-black overflow-hidden transition-all duration-300 ${!item.locked ? 'border-slate-800 cursor-pointer hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)]' : 'border-slate-900 opacity-50 cursor-not-allowed'}`}
                    >
                        {/* Thumbnail Container */}
                        <div className="aspect-video relative overflow-hidden">
                             <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${item.thumbnail})`, filter: item.locked ? 'grayscale(100%) blur(8px)' : 'grayscale(100%) contrast(1.2)' }}
                            />
                            
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-cyan-900/20 transition-colors duration-300"></div>

                            {/* Center Icon */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                {item.locked ? (
                                    <Lock className="text-slate-600 drop-shadow-lg" size={32} />
                                ) : (
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-cyan-400 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
                                        <PlayCircle className="relative text-white opacity-80 group-hover:text-cyan-100 group-hover:opacity-100 transition-all scale-90 group-hover:scale-110 duration-300" size={48} />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Meta Data */}
                        <div className="p-4 bg-slate-950/90 border-t border-slate-800 group-hover:border-cyan-500/30 transition-colors">
                            <div className="flex justify-between items-start">
                                 <div>
                                     <h3 className={`font-bold text-sm uppercase tracking-wider mb-1 ${item.locked ? 'text-slate-600' : 'text-slate-300 group-hover:text-cyan-400 transition-colors'}`}>
                                        {item.title}
                                    </h3>
                                    <span className="text-[10px] uppercase tracking-widest text-slate-600 border border-slate-800 px-1 rounded">
                                        {item.locked ? 'ENCRYPTED' : 'CLEARED'}
                                    </span>
                                 </div>
                                <span className="text-xs font-mono text-cyan-500/50">{item.duration}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.div>
  );
};

export default Gallery;

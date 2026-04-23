import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { DUMMY_TRACKS, Track } from '../constants';

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
      if (p >= 100) nextTrack();
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 neon-border-cyan overflow-hidden relative group">
      {/* Background Glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-neon-cyan/20 blur-[60px] rounded-full pointer-events-none" />
      
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
      />

      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        {/* Album Art */}
        <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentTrack.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover rounded-xl shadow-2xl neon-border-pink"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          {isPlaying && (
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -inset-2 border-2 border-neon-cyan/30 rounded-2xl pointer-events-none" 
            />
          )}
        </div>

        {/* Info & Controls */}
        <div className="flex-1 w-full space-y-4 text-center md:text-left">
          <div>
            <motion.h3 
              key={currentTrack.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl font-bold tracking-tight text-white"
            >
              {currentTrack.title}
            </motion.h3>
            <p className="text-neon-cyan/70 font-mono text-sm uppercase tracking-widest">{currentTrack.artist}</p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden flex items-center">
              <motion.div 
                className="h-full bg-neon-cyan shadow-[0_0_10px_#00ffff]"
                style={{ width: `${progress}%` }}
                layout
              />
            </div>
            <div className="flex justify-between text-[10px] text-white/30 font-mono uppercase">
              <span>0:00</span>
              <span>3:45</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center md:justify-start gap-8">
            <button onClick={prevTrack} className="text-white/60 hover:text-white transition-colors">
              <SkipBack className="w-6 h-6" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-black fill-black" />
              ) : (
                <Play className="w-6 h-6 text-black fill-black ml-1" />
              )}
            </button>
            <button onClick={nextTrack} className="text-white/60 hover:text-white transition-colors">
              <SkipForward className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Now Playing Indicator */}
      <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
        <div className="flex gap-1 h-3 items-end">
          {[1,2,3,4].map(i => (
            <motion.div
              key={i}
              animate={isPlaying ? { height: [4, 12, 6, 12, 4] } : { height: 4 }}
              transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
              className="w-1 bg-neon-cyan rounded-full"
            />
          ))}
        </div>
        <span className="text-[10px] uppercase tracking-widest text-white/40 flex items-center gap-2">
          <Music className="w-3 h-3" />
          Neural Stream Active
        </span>
      </div>
    </div>
  );
}

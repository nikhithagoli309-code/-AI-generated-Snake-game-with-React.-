import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity, Radio, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white relative overflow-hidden font-sans p-4 md:p-8 flex flex-col">
      {/* Static Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] z-50"></div>
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-pink/30 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-cyan/30 blur-[120px] rounded-full"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4 mb-8 md:mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-neon-cyan/10 border border-neon-cyan rounded-xl flex items-center justify-center neon-border-cyan animate-pulse">
            <Cpu className="w-6 h-6 text-neon-cyan" />
          </div>
          <div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none">
              Cyber<span className="neon-text-pink">Beat</span>
            </h1>
            <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-[0.3em]">
              <div className="w-1.5 h-1.5 bg-neon-lime rounded-full shadow-[0_0_5px_#39ff14]"></div>
              System Operational
            </div>
          </div>
        </div>

        <nav className="flex gap-8 text-[11px] uppercase tracking-widest font-bold text-white/40">
          <a href="#" className="flex items-center gap-2 hover:text-neon-cyan transition-colors group">
            <Radio className="w-4 h-4 group-hover:animate-bounce" /> Broadcast
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-neon-pink transition-colors">
            <Activity className="w-4 h-4" /> Frequency
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row gap-12 items-center justify-center max-w-7xl mx-auto w-full">
        {/* Game Window */}
        <section className="w-full lg:w-3/5">
          <SnakeGame />
        </section>

        {/* Info & Secondary UI */}
        <aside className="w-full lg:w-2/5 flex flex-col gap-8">
          <MusicPlayer />
          
          <div className="glass-card p-6 rounded-2xl neon-border-pink/50 border-dashed space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/50 border-b border-white/5 pb-2">Device Status</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-white/20 uppercase tracking-widest block">CPU Load</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-mono text-neon-cyan">42</span>
                  <span className="text-[10px] text-white/40">%</span>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-white/20 uppercase tracking-widest block">Neural Sync</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-mono text-neon-pink">98</span>
                  <span className="text-[10px] text-white/40">%</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              {Array.from({length: 12}).map((_, i) => (
                <div 
                  key={i} 
                  className={`flex-1 h-3 rounded-full ${i < 8 ? 'bg-neon-cyan' : 'bg-white/10'}`}
                  style={{ opacity: 0.1 + (i * 0.08) }}
                ></div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-12 py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 uppercase tracking-[0.2em]">
        <p>&copy; 2026 Nexus Entertainment Systems</p>
        <div className="flex gap-6">
          <span className="hover:text-white transition-colors cursor-pointer">Security Protocol</span>
          <span className="hover:text-white transition-colors cursor-pointer">API Matrix</span>
        </div>
      </footer>
    </div>
  );
}

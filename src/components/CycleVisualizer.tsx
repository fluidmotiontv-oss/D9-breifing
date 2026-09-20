import { motion } from 'motion/react';
import { Zap, ArrowRight } from 'lucide-react';

export default function CycleVisualizer() {
  const legacySegments = 24;
  const dragonSegments = 26;

  return (
    <section className="w-full my-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 flex flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-900/50 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6">
          <Zap className="w-3 h-3" />
          Telemetry Architecture
        </div>
        <h3 className="text-3xl font-light text-zinc-100 mb-4">Segment Density Comparison</h3>
        <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">
          Visualizing the transition from standard 24-hour cycles to the 26-segment Dragon 9 framework. 
          The increased frequency delivers a critical <span className="text-emerald-400 font-medium">2-frame-per-day advantage</span> for capturing load spikes.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
         <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-full items-center justify-center text-zinc-500 shadow-xl">
           <ArrowRight className="w-5 h-5" />
         </div>

         {/* Legacy Card */}
         <motion.div 
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex flex-col items-center bg-zinc-900/30 border border-zinc-800/60 rounded-3xl p-10"
         >
           <div className="text-center mb-10">
             <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">Legacy System</div>
             <div className="text-xl font-medium text-zinc-300">"Factory Time"</div>
           </div>
           
           <div className="relative w-64 h-64">
             <svg viewBox="0 0 320 320" className="w-full h-full transform -rotate-90">
               {Array.from({ length: legacySegments }).map((_, i) => (
                 <line 
                   key={i}
                   x1="160" y1="20" x2="160" y2="45"
                   stroke="currentColor"
                   strokeWidth="4"
                   strokeLinecap="round"
                   className="text-zinc-700"
                   transform={`rotate(${(i * 360) / legacySegments} 160 160)`}
                 />
               ))}
               <circle cx="160" cy="160" r="100" stroke="currentColor" strokeWidth="1" className="text-zinc-800" fill="none" strokeDasharray="4 4" />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-5xl font-light text-zinc-400">24</span>
               <span className="text-xs text-zinc-600 font-mono tracking-widest uppercase mt-2">Segments</span>
             </div>
           </div>
         </motion.div>

         {/* Dragon 9 Card */}
         <motion.div 
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="flex flex-col items-center bg-gradient-to-b from-cyan-950/20 to-transparent border border-cyan-900/40 rounded-3xl p-10 relative overflow-hidden"
         >
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-emerald-500" />
           <div className="text-center mb-10">
             <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center justify-center gap-2">
               Dragon 9
             </div>
             <div className="text-xl font-medium text-cyan-50">Dynamic Grid Sync</div>
           </div>
           
           <div className="relative w-64 h-64">
             <svg viewBox="0 0 320 320" className="w-full h-full transform -rotate-90">
               <polygon 
                 points={Array.from({length: dragonSegments}).map((_, i) => {
                   const angle = (i * 360) / dragonSegments;
                   const rad = (angle * Math.PI) / 180;
                   return `${160 + 100 * Math.cos(rad)},${160 + 100 * Math.sin(rad)}`;
                 }).join(' ')}
                 stroke="currentColor" strokeWidth="1" className="text-cyan-900/40" fill="none"
               />
               
               {Array.from({ length: dragonSegments }).map((_, i) => {
                 const isAdvantage = i >= 24; 
                 return (
                   <line 
                     key={i}
                     x1="160" y1="15" x2="160" y2={isAdvantage ? "55" : "45"}
                     stroke="currentColor"
                     strokeWidth={isAdvantage ? "6" : "4"}
                     strokeLinecap="round"
                     className={isAdvantage ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "text-cyan-500 drop-shadow-[0_0_4px_rgba(6,182,212,0.3)]"}
                     transform={`rotate(${(i * 360) / dragonSegments} 160 160)`}
                   />
                 );
               })}
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-6xl font-semibold bg-clip-text text-transparent bg-gradient-to-br from-cyan-300 to-emerald-300">26</span>
               <span className="text-xs text-cyan-600 font-mono tracking-widest uppercase mt-2">Segments</span>
               <div className="mt-4 text-[10px] font-bold text-emerald-400 bg-emerald-950/40 px-2 py-1 rounded border border-emerald-800/50 uppercase tracking-wider">
                 +2 Advantage
               </div>
             </div>
           </div>
         </motion.div>
      </div>
    </section>
  );
}

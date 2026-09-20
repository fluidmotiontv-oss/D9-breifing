import { motion } from 'motion/react';
import { useState } from 'react';
import { Activity, ShieldCheck, TrendingDown, TrendingUp, Zap, BatteryCharging, Sun, Info } from 'lucide-react';

export default function EfficiencyCalculator() {
  const [volatility, setVolatility] = useState<number>(50);
  const [hasEV, setHasEV] = useState<boolean>(true);
  const [hasSolar, setHasSolar] = useState<boolean>(false);

  // Calculate stress modifier
  const stressModifier = (volatility / 100) * 40 + (hasEV ? 15 : 0) + (hasSolar ? 15 : 0);

  // Legacy (24-Segment) Metrics - Degrades heavily under stress
  const legacyDetection = Math.max(20, 98 - stressModifier * 1.2);
  const legacyClarity = Math.max(15, 95 - stressModifier * 1.5);

  // Dragon 9 (26-Segment) Metrics - Highly resilient due to +2 frame advantage
  const dragonDetection = Math.max(85, 99.9 - stressModifier * 0.2);
  const dragonClarity = Math.max(80, 98 - stressModifier * 0.25);

  return (
    <section className="w-full my-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 flex flex-col items-center text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-900/50 text-cyan-400 text-xs font-mono uppercase tracking-widest mb-6">
          <Activity className="w-3 h-3" />
          Interactive Model
        </div>
        <h3 className="text-3xl font-light text-zinc-100 mb-4">Estimated Efficiency Gains</h3>
        <p className="text-zinc-400 text-sm max-w-xl leading-relaxed">
          Toggle modern grid stressors below to see how the Dragon 9 26-segment framework maintains telemetry integrity compared to legacy 24-hour cycles.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-zinc-900/30 border border-zinc-800/60 rounded-3xl p-6 md:p-10">
        
        {/* Controls - Left Side */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h4 className="text-lg font-medium text-zinc-200 mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-500" />
              Grid Stress Factors
            </h4>
            
            <div className="space-y-6">
              {/* Volatility Slider */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-zinc-300">Base Load Volatility</label>
                  <span className="text-xs font-mono text-cyan-400">{volatility}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={volatility}
                  onChange={(e) => setVolatility(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
                  <span>Stable</span>
                  <span>Highly Erratic</span>
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-4 border-t border-zinc-800/50">
                <button 
                  onClick={() => setHasEV(!hasEV)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${hasEV ? 'bg-zinc-800/80 border-cyan-700/50' : 'bg-zinc-950/50 border-zinc-800'}`}
                >
                  <div className="flex items-center gap-3">
                    <BatteryCharging className={`w-5 h-5 ${hasEV ? 'text-cyan-400' : 'text-zinc-600'}`} />
                    <span className={`text-sm font-medium ${hasEV ? 'text-zinc-200' : 'text-zinc-500'}`}>High EV Penetration</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${hasEV ? 'bg-cyan-600' : 'bg-zinc-800'}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-transform ${hasEV ? 'left-6' : 'left-1'}`} />
                  </div>
                </button>

                <button 
                  onClick={() => setHasSolar(!hasSolar)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${hasSolar ? 'bg-zinc-800/80 border-emerald-700/50' : 'bg-zinc-950/50 border-zinc-800'}`}
                >
                  <div className="flex items-center gap-3">
                    <Sun className={`w-5 h-5 ${hasSolar ? 'text-emerald-400' : 'text-zinc-600'}`} />
                    <span className={`text-sm font-medium ${hasSolar ? 'text-zinc-200' : 'text-zinc-500'}`}>Solar Intermittency</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full relative transition-colors ${hasSolar ? 'bg-emerald-600' : 'bg-zinc-800'}`}>
                    <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-transform ${hasSolar ? 'left-6' : 'left-1'}`} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results - Right Side */}
        <div className="lg:col-span-7 space-y-6 lg:pl-8 lg:border-l border-zinc-800/50">
          <h4 className="text-lg font-medium text-zinc-200 mb-6 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            Performance Outlook
          </h4>

          {/* Metric 1: Detection Rate */}
          <div className="space-y-4">
            <div className="group relative inline-flex items-center gap-3 cursor-help">
              <div 
                className={`w-2 h-2 rounded-full shadow-[0_0_8px] transition-colors duration-500 ${
                  dragonDetection > legacyDetection 
                    ? 'bg-cyan-400 shadow-cyan-400/80' 
                    : 'bg-amber-400 shadow-amber-400/80'
                }`} 
              />
              <div className="flex items-center gap-2">
                <div className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Micro-oscillation Capture Rate</div>
                <Info className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 transition-colors" />
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-0 mb-2 w-72 p-3 bg-zinc-950 border border-zinc-700 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:-translate-y-1 pointer-events-none z-20">
                <p className="text-xs text-zinc-300 leading-relaxed normal-case tracking-normal">
                  <strong className="text-cyan-400 font-semibold">The 55-Minute Advantage:</strong> By dividing the day into 26 segments (~55.3 minutes each), the system purposefully misaligns with top-of-the-hour human schedules. This reveals load spikes (like EV chargers kicking on exactly at 5:00 PM) that hide in standard 60-minute blind spots.
                </p>
              </div>
            </div>
            
            {/* Legacy Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-zinc-500">Legacy (24-Hour)</span>
                <span className={legacyDetection < 50 ? 'text-red-400' : 'text-zinc-400'}>{legacyDetection.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${legacyDetection}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`h-full ${legacyDetection < 50 ? 'bg-red-500/80' : 'bg-zinc-600'}`}
                />
              </div>
            </div>

            {/* Dragon 9 Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-400">Dragon 9 (26-Segment)</span>
                <span className="text-emerald-400">{dragonDetection.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${dragonDetection}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-zinc-800/50 my-6" />

          {/* Metric 2: Log Clarity */}
          <div className="space-y-4">
            <div className="group relative inline-flex items-center gap-3 cursor-help">
              <div 
                className={`w-2 h-2 rounded-full shadow-[0_0_8px] transition-colors duration-500 ${
                  dragonClarity > legacyClarity 
                    ? 'bg-cyan-400 shadow-cyan-400/80' 
                    : 'bg-amber-400 shadow-amber-400/80'
                }`} 
              />
              <div className="flex items-center gap-2">
                <div className="text-sm font-medium text-zinc-400 uppercase tracking-wider">SCADA Event Log Clarity</div>
                <Info className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-0 mb-2 w-72 p-3 bg-zinc-950 border border-zinc-700 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:-translate-y-1 pointer-events-none z-20">
                <p className="text-xs text-zinc-300 leading-relaxed normal-case tracking-normal">
                  <strong className="text-emerald-400 font-semibold">27° Geometry Logic:</strong> Legacy 24-hour sampling often creates data overlaps or phase cancellations during peak stress. The 27° mathematical offset naturally separates overlapping SCADA time-series data, keeping high-volume logs crisp and distinct.
                </p>
              </div>
            </div>
            
            {/* Legacy Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-zinc-500">Legacy (24-Hour)</span>
                <span className={legacyClarity < 50 ? 'text-red-400' : 'text-zinc-400'}>{legacyClarity.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${legacyClarity}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className={`h-full ${legacyClarity < 50 ? 'bg-red-500/80' : 'bg-zinc-600'}`}
                />
              </div>
            </div>

            {/* Dragon 9 Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-400">Dragon 9 (26-Segment)</span>
                <span className="text-emerald-400">{dragonClarity.toFixed(1)}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${dragonClarity}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Insight Callout */}
          <div className="mt-8 p-4 bg-cyan-950/20 border border-cyan-900/30 rounded-xl flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-sm text-cyan-100/70 leading-relaxed">
              At current stress levels, the Dragon 9 architecture prevents a <strong className="text-cyan-300 font-semibold">{Math.max(0, (dragonDetection - legacyDetection)).toFixed(1)}% drop</strong> in telemetry capture compared to legacy systems, ensuring high-definition oversight without hardware changes.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

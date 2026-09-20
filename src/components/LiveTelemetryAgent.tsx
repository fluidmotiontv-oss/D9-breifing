import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Activity, AlertTriangle, Play, Database, Network } from 'lucide-react';
import { Dragon9AgentEngine } from '../lib/dragon9Engine';

const engine = new Dragon9AgentEngine();

export default function LiveTelemetryAgent() {
  const [logs, setLogs] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const ingestLiveEvent = () => {
    setIsProcessing(true);
    
    // Simulate slight network delay for the agent UI effect
    setTimeout(() => {
      // Generate a simulated timestamp (using current time + some random offset to show variability)
      const now = new Date();
      // Add random hours to showcase different segments
      now.setHours(Math.floor(Math.random() * 24));
      now.setMinutes(Math.floor(Math.random() * 60));
      
      const analysis = engine.analyzeGridState(now);
      
      setLogs(prev => [analysis, ...prev].slice(0, 3)); // Keep last 3 events
      setIsProcessing(false);
    }, 600);
  };

  // Auto-ingest first event on mount
  useEffect(() => {
    ingestLiveEvent();
  }, []);

  return (
    <section className="mb-24">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-cyan-500" />
          <h2 className="text-xl font-medium text-zinc-200 uppercase tracking-wide text-sm">
            Dragon 9 Agent: Live Telemetry Co-Pilot
          </h2>
        </div>
        <button 
          onClick={ingestLiveEvent}
          disabled={isProcessing}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-950/40 hover:bg-cyan-900/40 text-cyan-400 border border-cyan-900/50 rounded-lg text-xs font-mono uppercase tracking-widest transition-colors disabled:opacity-50"
        >
          {isProcessing ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
          Ingest SCADA Event
        </button>
      </motion.div>

      <div className="relative bg-[#0a0a0a] border border-zinc-800 rounded-2xl overflow-hidden font-mono shadow-2xl">
        {/* Breathing ambient overlay */}
        <motion.div 
          className="absolute inset-0 bg-cyan-950/10 pointer-events-none"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Terminal Header */}
        <div className="relative flex items-center gap-2 px-4 py-3 bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-900 z-10">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
            <div className="w-3 h-3 rounded-full bg-zinc-800" />
          </div>
          <span className="text-[10px] text-zinc-600 uppercase tracking-widest ml-2">sys.d9.agent_overlay // shadow_mode: active</span>
        </div>

        {/* Terminal Body */}
        <div className="relative p-6 space-y-6 min-h-[400px] z-10">
          <AnimatePresence mode="popLayout">
            {logs.map((log, index) => (
              <motion.div 
                key={log.telemetryPhase.originalTimestamp + index}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`p-5 rounded-xl border border-zinc-800/80 ${log.ui.bgPulse} transition-colors`}
              >
                {/* Phase 1: Telemetry Alignment */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 uppercase tracking-widest border-b border-zinc-800/50 pb-2">
                      <Database className="w-3 h-3" />
                      Telemetry Phase
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-[10px] text-zinc-600 uppercase">Original Timestamp</div>
                        <div className="text-sm text-zinc-300">{log.telemetryPhase.originalTimestamp}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-zinc-600 uppercase">Lattice Status</div>
                        <div className="text-sm text-emerald-400/80">{log.telemetryPhase.status}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-zinc-600 uppercase">D9 Segment Map</div>
                        <div className="text-sm text-cyan-400">{log.telemetryPhase.d9Segment}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-zinc-600 uppercase">Fluid Degree Offset</div>
                        <div className={`text-sm font-bold ${log.ui.statusColor}`}>{log.telemetryPhase.fluidDegreeOffset}</div>
                      </div>
                    </div>
                  </div>

                  {/* Divider on desktop */}
                  <div className="hidden md:block w-px bg-zinc-800/80 self-stretch" />

                  {/* Phase 2 & 3: Analysis & Action */}
                  <div className="flex-1 space-y-4">
                     <div className="flex items-center gap-2 text-xs text-zinc-500 uppercase tracking-widest border-b border-zinc-800/50 pb-2">
                      <AlertTriangle className="w-3 h-3" />
                      Diagnostic Output
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <div className="text-[10px] text-zinc-600 uppercase mb-1">Detected Anomalies</div>
                        <div className={`text-sm leading-relaxed ${log.ui.statusColor}`}>
                          {log.detectedAnomalies}
                        </div>
                      </div>
                      
                      <div className="pt-2">
                        <div className="text-[10px] text-zinc-600 uppercase mb-1 flex items-center gap-2">
                          <Network className="w-3 h-3" />
                          Recommended Field Action
                        </div>
                        <div className="text-sm text-zinc-300 leading-relaxed border-l-2 border-zinc-700 pl-3 py-1">
                          {log.recommendedFieldAction}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {logs.length === 0 && !isProcessing && (
            <div className="flex flex-col items-center justify-center h-full text-zinc-600 text-sm mt-20">
              <Activity className="w-8 h-8 mb-4 opacity-50" />
              Awaiting SCADA ingestion...
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

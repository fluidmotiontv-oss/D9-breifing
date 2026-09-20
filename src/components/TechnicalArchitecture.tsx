import { motion, AnimatePresence } from 'motion/react';
import { Database, Network, RotateCw, Server, ChevronDown } from 'lucide-react';
import React, { useState } from 'react';

const ARCHITECTURE_DATA = [
  {
    pillar: '27° Dynamic Geometry',
    mechanism: 'Divides rotational cycles into granular, balanced 1:2 ratio segments (54-minute focus blocks / 27° increments).',
    value: 'Provides high-definition phase tracking for sub-hourly load spikes and rapid renewable generation fluctuations.',
    details: 'Integration Logic: Converts standard ISO-8601 timestamps into a 26-segment lattice using modulo-based arithmetic. SCADA event logs are mathematically bound to the 27° fluid constant, ensuring a synchronized evaluation boundary without altering native hardware clock speeds.',
    icon: <RotateCw className="w-5 h-5" />,
    color: 'text-cyan-400',
    bg: 'bg-cyan-950/30 border-cyan-900/50'
  },
  {
    pillar: 'High-Density Sampling',
    mechanism: 'Captures 2 additional temporal evaluation checkpoints per 24-hour cycle ("2-frame-per-day advantage").',
    value: 'Improves pattern recognition in telemetry logs, identifying micro-oscillations before they cause network strain.',
    details: 'Integration Logic: Operates as a parallel shadow overlay. Data is ingested from existing API or MQTT time-series feeds. The engine aligns these feeds into the higher-frequency 26-segment index, enabling predictive thresholding before legacy 24-hour cycles can detect anomalies.',
    icon: <Database className="w-5 h-5" />,
    color: 'text-emerald-400',
    bg: 'bg-emerald-950/30 border-emerald-900/50'
  },
  {
    pillar: 'Dynamic Apex Reset',
    mechanism: 'Centers an 18-minute zero-point recalibration wedge along the system axis.',
    value: 'Allows automated system clock drift corrections and seamless data synchronization across decentralized nodes.',
    details: 'Integration Logic: Injects a deterministic deadband (the "Apex") at the end of the operational cycle. During this 18-minute window, the microservice auto-syncs its local state with the central Counties Energy data lake, flushing stale memory arrays without dropping incoming grid telemetry.',
    icon: <Network className="w-5 h-5" />,
    color: 'text-orange-400',
    bg: 'bg-orange-950/30 border-orange-900/50'
  }
];

export default function TechnicalArchitecture() {
  const [expanded, setExpanded] = useState<Set<number>>(new Set());

  const toggleRow = (idx: number) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };
  return (
    <section className="mb-24">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-8"
      >
        <Server className="w-5 h-5 text-zinc-500" />
        <h2 className="text-xl font-medium text-zinc-200 uppercase tracking-wide text-sm">
          Core Technical Architecture & Capabilities
        </h2>
      </motion.div>

      <div className="hidden md:block overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/30">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800/60 bg-zinc-950/50">
              <th className="px-6 py-4 text-xs font-mono text-zinc-500 uppercase tracking-widest w-1/4">Architecture Pillar</th>
              <th className="px-6 py-4 text-xs font-mono text-zinc-500 uppercase tracking-widest w-1/3 border-l border-zinc-800/60">Technical Mechanism</th>
              <th className="px-6 py-4 text-xs font-mono text-zinc-500 uppercase tracking-widest border-l border-zinc-800/60">Operational Value to Counties Energy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {ARCHITECTURE_DATA.map((item, idx) => {
              const isExpanded = expanded.has(idx);
              return (
                <React.Fragment key={item.pillar}>
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    onClick={() => toggleRow(idx)}
                    className="group hover:bg-zinc-800/30 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-6 align-top">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border ${item.bg} ${item.color}`}>
                          {item.icon}
                        </div>
                        <span className="font-medium text-zinc-200">{item.pillar}</span>
                        <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-cyan-400' : ''}`} />
                      </div>
                    </td>
                    <td className="px-6 py-6 align-top border-l border-zinc-800/60">
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.mechanism}</p>
                    </td>
                    <td className="px-6 py-6 align-top border-l border-zinc-800/60">
                      <p className="text-sm text-cyan-100/70 leading-relaxed">{item.value}</p>
                    </td>
                  </motion.tr>
                  <AnimatePresence>
                    {isExpanded && (
                      <tr className="bg-zinc-950/40">
                        <td colSpan={3} className="px-0 py-0">
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-6 border-l-2 border-cyan-500/50 ml-6 mr-6 my-4 bg-zinc-900/40 rounded-r-xl">
                              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <Database className="w-3 h-3" />
                                Integration Logic
                              </h4>
                              <p className="text-sm text-zinc-300 leading-relaxed">{item.details}</p>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile view (cards) */}
      <div className="grid grid-cols-1 gap-6 md:hidden">
        {ARCHITECTURE_DATA.map((item, idx) => {
          const isExpanded = expanded.has(idx);
          return (
            <motion.div
              key={item.pillar}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onClick={() => toggleRow(idx)}
              className="flex flex-col bg-zinc-900/30 hover:bg-zinc-800/30 border border-zinc-800/60 rounded-2xl p-6 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${item.bg} ${item.color}`}>
                    {item.icon}
                  </div>
                  <h3 className="font-medium text-zinc-200">{item.pillar}</h3>
                </div>
                <ChevronDown className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-cyan-400' : ''}`} />
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">Technical Mechanism</div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.mechanism}</p>
                </div>
                <div className="pt-4 border-t border-zinc-800/60">
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-1">Operational Value</div>
                  <p className="text-sm text-cyan-100/70 leading-relaxed">{item.value}</p>
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-zinc-800/60">
                      <div className="p-4 border-l-2 border-cyan-500/50 bg-zinc-950/40 rounded-r-xl">
                        <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <Database className="w-3 h-3" />
                          Integration Logic
                        </h4>
                        <p className="text-sm text-zinc-300 leading-relaxed">{item.details}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

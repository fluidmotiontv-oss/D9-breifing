import { motion, AnimatePresence } from 'motion/react';
import { Activity, Radar, Zap, Wifi, RefreshCw, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

type SyncStatus = 'OPTIMAL' | 'SYNCING' | 'DEGRADED';

export default function ExecutiveSummaryPanel() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('OPTIMAL');

  // Simulate API data connectivity health
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      // 70% Optimal, 20% Syncing, 10% Degraded (simulated phase drift)
      if (rand > 0.9) {
        setSyncStatus('DEGRADED');
      } else if (rand > 0.7) {
        setSyncStatus('SYNCING');
      } else {
        setSyncStatus('OPTIMAL');
      }
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const statusConfig = {
    OPTIMAL: {
      text: 'API Connected: Optimal',
      color: 'text-emerald-400',
      bg: 'bg-emerald-400',
      border: 'border-emerald-500/20',
      glow: 'shadow-emerald-400/50',
      icon: <Wifi className="w-4 h-4" />
    },
    SYNCING: {
      text: 'Data Lake Syncing...',
      color: 'text-cyan-400',
      bg: 'bg-cyan-400',
      border: 'border-cyan-500/20',
      glow: 'shadow-cyan-400/50',
      icon: <RefreshCw className="w-4 h-4 animate-spin" />
    },
    DEGRADED: {
      text: 'Phase Drift Detected',
      color: 'text-amber-400',
      bg: 'bg-amber-400',
      border: 'border-amber-500/20',
      glow: 'shadow-amber-400/50',
      icon: <AlertCircle className="w-4 h-4" />
    }
  };

  const currentStatus = statusConfig[syncStatus];

  const metrics = [
    {
      title: "Telemetry Resolution",
      value: "26 Segments",
      subtext: "55.3m Rotational Blocks",
      icon: <Radar className="w-5 h-5" />,
      color: "text-cyan-400",
      bg: "bg-cyan-950/30 border-cyan-900/50",
    },
    {
      title: "Grid Stability Projection",
      value: "99.9%",
      subtext: "Shadow Overlay Resilience",
      icon: <Activity className="w-5 h-5" />,
      color: "text-emerald-400",
      bg: "bg-emerald-950/30 border-emerald-900/50",
    },
    {
      title: "Phase Imbalance Delta",
      value: "< 0.2%",
      subtext: "Dynamic Apex Corrected",
      icon: <Zap className="w-5 h-5" />,
      color: "text-orange-400",
      bg: "bg-orange-950/30 border-orange-900/50",
    }
  ];

  return (
    <section className="mb-16">
      {/* System Status Banner */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-3 px-4 shadow-lg backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 mb-2 sm:mb-0">
          <div className="relative flex h-2.5 w-2.5 items-center justify-center">
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={syncStatus}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                className={`absolute inline-flex h-full w-full rounded-full ${currentStatus.bg} opacity-75 animate-ping`} 
              />
            </AnimatePresence>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${currentStatus.bg} shadow-[0_0_8px] ${currentStatus.glow}`} />
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Synchronization Health</span>
        </div>
        
        <div className="flex items-center gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={syncStatus}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={`flex items-center gap-2 px-3 py-1 rounded-md border bg-zinc-950/50 ${currentStatus.border} ${currentStatus.color}`}
            >
              {currentStatus.icon}
              <span className="text-xs font-medium tracking-wide">{currentStatus.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, idx) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group flex flex-col bg-zinc-900/40 hover:bg-zinc-900/60 border border-zinc-800/60 hover:border-zinc-700/80 rounded-2xl p-6 relative overflow-hidden cursor-pointer transition-colors duration-300"
          >
            {/* Ambient Background Glow */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 blur-[40px] rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300 ${metric.bg.split(' ')[0]}`} />
            
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg border ${metric.bg} ${metric.color}`}>
                {metric.icon}
              </div>
              <h3 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">{metric.title}</h3>
            </div>
            
            <div className="space-y-1">
              <div className="text-3xl font-light text-zinc-100 tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-zinc-500">
                {metric.subtext}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

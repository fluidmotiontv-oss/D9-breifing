import { motion } from 'motion/react';
import { Activity, Cpu, MapPin, Play, Radio, Shield, Zap, ChevronRight, BarChart3, Clock } from 'lucide-react';
import { useState } from 'react';
import CycleVisualizer from './components/CycleVisualizer';
import EfficiencyCalculator from './components/EfficiencyCalculator';
import TechnicalArchitecture from './components/TechnicalArchitecture';
import ContactModal from './components/ContactModal';
import LiveTelemetryAgent from './components/LiveTelemetryAgent';
import ExecutiveSummaryPanel from './components/ExecutiveSummaryPanel';

import hypeGuyImg from './assets/images/hype_guy_avatar_1787597372082.jpg';
import iceQueenImg from './assets/images/ice_queen_avatar_1787597387676.jpg';

const PILLARS = [
  {
    title: 'Practical Utility',
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    description: 'Sub-hourly tracking of load spikes and renewable generation.',
    details: 'Moving beyond legacy 24-hour cycles to high-density temporal sampling. Captures transient grid events that "Factory Time" misses.',
  },
  {
    title: 'Low Friction',
    icon: <Shield className="w-6 h-6 text-cyan-400" />,
    description: 'Parallel shadow overlay with zero disruption to live operations.',
    details: 'Non-invasive deployment. Reads telemetry data without touching live SCADA controls, ensuring absolute operational safety.',
  },
  {
    title: 'Local Collaboration',
    icon: <MapPin className="w-6 h-6 text-cyan-400" />,
    description: 'Grounded right here in Franklin and Pukekohe.',
    details: 'Designed for the specific topological and load characteristics of the Counties Energy network. Partnering locally for rapid iteration.',
  },
];

const SCRIPT_SEGMENTS = [
  {
    id: 1,
    time: '00:00 - 00:45',
    speaker: 'Hype Guy',
    icon: <img src={hypeGuyImg} alt="Hype Guy" className="w-5 h-5 rounded-full object-cover border border-orange-500/50" />,
    role: 'Intro',
    content: "Welcome back. Today, we’re taking a close look at a game-changing pilot project proposed right here in our backyard—for Counties Energy in Pukekohe. Now, most grid operations still rely on standard legacy time—what some call 'Factory Time'—operating on 24-hour cycles. But modern distribution networks are facing rapid shifts from sub-hourly load spikes, EV charging, and local solar generation. That’s where the Dragon 9 Dynamic Synchronization Framework comes in. It’s designed to upgrade how we capture, align, and act on grid telemetry in real time.",
    avatar: 'bg-orange-950/50 text-orange-400 border-orange-800',
  },
  {
    id: 2,
    time: '00:45 - 01:30',
    speaker: 'Ice Queen',
    icon: <img src={iceQueenImg} alt="Ice Queen" className="w-5 h-5 rounded-full object-cover border border-cyan-500/50" />,
    role: 'Technical',
    content: "Exactly. The breakthrough here is all in the geometry and sampling density. Instead of dividing the day into standard, low-resolution 24-hour blocks, the Dragon 9 model uses a 27° fluid constant, dividing the day into 26 high-density operational segments. For engineers reviewing SCADA event logs, that gives you a tangible 'two-frame-per-day advantage'. That extra sampling frequency allows the system to identify micro-oscillations, phase imbalances, and stress signatures before they ever cause network strain or power quality issues.",
    avatar: 'bg-cyan-950/50 text-cyan-400 border-cyan-800',
  },
  {
    id: 3,
    time: '01:30 - 02:15',
    speaker: 'Hype Guy',
    icon: <img src={hypeGuyImg} alt="Hype Guy" className="w-5 h-5 rounded-full object-cover border border-orange-500/50" />,
    role: 'Operations',
    content: "And for the operations and engineering teams, the biggest selling point here is simplicity and safety. This isn’t a overhaul where you have to tear out existing infrastructure. Dragon 9 runs as a parallel shadow overlay. It ingests standard API or MQTT time-series data without touching live SCADA control logic or smart meter configurations. It’s zero hardware overhead and zero risk to live operations—you get high-definition log clarity running quietly alongside your current management tools.",
    avatar: 'bg-orange-950/50 text-orange-400 border-orange-800',
  },
  {
    id: 4,
    time: '02:15 - 03:00',
    speaker: 'Ice Queen',
    icon: <img src={iceQueenImg} alt="Ice Queen" className="w-5 h-5 rounded-full object-cover border border-cyan-500/50" />,
    role: 'Closing',
    content: "And best of all, it’s local. Grounded right here in Franklin, this is about keeping cutting-edge grid innovation right in Pukekohe. The proposed next step couldn’t be lower friction: a brief 10-minute coffee review to walk through the visualizers, followed by a non-invasive 7-day trial using anonymized feeder data to prove out the high-resolution overlay. It’s a pragmatic, outcome-oriented way to future-proof our local grid.",
    avatar: 'bg-cyan-950/50 text-cyan-400 border-cyan-800',
  },
];

export default function App() {
  const [activeSegment, setActiveSegment] = useState<number | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
      
      {/* Background ambient glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-emerald-900/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 lg:py-20">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 border-b border-zinc-800 pb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-4">
            <div className="flex items-center gap-3 text-cyan-500 font-mono text-sm tracking-widest uppercase">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>Executive Briefing</span>
            </div>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="px-5 py-2 text-sm font-medium text-zinc-300 hover:text-cyan-50 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-cyan-900/50 rounded-lg transition-all shadow-lg"
            >
              Contact Sales
            </button>
          </div>
          <h1 className="text-4xl md:text-5xl font-light text-zinc-100 tracking-tight leading-tight mb-6">
            Dragon 9 Dynamic<br />
            <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400">
              Synchronization Framework
            </span>
          </h1>
          
          <div className="space-y-6 max-w-4xl">
            <p className="text-lg text-zinc-300 leading-relaxed">
              Modern electrical distribution networks require increasingly granular precision for load balancing, dynamic demand response, and fault-sequence reconstruction. Standard legacy time protocols ("Factory Time") often operate on low-resolution scheduling intervals that create observational blind spots across sub-station telemetry and peak-load shifts.
            </p>
            <div className="p-6 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl">
              <p className="text-base text-zinc-400 leading-relaxed">
                The Dragon 9 Dynamic Synchronization Framework introduces a high-density temporal and geometric alignment model. By structuring time into variable rotational geometry (incorporating the 27° Fluid Constant and dynamic apex offsets), the system provides a high-frequency observational state (marking 26 distinct operational segments per day vs. standard 24-hour cycles). This framework offers Counties Energy an enhanced data-capture resolution to improve real-time telemetry tracking and distribution scheduling without disrupting existing SCADA or smart meter infrastructure.
              </p>
            </div>
          </div>
        </motion.header>

        {/* Executive Summary Panel */}
        <ExecutiveSummaryPanel />

        {/* Technical Architecture Data Table */}
        <TechnicalArchitecture />

        {/* Dragon 9 Agent UI */}
        <LiveTelemetryAgent />

        {/* The 3 Pillars */}
        <section className="mb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 mb-8"
          >
            <Cpu className="w-5 h-5 text-zinc-500" />
            <h2 className="text-xl font-medium text-zinc-200 uppercase tracking-wide text-sm">Core Directives</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="group relative bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 hover:border-cyan-900/50 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center mb-6 shadow-inner">
                  {pillar.icon}
                </div>
                <h3 className="text-lg font-semibold text-zinc-100 mb-3">{pillar.title}</h3>
                <p className="text-cyan-200/80 text-sm font-medium mb-3 leading-snug">
                  {pillar.description}
                </p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {pillar.details}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <CycleVisualizer />
        
        <EfficiencyCalculator />

        {/* Audio Script Overview */}
        <section>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800/50"
          >
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-zinc-500" />
              <h2 className="text-xl font-medium text-zinc-200 uppercase tracking-wide text-sm">2-Host Audio Overview Script</h2>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-cyan-500" /> 26 Segments/Day</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-emerald-500" /> 10-Min Review Ready</span>
            </div>
          </motion.div>

          <div className="space-y-6">
            {SCRIPT_SEGMENTS.map((segment, idx) => (
              <motion.div
                key={segment.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + idx * 0.15 }}
                onMouseEnter={() => setActiveSegment(segment.id)}
                onMouseLeave={() => setActiveSegment(null)}
                className={`relative flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border transition-all duration-300 ${
                  activeSegment === segment.id 
                    ? 'bg-zinc-900 border-zinc-700 shadow-lg shadow-black/20' 
                    : 'bg-zinc-900/30 border-zinc-800/50'
                }`}
              >
                {/* Timecode & Speaker Badge */}
                <div className="sm:w-48 shrink-0 flex flex-row sm:flex-col justify-between sm:justify-start items-center sm:items-start gap-3">
                  <div className="font-mono text-xs text-zinc-500 bg-zinc-950 px-2 py-1 rounded border border-zinc-800">
                    {segment.time}
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider ${segment.avatar}`}>
                    {segment.icon}
                    {segment.speaker}
                  </div>
                  <div className="hidden sm:block text-xs font-medium text-zinc-600 mt-1 uppercase tracking-widest pl-1">
                    {segment.role}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <ChevronRight className={`w-4 h-4 transition-colors ${activeSegment === segment.id ? 'text-cyan-500' : 'text-zinc-700'}`} />
                    </div>
                    <p className={`text-base leading-relaxed transition-colors duration-300 ${activeSegment === segment.id ? 'text-zinc-200' : 'text-zinc-400'}`}>
                      "{segment.content}"
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Action Call */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-emerald-950/20 border border-cyan-900/30 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div>
              <h4 className="text-cyan-50 font-medium text-lg mb-2">Ready for the Next Step?</h4>
              <p className="text-cyan-200/70 text-sm">Schedule the 10-minute coffee review and initiate the 7-day data ingestion test.</p>
            </div>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="whitespace-nowrap flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-cyan-50 px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-cyan-950"
            >
              <Play className="w-4 h-4 fill-current" />
              Initiate Trial Protocol
            </button>
          </motion.div>

        </section>
      </div>
    </div>
  );
}

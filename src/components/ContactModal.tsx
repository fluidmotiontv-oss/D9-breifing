import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Coffee, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState, FormEvent } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: '-50%', x: '-50%' }}
            animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
            exit={{ opacity: 0, scale: 0.95, y: '-50%', x: '-50%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 w-[90%] max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl shadow-cyan-950/20 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-6 border-b border-zinc-800/60 bg-zinc-900/30">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs uppercase tracking-widest mb-2">
                <Coffee className="w-4 h-4" />
                <span>Pukekohe Pilot Review</span>
              </div>
              <h2 className="text-2xl font-light text-zinc-100">Schedule Briefing</h2>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-10 text-center"
                >
                  <div className="w-16 h-16 bg-emerald-950/50 border border-emerald-800 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-medium text-zinc-100 mb-2">Briefing Scheduled</h3>
                  <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
                    We've received your request. Our team will coordinate the 10-minute Pukekohe coffee review with you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-sm text-zinc-400 mb-6">
                    Exclusive access for the Counties Energy engineering and operations teams. Let's walk through the 26-segment trial data over coffee.
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Full Name</label>
                      <input 
                        required
                        type="text" 
                        id="name"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-zinc-600"
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Work Email</label>
                      <input 
                        required
                        type="email" 
                        id="email"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-zinc-600"
                        placeholder="jane.doe@countiesenergy.co.nz"
                      />
                    </div>

                    <div>
                      <label htmlFor="department" className="block text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Department</label>
                      <select 
                        id="department"
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-zinc-200 text-sm focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all appearance-none"
                      >
                        <option value="engineering">Network Engineering</option>
                        <option value="operations">Grid Operations</option>
                        <option value="management">Executive Management</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4 bg-zinc-900/50 p-3 rounded-lg border border-zinc-800/50">
                        <MapPin className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>Meetings will be held locally in Franklin / Pukekohe.</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-zinc-800/60 mt-6">
                    <button 
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex items-center gap-2 px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-cyan-50 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-cyan-900/20"
                    >
                      Confirm Review Time
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

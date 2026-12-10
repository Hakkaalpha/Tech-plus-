import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Radio, GitFork, Smartphone, WifiOff } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';

interface SwarmWalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToSimulator: () => void;
}

const STEPS = [
  {
    step: '01',
    title: 'Centralized Grid & Cellular Collapse',
    icon: WifiOff,
    color: '#FF5A5F',
    description:
      'Severe storms submerge substations and knock out cellular backhaul towers. Conventional cloud-dependent flood gauges go silent right as river crests accelerate.',
    highlight: 'Single point of failure eliminated',
  },
  {
    step: '02',
    title: 'Ant-Colony Pheromone Route Discovery',
    icon: GitFork,
    color: '#4B4EFC',
    description:
      'Every autonomous TECH PLUS buoy broadcasts lightweight sub-GHz health pings. Healthy, high-elevation ridge nodes accumulate stronger virtual pheromone scores.',
    highlight: '< 1.2s autonomous neighbor re-ranking',
  },
  {
    step: '03',
    title: 'Slime-Mold Multi-Path Redundancy',
    icon: Radio,
    color: '#3D6B99',
    description:
      'Like Physarum slime mold optimizing nutrient veins, telemetry packets automatically split across multiple dry ridge and bridge relays whenever primary river nodes flood.',
    highlight: 'Zero manual reconfiguration required',
  },
  {
    step: '04',
    title: 'Pre-Flood Mobile & Offline Rescue Dispatch',
    icon: Smartphone,
    color: '#10B981',
    description:
      'Surviving gateways push geo-targeted SMS & Push warnings 30–90 minutes ahead of cresting, while local beacons broadcast direct BLE/Wi-Fi evacuation pins offline.',
    highlight: '99.98% delivery during grid blackout',
  },
];

export const SwarmWalkthroughModal: React.FC<SwarmWalkthroughModalProps> = ({
  open,
  onClose,
  onJumpToSimulator,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const { region } = useGlobal();

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="walkthrough-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#23262F]/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#23262F]/10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF5A5F]">
                  AEGIS MESH PROTOCOL WALKTHROUGH
                </span>
                <h3
                  id="walkthrough-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#23262F] mt-1"
                >
                  How Bio-Inspired Swarm Routing Works
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F4F4F2] text-[#23262F] hover:bg-[#23262F] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step Selector Pills */}
            <div className="grid grid-cols-4 gap-2 mt-6">
              {STEPS.map((s, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#2B3270] text-white border-[#2B3270]'
                        : 'bg-[#F4F4F2] text-[#23262F]/75 border-transparent hover:border-[#23262F]/15'
                    }`}
                  >
                    <div className="text-[10px] font-mono font-bold opacity-80">
                      STEP {s.step}
                    </div>
                    <div className="text-xs font-bold truncate mt-0.5">
                      {s.title.split(' ')[0]} {s.title.split(' ')[1]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Stage */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-5 rounded-2xl bg-[#F4F4F2] p-6 border border-[#23262F]/8"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-sm"
                  style={{ backgroundColor: STEPS[activeStep].color }}
                >
                  {React.createElement(STEPS[activeStep].icon, {
                    className: 'w-6 h-6',
                  })}
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#3D6B99]">
                    Phase {STEPS[activeStep].step} of 04
                  </div>
                  <h4 className="font-display text-xl font-extrabold text-[#23262F] mt-0.5">
                    {STEPS[activeStep].title}
                  </h4>
                  <p className="mt-2.5 text-sm sm:text-base text-[#23262F]/80 leading-relaxed">
                    {STEPS[activeStep].description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#23262F] shadow-sm">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: STEPS[activeStep].color }}
                      />
                      {STEPS[activeStep].highlight}
                    </div>
                    <div className="inline-flex items-center rounded-full bg-[#2B3270] px-3 py-1.5 text-[11px] font-mono font-bold text-[#F9D8A7]">
                      {region.loraBand}
                    </div>
                  </div>
                </div>
              </div>

              {/* Global ACO Pheromone Equation & Edge Stack */}
              <div className="mt-4 pt-4 border-t border-[#23262F]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-[#2B3270]">
                  ACO Update: τ_ij(t+1) = (1 − ρ)τ_ij(t) + Δτ_ij
                </span>
                <span className="text-[#23262F]/65 font-semibold">
                  ESP32 · JSN-SR04T · IP67 Solar · 110 dB Sirens
                </span>
              </div>
            </motion.div>

            {/* Footer Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 3) % STEPS.length)}
                  className="rounded-full px-4 py-2 text-xs font-bold text-[#23262F] bg-[#F4F4F2] hover:bg-[#E5E5E1] transition-colors cursor-pointer"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % STEPS.length)}
                  className="rounded-full px-4 py-2 text-xs font-bold text-[#23262F] bg-[#F4F4F2] hover:bg-[#E5E5E1] transition-colors cursor-pointer"
                >
                  Next Phase
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToSimulator();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#4B4EFC] px-6 py-2.5 text-xs font-bold text-white shadow-pill hover:bg-[#3A3DE8] transition-colors cursor-pointer"
              >
                Test Live Mesh Simulator
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

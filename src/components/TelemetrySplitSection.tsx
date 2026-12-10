import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';

interface TelemetrySplitSectionProps {
  onOpenWalkthrough: () => void;
  onExploreArchitecture: () => void;
}

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 1350;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const TelemetrySplitSection: React.FC<TelemetrySplitSectionProps> = ({
  onOpenWalkthrough,
  onExploreArchitecture,
}) => {
  const [viewMode, setViewMode] = useState<'problem' | 'solution'>('solution');
  const { t } = useGlobal();
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3D6B99]">
            {t.kpiSub}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-2">
            {t.kpiHeading}
          </h2>
        </motion.div>

        {/* 3 Animated KPI Counters */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="rounded-2xl bg-white p-8 shadow-card hover:shadow-card-hover border border-[#23262F]/5 text-center transition-shadow"
          >
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#4B4EFC]">
              <AnimatedCounter target={99.98} decimals={2} suffix="%" />
            </div>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#23262F]/75">
              {t.kpi1Label}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="rounded-2xl bg-white p-8 shadow-card hover:shadow-card-hover border border-[#23262F]/5 text-center transition-shadow"
          >
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#4B4EFC]">
              <AnimatedCounter target={4.2} decimals={1} prefix="< " suffix="s" />
            </div>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#23262F]/75">
              {t.kpi2Label}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.015 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className="rounded-2xl bg-white p-8 shadow-card hover:shadow-card-hover border border-[#23262F]/5 text-center transition-shadow"
          >
            <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#4B4EFC]">
              <AnimatedCounter target={100} decimals={0} suffix="%" />
            </div>
            <p className="mt-3 text-sm sm:text-base font-medium text-[#23262F]/75">
              {t.kpi3Label}
            </p>
          </motion.div>
        </div>

        {/* 2-Column Asymmetric Problem/Solution Split */}
        <div className="mt-16 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <button
              type="button"
              onClick={onOpenWalkthrough}
              className="group inline-flex items-center gap-4 text-left cursor-pointer focus:outline-none"
            >
              <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#FF5A5F] text-white shadow-lg shadow-[#FF5A5F]/30 group-hover:scale-105 transition-transform">
                <span className="absolute inset-0 rounded-full bg-[#FF5A5F] animate-ping opacity-25" />
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </span>
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#23262F] group-hover:text-[#FF5A5F] transition-colors">
                {t.watchRouting}
              </span>
            </button>

            {/* Interactive Problem vs Solution Switcher */}
            <div className="mt-7 inline-flex rounded-full bg-white p-1 border border-[#23262F]/10 shadow-sm">
              {[
                { id: 'problem' as const, label: 'Problem Statement' },
                { id: 'solution' as const, label: 'TECH PLUS Solution' },
              ].map((tab) => {
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setViewMode(tab.id)}
                    className={`relative rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#23262F]/70 hover:text-[#23262F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="problemSolutionToggle"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className={`absolute inset-0 rounded-full ${
                          tab.id === 'problem' ? 'bg-[#FF5A5F]' : 'bg-[#4B4EFC]'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {viewMode === 'problem' ? (
                <motion.div
                  key="problem-copy"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                    <ShieldAlert className="w-4 h-4" />
                    CATASTROPHIC ALERTING GAP
                  </div>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#23262F]">
                    Why Fixed Infrastructure Fails
                  </h3>
                  <p className="mt-4 text-base text-[#23262F]/80 leading-relaxed">
                    Traditional fixed flood warning systems are entirely
                    dependent on vulnerable centralized infrastructure, creating
                    catastrophic gaps in alerting when communication networks
                    fail during a disaster.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="solution-copy"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#10B981]">
                    <CheckCircle2 className="w-4 h-4" />
                    CONTINUOUS LOCALIZED SIGNALING
                  </div>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#23262F]">
                    Self-Healing Bio-Inspired Mesh
                  </h3>
                  <p className="mt-4 text-base text-[#23262F]/80 leading-relaxed">
                    A decentralized swarm of bio-inspired AI sensor nodes forms
                    a self-healing mesh network—autonomously gathering
                    environmental data and dynamically rerouting alert signals
                    to guarantee continuous, localized rescue signaling even
                    during total infrastructure collapse.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Concise Side-by-Side Comparison Pills */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setViewMode('problem')}
                className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                  viewMode === 'problem'
                    ? 'bg-[#FF5A5F]/8 border-[#FF5A5F]/40'
                    : 'bg-white border-[#23262F]/8 hover:border-[#FF5A5F]/30'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                  FIXED LEGACY GRID
                </div>
                <div className="font-mono text-sm font-extrabold text-[#23262F] mt-1">
                  0% Delivery on Outage
                </div>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('solution')}
                className={`rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                  viewMode === 'solution'
                    ? 'bg-[#4B4EFC]/8 border-[#4B4EFC]/40'
                    : 'bg-white border-[#23262F]/8 hover:border-[#4B4EFC]/30'
                }`}
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#4B4EFC]">
                  TECH PLUS MESH
                </div>
                <div className="font-mono text-sm font-extrabold text-[#23262F] mt-1">
                  100% Self-Healed
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={onExploreArchitecture}
              className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold tracking-wide text-[#4B4EFC] hover:text-[#2B3270] transition-colors cursor-pointer group"
            >
              Explore Live Mesh Simulator
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Right Custom Top-Down River Bend Vector Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl bg-white p-4 sm:p-6 shadow-card border border-[#23262F]/6 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#3D6B99]">
                  {viewMode === 'problem'
                    ? 'CENTRALIZED FAILURE · ALERT GAP'
                    : 'DECENTRALIZED SWARM · REAL-TIME REROUTING'}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                    viewMode === 'problem'
                      ? 'bg-[#FF5A5F] text-white'
                      : 'bg-[#10B981]/12 text-[#065F46]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      viewMode === 'problem' ? 'bg-white animate-ping' : 'bg-[#10B981]'
                    }`}
                  />
                  {viewMode === 'problem'
                    ? 'Tower #03 Dead · Signals Dropped'
                    : 'Tower #03 Bypassed · 100% Delivery'}
                </span>
              </div>

              <svg
                viewBox="0 0 640 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto rounded-2xl bg-[#F4F4F2]"
                role="img"
                aria-label="Top-down illustration comparing centralized tower failure against decentralized self-healing mesh routing"
              >
                {/* Terrain Contour Grid */}
                <path
                  d="M0 90Q160 65 320 95T640 85"
                  stroke="#23262F"
                  strokeOpacity="0.06"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 295Q190 325 360 290T640 305"
                  stroke="#23262F"
                  strokeOpacity="0.06"
                  strokeWidth="1.5"
                />

                {/* Residential Block Outlines (Upper Bank & Lower Bank) */}
                <g fill="#FFFFFF" stroke="#23262F" strokeOpacity="0.1" strokeWidth="1.5">
                  <rect x="64" y="42" width="46" height="32" rx="4" />
                  <rect x="122" y="42" width="42" height="32" rx="4" />
                  <rect x="468" y="40" width="52" height="34" rx="4" />
                  <rect x="532" y="44" width="44" height="30" rx="4" />
                  <rect x="444" y="298" width="54" height="36" rx="4" />
                  <rect x="510" y="302" width="46" height="32" rx="4" />
                </g>

                {/* Flooded River Bend */}
                <path
                  d="M-20 135C95 135 160 250 285 250C405 250 430 140 535 140C590 140 625 156 660 164V238C615 228 585 212 535 212C455 212 420 322 285 322C138 322 76 206 -20 206Z"
                  fill="#6FA8DC"
                  fillOpacity="0.82"
                />
                <path
                  d="M-20 156C85 156 150 268 285 268C410 268 440 162 535 162C585 162 618 176 660 184V218C616 210 584 196 535 196C445 196 410 302 285 302C146 302 82 188 -20 188Z"
                  fill="#3D6B99"
                  fillOpacity="0.6"
                />

                {/* Severed Cellular Tower in Flooded Pocket */}
                <g transform="translate(292, 198)">
                  <circle cx="0" cy="0" r="34" fill="#FF5A5F" fillOpacity="0.14" />
                  <circle cx="0" cy="0" r="22" stroke="#FF5A5F" strokeWidth="1.5" strokeDasharray="4 4" />
                  <polygon points="-11,16 0,-14 11,16" fill="#23262F" fillOpacity="0.45" />
                  <line x1="-14" y1="-14" x2="14" y2="14" stroke="#FF5A5F" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="14" y1="-14" x2="-14" y2="14" stroke="#FF5A5F" strokeWidth="3.2" strokeLinecap="round" />
                  <rect x="-46" y="24" width="92" height="20" rx="10" fill="#FF5A5F" />
                  <text
                    x="0"
                    y="38"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                  >
                    CELL TOWER DOWN
                  </text>
                </g>

                {/* Failed Direct Links to Severed Tower */}
                <line
                  x1="95"
                  y1="170"
                  x2="270"
                  y2="195"
                  stroke="#FF5A5F"
                  strokeOpacity={viewMode === 'problem' ? 0.85 : 0.45}
                  strokeWidth={viewMode === 'problem' ? 3 : 2}
                  strokeDasharray="5 5"
                />
                <line
                  x1="316"
                  y1="195"
                  x2="545"
                  y2="182"
                  stroke="#FF5A5F"
                  strokeOpacity={viewMode === 'problem' ? 0.75 : 0.4}
                  strokeWidth={viewMode === 'problem' ? 2.5 : 2}
                  strokeDasharray="5 5"
                />

                {/* Problem Mode: Signal Packet Stalls & Alert Gap Banner */}
                {viewMode === 'problem' && (
                  <g>
                    <motion.circle
                      r="6"
                      fill="#FF5A5F"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      initial={{ cx: 95, cy: 170, opacity: 1 }}
                      animate={{ cx: [95, 255], cy: [170, 193], opacity: [1, 1, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <rect x="444" y="128" width="166" height="32" rx="10" fill="#23262F" />
                    <text
                      x="527"
                      y="148"
                      textAnchor="middle"
                      fill="#FF5A5F"
                      fontSize="10"
                      fontWeight="800"
                    >
                      NO WARNING DELIVERED
                    </text>
                  </g>
                )}

                {/* Solution Mode: Self-Healing Bypass Paths Around Ridge & South Bank */}
                {viewMode === 'solution' && (
                  <>
                    <motion.path
                      d="M95 170 L185 96 L355 86 L496 106 L565 182"
                      stroke="#4B4EFC"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="8 8"
                      animate={{ strokeDashoffset: [0, -64] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                    />

                    <motion.path
                      d="M95 170 L182 274 L388 302 L565 182"
                      stroke="#10B981"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="7 7"
                      animate={{ strokeDashoffset: [0, -56] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                    />
                  </>
                )}

                {/* Glowing Interconnected Swarm Nodes */}
                {[
                  { x: 95, y: 170, label: 'Origin #01', color: '#4B4EFC', relay: false },
                  { x: 185, y: 96, label: 'Ridge #03', color: '#4B4EFC', relay: true },
                  { x: 355, y: 86, label: 'Solar #08', color: '#4B4EFC', relay: true },
                  { x: 496, y: 106, label: 'Civic #10', color: '#4B4EFC', relay: true },
                  { x: 182, y: 274, label: 'Dyke #07', color: '#10B981', relay: true },
                  { x: 388, y: 302, label: 'Pier #09', color: '#10B981', relay: true },
                  { x: 565, y: 182, label: 'Alert Hub', color: '#2B3270', relay: false },
                ].map((node, i) => {
                  const inactive = viewMode === 'problem' && (node.relay || node.label === 'Alert Hub');
                  const nodeColor = inactive ? '#9DA1B0' : node.color;
                  return (
                    <g key={i} opacity={inactive ? 0.5 : 1}>
                      {!inactive && (
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          r="16"
                          fill={nodeColor}
                          fillOpacity="0.18"
                          initial={{ r: 13, opacity: 0.38 }}
                          animate={{ r: [13, 21, 13], opacity: [0.38, 0.1, 0.38] }}
                          transition={{ duration: 2.4, delay: i * 0.25, repeat: Infinity }}
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="8"
                        fill={nodeColor}
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                      />
                      <text
                        x={node.x}
                        y={node.y - 14}
                        textAnchor="middle"
                        fill="#23262F"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="Inter, sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

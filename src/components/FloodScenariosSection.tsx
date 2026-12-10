import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Activity,
  BatteryCharging,
  Clock,
  Radio,
  Zap,
  Flame,
  Mountain,
  Sprout,
} from 'lucide-react';
import { FLOOD_SCENARIOS, type FloodScenario } from '../data/swarmData';
import {
  formatDepthCm,
  formatDistance,
  formatSpeed,
} from '../data/globalConfig';
import { useGlobal } from '../context/GlobalContext';

const ScenarioIllustration: React.FC<{
  type: FloodScenario['illustrationType'];
}> = ({ type }) => {
  if (type === 'flash-flood') {
    return (
      <svg
        viewBox="0 0 340 190"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="340" height="190" rx="16" fill="#F4F4F2" />
        {/* Warm Sun Glow */}
        <circle cx="275" cy="52" r="32" fill="#F9D8A7" />
        {/* Steep Gorge Cliffs */}
        <path d="M0 165L78 48L142 152L0 190Z" fill="#3D6B99" />
        <path d="M340 165L258 62L204 152L340 190Z" fill="#2B3270" />
        {/* Surging Flash Flood Wave */}
        <motion.path
          d="M0 140C48 118 82 146 135 124C185 104 226 142 275 126C305 116 324 126 340 132V190H0V140Z"
          fill="#6FA8DC"
          animate={{ x: [-4, 4, -4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path
          d="M0 158C60 142 115 168 175 152C235 136 285 162 340 150V190H0V158Z"
          fill="#3D6B99"
        />
        {/* Acoustic Flow Node Suspended on Bridge Pier */}
        <rect x="156" y="42" width="28" height="72" rx="6" fill="#FFFFFF" stroke="#23262F" strokeWidth="2" />
        <circle cx="170" cy="64" r="7" fill="#4B4EFC" />
        {/* Acoustic Sonar Cones */}
        <motion.path
          d="M152 104C162 116 178 116 188 104"
          stroke="#FF5A5F"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={{ scale: [0.85, 1.25], opacity: [0.9, 0.1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.path
          d="M142 118C158 134 182 134 198 118"
          stroke="#4B4EFC"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          animate={{ scale: [0.85, 1.25], opacity: [0.8, 0.1] }}
          transition={{ duration: 1.6, delay: 0.4, repeat: Infinity }}
        />
      </svg>
    );
  }

  if (type === 'urban-drainage') {
    return (
      <svg
        viewBox="0 0 340 190"
        fill="none"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect width="340" height="190" rx="16" fill="#F4F4F2" />
        {/* City Buildings */}
        <rect x="24" y="42" width="56" height="106" rx="4" fill="#FFFFFF" stroke="#23262F" strokeOpacity="0.15" strokeWidth="1.5" />
        <rect x="36" y="58" width="12" height="14" rx="2" fill="#F9D8A7" />
        <rect x="56" y="58" width="12" height="14" rx="2" fill="#6FA8DC" />
        <rect x="36" y="82" width="12" height="14" rx="2" fill="#6FA8DC" />
        <rect x="56" y="82" width="12" height="14" rx="2" fill="#F9D8A7" />

        <rect x="248" y="28" width="66" height="120" rx="4" fill="#2B3270" />
        <rect x="262" y="46" width="14" height="14" rx="2" fill="#F9D8A7" />
        <rect x="286" y="46" width="14" height="14" rx="2" fill="#F9D8A7" />
        <rect x="262" y="72" width="14" height="14" rx="2" fill="#6FA8DC" />
        <rect x="286" y="72" width="14" height="14" rx="2" fill="#6FA8DC" />

        {/* Partially Submerged Vehicle */}
        <g transform="translate(108, 108)">
          <path d="M12 24L24 6H74L90 24H104V38H4V24H12Z" fill="#FF5A5F" />
          <rect x="28" y="10" width="20" height="11" rx="2" fill="#FFFFFF" />
          <rect x="52" y="10" width="18" height="11" rx="2" fill="#FFFFFF" />
          <circle cx="26" cy="39" r="9" fill="#23262F" />
          <circle cx="80" cy="39" r="9" fill="#23262F" />
        </g>

        {/* Street Water Surge */}
        <motion.path
          d="M0 138C45 130 95 148 145 138C195 128 245 148 295 138C315 134 328 136 340 140V190H0V138Z"
          fill="#6FA8DC"
          fillOpacity="0.88"
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Floating Urban Swarm Buoy */}
        <motion.g
          transform="translate(220, 128)"
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="0" cy="12" rx="14" ry="5" fill="#23262F" />
          <path d="M-8 10L-5 -6H5L8 10Z" fill="#FFFFFF" />
          <circle cx="0" cy="-12" r="5" fill="#4B4EFC" stroke="#FFFFFF" strokeWidth="2" />
          <motion.circle
            cx="0"
            cy="-12"
            r="14"
            stroke="#4B4EFC"
            strokeWidth="1.6"
            initial={{ r: 9, opacity: 0.85 }}
            animate={{ r: [9, 21], opacity: [0.85, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 340 190"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="340" height="190" rx="16" fill="#2B3270" />
      <circle cx="82" cy="54" r="34" fill="#F9D8A7" fillOpacity="0.22" />
      {/* Coastal Rooftop Home */}
      <rect x="64" y="96" width="96" height="58" fill="#FFFFFF" />
      <polygon points="56,96 112,58 168,96" fill="#FF5A5F" />
      <rect x="86" y="110" width="18" height="18" rx="2" fill="#F9D8A7" />
      <rect x="120" y="110" width="18" height="18" rx="2" fill="#F9D8A7" />

      {/* Rooftop Offline Rescue Beacon */}
      <g transform="translate(112, 58)">
        <line x1="0" y1="0" x2="0" y2="-24" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="0" cy="-28" r="5.5" fill="#4B4EFC" stroke="#FFFFFF" strokeWidth="2" />
        <motion.circle
          cx="0"
          cy="-28"
          r="18"
          stroke="#F9D8A7"
          strokeWidth="1.8"
          initial={{ r: 10, opacity: 0.9 }}
          animate={{ r: [10, 28], opacity: [0.9, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </g>

      {/* Rising Coastal Surge Water */}
      <motion.path
        d="M0 132C60 116 112 146 172 130C232 114 285 144 340 128V190H0V132Z"
        fill="#6FA8DC"
        fillOpacity="0.88"
        animate={{ x: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path
        d="M0 152C75 140 135 166 205 152C265 140 305 156 340 148V190H0V152Z"
        fill="#3D6B99"
      />

      {/* Rescue Watercraft */}
      <motion.g
        transform="translate(216, 118)"
        animate={{ x: [-4, 4, -4], y: [-2, 2, -2] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M0 16H74L62 28H10L0 16Z" fill="#F9D8A7" />
        <rect x="24" y="4" width="22" height="12" rx="3" fill="#FFFFFF" />
        <circle cx="35" cy="-1" r="3.5" fill="#FF5A5F" />
      </motion.g>
    </svg>
  );
};

export const FloodScenariosSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedScenario, setSelectedScenario] = useState<FloodScenario | null>(
    null
  );
  const [surgeSpikeActive, setSurgeSpikeActive] = useState(false);
  const { region, unitSystem, t } = useGlobal();

  const getLocalizedStat = (scenario: FloodScenario) => {
    if (scenario.id === 'flash-flood') return `+${formatSpeed(2.4, unitSystem)}`;
    if (scenario.id === 'urban-drainage') return formatDepthCm(38, unitSystem);
    return formatDistance(4.2, unitSystem);
  };

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(FLOOD_SCENARIOS.length - 1, index));
    setActiveIndex(clamped);
    const el = scrollContainerRef.current;
    if (el) {
      const child = el.children[clamped] as HTMLElement | undefined;
      if (child) {
        el.scrollTo({
          left: child.offsetLeft - 16,
          behavior: 'smooth',
        });
      }
    }
  };

  const handleContainerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
  };

  const handleContainerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const dx = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) > 48) {
      if (dx < 0) {
        scrollToCard((activeIndex + 1) % FLOOD_SCENARIOS.length);
      } else {
        scrollToCard(
          (activeIndex + FLOOD_SCENARIOS.length - 1) % FLOOD_SCENARIOS.length
        );
      }
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Slider Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#3D6B99]">
              GLOBAL MULTI-ENVIRONMENT HARDWARE SWARM · {region.pilotNodeCost}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-2">
              {t.scenariosHeading}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                scrollToCard((activeIndex + FLOOD_SCENARIOS.length - 1) % FLOOD_SCENARIOS.length)
              }
              aria-label="Previous flood scenario"
              className="w-11 h-11 rounded-full bg-white border border-[#23262F]/12 flex items-center justify-center text-[#23262F] hover:border-[#4B4EFC] hover:text-[#4B4EFC] shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard((activeIndex + 1) % FLOOD_SCENARIOS.length)}
              aria-label="Next flood scenario"
              className="w-11 h-11 rounded-full bg-white border border-[#23262F]/12 flex items-center justify-center text-[#23262F] hover:border-[#4B4EFC] hover:text-[#4B4EFC] shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Interactive Carousel */}
        <div
          ref={scrollContainerRef}
          onPointerDown={handleContainerPointerDown}
          onPointerUp={handleContainerPointerUp}
          className="mt-12 flex lg:grid lg:grid-cols-3 gap-7 overflow-x-auto lg:overflow-visible pb-6 pt-4 snap-x snap-mandatory scroll-smooth select-none"
        >
          {FLOOD_SCENARIOS.map((scenario, idx) => {
            const isSpotlight = idx === activeIndex;
            return (
              <motion.article
                key={scenario.id}
                onMouseEnter={() => setActiveIndex(idx)}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className={`group relative flex-none w-[86vw] sm:w-[400px] lg:w-auto snap-start rounded-2xl bg-white p-6 sm:p-7 shadow-card transition-shadow duration-300 border ${
                  isSpotlight
                    ? 'border-[#4B4EFC]/30 shadow-card-hover'
                    : 'border-[#23262F]/6 hover:shadow-card-hover'
                }`}
              >
                {/* Overflowing Vector Illustration Stage on Hover */}
                <div className="relative h-48 -mt-2 rounded-2xl overflow-visible">
                  <motion.div
                    className="w-full h-full rounded-2xl overflow-hidden shadow-sm transition-transform duration-300 group-hover:-translate-y-3 group-hover:scale-[1.03]"
                  >
                    <ScenarioIllustration type={scenario.illustrationType} />
                  </motion.div>

                  {/* Floating Telemetry Pill */}
                  <div className="absolute -bottom-3 right-3 rounded-full bg-[#2B3270] text-white px-3.5 py-1.5 shadow-md flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#F9D8A7]">
                      {getLocalizedStat(scenario)}
                    </span>
                    <span className="text-[10px] font-medium text-white/80">
                      {scenario.highlightLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-7">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#3D6B99]">
                    {scenario.badge}
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-[#23262F] mt-1.5">
                    {scenario.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#4B4EFC]">
                    {scenario.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[#23262F]/75 leading-relaxed">
                    {scenario.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSurgeSpikeActive(false);
                      setSelectedScenario(scenario);
                    }}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FF5A5F] hover:text-[#23262F] transition-colors cursor-pointer"
                  >
                    view telemetry
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Dot Indicators */}
        <div className="mt-2 flex items-center justify-center gap-2">
          {FLOOD_SCENARIOS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Focus ${s.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#4B4EFC]' : 'w-2 bg-[#23262F]/20'
              }`}
            />
          ))}
        </div>

        {/* Global Multi-Hazard Scalability Strip */}
        <div className="mt-10 rounded-3xl bg-white p-5 sm:p-6 shadow-sm border border-[#23262F]/6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#4B4EFC]">
              MULTI-HAZARD GLOBAL SCALABILITY · {region.loraBand}
            </span>
            <p className="text-sm font-bold text-[#23262F] mt-1">
              One open IP67 solar mesh platform adaptable across global disasters
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Flame, label: 'Wildfire Thermal Mesh', color: '#FF5A5F' },
              { icon: Mountain, label: 'Landslide Slope Moisture', color: '#3D6B99' },
              { icon: Radio, label: 'Post-Quake Backup Grid', color: '#4B4EFC' },
              { icon: Sprout, label: 'Off-Grid Climate Sensing', color: '#10B981' },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F2] px-3.5 py-2 text-xs font-bold text-[#23262F]"
              >
                <item.icon className="w-3.5 h-3.5" style={{ color: item.color }} />
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Telemetry Detail Drawer */}
      <AnimatePresence>
        {selectedScenario && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedScenario(null)}
              className="absolute inset-0 bg-[#23262F]/50 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 w-full max-w-lg bg-white h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-l border-[#23262F]/10"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#23262F]/8">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF5A5F]">
                    LIVE NODE TELEMETRY · {selectedScenario.telemetry.nodeModel}
                  </span>
                  <h3
                    id="drawer-title"
                    className="font-display text-2xl font-extrabold text-[#23262F] mt-1"
                  >
                    {selectedScenario.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedScenario(null)}
                  aria-label="Close telemetry drawer"
                  className="w-9 h-9 rounded-full bg-[#F4F4F2] flex items-center justify-center text-[#23262F] hover:bg-[#23262F] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 h-44 rounded-2xl overflow-hidden">
                <ScenarioIllustration type={selectedScenario.illustrationType} />
              </div>

              {/* Sparkline Surge Curve */}
              <div className="mt-6 rounded-2xl bg-[#F4F4F2] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#23262F] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-[#4B4EFC]" />
                    20-Min Telemetry Velocity Curve
                  </span>
                  <button
                    type="button"
                    onClick={() => setSurgeSpikeActive((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                      surgeSpikeActive
                        ? 'bg-[#FF5A5F] text-white'
                        : 'bg-white text-[#23262F] border border-[#23262F]/10 hover:border-[#FF5A5F]'
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    {surgeSpikeActive ? 'Peak Surge Triggered' : 'Simulate Surge Spike'}
                  </button>
                </div>
                <div className="h-20 flex items-end gap-1.5">
                  {selectedScenario.telemetry.waveform.map((val, i) => {
                    const effectiveVal = surgeSpikeActive
                      ? Math.min(100, Math.round(val * 1.18 + (i > 6 ? 12 : 4)))
                      : val;
                    return (
                      <motion.div
                        key={`${i}-${surgeSpikeActive}`}
                        initial={{ height: 0 }}
                        animate={{ height: `${effectiveVal}%` }}
                        transition={{ duration: 0.4, delay: i * 0.03 }}
                        className={`flex-1 rounded-t-md ${
                          effectiveVal > 72 ? 'bg-[#FF5A5F]' : 'bg-[#4B4EFC]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Sensor Readings Grid */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {selectedScenario.telemetry.readings.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-xl bg-[#F4F4F2] p-3.5 border border-[#23262F]/5"
                  >
                    <div className="text-[11px] font-medium text-[#23262F]/65">
                      {r.label}
                    </div>
                    <div
                      className={`text-sm font-bold font-mono mt-1 ${
                        r.status === 'alert' ? 'text-[#FF5A5F]' : 'text-[#23262F]'
                      }`}
                    >
                      {r.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hardware & Protocol Specs */}
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-[#23262F]/8">
                  <span className="inline-flex items-center gap-2 text-[#23262F]/70">
                    <Radio className="w-4 h-4 text-[#4B4EFC]" />
                    Mesh Protocol
                  </span>
                  <span className="font-bold text-[#23262F]">
                    {selectedScenario.telemetry.meshProtocol} · {region.shortCode}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#23262F]/8">
                  <span className="inline-flex items-center gap-2 text-[#23262F]/70">
                    <Clock className="w-4 h-4 text-[#4B4EFC]" />
                    Pre-Flood Lead Time
                  </span>
                  <span className="font-bold text-[#23262F]">
                    {selectedScenario.telemetry.leadTimeGain}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#23262F]/8">
                  <span className="inline-flex items-center gap-2 text-[#23262F]/70">
                    <BatteryCharging className="w-4 h-4 text-[#10B981]" />
                    Power Autonomy
                  </span>
                  <span className="font-bold text-[#23262F]">
                    {selectedScenario.telemetry.batteryAutonomy}
                  </span>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-[#2B3270] text-white p-4 text-xs sm:text-sm leading-relaxed">
                <span className="block font-bold text-[#F9D8A7] uppercase tracking-wider text-[10px] mb-1">
                  Bio-Inspired Dispatch Behavior
                </span>
                {selectedScenario.telemetry.summaryNotes}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

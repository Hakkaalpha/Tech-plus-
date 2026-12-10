import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Clock,
  ShieldCheck,
  AlertTriangle,
  Radio,
} from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';
import { formatElevation } from '../data/globalConfig';

interface TimeMilestone {
  label: string;
  progress: number;
  waterMeters: number;
  cellOnline: boolean;
  techPlusStatus: string;
  legacyStatus: string;
  sirenActive: boolean;
  residentsUpstairs: boolean;
}

function getMilestone(progress: number): TimeMilestone {
  // Curve peaks at progress = 72 (T-0 Crest)
  const crestDist = Math.abs(progress - 72);
  const waterMeters = Number(
    Math.max(0.4, 3.2 - (crestDist / 72) * 2.75).toFixed(2)
  );

  if (progress < 20) {
    return {
      label: 'T-90 min · Upstream Surge',
      progress,
      waterMeters,
      cellOnline: true,
      techPlusStatus: 'JSN-SR04T ultrasonic detects upstream rise; pre-alert armed.',
      legacyStatus: 'Central cloud gauge polling on 15-min interval; no warning yet.',
      sirenActive: false,
      residentsUpstairs: false,
    };
  }
  if (progress < 46) {
    return {
      label: 'T-60 min · Early Evacuation Window',
      progress,
      waterMeters,
      cellOnline: true,
      techPlusStatus: 'Phone SMS/Push + offline beacons notify households 60m early.',
      legacyStatus: 'Substation brownout starts; delayed tower congestion.',
      sirenActive: true,
      residentsUpstairs: true,
    };
  }
  if (progress < 68) {
    return {
      label: 'T-25 min · Cellular Tower Collapse',
      progress,
      waterMeters,
      cellOnline: false,
      techPlusStatus: 'ACO reroutes around dead cell mast; 110 dB sirens active.',
      legacyStatus: 'Centralized network OFFLINE — catastrophic alerting gap.',
      sirenActive: true,
      residentsUpstairs: true,
    };
  }
  if (progress <= 82) {
    return {
      label: 'T-0 min · Peak Flood Crest',
      progress,
      waterMeters,
      cellOnline: false,
      techPlusStatus: 'Streets inundated, residents safe upstairs, rooftop SOS locked.',
      legacyStatus: 'Zero telemetry; rescue crews lack neighborhood coordinates.',
      sirenActive: true,
      residentsUpstairs: true,
    };
  }
  return {
    label: 'T+45 min · Post-Crest Recovery',
    progress,
    waterMeters,
    cellOnline: false,
    techPlusStatus: 'Solar LiFePO4 nodes sustain rescue boat guidance offline.',
    legacyStatus: 'Infrastructure still dark pending utility restoration.',
    sirenActive: false,
    residentsUpstairs: true,
  };
}

export const FloodTimeMachineSection: React.FC = () => {
  const [progress, setProgress] = useState(58);
  const [playing, setPlaying] = useState(false);
  const { unitSystem, region } = useGlobal();

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 1;
      });
    }, 95);
    return () => window.clearInterval(timer);
  }, [playing]);

  const milestone = getMilestone(progress);
  // Map waterMeters (0.4m .. 3.2m) -> SVG Y surface line (290 .. 198)
  const waterSurfaceY = Math.round(296 - ((milestone.waterMeters - 0.4) / 2.8) * 98);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10 shadow-card border border-[#23262F]/8"
        >
          {/* Header + Play/Reset Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#23262F]/8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#4B4EFC]">
                <Clock className="w-3.5 h-3.5" />
                HYDRO-ELEVATION FLOOD TIME-MACHINE
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-1.5">
                Watch 90 Minutes of Early Action Unfold
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#23262F]/70 max-w-2xl">
                Scrub the river crest timeline to compare how a centralized cell
                system goes blind versus TECH PLUS keeping local sirens and
                rooftop rescue beacons alive.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (progress >= 99) setProgress(0);
                  setPlaying((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#4B4EFC] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-pill hover:bg-[#3A3DE8] transition-colors cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause Time-Lapse
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    Play 90-Min Time-Lapse
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setProgress(10);
                }}
                aria-label="Reset time-machine to T-90 minutes"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F2] px-4 py-2.5 text-xs font-bold text-[#23262F] hover:bg-[#E6E6E1] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                T-90m
              </button>
            </div>
          </div>

          {/* Interactive Valley Cross-Section SVG */}
          <div className="mt-6 rounded-2xl bg-[#F4F4F2] border border-[#23262F]/8 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/80 border-b border-[#23262F]/6 text-xs font-bold">
              <span className="font-mono text-[#2B3270]">{milestone.label}</span>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[#4B4EFC]">
                  River Depth: {formatElevation(milestone.waterMeters, unitSystem, false)}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                    milestone.cellOnline
                      ? 'bg-[#10B981]/12 text-[#065F46]'
                      : 'bg-[#FF5A5F] text-white'
                  }`}
                >
                  {milestone.cellOnline ? 'Cell Grid: Online' : 'Cell Grid: Collapsed'}
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 880 320"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Interactive flood valley elevation cross-section showing water level rise, solar sensor buoy, collapsed cell tower, 110 dB siren, and residents safely upstairs"
            >
              {/* Atmospheric Sky */}
              <rect width="880" height="320" fill="#F4F4F2" />
              <circle cx="775" cy="64" r="36" fill="#F9D8A7" />

              {/* Left Mountain Bank & High Ridge */}
              <path d="M0 110L165 186L235 285H0V110Z" fill="#3D6B99" fillOpacity="0.24" />
              {/* Valley Ground Bed */}
              <path d="M0 285H880V320H0V285Z" fill="#23262F" fillOpacity="0.1" />

              {/* Upstream Solar Sensor Buoy on Bank */}
              <g transform="translate(88, 128)">
                <line x1="0" y1="22" x2="0" y2="-18" stroke="#23262F" strokeWidth="3" />
                <rect x="-16" y="-12" width="32" height="20" rx="4" fill="#FFFFFF" stroke="#23262F" strokeWidth="2" />
                <polygon points="-14,-24 14,-24 10,-34 -10,-34" fill="#2B3270" />
                <circle cx="0" cy="-40" r="4.5" fill="#10B981" />
                <text x="0" y="38" textAnchor="middle" fill="#23262F" fontSize="9" fontWeight="800">
                  SOLAR NODE
                </text>
              </g>

              {/* Central Cellular Tower (Collapses when !cellOnline) */}
              <g transform="translate(278, 200)">
                <polygon points="-12,85 0,-18 12,85" fill="#23262F" fillOpacity={milestone.cellOnline ? 0.55 : 0.25} />
                <circle
                  cx="0"
                  cy="-22"
                  r="5"
                  fill={milestone.cellOnline ? '#10B981' : '#FF5A5F'}
                />
                {!milestone.cellOnline && (
                  <>
                    <line x1="-14" y1="-34" x2="14" y2="-10" stroke="#FF5A5F" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="14" y1="-34" x2="-14" y2="-10" stroke="#FF5A5F" strokeWidth="3.2" strokeLinecap="round" />
                  </>
                )}
                <rect
                  x="-42"
                  y="44"
                  width="84"
                  height="18"
                  rx="9"
                  fill={milestone.cellOnline ? '#23262F' : '#FF5A5F'}
                />
                <text x="0" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">
                  {milestone.cellOnline ? 'CELL TOWER OK' : 'CELL BLACKOUT'}
                </text>
              </g>

              {/* Street Vehicle (Floats/Submerges as water rises) */}
              <g transform="translate(382, 248)">
                <motion.g
                  initial={{ y: 0, rotate: 0 }}
                  animate={{
                    y: Math.min(0, waterSurfaceY - 270),
                    rotate: waterSurfaceY < 248 ? -4 : 0,
                  }}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                >
                  <path d="M8 22L20 6H68L82 22H94V34H2V22H8Z" fill="#FF5A5F" />
                  <rect x="24" y="9" width="18" height="10" rx="2" fill="#FFFFFF" />
                  <rect x="46" y="9" width="16" height="10" rx="2" fill="#FFFFFF" />
                  <circle cx="22" cy="34" r="8" fill="#23262F" />
                  <circle cx="74" cy="34" r="8" fill="#23262F" />
                </motion.g>
              </g>

              {/* 110 dB Community Siren Pole */}
              <g transform="translate(524, 154)">
                <line x1="0" y1="130" x2="0" y2="0" stroke="#2B3270" strokeWidth="4" />
                <polygon points="-14,-6 0,-12 0,4 -14,-2" fill="#FF5A5F" />
                <polygon points="14,-6 0,-12 0,4 14,-2" fill="#FF5A5F" />
                {milestone.sirenActive && (
                  <motion.circle
                    cx="0"
                    cy="-4"
                    r="16"
                    stroke="#FF5A5F"
                    strokeWidth="2"
                    fill="none"
                    initial={{ r: 10, opacity: 0.9 }}
                    animate={{ r: [10, 44], opacity: [0.9, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                <rect x="-38" y="-34" width="76" height="16" rx="8" fill="#2B3270" />
                <text x="0" y="-23" textAnchor="middle" fill="#F9D8A7" fontSize="8" fontWeight="800">
                  110 dB SIREN
                </text>
              </g>

              {/* Mesh Arc from Solar Buoy -> Siren -> Rooftop Beacon */}
              <motion.path
                d="M88 94 Q285 28 524 148 T702 104"
                stroke="#4B4EFC"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                fill="none"
                animate={{ strokeDashoffset: [0, -48] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />

              {/* Two-Story Home Cutaway (Ground Floor vs Safe Upper Floor) */}
              <g transform="translate(612, 138)">
                <rect x="0" y="0" width="180" height="147" fill="#FFFFFF" stroke="#23262F" strokeWidth="2.5" />
                <polygon points="-14,0 90,-44 194,0" fill="#2B3270" />
                <line x1="0" y1="74" x2="180" y2="74" stroke="#23262F" strokeWidth="2.5" />

                {/* Upper Safe Room Highlight */}
                <rect
                  x="16"
                  y="14"
                  width="148"
                  height="48"
                  rx="6"
                  fill={milestone.residentsUpstairs ? '#10B981' : '#F9D8A7'}
                  fillOpacity="0.16"
                />

                {/* Residents Move Upstairs Automatically Early */}
                <motion.g
                  animate={{
                    x: milestone.residentsUpstairs ? 0 : 12,
                    y: milestone.residentsUpstairs ? 0 : 72,
                  }}
                  transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                >
                  <circle cx="52" cy="36" r="7" fill="#23262F" />
                  <path d="M40 60C40 48 64 48 64 60Z" fill="#4B4EFC" />
                  <circle cx="80" cy="39" r="6" fill="#23262F" />
                  <path d="M70 60C70 50 90 50 90 60Z" fill="#10B981" />
                </motion.g>

                <text x="128" y="42" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="800">
                  {milestone.residentsUpstairs ? 'SAFE ZONE' : 'GROUND FLOOR'}
                </text>

                {/* Rooftop Offline Mesh Beacon */}
                <line x1="90" y1="-44" x2="90" y2="-66" stroke="#23262F" strokeWidth="3" />
                <circle cx="90" cy="-70" r="5.5" fill="#4B4EFC" stroke="#FFFFFF" strokeWidth="2" />
                <motion.circle
                  cx="90"
                  cy="-70"
                  r="14"
                  stroke="#4B4EFC"
                  strokeWidth="1.6"
                  fill="none"
                  initial={{ r: 8, opacity: 0.9 }}
                  animate={{ r: [8, 26], opacity: [0.9, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
              </g>

              {/* Dynamic Rising Floodwater Layer */}
              <motion.g
                initial={{ y: waterSurfaceY }}
                animate={{ y: waterSurfaceY }}
                transition={{ type: 'spring', stiffness: 110, damping: 20 }}
              >
                <rect
                  x="0"
                  y="0"
                  width="880"
                  height="320"
                  fill="#6FA8DC"
                  fillOpacity="0.68"
                />
                <motion.path
                  initial={{ x: -10 }}
                  animate={{ x: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  d="M-20 0 Q100 -8 220 0 T460 0 T700 0 T920 0 V18 H-20 Z"
                  fill="#3D6B99"
                  fillOpacity="0.45"
                />
              </motion.g>
            </svg>
          </div>

          {/* Scrubbable Timeline Slider */}
          <div className="mt-5">
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={progress}
              onChange={(e) => {
                setPlaying(false);
                setProgress(parseInt(e.target.value, 10));
              }}
              aria-label="Flood Crest Timeline Scrubber"
              className="w-full accent-[#4B4EFC] cursor-pointer h-2.5 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-bold text-[#23262F]/55 mt-1.5">
              <span>T-90 min</span>
              <span>T-60 min (Alert Sent)</span>
              <span>T-25 min (Cell Blackout)</span>
              <span>T-0 Crest</span>
              <span>T+45 min</span>
            </div>
          </div>

          {/* Live Side-by-Side Comparison Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FF5A5F]/8 border border-[#FF5A5F]/25 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FF5A5F] text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                  LEGACY CENTRALIZED SYSTEM
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#23262F] mt-1">
                  {milestone.legacyStatus}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30 p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#10B981] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#065F46]">
                  TECH PLUS MESH ({region.loraBand})
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#23262F] mt-1">
                  {milestone.techPlusStatus}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-end gap-2 text-[11px] font-medium text-[#3D6B99]">
            <Radio className="w-3.5 h-3.5 text-[#4B4EFC]" />
            <span>
              Interactive cross-section synced to global unit system ({unitSystem})
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

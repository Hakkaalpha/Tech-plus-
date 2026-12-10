import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BellRing, Radio, ShieldCheck } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';

interface HeroSectionProps {
  onRegisterAlerts: () => void;
  onSimulateBlackout: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterAlerts,
  onSimulateBlackout,
}) => {
  const { t, region } = useGlobal();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 20 });

  const sunShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const sunShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const ridgeShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#F4F4F2] pt-24 sm:pt-28 lg:pt-28 pb-0"
    >
      {/* Subtle Atmospheric Sunrise Sky Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(249, 216, 167, 0.55) 0%, rgba(244, 244, 242, 0.85) 55%, rgba(244, 244, 242, 1) 100%)',
        }}
      />

      {/* Centered Hero Copy Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#23262F]/10 px-4 py-1.5 shadow-sm mb-4"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4B4EFC] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4B4EFC]" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#23262F]">
            {t.heroBadge} · {region.shortCode}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#23262F]"
        >
          {t.heroTitleA}{' '}
          <span className="text-[#2B3270]">{t.heroTitleB}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-[#23262F]/75 leading-relaxed"
        >
          {t.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            onClick={onRegisterAlerts}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4B4EFC] px-7 py-3.5 text-sm font-bold text-white shadow-pill hover:bg-[#3A3DE8] transition-colors cursor-pointer"
          >
            <BellRing className="w-4 h-4" />
            {t.heroBtnRegister}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            onClick={onSimulateBlackout}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#23262F] border border-[#23262F]/15 shadow-sm hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors cursor-pointer"
          >
            <Radio className="w-4 h-4 text-[#FF5A5F]" />
            {t.heroBtnSimulate}
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.36 }}
          className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-[#3D6B99]"
        >
          <ShieldCheck className="w-4 h-4 text-[#4B4EFC]" />
          <span>
            {t.heroStats} · Band: {region.loraBand}
          </span>
        </motion.div>
      </div>

      {/* Full-Width Layered Flat-Vector Landscape Illustration */}
      <div className="relative mt-2 sm:mt-3 w-full overflow-hidden">
        <svg
          viewBox="0 95 1440 325"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[220px] sm:h-[290px] lg:h-[345px] block"
          preserveAspectRatio="xMidYMax slice"
          role="img"
          aria-label="Illustration of a mountain valley, winding river, riverside town, and floating bio-inspired flood sensor buoys"
        >
          <defs>
            <linearGradient id="heroSky" x1="720" y1="0" x2="720" y2="300" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F4F4F2" stopOpacity="0" />
              <stop offset="65%" stopColor="#F9D8A7" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#F9D8A7" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="riverGrad" x1="360" y1="265" x2="1050" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6FA8DC" />
              <stop offset="100%" stopColor="#3D6B99" />
            </linearGradient>
          </defs>

          {/* Warm Horizon Sky Glow */}
          <rect width="1440" height="420" fill="url(#heroSky)" />

          {/* Rising Sun with Gentle Pointer Parallax */}
          <motion.g style={{ x: sunShiftX, y: sunShiftY }}>
            <motion.circle
              cx="720"
              cy="215"
              r="96"
              fill="#F9D8A7"
              initial={{ cy: 235, opacity: 0.8 }}
              animate={{ cy: 215, opacity: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
            <motion.circle
              cx="720"
              cy="215"
              r="126"
              fill="#F9D8A7"
              fillOpacity="0.28"
              initial={{ r: 120 }}
              animate={{ r: [120, 134, 120] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.g>

          {/* Drifting Atmospheric Clouds */}
          <motion.g
            opacity="0.72"
            animate={{ x: [-24, 34, -24] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="210" y="138" width="96" height="18" rx="9" fill="#FFFFFF" />
            <circle cx="244" cy="136" r="14" fill="#FFFFFF" />
            <circle cx="270" cy="138" r="11" fill="#FFFFFF" />
          </motion.g>
          <motion.g
            opacity="0.65"
            animate={{ x: [28, -32, 28] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="1060" y="128" width="112" height="18" rx="9" fill="#FFFFFF" />
            <circle cx="1102" cy="126" r="15" fill="#FFFFFF" />
            <circle cx="1132" cy="129" r="11" fill="#FFFFFF" />
          </motion.g>

          {/* Distant Mountain Range */}
          <motion.path
            style={{ x: ridgeShiftX }}
            d="M-30 265L165 162L335 240L520 128L710 232L905 118L1110 226L1290 144L1470 238V335H-30V265Z"
            fill="#6FA8DC"
            fillOpacity="0.38"
          />

          {/* Mid-Ground Mountains */}
          <path
            d="M0 295L120 218L295 274L468 186L654 275L842 178L1028 268L1215 196L1440 278V355H0V295Z"
            fill="#3D6B99"
            fillOpacity="0.65"
          />

          {/* Foreground Indigo Foothills & Valley Banks */}
          <path
            d="M0 288C160 258 310 268 450 292C570 312 680 312 840 284C1020 252 1220 254 1440 288V420H0V288Z"
            fill="#2B3270"
          />

          {/* Green-Slate Valley Meadow Layer */}
          <path
            d="M0 322C210 302 360 318 520 330C710 344 920 312 1140 316C1280 318 1370 328 1440 338V420H0V322Z"
            fill="#3D6B99"
            fillOpacity="0.45"
          />

          {/* Small Riverside Town Silhouettes (Left Bank) */}
          <g>
            {/* Bridge Arch */}
            <rect x="268" y="294" width="112" height="10" rx="3" fill="#F4F4F2" />
            <path d="M286 304C298 290 314 290 326 304" fill="#2B3270" />
            <path d="M332 304C344 290 360 290 372 304" fill="#2B3270" />

            {/* Houses */}
            <rect x="118" y="276" width="32" height="28" fill="#FFFFFF" />
            <polygon points="114,276 134,260 154,276" fill="#FF5A5F" />
            <rect x="128" y="286" width="8" height="10" rx="1" fill="#F9D8A7" />

            <rect x="158" y="282" width="28" height="24" fill="#F4F4F2" />
            <polygon points="154,282 172,268 190,282" fill="#4B4EFC" />
            <rect x="167" y="290" width="7" height="8" rx="1" fill="#F9D8A7" />

            <rect x="196" y="270" width="38" height="36" fill="#FFFFFF" />
            <polygon points="191,270 215,250 239,270" fill="#3D6B99" />
            <rect x="206" y="281" width="7" height="8" fill="#F9D8A7" />
            <rect x="219" y="281" width="7" height="8" fill="#F9D8A7" />

            {/* Pine Trees */}
            <polygon points="88,302 98,274 108,302" fill="#6FA8DC" />
            <polygon points="246,304 254,280 262,304" fill="#6FA8DC" />
          </g>

          {/* Elevated Community Hub & Relay Mast (Right Bank) */}
          <g>
            <rect x="1152" y="266" width="44" height="36" rx="2" fill="#FFFFFF" />
            <polygon points="1146,266 1174,244 1202,266" fill="#23262F" />
            <rect x="1162" y="278" width="9" height="10" fill="#F9D8A7" />
            <rect x="1177" y="278" width="9" height="10" fill="#F9D8A7" />

            <rect x="1208" y="276" width="34" height="28" fill="#F4F4F2" />
            <polygon points="1204,276 1225,260 1246,276" fill="#FF5A5F" />

            {/* Mesh Uplink Mast */}
            <line x1="1276" y1="298" x2="1276" y2="230" stroke="#F4F4F2" strokeWidth="3" />
            <line x1="1266" y1="262" x2="1286" y2="262" stroke="#F4F4F2" strokeWidth="2" />
            <motion.circle
              cx="1276"
              cy="226"
              r="5"
              fill="#4B4EFC"
              initial={{ r: 4.5 }}
              animate={{ r: [4.5, 6.5, 4.5] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="1276"
              cy="226"
              r="14"
              stroke="#6FA8DC"
              strokeWidth="1.5"
              initial={{ r: 9, opacity: 0.85 }}
              animate={{ r: [9, 22], opacity: [0.85, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            />
          </g>

          {/* Winding River Cutting Through the Valley */}
          <path
            d="M578 282C628 294 696 306 664 328C626 354 378 358 290 420H1082C964 378 784 358 766 330C752 308 824 294 866 282C772 288 668 288 578 282Z"
            fill="url(#riverGrad)"
          />

          {/* Animated Water Ripples */}
          <motion.g
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M525 362C560 356 595 368 630 362"
              stroke="#F4F4F2"
              strokeOpacity="0.65"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M665 388C710 380 755 394 800 386"
              stroke="#F4F4F2"
              strokeOpacity="0.55"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M415 398C455 392 495 404 535 398"
              stroke="#F9D8A7"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Mesh Relay Arcs Connecting Floating Buoys to Hillside Mast */}
          <motion.path
            d="M490 386Q600 330 688 338T922 365Q1095 305 1276 226"
            stroke="#F9D8A7"
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [0, -48] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Live Mesh Telemetry Packets Hopping Buoy -> Buoy -> Mast */}
          {[0, 1.4].map((delay) => (
            <motion.circle
              key={`hero-pkt-${delay}`}
              r="4"
              fill="#4B4EFC"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              initial={{ cx: 490, cy: 386, opacity: 0 }}
              animate={{
                cx: [490, 688, 922, 1276],
                cy: [386, 338, 365, 226],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2.8,
                delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}

          {/* Bio-Inspired Floating Sensor Buoys */}
          {[
            { cx: 490, cy: 386, delay: 0 },
            { cx: 688, cy: 338, delay: 0.7 },
            { cx: 922, cy: 366, delay: 1.4 },
          ].map((buoy, idx) => (
            <motion.g
              key={idx}
              animate={{ y: [-3, 3, -3] }}
              transition={{
                duration: 3.2,
                delay: buoy.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Water ripple ring */}
              <motion.ellipse
                cx={buoy.cx}
                cy={buoy.cy + 8}
                rx="22"
                ry="6"
                stroke="#FFFFFF"
                strokeOpacity="0.7"
                strokeWidth="1.6"
                initial={{ rx: 15, ry: 4, opacity: 0.85 }}
                animate={{ rx: [15, 29], ry: [4, 9], opacity: [0.85, 0] }}
                transition={{
                  duration: 2.6,
                  delay: buoy.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
              {/* Buoy Hull */}
              <ellipse cx={buoy.cx} cy={buoy.cy + 6} rx="14" ry="5" fill="#23262F" />
              <path
                d={`M${buoy.cx - 8} ${buoy.cy + 4}L${buoy.cx - 4} ${buoy.cy - 9}H${buoy.cx + 4}L${buoy.cx + 8} ${buoy.cy + 4}Z`}
                fill="#FFFFFF"
              />
              {/* Antenna & Glowing Beacon */}
              <line
                x1={buoy.cx}
                y1={buoy.cy - 9}
                x2={buoy.cx}
                y2={buoy.cy - 18}
                stroke="#23262F"
                strokeWidth="2"
              />
              <circle cx={buoy.cx} cy={buoy.cy - 20} r="4.5" fill="#4B4EFC" stroke="#FFFFFF" strokeWidth="1.5" />
            </motion.g>
          ))}

          {/* Bottom Edge Transition */}
          <rect y="414" width="1440" height="6" fill="#F4F4F2" />
        </svg>
      </div>
    </section>
  );
};

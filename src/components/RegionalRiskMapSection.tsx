import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Radio, Users, Waves, Globe } from 'lucide-react';
import { REGIONS, type RegionInfo, type RiskLevel } from '../data/swarmData';
import { GLOBAL_REGIONS, formatElevation, localizeMetricText } from '../data/globalConfig';
import { useGlobal } from '../context/GlobalContext';

interface RegionalRiskMapSectionProps {
  selectedRegionId: string;
  onSelectRegion: (regionId: string) => void;
  onEnrollZone: (regionId: string) => void;
}

function getRiskBadgeStyle(risk: RiskLevel) {
  switch (risk) {
    case 'HIGH ALERT':
      return 'bg-[#FF5A5F] text-white shadow-sm shadow-[#FF5A5F]/25';
    case 'WATCH':
      return 'bg-[#F9D8A7] text-[#23262F]';
    case 'NORMAL':
      return 'bg-[#10B981]/15 text-[#065F46]';
  }
}

export const RegionalRiskMapSection: React.FC<RegionalRiskMapSectionProps> = ({
  selectedRegionId,
  onSelectRegion,
  onEnrollZone,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [riskFilter, setRiskFilter] = useState<'ALL' | RiskLevel>('ALL');
  const { region: globalRegion, setRegionId, unitSystem, t } = useGlobal();

  const localizedRegions: RegionInfo[] = REGIONS.map((r) => {
    const override = globalRegion.zonesOverride[r.id];
    const meters = parseFloat(r.waterDelta.replace('+', '').replace('m', ''));
    return {
      ...r,
      name: override?.name ?? r.name,
      shortLabel: override?.shortLabel ?? r.shortLabel,
      evacuationShelter: localizeMetricText(
        override?.shelter ?? r.evacuationShelter,
        unitSystem
      ),
      evacuationRoute: override?.route ?? r.evacuationRoute,
      checkpoints: r.checkpoints.map((c) => localizeMetricText(c, unitSystem)),
      waterDelta: Number.isFinite(meters)
        ? formatElevation(meters, unitSystem)
        : r.waterDelta,
    };
  });

  const activeRegion: RegionInfo =
    localizedRegions.find((r) => r.id === (hoveredId ?? selectedRegionId)) ??
    localizedRegions[3];

  const handleFilterClick = (filter: 'ALL' | RiskLevel) => {
    setRiskFilter(filter);
    if (filter !== 'ALL') {
      const firstMatch = localizedRegions.find((r) => r.risk === filter);
      if (firstMatch) onSelectRegion(firstMatch.id);
    }
  };

  return (
    <section id="risk-map" className="py-20 sm:py-24 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B4EFC]">
            GLOBAL BASIN TELEMETRY · {globalRegion.basinTitle.toUpperCase()}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-2">
            {t.mapHeading}
          </h2>
          <p className="mt-4 text-base text-[#23262F]/75">
            Switch between deployed river basins worldwide or inspect any district
            to view live sensor nodes, self-healing reroutes, and localized alerts.
          </p>
        </motion.div>

        {/* Global Region / ISM Band Switcher Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GLOBAL_REGIONS.map((gr) => {
            const active = gr.id === globalRegion.id;
            return (
              <button
                key={gr.id}
                type="button"
                onClick={() => setRegionId(gr.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#2B3270] text-white border-[#2B3270] shadow-sm'
                    : 'bg-white text-[#23262F]/80 border-[#23262F]/10 hover:border-[#4B4EFC]'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-[#6FA8DC]" />
                {gr.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Interactive Clickable District Vector Map */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-5 sm:p-6 shadow-card border border-[#23262F]/6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#23262F]/8">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#23262F]">
                {globalRegion.basinTitle} · 6 Zones
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'HIGH ALERT', 'WATCH', 'NORMAL'] as const).map((f) => {
                  const active = riskFilter === f;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => handleFilterClick(f)}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        active
                          ? f === 'HIGH ALERT'
                            ? 'bg-[#FF5A5F] text-white'
                            : 'bg-[#2B3270] text-white'
                          : 'bg-[#F4F4F2] text-[#23262F]/70 hover:text-[#23262F]'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative mt-4 rounded-2xl bg-[#F4F4F2] overflow-hidden border border-[#23262F]/6">
              <svg
                viewBox="0 0 690 485"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive regional flood risk vector map with selectable zones"
              >
                {/* Background Terrain Tint */}
                <rect width="690" height="485" fill="#F4F4F2" />

                {/* Interactive Zone Polygons */}
                {localizedRegions.map((region) => {
                  const isHighlighted =
                    region.id === (hoveredId ?? selectedRegionId);
                  const isSelected = region.id === selectedRegionId;
                  const matchesFilter =
                    riskFilter === 'ALL' || region.risk === riskFilter;

                  const fill = isHighlighted
                    ? '#FF5A5F'
                    : region.risk === 'HIGH ALERT'
                    ? '#E8EDF4'
                    : region.risk === 'WATCH'
                    ? '#EEF2F6'
                    : '#E9F2EE';

                  return (
                    <g
                      key={region.id}
                      opacity={matchesFilter || isHighlighted ? 1 : 0.36}
                      onMouseEnter={() => setHoveredId(region.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => onSelectRegion(region.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectRegion(region.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${region.zoneCode} ${region.name}, status ${region.risk}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      <motion.path
                        d={region.svgPath}
                        fill={fill}
                        fillOpacity={isHighlighted ? 0.92 : 1}
                        stroke={isHighlighted ? '#2B3270' : '#FFFFFF'}
                        strokeWidth={isHighlighted ? 3.5 : 3}
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                        animate={{
                          scale: isHighlighted ? 1.01 : 1,
                        }}
                        transition={{ duration: 0.2 }}
                      />

                      {/* Pulsing Active Sensor Dots inside Zone */}
                      {region.sensorDots.map((dot, idx) => (
                        <g key={idx}>
                          {isHighlighted && (
                            <motion.circle
                              cx={dot.x}
                              cy={dot.y}
                              r="12"
                              fill="#FFFFFF"
                              fillOpacity="0.45"
                              initial={{ r: 7, opacity: 0.85 }}
                              animate={{
                                r: [7, 18],
                                opacity: [0.85, 0],
                              }}
                              transition={{
                                duration: 1.6,
                                delay: idx * 0.28,
                                repeat: Infinity,
                              }}
                            />
                          )}
                          <circle
                            cx={dot.x}
                            cy={dot.y}
                            r={isHighlighted ? 5.5 : 4.2}
                            fill={
                              isHighlighted
                                ? '#FFFFFF'
                                : dot.alert
                                ? '#FF5A5F'
                                : '#4B4EFC'
                            }
                            stroke={isHighlighted ? '#2B3270' : '#FFFFFF'}
                            strokeWidth="1.5"
                          />
                        </g>
                      ))}

                      {/* Crisp White Zone Badge when Highlighted or Selected */}
                      {isHighlighted ? (
                        <g
                          transform={`translate(${region.badgePos.x}, ${region.badgePos.y})`}
                        >
                          <rect
                            x="-64"
                            y="-22"
                            width="128"
                            height="40"
                            rx="10"
                            fill="#FFFFFF"
                            stroke="#23262F"
                            strokeOpacity="0.1"
                          />
                          <text
                            x="0"
                            y="-5"
                            textAnchor="middle"
                            fill="#FF5A5F"
                            fontSize="9.5"
                            fontWeight="800"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {region.zoneCode}
                          </text>
                          <text
                            x="0"
                            y="9"
                            textAnchor="middle"
                            fill="#23262F"
                            fontSize="9.5"
                            fontWeight="800"
                          >
                            {region.shortLabel}
                          </text>
                        </g>
                      ) : (
                        <g
                          transform={`translate(${region.badgePos.x}, ${region.badgePos.y})`}
                        >
                          <rect
                            x="-46"
                            y="-13"
                            width="92"
                            height="24"
                            rx="7"
                            fill={isSelected ? '#2B3270' : '#FFFFFF'}
                            fillOpacity="0.9"
                          />
                          <text
                            x="0"
                            y="2.5"
                            textAnchor="middle"
                            fill={isSelected ? '#FFFFFF' : '#23262F'}
                            fontSize="9"
                            fontWeight="800"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {region.zoneCode}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Overlay River Thread Flowing Through Districts */}
                <path
                  d="M20 96C115 112 165 186 248 214C348 248 415 202 492 246C556 282 605 344 672 360"
                  stroke="#3D6B99"
                  strokeOpacity="0.45"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  className="pointer-events-none"
                />
                <path
                  d="M20 96C115 112 165 186 248 214C348 248 415 202 492 246C556 282 605 344 672 360"
                  stroke="#6FA8DC"
                  strokeOpacity="0.85"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  className="pointer-events-none"
                />
              </svg>
            </div>

            {/* Quick Zone Selector Pills for Touch/Keyboard Convenience */}
            <div className="mt-4 flex flex-wrap gap-2">
              {localizedRegions.map((region) => {
                const active = region.id === activeRegion.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => onSelectRegion(region.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FF5A5F] text-white shadow-sm'
                        : 'bg-[#F4F4F2] text-[#23262F]/80 hover:bg-[#23262F] hover:text-white'
                    }`}
                  >
                    {region.zoneCode} · {region.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Region Telemetry & Alert Checkpoints */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-[#23262F]/6 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRegion.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-extrabold tracking-widest text-[#3D6B99]">
                    {activeRegion.zoneCode} · {activeRegion.shortLabel}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold tracking-wider uppercase ${getRiskBadgeStyle(
                      activeRegion.risk
                    )}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    {activeRegion.risk}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#23262F] mt-3">
                  {activeRegion.name}
                </h3>

                {/* Quick Metric Strip */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#F4F4F2] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#3D6B99]">
                      <Waves className="w-3.5 h-3.5" />
                      Surge
                    </div>
                    <div className="font-mono text-base font-extrabold text-[#23262F] mt-1">
                      {activeRegion.waterDelta}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F4F4F2] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#3D6B99]">
                      <Radio className="w-3.5 h-3.5" />
                      Swarm
                    </div>
                    <div className="font-mono text-base font-extrabold text-[#4B4EFC] mt-1">
                      {activeRegion.activeNodes}/{activeRegion.totalNodes}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#F4F4F2] p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-[#3D6B99]">
                      <Users className="w-3.5 h-3.5" />
                      Alerts
                    </div>
                    <div className="font-mono text-base font-extrabold text-[#23262F] mt-1">
                      {activeRegion.enrolledDevices}
                    </div>
                  </div>
                </div>

                {/* 3 Live Sensor & Alert Checkpoints with Coral Checkmarks */}
                <div className="mt-7">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#23262F]/55 mb-4">
                    LIVE SENSOR &amp; ALERT CHECKPOINTS
                  </div>
                  <ul className="space-y-4">
                    {activeRegion.checkpoints.map((checkpoint, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-[#FF5A5F] text-white flex items-center justify-center shrink-0 shadow-sm">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium text-[#23262F]/85 leading-snug">
                          {checkpoint}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Evacuation Context */}
                <div className="mt-7 rounded-2xl bg-[#F4F4F2] p-4 border border-[#23262F]/6">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#3D6B99]">
                    DESIGNATED SAFE ROUTE &amp; SHELTER
                  </div>
                  <div className="text-sm font-bold text-[#23262F] mt-1">
                    {activeRegion.evacuationShelter}
                  </div>
                  <div className="text-xs text-[#23262F]/70 mt-0.5">
                    {activeRegion.evacuationRoute} · Crest ETA:{' '}
                    <strong className="text-[#FF5A5F]">{activeRegion.crestEta}</strong>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onEnrollZone(activeRegion.id)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4B4EFC] px-6 py-3.5 text-sm font-bold text-white shadow-pill hover:bg-[#3A3DE8] transition-colors cursor-pointer"
            >
              Get Mobile Alerts for {activeRegion.zoneCode}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Radio,
  ShieldAlert,
  Smartphone,
  LifeBuoy,
  ZapOff,
  GitBranch,
  Move,
  Waves,
  CloudRain,
  Gauge,
  PlusCircle,
  Flame,
  Volume2,
} from 'lucide-react';
import {
  GATEWAY_NODE,
  MESH_EDGES,
  MESH_NODES,
  RESCUE_NODE,
  TOWER_POS,
  computeSwarmRoutes,
  type BioRoutingMode,
  type MeshNode,
  type ReserveBuoy,
} from '../data/swarmData';
import {
  formatElevation,
  formatRainfall,
  formatSpeed,
} from '../data/globalConfig';
import { useGlobal } from '../context/GlobalContext';

interface MeshSimulatorSectionProps {
  stormActive: boolean;
  onToggleStorm: (next: boolean) => void;
  disabledNodes: Set<string>;
  onToggleNode: (nodeId: string) => void;
  onSyncPrimaryFlood: (submergedIds: string[], towerDown: boolean) => void;
  onResetMesh: () => void;
}

interface MeshLogEntry {
  id: number;
  time: string;
  message: string;
  tone: 'alert' | 'heal' | 'info';
}

function makeEdgeKey(a: string, b: string) {
  return a < b ? `${a}--${b}` : `${b}--${a}`;
}

function buildDefaultNodeCoords(): Record<string, { x: number; y: number }> {
  const coords: Record<string, { x: number; y: number }> = {};
  for (const n of MESH_NODES) {
    coords[n.id] = { x: n.x, y: n.y };
  }
  coords[GATEWAY_NODE.id] = { x: GATEWAY_NODE.x, y: GATEWAY_NODE.y };
  coords[RESCUE_NODE.id] = { x: RESCUE_NODE.x, y: RESCUE_NODE.y };
  return coords;
}

function playCommunitySirenSweep() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.linearRampToValueAtTime(920, now + 0.55);
    osc.frequency.linearRampToValueAtTime(520, now + 1.1);
    osc.frequency.linearRampToValueAtTime(920, now + 1.65);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.75);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2000);
  } catch {
    // Ignore audio context restriction
  }
}

export const MeshSimulatorSection: React.FC<MeshSimulatorSectionProps> = ({
  stormActive,
  onToggleStorm,
  disabledNodes,
  onToggleNode,
  onSyncPrimaryFlood,
  onResetMesh,
}) => {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [routingMode, setRoutingMode] = useState<BioRoutingMode>('ant-colony');
  const { region, unitSystem, t } = useGlobal();
  const [surgeLevelM, setSurgeLevelM] = useState<number>(stormActive ? 2.8 : 0.6);
  const [customPositions, setCustomPositions] = useState<
    Record<string, { x: number; y: number }>
  >(buildDefaultNodeCoords);
  const [reserveBuoys, setReserveBuoys] = useState<ReserveBuoy[]>([]);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [sirenActiveKey, setSirenActiveKey] = useState(0);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [eventLog, setEventLog] = useState<MeshLogEntry[]>([
    {
      id: 1,
      time: 'LIVE',
      message: '12 bio-inspired buoys synchronized via sub-GHz pheromone heartbeat.',
      tone: 'info',
    },
  ]);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragStateRef = useRef<{
    nodeId: string;
    startClientX: number;
    startClientY: number;
    moved: boolean;
  } | null>(null);

  const pushLog = (message: string, tone: MeshLogEntry['tone']) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    setEventLog((prev) => [
      { id: Date.now() + Math.random(), time: `${hh}:${mm}:${ss}`, message, tone },
      ...prev.slice(0, 2),
    ]);
  };

  useEffect(() => {
    if (stormActive && surgeLevelM < 2.4) {
      setSurgeLevelM(2.8);
      pushLog(
        'Grid collapse simulated: Tower #03 & river nodes N4–N6 submerged; mesh rerouted.',
        'alert'
      );
    } else if (!stormActive && surgeLevelM >= 2.4 && disabledNodes.size === 0) {
      setSurgeLevelM(0.6);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stormActive]);

  const routes = useMemo(
    () =>
      computeSwarmRoutes(
        disabledNodes,
        stormActive,
        routingMode,
        customPositions,
        reserveBuoys
      ),
    [disabledNodes, stormActive, routingMode, customPositions, reserveBuoys]
  );

  const gwEdges = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < routes.gatewayPath.length - 1; i++) {
      set.add(makeEdgeKey(routes.gatewayPath[i], routes.gatewayPath[i + 1]));
    }
    return set;
  }, [routes.gatewayPath]);

  const rbEdges = useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < routes.rescuePath.length - 1; i++) {
      set.add(makeEdgeKey(routes.rescuePath[i], routes.rescuePath[i + 1]));
    }
    return set;
  }, [routes.rescuePath]);

  const backupEdgeSet = useMemo(
    () => new Set(routes.backupEdgeKeys),
    [routes.backupEdgeKeys]
  );

  const activeNodeSet = useMemo(
    () =>
      new Set([
        ...routes.gatewayPath,
        ...routes.rescuePath,
        ...routes.gatewayBackupPath,
        ...routes.rescueBackupPath,
      ]),
    [routes]
  );

  const gwCoordsX = useMemo(
    () => routes.gatewayPath.map((id) => customPositions[id]?.x ?? 0),
    [routes.gatewayPath, customPositions]
  );
  const gwCoordsY = useMemo(
    () => routes.gatewayPath.map((id) => customPositions[id]?.y ?? 0),
    [routes.gatewayPath, customPositions]
  );
  const rbCoordsX = useMemo(
    () => routes.rescuePath.map((id) => customPositions[id]?.x ?? 0),
    [routes.rescuePath, customPositions]
  );
  const rbCoordsY = useMemo(
    () => routes.rescuePath.map((id) => customPositions[id]?.y ?? 0),
    [routes.rescuePath, customPositions]
  );

  const gwBackupX = useMemo(
    () => routes.gatewayBackupPath.map((id) => customPositions[id]?.x ?? 0),
    [routes.gatewayBackupPath, customPositions]
  );
  const gwBackupY = useMemo(
    () => routes.gatewayBackupPath.map((id) => customPositions[id]?.y ?? 0),
    [routes.gatewayBackupPath, customPositions]
  );

  const hoveredNode: MeshNode | undefined = useMemo(
    () => MESH_NODES.find((n) => n.id === hoveredNodeId),
    [hoveredNodeId]
  );

  const handleSurgeChange = (val: number) => {
    setSurgeLevelM(val);
    if (val >= 2.4) {
      onSyncPrimaryFlood(['N4', 'N5', 'N6'], true);
      if (!stormActive) {
        pushLog(
          `Surge reached +${val.toFixed(1)}m: Tower offline, primary river buoys submerged.`,
          'alert'
        );
      }
    } else if (val >= 1.5) {
      onSyncPrimaryFlood(['N5'], false);
      pushLog(
        `Surge at +${val.toFixed(1)}m: Central Weir N5 flooded; bypassing automatically.`,
        'heal'
      );
    } else {
      onSyncPrimaryFlood([], false);
    }
  };

  const handleModeChange = (mode: BioRoutingMode) => {
    setRoutingMode(mode);
    pushLog(
      mode === 'slime-mold'
        ? 'Switched to Slime-Mold multi-vein redundancy (simultaneous backup paths active).'
        : 'Switched to Ant-Colony pheromone shortest-hop optimization.',
      'heal'
    );
  };

  const handleDeployReserveBuoy = () => {
    if (reserveBuoys.length >= 2) {
      pushLog('Maximum 2 reserve relay buoys deployed. Drag B1/B2 to reposition.', 'info');
      return;
    }
    const id = reserveBuoys.length === 0 ? 'B1' : 'B2';
    const spawn =
      reserveBuoys.length === 0 ? { x: 545, y: 205 } : { x: 705, y: 205 };
    setReserveBuoys((prev) => [...prev, { id, ...spawn }]);
    setCustomPositions((prev) => ({ ...prev, [id]: spawn }));
    pushLog(
      `Air-dropped Reserve Relay Buoy ${id} — auto-linking peers within sub-GHz range.`,
      'heal'
    );
  };

  const handleTriggerSiren = () => {
    setSirenActiveKey((prev) => prev + 1);
    playCommunitySirenSweep();
    pushLog(
      `110 dB community flood siren sweep broadcast via ${region.loraBand} beacons.`,
      'alert'
    );
  };

  const handleFullReset = () => {
    setSurgeLevelM(0.6);
    setCustomPositions(buildDefaultNodeCoords());
    setReserveBuoys([]);
    onResetMesh();
    pushLog('Mesh restored: all 12 sensor nodes reset to nominal positions.', 'info');
  };

  // SVG Pointer Drag Gestures
  const clientToSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = ((clientX - rect.left) / rect.width) * 920;
    const y = ((clientY - rect.top) / rect.height) * 490;
    return {
      x: Math.max(36, Math.min(765, Math.round(x))),
      y: Math.max(36, Math.min(454, Math.round(y))),
    };
  };

  const handleNodePointerDown = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      nodeId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      moved: false,
    };
    setDraggingId(nodeId);
  };

  const handleNodePointerMove = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    const state = dragStateRef.current;
    if (!state || state.nodeId !== nodeId) return;
    const dx = e.clientX - state.startClientX;
    const dy = e.clientY - state.startClientY;
    if (Math.hypot(dx, dy) > 5) {
      state.moved = true;
      const next = clientToSvgCoords(e.clientX, e.clientY);
      if (next) {
        setCustomPositions((prev) => ({
          ...prev,
          [nodeId]: next,
        }));
      }
    }
  };

  const handleNodePointerUp = (
    e: React.PointerEvent<SVGGElement>,
    nodeId: string
  ) => {
    const state = dragStateRef.current;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStateRef.current = null;
    setDraggingId(null);
    if (state && state.nodeId === nodeId) {
      if (!state.moved) {
        if (nodeId.startsWith('B')) {
          pushLog(
            `Reserve Buoy ${nodeId} relaying live packets. Drag anywhere to bridge gaps.`,
            'info'
          );
          return;
        }
        const willFlood = !disabledNodes.has(nodeId);
        onToggleNode(nodeId);
        pushLog(
          willFlood
            ? `${nodeId} manually flooded — swarm recalculated routes.`
            : `${nodeId} restored online — pheromone weight recovered.`,
          willFlood ? 'alert' : 'heal'
        );
      } else {
        pushLog(
          `Repositioned ${nodeId}; edge weights & hop latency recalculated.`,
          'info'
        );
      }
    }
  };

  const onlineCount = MESH_NODES.length - disabledNodes.size;
  const gwReachable = routes.gatewayPath.length > 1;
  const rbReachable = routes.rescuePath.length > 1;

  // Derived environmental telemetry driven by surgeLevelM
  const rainfallMmHr = Math.round(14 + surgeLevelM * 36);
  const flowVelocityMps = 1.1 + surgeLevelM * 1.28;
  const soilSaturation = Math.min(99, Math.round(48 + surgeLevelM * 15));

  return (
    <section id="live-mesh" className="py-20 sm:py-24 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B4EFC]">
            {t.simBadge} · {region.loraBand}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-2">
            {t.simHeading}
          </h2>
          <p className="mt-4 text-base text-[#23262F]/75">
            Scrub flood surge severity, switch bio-routing algorithms, click any
            node to flood it, or <strong>drag nodes across the basin</strong> to
            watch emergency signals dynamically recompute routes in real time.
          </p>
        </motion.div>

        {/* Main Interactive Simulator Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mt-10 rounded-3xl bg-white p-4 sm:p-6 lg:p-8 shadow-card border border-[#23262F]/8"
        >
          {/* Top Simulator Control Bar & Live Status Pill */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 border-b border-[#23262F]/8">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Toggle: Simulate Storm & Tower Collapse */}
              <button
                type="button"
                onClick={() => onToggleStorm(!stormActive)}
                aria-pressed={stormActive}
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-sm ${
                  stormActive
                    ? 'bg-[#FF5A5F] text-white shadow-lg shadow-[#FF5A5F]/25'
                    : 'bg-[#23262F] text-white hover:bg-[#FF5A5F]'
                }`}
              >
                <ZapOff className="w-4 h-4" />
                {stormActive
                  ? 'Storm Collapse Active (Click to Restore)'
                  : 'Simulate Storm & Tower Collapse'}
              </button>

              {/* Bio-Algorithm Switcher */}
              <div className="inline-flex rounded-full bg-[#F4F4F2] p-1 border border-[#23262F]/8">
                {(
                  [
                    { id: 'ant-colony', label: 'Ant-Colony' },
                    { id: 'slime-mold', label: 'Slime-Mold Multi-Path' },
                  ] as const
                ).map((m) => {
                  const active = routingMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleModeChange(m.id)}
                      className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        active ? 'text-white' : 'text-[#23262F]/75 hover:text-[#23262F]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="bioModePill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#4B4EFC]"
                        />
                      )}
                      <GitBranch className="w-3.5 h-3.5 relative z-10" />
                      <span className="relative z-10">{m.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleDeployReserveBuoy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981] px-4 py-2 text-xs font-bold text-white hover:bg-[#059669] shadow-sm transition-colors cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                {reserveBuoys.length < 2
                  ? `+ Deploy Reserve Buoy (${reserveBuoys.length}/2)`
                  : '2/2 Buoys Deployed'}
              </button>

              <button
                type="button"
                onClick={() => setShowHeatmap((prev) => !prev)}
                aria-pressed={showHeatmap}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer border ${
                  showHeatmap
                    ? 'bg-[#4B4EFC]/12 text-[#4B4EFC] border-[#4B4EFC]/35'
                    : 'bg-[#F4F4F2] text-[#23262F]/75 border-transparent'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                Pheromone Map
              </button>

              <button
                type="button"
                onClick={handleTriggerSiren}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A5F]/12 text-[#FF5A5F] border border-[#FF5A5F]/30 px-3.5 py-2 text-xs font-bold hover:bg-[#FF5A5F] hover:text-white transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                110 dB Siren
              </button>

              <button
                type="button"
                onClick={handleFullReset}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F2] px-4 py-2 text-xs font-bold text-[#23262F] hover:bg-[#E7E7E2] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Mesh
              </button>
            </div>

            {/* Required Live Status Pill */}
            <div
              role="status"
              aria-live="polite"
              className={`inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold border ${
                routes.deliveryPct === 0
                  ? 'bg-[#FF5A5F]/10 border-[#FF5A5F]/30 text-[#23262F]'
                  : 'bg-[#F4F4F2] border-[#23262F]/10 text-[#23262F]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    stormActive ? 'bg-[#FF5A5F] animate-pulse' : 'bg-[#10B981]'
                  }`}
                />
                <span>
                  Central Grid:{' '}
                  <strong className={stormActive ? 'text-[#FF5A5F]' : 'text-[#10B981]'}>
                    {stormActive ? 'OFFLINE' : 'ONLINE'}
                  </strong>
                </span>
              </span>

              <span className="text-[#23262F]/25">|</span>

              <span className="inline-flex items-center gap-1.5">
                {routes.deliveryPct === 100 ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-[#FF5A5F]" />
                )}
                <span>
                  Swarm Mesh:{' '}
                  <strong
                    className={
                      routes.deliveryPct === 100
                        ? 'text-[#4B4EFC]'
                        : routes.deliveryPct === 50
                        ? 'text-[#D97706]'
                        : 'text-[#FF5A5F]'
                    }
                  >
                    {routes.statusLabel}
                  </strong>
                </span>
              </span>
            </div>
          </div>

          {/* Interactive Storm Surge Scrubber & Environmental Telemetry Strip */}
          <div className="mt-4 rounded-2xl bg-[#F4F4F2] p-4 border border-[#23262F]/6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-bold text-[#23262F] mb-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <Waves className="w-4 h-4 text-[#3D6B99]" />
                  Flood Surge Scrubber
                </span>
                <span className="font-mono text-[#FF5A5F]">
                  {formatElevation(surgeLevelM, unitSystem)} River Crest
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="3.5"
                step="0.1"
                value={surgeLevelM}
                onChange={(e) => handleSurgeChange(parseFloat(e.target.value))}
                aria-label="Flood Surge Intensity"
                className="w-full accent-[#4B4EFC] cursor-pointer h-2 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-semibold text-[#23262F]/55 mt-1">
                <span>{formatElevation(0, unitSystem, false)} Nominal</span>
                <span>{formatElevation(1.5, unitSystem, false)} Weir Floods</span>
                <span>{formatElevation(2.4, unitSystem, false)} Grid Collapse</span>
                <span>{formatElevation(3.5, unitSystem, false)} Extreme Peak</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 lg:w-[410px]">
              <div className="rounded-xl bg-white px-3 py-2 border border-[#23262F]/6">
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#3D6B99] uppercase">
                  <CloudRain className="w-3 h-3" />
                  Rainfall
                </div>
                <div className="font-mono text-xs sm:text-sm font-extrabold text-[#23262F] mt-0.5 tabular-nums">
                  {formatRainfall(rainfallMmHr, unitSystem)}
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 border border-[#23262F]/6">
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#3D6B99] uppercase">
                  <Gauge className="w-3 h-3" />
                  Velocity
                </div>
                <div className="font-mono text-xs sm:text-sm font-extrabold text-[#4B4EFC] mt-0.5 tabular-nums">
                  {formatSpeed(flowVelocityMps, unitSystem)}
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 border border-[#23262F]/6">
                <div className="text-[10px] font-bold text-[#3D6B99] uppercase">
                  Soil Sat.
                </div>
                <div className="font-mono text-xs sm:text-sm font-extrabold text-[#FF5A5F] mt-0.5 tabular-nums">
                  {soilSaturation}%
                </div>
              </div>
            </div>
          </div>

          {/* Interactive SVG Network Sandbox */}
          <div className="relative mt-4 rounded-2xl bg-[#F4F4F2] border border-[#23262F]/8 overflow-hidden">
            {/* Floating Legend / Gesture Instruction Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/80 backdrop-blur-sm border-b border-[#23262F]/6 text-[11px] font-semibold text-[#23262F]/80">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4B4EFC]" />
                  Alert Gateway
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  Rescue Beacon
                </span>
                {routingMode === 'slime-mold' && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    Backup Vein
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A5F]" />
                  Flooded / Offline
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[#3D6B99] font-bold">
                <Move className="w-3.5 h-3.5" />
                Click to flood/restore · Drag any node to reposition
              </span>
            </div>

            <div className="relative w-full">
              <svg
                ref={svgRef}
                viewBox="0 0 920 490"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive bio-inspired mesh network simulator with draggable sensor nodes"
              >
                {/* Terrain Zone Backdrops */}
                <defs>
                  <radialGradient id="pheromoneActiveGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4B4EFC" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#4B4EFC" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="pheromoneEvapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FF5A5F" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#FF5A5F" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect x="0" y="0" width="920" height="490" fill="#F4F4F2" />

                {/* ACO Pheromone Intensity Heatmap Overlay */}
                {showHeatmap &&
                  MESH_NODES.map((node) => {
                    const pos = customPositions[node.id] ?? { x: node.x, y: node.y };
                    const isDisabled = disabledNodes.has(node.id);
                    const isActive = !isDisabled && activeNodeSet.has(node.id);
                    if (!isDisabled && !isActive) return null;
                    return (
                      <circle
                        key={`heat-${node.id}`}
                        cx={pos.x}
                        cy={pos.y}
                        r={isDisabled ? 42 : 52}
                        fill={
                          isDisabled
                            ? 'url(#pheromoneEvapGlow)'
                            : 'url(#pheromoneActiveGlow)'
                        }
                        className="pointer-events-none"
                      />
                    );
                  })}

                {/* 110 dB Community Siren Acoustic Shockwaves */}
                {sirenActiveKey > 0 &&
                  [
                    { x: 630, y: 112 },
                    { x: 650, y: 396 },
                    { x: RESCUE_NODE.x, y: RESCUE_NODE.y },
                  ].map((s, idx) => (
                    <motion.circle
                      key={`siren-${sirenActiveKey}-${idx}`}
                      cx={s.x}
                      cy={s.y}
                      r="14"
                      stroke="#FF5A5F"
                      strokeWidth="2.5"
                      fill="none"
                      initial={{ r: 12, opacity: 0.95 }}
                      animate={{ r: [12, 125], opacity: [0.95, 0] }}
                      transition={{ duration: 1.6, delay: idx * 0.15, ease: 'easeOut' }}
                      className="pointer-events-none"
                    />
                  ))}

                {/* Upper North Ridge Terrain Band */}
                <path
                  d="M0 0H920V145C730 125 540 138 350 130C180 122 80 142 0 155V0Z"
                  fill="#E8ECF2"
                />
                <text
                  x="24"
                  y="32"
                  fill="#3D6B99"
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="1.6"
                >
                  NORTH RIDGE RELAY CORRIDOR
                </text>

                {/* Residential East Zone Blocks */}
                <g opacity="0.72">
                  <rect x="572" y="64" width="118" height="92" rx="14" fill="#FFFFFF" stroke="#D5DCE6" />
                  <rect x="586" y="346" width="128" height="104" rx="14" fill="#FFFFFF" stroke="#D5DCE6" />
                  <text x="588" y="84" fill="#3D6B99" fontSize="10" fontWeight="700">
                    RESIDENTIAL NORTH
                  </text>
                  <text x="602" y="438" fill="#3D6B99" fontSize="10" fontWeight="700">
                    RESIDENTIAL SOUTH
                  </text>
                </g>

                {/* Winding River Basin (Scales dynamically with Surge Slider) */}
                <motion.path
                  d="M-20 185C120 185 180 218 320 226C445 234 520 264 655 270C775 275 850 246 940 246V312C840 312 765 344 645 336C515 328 430 296 305 288C165 280 105 248 -20 248Z"
                  fill={stormActive || surgeLevelM >= 1.8 ? '#3D6B99' : '#6FA8DC'}
                  fillOpacity={0.28 + surgeLevelM * 0.08}
                  animate={{
                    scaleY: 0.94 + surgeLevelM * 0.1,
                  }}
                  style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
                  transition={{ duration: 0.35 }}
                />
                <path
                  d="M-20 205C120 205 180 236 320 244C445 252 520 280 655 286C775 291 850 264 940 264V292C845 292 770 318 650 310C520 302 435 274 310 266C170 258 110 226 -20 226Z"
                  fill="#3D6B99"
                  fillOpacity="0.28"
                />

                {/* River & Bridge Landmarks */}
                <rect x="234" y="198" width="48" height="96" rx="6" fill="#FFFFFF" fillOpacity="0.65" stroke="#3D6B99" strokeOpacity="0.25" strokeDasharray="3 3" />
                <text x="258" y="290" textAnchor="middle" fill="#3D6B99" fontSize="9" fontWeight="700">
                  WEST BRIDGE
                </text>
                <text x="48" y="238" fill="#2B3270" fillOpacity="0.65" fontSize="10" fontWeight="800" letterSpacing="1.2">
                  RIVER BASIN
                </text>

                {/* Central Cellular Tower (Collapses in Storm Mode) */}
                <g transform={`translate(${TOWER_POS.x}, ${TOWER_POS.y})`}>
                  {!stormActive ? (
                    <>
                      <motion.circle
                        cx="0"
                        cy="-10"
                        r="26"
                        stroke="#6FA8DC"
                        strokeWidth="1.5"
                        fill="none"
                        initial={{ r: 18, opacity: 0.75 }}
                        animate={{ r: [18, 36], opacity: [0.75, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                      />
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" stroke="#3D6B99" strokeWidth="1.5" />
                      <polygon points="-9,12 0,-12 9,12" fill="#3D6B99" />
                      <circle cx="0" cy="-14" r="3.5" fill="#10B981" />
                    </>
                  ) : (
                    <>
                      <circle cx="0" cy="0" r="26" fill="#FF5A5F" fillOpacity="0.16" stroke="#FF5A5F" strokeWidth="1.5" strokeDasharray="4 3" />
                      <polygon points="-9,12 0,-12 9,12" fill="#23262F" fillOpacity="0.35" />
                      <line x1="-11" y1="-11" x2="11" y2="11" stroke="#FF5A5F" strokeWidth="3" strokeLinecap="round" />
                      <line x1="11" y1="-11" x2="-11" y2="11" stroke="#FF5A5F" strokeWidth="3" strokeLinecap="round" />
                    </>
                  )}
                  <rect
                    x="-46"
                    y="22"
                    width="92"
                    height="17"
                    rx="8.5"
                    fill={stormActive ? '#FF5A5F' : '#23262F'}
                  />
                  <text
                    x="0"
                    y="33.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="800"
                  >
                    {stormActive ? 'TOWER OFFLINE' : 'CENTRAL TOWER'}
                  </text>
                </g>

                {/* Base & Air-Drop Reserve Mesh Links */}
                {[...MESH_EDGES, ...routes.dynamicEdges].map((edge) => {
                  const p1 = customPositions[edge.from];
                  const p2 = customPositions[edge.to];
                  if (!p1 || !p2) return null;

                  const key = makeEdgeKey(edge.from, edge.to);
                  const isSevered =
                    disabledNodes.has(edge.from) || disabledNodes.has(edge.to);
                  const onGw = gwEdges.has(key);
                  const onRb = rbEdges.has(key);
                  const onBackup = backupEdgeSet.has(key);

                  if (onGw || onRb) {
                    return (
                      <g key={key}>
                        <line
                          x1={p1.x}
                          y1={p1.y}
                          x2={p2.x}
                          y2={p2.y}
                          stroke={onGw ? '#4B4EFC' : '#10B981'}
                          strokeOpacity="0.22"
                          strokeWidth="10"
                          strokeLinecap="round"
                        />
                        <line
                          x1={p1.x}
                          y1={p1.y}
                          x2={p2.x}
                          y2={p2.y}
                          stroke={onGw ? '#4B4EFC' : '#10B981'}
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  }

                  if (onBackup && !isSevered) {
                    return (
                      <line
                        key={key}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke="#F59E0B"
                        strokeOpacity="0.82"
                        strokeWidth="2.8"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                    );
                  }

                  return (
                    <line
                      key={key}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isSevered ? '#FF5A5F' : '#3D6B99'}
                      strokeOpacity={isSevered ? 0.25 : 0.22}
                      strokeWidth={isSevered ? 1.5 : 1.8}
                      strokeDasharray={isSevered ? '4 5' : '5 5'}
                    />
                  );
                })}

                {/* Animated Data-Packet Pulses Along Gateway Route */}
                {gwReachable &&
                  !draggingId &&
                  [0, 0.9, 1.8].map((delay) => (
                    <motion.circle
                      key={`gw-pkt-${routes.gatewayPath.join('-')}-${delay}`}
                      r="5.5"
                      fill="#4B4EFC"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      initial={{ cx: gwCoordsX[0], cy: gwCoordsY[0], opacity: 0 }}
                      animate={{
                        cx: gwCoordsX,
                        cy: gwCoordsY,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: Math.max(2.2, routes.gatewayPath.length * 0.55),
                        delay,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  ))}

                {/* Animated Data-Packet Pulses Along Local Rescue Beacon Route */}
                {rbReachable &&
                  !draggingId &&
                  [0.35, 1.35].map((delay) => (
                    <motion.circle
                      key={`rb-pkt-${routes.rescuePath.join('-')}-${delay}`}
                      r="5.2"
                      fill="#10B981"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      initial={{ cx: rbCoordsX[0], cy: rbCoordsY[0], opacity: 0 }}
                      animate={{
                        cx: rbCoordsX,
                        cy: rbCoordsY,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: Math.max(2.4, routes.rescuePath.length * 0.58),
                        delay,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  ))}

                {/* Slime-Mold Redundant Backup Packet Pulse */}
                {routingMode === 'slime-mold' &&
                  routes.gatewayBackupPath.length > 1 &&
                  !draggingId && (
                    <motion.circle
                      key={`bk-pkt-${routes.gatewayBackupPath.join('-')}`}
                      r="4.5"
                      fill="#F59E0B"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      initial={{ cx: gwBackupX[0], cy: gwBackupY[0], opacity: 0 }}
                      animate={{
                        cx: gwBackupX,
                        cy: gwBackupY,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: Math.max(2.6, routes.gatewayBackupPath.length * 0.6),
                        delay: 0.6,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                    />
                  )}

                {/* Destination Endpoints: Mobile Alert Gateway & Local Rescue Beacon */}
                {[
                  {
                    node: GATEWAY_NODE,
                    ok: gwReachable,
                    color: '#4B4EFC',
                    tag: 'SMS / PUSH',
                  },
                  {
                    node: RESCUE_NODE,
                    ok: rbReachable,
                    color: '#10B981',
                    tag: 'OFFLINE SOS',
                  },
                ].map(({ node, ok, color, tag }) => (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    {ok && (
                      <motion.circle
                        cx="0"
                        cy="0"
                        r="30"
                        fill={color}
                        fillOpacity="0.16"
                        initial={{ r: 26, opacity: 0.35 }}
                        animate={{ r: [26, 38, 26], opacity: [0.35, 0.1, 0.35] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    <rect
                      x="-54"
                      y="-24"
                      width="108"
                      height="48"
                      rx="14"
                      fill={ok ? '#2B3270' : '#FF5A5F'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="800"
                    >
                      {node.id === 'GW' ? 'MOBILE ALERT' : 'LOCAL RESCUE'}
                    </text>
                    <text
                      x="0"
                      y="9"
                      textAnchor="middle"
                      fill="#F9D8A7"
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      {ok ? `${tag} · ACTIVE` : 'NO ROUTE'}
                    </text>
                  </g>
                ))}

                {/* 12 Draggable & Clickable Bio-Inspired Sensor Nodes */}
                {MESH_NODES.map((node) => {
                  const pos = customPositions[node.id] ?? { x: node.x, y: node.y };
                  const isDisabled = disabledNodes.has(node.id);
                  const isActive = !isDisabled && activeNodeSet.has(node.id);
                  const onGw = routes.gatewayPath.includes(node.id);
                  const onRb = routes.rescuePath.includes(node.id);
                  const isDragging = draggingId === node.id;

                  const fill = isDisabled
                    ? '#FF5A5F'
                    : onGw
                    ? '#4B4EFC'
                    : onRb
                    ? '#10B981'
                    : '#3D6B99';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                      onPointerMove={(e) => handleNodePointerMove(e, node.id)}
                      onPointerUp={(e) => handleNodePointerUp(e, node.id)}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onToggleNode(node.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label}, ${
                        isDisabled
                          ? 'Flooded offline, click to restore or drag to reposition'
                          : 'Online, click to flood or drag to reposition'
                      }`}
                      className={`touch-none focus:outline-none ${
                        isDragging ? 'cursor-grabbing' : 'cursor-grab'
                      }`}
                    >
                      {isDisabled ? (
                        <motion.circle
                          cx="0"
                          cy="0"
                          r="23"
                          fill="#FF5A5F"
                          fillOpacity="0.18"
                          stroke="#FF5A5F"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                          initial={{ r: 21 }}
                          animate={{ r: [21, 26, 21] }}
                          transition={{ duration: 1.6, repeat: Infinity }}
                        />
                      ) : isActive ? (
                        <motion.circle
                          cx="0"
                          cy="0"
                          r="22"
                          fill={fill}
                          fillOpacity="0.16"
                          initial={{ r: 19, opacity: 0.45 }}
                          animate={{ r: [19, 27, 19], opacity: [0.45, 0.12, 0.45] }}
                          transition={{ duration: 2.1, repeat: Infinity }}
                        />
                      ) : null}

                      {/* Invisible larger hit target */}
                      <circle cx="0" cy="0" r="24" fill="transparent" />

                      {/* Node Core */}
                      <circle
                        cx="0"
                        cy="0"
                        r={isDragging ? 17 : 15}
                        fill={fill}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                      />

                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="9.5"
                        fontWeight="800"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.id}
                      </text>

                      {/* Node Label Pill */}
                      <text
                        x="0"
                        y="27"
                        textAnchor="middle"
                        fill={isDisabled ? '#FF5A5F' : '#23262F'}
                        fontSize="9"
                        fontWeight="700"
                      >
                        {isDisabled ? 'FLOODED' : node.zone}
                      </text>
                    </g>
                  );
                })}
                {/* Air-Dropped Draggable Reserve Relay Buoys */}
                {reserveBuoys.map((buoy) => {
                  const pos = customPositions[buoy.id] ?? { x: buoy.x, y: buoy.y };
                  const isActive = activeNodeSet.has(buoy.id);
                  const isDragging = draggingId === buoy.id;
                  return (
                    <g
                      key={buoy.id}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      onPointerDown={(e) => handleNodePointerDown(e, buoy.id)}
                      onPointerMove={(e) => handleNodePointerMove(e, buoy.id)}
                      onPointerUp={(e) => handleNodePointerUp(e, buoy.id)}
                      className={`touch-none ${
                        isDragging ? 'cursor-grabbing' : 'cursor-grab'
                      }`}
                    >
                      <motion.g
                        initial={{ opacity: 0, y: -32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                      >
                        <circle
                          cx="0"
                          cy="0"
                          r="38"
                          fill="#10B981"
                          fillOpacity="0.1"
                          stroke="#10B981"
                          strokeOpacity="0.4"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="0"
                          cy="0"
                          r={isDragging ? 17 : 15}
                          fill={isActive ? '#10B981' : '#2B3270'}
                          stroke="#FFFFFF"
                          strokeWidth="3"
                        />
                        <text
                          x="0"
                          y="3.5"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="9.5"
                          fontWeight="800"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {buoy.id}
                        </text>
                        <text
                          x="0"
                          y="27"
                          textAnchor="middle"
                          fill="#065F46"
                          fontSize="8.5"
                          fontWeight="800"
                        >
                          RESERVE RELAY
                        </text>
                      </motion.g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Live Routing & Node Telemetry Strip */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#F4F4F2] p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#4B4EFC]/12 text-[#4B4EFC] flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#3D6B99]">
                  Mobile Alert Gateway Path
                </div>
                <div className="text-xs font-mono font-bold text-[#23262F] truncate mt-0.5">
                  {gwReachable
                    ? routes.gatewayPath.join(' → ')
                    : 'No surviving route (restore a ridge node)'}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F4F2] p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#10B981]/12 text-[#10B981] flex items-center justify-center shrink-0">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#3D6B99]">
                  Local Rescue Beacon Path
                </div>
                <div className="text-xs font-mono font-bold text-[#23262F] truncate mt-0.5">
                  {rbReachable
                    ? routes.rescuePath.join(' → ')
                    : 'No surviving route (restore a bank node)'}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#2B3270] text-white p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#F9D8A7]">
                  {hoveredNode ? hoveredNode.label : 'Swarm Health & Latency'}
                </div>
                <div className="text-sm font-bold mt-0.5 tabular-nums">
                  {hoveredNode
                    ? `Water: ${formatElevation(hoveredNode.waterLevelM, unitSystem, false)} · Battery: ${hoveredNode.batteryPct}%`
                    : `${onlineCount}/12 Online · ${routes.redundantLinkCount} Active Links · ${
                        routes.deliveryPct === 0 ? '—' : `${routes.rerouteLatencySec}s`
                      }`}
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                {routes.deliveryPct === 100 ? (
                  <Radio className="w-4 h-4 text-[#F9D8A7]" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-[#FF5A5F]" />
                )}
              </div>
            </div>
          </div>

          {/* Live Mesh Event Log */}
          <div className="mt-4 rounded-2xl bg-[#F4F4F2] px-4 py-3 border border-[#23262F]/6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#23262F]/85 min-w-0">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  eventLog[0]?.tone === 'alert'
                    ? 'bg-[#FF5A5F]'
                    : eventLog[0]?.tone === 'heal'
                    ? 'bg-[#10B981]'
                    : 'bg-[#4B4EFC]'
                }`}
              />
              <span className="font-mono text-[11px] font-bold text-[#3D6B99] shrink-0">
                [{eventLog[0]?.time}]
              </span>
              <span className="truncate">{eventLog[0]?.message}</span>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#23262F]/50 shrink-0">
              MODE: {routingMode.toUpperCase()}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

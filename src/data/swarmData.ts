export type RiskLevel = 'HIGH ALERT' | 'WATCH' | 'NORMAL';

export interface MeshNode {
  id: string;
  label: string;
  zone: string;
  role: 'upstream' | 'bridge' | 'primary' | 'residential' | 'ridge';
  x: number;
  y: number;
  isPrimaryCollapseTarget?: boolean;
  waterLevelM: number;
  batteryPct: number;
  pheromoneWeight: number;
}

export interface MeshEdge {
  from: string;
  to: string;
  distanceM: number;
  bandwidthKbps: number;
  viaTower?: boolean;
}

export interface FloodScenario {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  highlightStat: string;
  highlightLabel: string;
  illustrationType: 'flash-flood' | 'urban-drainage' | 'coastal-surge';
  telemetry: {
    nodeModel: string;
    samplingRate: string;
    meshProtocol: string;
    batteryAutonomy: string;
    leadTimeGain: string;
    packetSuccess: string;
    readings: { label: string; value: string; status: 'alert' | 'nominal' }[];
    waveform: number[];
    summaryNotes: string;
  };
}

export interface RegionInfo {
  id: string;
  zoneCode: string;
  name: string;
  shortLabel: string;
  risk: RiskLevel;
  crestEta: string;
  waterDelta: string;
  activeNodes: number;
  totalNodes: number;
  enrolledDevices: string;
  evacuationShelter: string;
  evacuationRoute: string;
  meshCode: string;
  checkpoints: string[];
  badgePos: { x: number; y: number };
  sensorDots: { x: number; y: number; alert?: boolean }[];
  svgPath: string;
}

export const MESH_NODES: MeshNode[] = [
  {
    id: 'N1',
    label: 'Node #01 · Gorge Weir',
    zone: 'Upstream Basin',
    role: 'upstream',
    x: 92,
    y: 122,
    waterLevelM: 3.9,
    batteryPct: 96,
    pheromoneWeight: 0.94,
  },
  {
    id: 'N2',
    label: 'Node #02 · North Tributary',
    zone: 'Upstream Basin',
    role: 'upstream',
    x: 108,
    y: 356,
    waterLevelM: 3.4,
    batteryPct: 94,
    pheromoneWeight: 0.91,
  },
  {
    id: 'N3',
    label: 'Node #03 · Ridge Relay A',
    zone: 'North Ridge',
    role: 'ridge',
    x: 245,
    y: 84,
    waterLevelM: 0.6,
    batteryPct: 99,
    pheromoneWeight: 0.96,
  },
  {
    id: 'N4',
    label: 'Node #04 · West Bridge',
    zone: 'Main Channel',
    role: 'primary',
    x: 258,
    y: 236,
    isPrimaryCollapseTarget: true,
    waterLevelM: 4.5,
    batteryPct: 87,
    pheromoneWeight: 0.89,
  },
  {
    id: 'N5',
    label: 'Node #05 · Central Weir',
    zone: 'Main Channel',
    role: 'primary',
    x: 432,
    y: 256,
    isPrimaryCollapseTarget: true,
    waterLevelM: 4.8,
    batteryPct: 82,
    pheromoneWeight: 0.88,
  },
  {
    id: 'N6',
    label: 'Node #06 · East Culvert',
    zone: 'Floodplain',
    role: 'primary',
    x: 562,
    y: 294,
    isPrimaryCollapseTarget: true,
    waterLevelM: 4.1,
    batteryPct: 85,
    pheromoneWeight: 0.87,
  },
  {
    id: 'N7',
    label: 'Node #07 · South Dyke',
    zone: 'South Bank',
    role: 'bridge',
    x: 278,
    y: 392,
    waterLevelM: 1.9,
    batteryPct: 95,
    pheromoneWeight: 0.92,
  },
  {
    id: 'N8',
    label: 'Node #08 · Hillside Solar',
    zone: 'North Ridge',
    role: 'ridge',
    x: 430,
    y: 92,
    waterLevelM: 0.4,
    batteryPct: 100,
    pheromoneWeight: 0.97,
  },
  {
    id: 'N9',
    label: 'Node #09 · Old Mill Pier',
    zone: 'South Bank',
    role: 'residential',
    x: 472,
    y: 414,
    waterLevelM: 2.2,
    batteryPct: 93,
    pheromoneWeight: 0.9,
  },
  {
    id: 'N10',
    label: 'Node #10 · Civic Roof A',
    zone: 'Residential East',
    role: 'residential',
    x: 618,
    y: 118,
    waterLevelM: 0.3,
    batteryPct: 98,
    pheromoneWeight: 0.95,
  },
  {
    id: 'N11',
    label: 'Node #11 · Market Buoy',
    zone: 'Residential East',
    role: 'residential',
    x: 642,
    y: 398,
    waterLevelM: 1.7,
    batteryPct: 91,
    pheromoneWeight: 0.91,
  },
  {
    id: 'N12',
    label: 'Node #12 · Harbor Beacon',
    zone: 'Evacuation Zone',
    role: 'bridge',
    x: 734,
    y: 256,
    waterLevelM: 2.0,
    batteryPct: 97,
    pheromoneWeight: 0.94,
  },
];

export const TOWER_POS = { x: 454, y: 184 };
export const GATEWAY_NODE = { id: 'GW', label: 'Mobile Alert Gateway', x: 832, y: 146 };
export const RESCUE_NODE = { id: 'RB', label: 'Local Rescue Beacon', x: 832, y: 364 };

export const MESH_EDGES: MeshEdge[] = [
  // Upstream feeds
  { from: 'N1', to: 'N3', distanceM: 320, bandwidthKbps: 120 },
  { from: 'N1', to: 'N4', distanceM: 240, bandwidthKbps: 180 },
  { from: 'N2', to: 'N4', distanceM: 270, bandwidthKbps: 160 },
  { from: 'N2', to: 'N7', distanceM: 290, bandwidthKbps: 140 },
  { from: 'N1', to: 'N2', distanceM: 380, bandwidthKbps: 110 },

  // Ridge & North resilient path
  { from: 'N3', to: 'N8', distanceM: 310, bandwidthKbps: 150 },
  { from: 'N3', to: 'N4', distanceM: 250, bandwidthKbps: 150 },
  { from: 'N8', to: 'N10', distanceM: 330, bandwidthKbps: 150 },
  { from: 'N8', to: 'N5', distanceM: 260, bandwidthKbps: 140 },

  // Primary river channel (fast when online)
  { from: 'N4', to: 'N5', distanceM: 210, bandwidthKbps: 210 },
  { from: 'N5', to: 'N6', distanceM: 210, bandwidthKbps: 200 },
  { from: 'N4', to: 'N7', distanceM: 250, bandwidthKbps: 140 },
  { from: 'N5', to: 'N9', distanceM: 260, bandwidthKbps: 140 },
  { from: 'N6', to: 'N10', distanceM: 290, bandwidthKbps: 140 },
  { from: 'N6', to: 'N11', distanceM: 220, bandwidthKbps: 160 },
  { from: 'N6', to: 'N12', distanceM: 230, bandwidthKbps: 180 },

  // South resilient path
  { from: 'N7', to: 'N9', distanceM: 320, bandwidthKbps: 135 },
  { from: 'N9', to: 'N11', distanceM: 300, bandwidthKbps: 135 },
  { from: 'N9', to: 'N6', distanceM: 260, bandwidthKbps: 135 },

  // Cross-links & east convergence
  { from: 'N10', to: 'N12', distanceM: 270, bandwidthKbps: 155 },
  { from: 'N11', to: 'N12', distanceM: 260, bandwidthKbps: 160 },

  // Destination links
  { from: 'N10', to: 'GW', distanceM: 280, bandwidthKbps: 190 },
  { from: 'N12', to: 'GW', distanceM: 240, bandwidthKbps: 180 },
  { from: 'N12', to: 'RB', distanceM: 230, bandwidthKbps: 190 },
  { from: 'N11', to: 'RB', distanceM: 250, bandwidthKbps: 170 },
];

export type BioRoutingMode = 'ant-colony' | 'slime-mold';

export interface ReserveBuoy {
  id: string;
  x: number;
  y: number;
}

export interface RouteResult {
  gatewayPath: string[];
  rescuePath: string[];
  gatewayBackupPath: string[];
  rescueBackupPath: string[];
  activeEdgeKeys: string[];
  backupEdgeKeys: string[];
  dynamicEdges: MeshEdge[];
  deliveryPct: number;
  rerouteLatencySec: number;
  activeHops: number;
  redundantLinkCount: number;
  statusLabel: string;
}

function edgeKey(a: string, b: string): string {
  return a < b ? `${a}--${b}` : `${b}--${a}`;
}

function getDynamicEdgeCost(
  edge: MeshEdge,
  nodePositions?: Record<string, { x: number; y: number }>,
  penalizedEdges?: Set<string>
): number {
  let dist = edge.distanceM;
  if (nodePositions) {
    const p1 = nodePositions[edge.from];
    const p2 = nodePositions[edge.to];
    if (p1 && p2) {
      dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) * 1.35;
    }
  }
  const base = dist / 100;
  if (penalizedEdges?.has(edgeKey(edge.from, edge.to))) {
    return base * 4.5;
  }
  return base;
}

function buildCombinedEdges(
  nodePositions?: Record<string, { x: number; y: number }>,
  extraBuoys: ReserveBuoy[] = []
): { allEdges: MeshEdge[]; dynamicEdges: MeshEdge[] } {
  const dynamicEdges: MeshEdge[] = [];
  if (extraBuoys.length === 0) {
    return { allEdges: MESH_EDGES, dynamicEdges };
  }

  const allTargets: { id: string; x: number; y: number }[] = [
    ...MESH_NODES.map((n) => ({
      id: n.id,
      x: nodePositions?.[n.id]?.x ?? n.x,
      y: nodePositions?.[n.id]?.y ?? n.y,
    })),
    {
      id: GATEWAY_NODE.id,
      x: nodePositions?.[GATEWAY_NODE.id]?.x ?? GATEWAY_NODE.x,
      y: nodePositions?.[GATEWAY_NODE.id]?.y ?? GATEWAY_NODE.y,
    },
    {
      id: RESCUE_NODE.id,
      x: nodePositions?.[RESCUE_NODE.id]?.x ?? RESCUE_NODE.x,
      y: nodePositions?.[RESCUE_NODE.id]?.y ?? RESCUE_NODE.y,
    },
    ...extraBuoys.map((b) => ({
      id: b.id,
      x: nodePositions?.[b.id]?.x ?? b.x,
      y: nodePositions?.[b.id]?.y ?? b.y,
    })),
  ];

  const seen = new Set<string>();
  for (const buoy of extraBuoys) {
    const bx = nodePositions?.[buoy.id]?.x ?? buoy.x;
    const by = nodePositions?.[buoy.id]?.y ?? buoy.y;
    for (const target of allTargets) {
      if (target.id === buoy.id) continue;
      const dist = Math.hypot(target.x - bx, target.y - by);
      if (dist <= 295) {
        const key = edgeKey(buoy.id, target.id);
        if (!seen.has(key)) {
          seen.add(key);
          dynamicEdges.push({
            from: buoy.id,
            to: target.id,
            distanceM: Math.round(dist * 1.2),
            bandwidthKbps: 165,
          });
        }
      }
    }
  }

  return { allEdges: [...MESH_EDGES, ...dynamicEdges], dynamicEdges };
}

function findShortestPath(
  starts: string[],
  target: string,
  disabledIds: Set<string>,
  edges: MeshEdge[],
  nodePositions?: Record<string, { x: number; y: number }>,
  penalizedEdges?: Set<string>
): string[] {
  const adjacency = new Map<string, { next: string; cost: number }[]>();

  for (const edge of edges) {
    if (disabledIds.has(edge.from) || disabledIds.has(edge.to)) continue;
    const cost = getDynamicEdgeCost(edge, nodePositions, penalizedEdges);
    if (!adjacency.has(edge.from)) adjacency.set(edge.from, []);
    if (!adjacency.has(edge.to)) adjacency.set(edge.to, []);
    adjacency.get(edge.from)!.push({ next: edge.to, cost });
    adjacency.get(edge.to)!.push({ next: edge.from, cost });
  }

  let bestPath: string[] = [];
  let bestDist = Infinity;

  for (const start of starts) {
    if (disabledIds.has(start)) continue;
    const dist = new Map<string, number>([[start, 0]]);
    const prev = new Map<string, string>();
    const visited = new Set<string>();
    const queue = [start];

    while (queue.length > 0) {
      queue.sort((a, b) => (dist.get(a) ?? Infinity) - (dist.get(b) ?? Infinity));
      const curr = queue.shift()!;
      if (visited.has(curr)) continue;
      visited.add(curr);
      if (curr === target) break;

      const neighbors = adjacency.get(curr) ?? [];
      for (const { next, cost } of neighbors) {
        if (visited.has(next)) continue;
        const alt = (dist.get(curr) ?? Infinity) + cost;
        if (alt < (dist.get(next) ?? Infinity)) {
          dist.set(next, alt);
          prev.set(next, curr);
          queue.push(next);
        }
      }
    }

    const totalDist = dist.get(target);
    if (totalDist !== undefined && totalDist < bestDist) {
      bestDist = totalDist;
      const path: string[] = [];
      let trace: string | undefined = target;
      while (trace) {
        path.unshift(trace);
        trace = prev.get(trace);
      }
      bestPath = path;
    }
  }

  return bestPath;
}

function collectEdges(path: string[]): Set<string> {
  const set = new Set<string>();
  for (let i = 0; i < path.length - 1; i++) {
    set.add(edgeKey(path[i], path[i + 1]));
  }
  return set;
}

export function computeSwarmRoutes(
  disabledIds: Set<string>,
  towerOffline: boolean,
  mode: BioRoutingMode = 'ant-colony',
  nodePositions?: Record<string, { x: number; y: number }>,
  extraBuoys: ReserveBuoy[] = []
): RouteResult {
  const { allEdges, dynamicEdges } = buildCombinedEdges(
    nodePositions,
    extraBuoys
  );

  // Upstream origins try both N1 & N2 so either tributary feeds the mesh
  const gatewayPath = findShortestPath(
    ['N1', 'N2'],
    'GW',
    disabledIds,
    allEdges,
    nodePositions
  );
  const rescuePath = findShortestPath(
    ['N2', 'N1'],
    'RB',
    disabledIds,
    allEdges,
    nodePositions
  );

  const primaryEdges = new Set<string>([
    ...collectEdges(gatewayPath),
    ...collectEdges(rescuePath),
  ]);

  let gatewayBackupPath: string[] = [];
  let rescueBackupPath: string[] = [];
  const backupEdges = new Set<string>();

  if (mode === 'slime-mold') {
    const gwPrimaryEdges = collectEdges(gatewayPath);
    const rbPrimaryEdges = collectEdges(rescuePath);

    const gwAlt = findShortestPath(
      ['N2', 'N1'],
      'GW',
      disabledIds,
      allEdges,
      nodePositions,
      gwPrimaryEdges
    );
    const rbAlt = findShortestPath(
      ['N1', 'N2'],
      'RB',
      disabledIds,
      allEdges,
      nodePositions,
      rbPrimaryEdges
    );

    if (gwAlt.length > 1 && gwAlt.join('-') !== gatewayPath.join('-')) {
      gatewayBackupPath = gwAlt;
      for (const e of collectEdges(gwAlt)) {
        if (!primaryEdges.has(e)) backupEdges.add(e);
      }
    }
    if (rbAlt.length > 1 && rbAlt.join('-') !== rescuePath.join('-')) {
      rescueBackupPath = rbAlt;
      for (const e of collectEdges(rbAlt)) {
        if (!primaryEdges.has(e)) backupEdges.add(e);
      }
    }
  }

  const gwOk = gatewayPath.length > 1;
  const rbOk = rescuePath.length > 1;
  const deliveryPct = gwOk && rbOk ? 100 : gwOk || rbOk ? 50 : 0;

  const totalHops = Math.max(
    gwOk ? gatewayPath.length - 1 : 0,
    rbOk ? rescuePath.length - 1 : 0
  );

  // Realistic sub-4.2s rerouting math based on hop count & mode
  const modeBonus = mode === 'slime-mold' ? -0.2 : 0;
  const rerouteLatencySec =
    deliveryPct === 0
      ? 0
      : Number(
          Math.max(
            1.4,
            1.4 + totalHops * 0.45 + (towerOffline ? 0.4 : 0) + modeBonus
          ).toFixed(1)
        );

  let statusLabel = 'NOMINAL MESH (100% Delivery)';
  if (deliveryPct === 0) {
    statusLabel = 'MESH PARTITIONED (0% Delivery)';
  } else if (deliveryPct === 50) {
    statusLabel = 'DEGRADED REROUTE (50% Delivery)';
  } else if (towerOffline || disabledIds.size > 0) {
    statusLabel =
      mode === 'slime-mold'
        ? 'MULTI-PATH HEALED (100% Delivery)'
        : 'SELF-HEALED (100% Delivery)';
  }

  return {
    gatewayPath,
    rescuePath,
    gatewayBackupPath,
    rescueBackupPath,
    activeEdgeKeys: Array.from(primaryEdges),
    backupEdgeKeys: Array.from(backupEdges),
    dynamicEdges,
    deliveryPct,
    rerouteLatencySec,
    activeHops: totalHops,
    redundantLinkCount: primaryEdges.size + backupEdges.size,
    statusLabel,
  };
}

export const FLOOD_SCENARIOS: FloodScenario[] = [
  {
    id: 'flash-flood',
    badge: 'ACOUSTIC FLOW ARRAY',
    title: 'Flash Floods & Acoustic Flow Nodes',
    subtitle: 'Detects rapid upstream surge before cresting',
    description:
      'Mounted along steep canyon culverts and bridge piers, ultrasonic and acoustic Doppler nodes sense abrupt velocity spikes and debris loads—triggering pheromone-weighted upstream alarms within 3.8 seconds.',
    highlightStat: '+2.4 m/s',
    highlightLabel: 'Surge velocity threshold',
    illustrationType: 'flash-flood',
    telemetry: {
      nodeModel: 'SWARM-ACOUSTIC v4.2',
      samplingRate: '20 Hz continuous Doppler',
      meshProtocol: 'Ant-Colony LoRa 915MHz',
      batteryAutonomy: '18 months (hydro-solar trickle)',
      leadTimeGain: '54 minutes avg advance notice',
      packetSuccess: '99.98% multi-hop ACK',
      readings: [
        { label: 'Channel Velocity', value: '4.92 m/s (+185%)', status: 'alert' },
        { label: 'Headwater Depth', value: '3.84 m (Rising)', status: 'alert' },
        { label: 'Sub-GHz Mesh RSSI', value: '-74 dBm · 4 Peers', status: 'nominal' },
        { label: 'Acoustic SNR', value: '31.4 dB Clear', status: 'nominal' },
      ],
      waveform: [18, 22, 20, 26, 35, 52, 68, 84, 91, 88, 95, 92],
      summaryNotes:
        'When upstream gauge Node #01 detects rapid velocity gradient (>1.8 m/s²), neighboring acoustic buoys lock onto high-priority pheromone channels to bypass flooded valleys.',
    },
  },
  {
    id: 'urban-drainage',
    badge: 'STREET BUOY SWARM',
    title: 'Urban Drainage & Swarm Buoys',
    subtitle: 'Monitors street-level water rise & submerged vehicles',
    description:
      'Compact amphibious nodes stationed inside storm drains and underpasses float dynamically as street flooding begins, tracking curb depth and alerting motorists and residents away from inundated intersections.',
    highlightStat: '38 cm',
    highlightLabel: 'Curb inundation trigger',
    illustrationType: 'urban-drainage',
    telemetry: {
      nodeModel: 'SWARM-BUOY U2',
      samplingRate: '5 Hz dual ultrasonic + barometric',
      meshProtocol: 'Slime-Mold Redundant Relay',
      batteryAutonomy: '24 months + LiFePO4 cold pack',
      leadTimeGain: '36 minutes before garage intrusion',
      packetSuccess: '99.94% street-corridor mesh',
      readings: [
        { label: 'Underpass Depth', value: '0.62 m (Vehicle Hazard)', status: 'alert' },
        { label: 'Drain Backpressure', value: '14.2 kPa Surcharged', status: 'alert' },
        { label: 'Buoy Tilt Stability', value: '2.1° Upright', status: 'nominal' },
        { label: 'Active Relay Hops', value: '3 Hops to Gateway', status: 'nominal' },
      ],
      waveform: [12, 15, 19, 25, 31, 40, 48, 57, 63, 70, 74, 79],
      summaryNotes:
        'Slime-mold path optimization dynamically reinforces dry rooftop and lamp-post relays whenever street-level manhole nodes become submerged beneath murky stormwater.',
    },
  },
  {
    id: 'coastal-surge',
    badge: 'OFFLINE RESCUE BEACON',
    title: 'Coastal Surge & Offline Rescue Beacons',
    subtitle: 'Broadcasts local SOS & evacuation coordinates',
    description:
      'When power grids and cellular towers fail during storm surges, coastal beacons switch into autonomous micro-cell mode—pushing offline evacuation coordinates and rooftop SOS relays straight to nearby phones.',
    highlightStat: '4.2 km',
    highlightLabel: 'Direct beacon mesh reach',
    illustrationType: 'coastal-surge',
    telemetry: {
      nodeModel: 'AEGIS-BEACON S9',
      samplingRate: '10 Hz tidal + wind-barometer',
      meshProtocol: 'Dual LoRa + BLE Emergency Broadcast',
      batteryAutonomy: '14 days blackout reserve',
      leadTimeGain: '78 minutes pre-landfall dispatch',
      packetSuccess: '100% localized SOS relay',
      readings: [
        { label: 'Tidal Surge Anomaly', value: '+2.15 m Above MHHW', status: 'alert' },
        { label: 'Grid & Cell Backhaul', value: 'OFFLINE · Mesh Active', status: 'alert' },
        { label: 'Offline BLE Beacons', value: '1,480 Phones Reached', status: 'nominal' },
        { label: 'Rescue Boat Transponder', value: 'Locked · Sector 5', status: 'nominal' },
      ],
      waveform: [24, 28, 34, 45, 58, 71, 79, 86, 90, 94, 96, 98],
      summaryNotes:
        'Each beacon establishes a zero-internet local Wi-Fi/BLE emergency captive message and exchanges encrypted GPS distress coordinates with rescue watercraft via sub-GHz hopping.',
    },
  },
];

export const REGIONS: RegionInfo[] = [
  {
    id: 'zone-01',
    zoneCode: 'ZONE-01',
    name: 'Upper Gorge Tributary',
    shortLabel: 'UPPER GORGE',
    risk: 'WATCH',
    crestEta: '68 mins',
    waterDelta: '+1.1m',
    activeNodes: 14,
    totalNodes: 14,
    enrolledDevices: '3,840',
    evacuationShelter: 'Timberline Community Hall',
    evacuationRoute: 'N. Ridge Trail -> Route 9 Northbound',
    meshCode: 'MESH-SOS-Z01-442C',
    checkpoints: [
      'Upstream weir velocity up +1.1m over 40 minutes via Node #02',
      '14 solar-hydro acoustic sensors operating at 99% mesh consensus',
      'Watch advisories queued for 3,840 downstream mobile subscribers',
    ],
    badgePos: { x: 142, y: 118 },
    sensorDots: [
      { x: 96, y: 90 },
      { x: 170, y: 152 },
      { x: 112, y: 174 },
    ],
    svgPath: 'M34,42 L248,34 L276,176 L178,224 L42,190 Z',
  },
  {
    id: 'zone-02',
    zoneCode: 'ZONE-02',
    name: 'Bridge Corridor',
    shortLabel: 'BRIDGE CORRIDOR',
    risk: 'HIGH ALERT',
    crestEta: '28 mins',
    waterDelta: '+2.1m',
    activeNodes: 17,
    totalNodes: 18,
    enrolledDevices: '9,610',
    evacuationShelter: 'Northside High School Gym',
    evacuationRoute: 'Crossway Overpass -> Civic Hill Blvd',
    meshCode: 'MESH-SOS-Z02-719E',
    checkpoints: [
      'Bridge pier scour sensors recorded +2.1m rise via Swarm Node #07',
      'Tower #2 offline; pheromone routing locked onto Hillside Relay #08',
      'Immediate SMS & Push reroute alerts sent to 9,610 commuters & residents',
    ],
    badgePos: { x: 356, y: 116 },
    sensorDots: [
      { x: 304, y: 92, alert: true },
      { x: 392, y: 148, alert: true },
      { x: 324, y: 182 },
    ],
    svgPath: 'M248,34 L466,44 L448,202 L276,176 Z',
  },
  {
    id: 'zone-03',
    zoneCode: 'ZONE-03',
    name: 'East Embankment',
    shortLabel: 'EAST EMBANKMENT',
    risk: 'WATCH',
    crestEta: '52 mins',
    waterDelta: '+0.9m',
    activeNodes: 12,
    totalNodes: 12,
    enrolledDevices: '6,150',
    evacuationShelter: 'St. Jude Elevated Campus',
    evacuationRoute: 'Oakridge Terrace -> East Crest Park',
    meshCode: 'MESH-SOS-Z03-305B',
    checkpoints: [
      'Soil saturation probes reached 88% capacity along East Levee',
      'Autonomous drainage buoys cleared 2 clogged culvert alarms',
      'Pre-flood readiness notifications delivered to 6,150 mobile devices',
    ],
    badgePos: { x: 560, y: 138 },
    sensorDots: [
      { x: 510, y: 95 },
      { x: 604, y: 162 },
      { x: 525, y: 192 },
    ],
    svgPath: 'M466,44 L658,68 L636,232 L448,202 Z',
  },
  {
    id: 'zone-04',
    zoneCode: 'ZONE-04',
    name: 'River Basin B',
    shortLabel: 'RIVER BASIN B',
    risk: 'HIGH ALERT',
    crestEta: '38 mins',
    waterDelta: '+1.8m',
    activeNodes: 19,
    totalNodes: 20,
    enrolledDevices: '14,200',
    evacuationShelter: 'Westview Civic Arena (Elev. +24m)',
    evacuationRoute: 'Maple St -> North Overpass -> Westview Hill',
    meshCode: 'MESH-SOS-Z04-891A',
    checkpoints: [
      'Upstream river level +1.8m detected by Swarm Node #14',
      'Self-healing mesh rerouted around offline substation',
      'Pre-flood SMS & Push warnings dispatched to 14,200 registered mobile devices',
    ],
    badgePos: { x: 252, y: 294 },
    sensorDots: [
      { x: 158, y: 264, alert: true },
      { x: 274, y: 342, alert: true },
      { x: 348, y: 272, alert: true },
    ],
    svgPath: 'M42,190 L178,224 L276,176 L448,202 L404,382 L106,374 Z',
  },
  {
    id: 'zone-05',
    zoneCode: 'ZONE-05',
    name: 'Old Harbor Flats',
    shortLabel: 'OLD HARBOR FLATS',
    risk: 'HIGH ALERT',
    crestEta: '24 mins',
    waterDelta: '+2.3m',
    activeNodes: 15,
    totalNodes: 16,
    enrolledDevices: '11,480',
    evacuationShelter: 'Harbor Heights Ferry Terminal',
    evacuationRoute: 'Beacon Ave -> Harbor Stairway North',
    meshCode: 'MESH-SOS-Z05-982D',
    checkpoints: [
      'Combined tidal surge & runoff measured at +2.3m at Pier Buoy #19',
      'Local cellular mast flooded; Offline Rescue Beacons broadcasting SOS',
      '11,480 mobile alerts pushed with rooftop beacon & boat rescue pin',
    ],
    badgePos: { x: 528, y: 318 },
    sensorDots: [
      { x: 462, y: 266, alert: true },
      { x: 564, y: 356, alert: true },
      { x: 608, y: 288 },
    ],
    svgPath: 'M448,202 L636,232 L646,396 L404,382 Z',
  },
  {
    id: 'zone-06',
    zoneCode: 'ZONE-06',
    name: 'Ridge Shelter District',
    shortLabel: 'RIDGE SHELTER',
    risk: 'NORMAL',
    crestEta: 'No flood risk',
    waterDelta: '+0.1m',
    activeNodes: 10,
    totalNodes: 10,
    enrolledDevices: '4,920',
    evacuationShelter: 'Regional Command & Medical Hub',
    evacuationRoute: 'All corridors open for incoming evacuees',
    meshCode: 'MESH-SOS-Z06-104F',
    checkpoints: [
      'High-elevation terrain nominal; drainage channels at 22% capacity',
      'Serving as primary elevated LoRaWAN & satellite uplink backbone',
      'Shelter readiness confirmed for 4,920 residents and Zone-04 evacuees',
    ],
    badgePos: { x: 350, y: 422 },
    sensorDots: [
      { x: 224, y: 416 },
      { x: 486, y: 424 },
    ],
    svgPath: 'M106,374 L404,382 L646,396 L592,462 L138,462 Z',
  },
];

import { useRef, useState } from 'react';
import { GlobalProvider } from './context/GlobalContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TelemetrySplitSection } from './components/TelemetrySplitSection';
import { SwarmWalkthroughModal } from './components/SwarmWalkthroughModal';
import { MeshSimulatorSection } from './components/MeshSimulatorSection';
import { FloodTimeMachineSection } from './components/FloodTimeMachineSection';
import { FloodScenariosSection } from './components/FloodScenariosSection';
import { RegionalRiskMapSection } from './components/RegionalRiskMapSection';
import { PreparednessGuideSection } from './components/PreparednessGuideSection';
import { MobileAlertsFooterSection } from './components/MobileAlertsFooterSection';
import { MESH_NODES } from './data/swarmData';

const PRIMARY_COLLAPSE_IDS = MESH_NODES.filter(
  (n) => n.isPrimaryCollapseTarget
).map((n) => n.id);

export function App() {
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [stormActive, setStormActive] = useState(false);
  const [disabledNodes, setDisabledNodes] = useState<Set<string>>(
    () => new Set()
  );
  const [selectedZoneId, setSelectedZoneId] = useState('zone-04');
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToAlerts = () => {
    scrollToSection('mobile-alerts');
    setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 550);
  };

  const handleToggleStorm = (next: boolean) => {
    setStormActive(next);
    setDisabledNodes((prev) => {
      const updated = new Set(prev);
      if (next) {
        for (const id of PRIMARY_COLLAPSE_IDS) updated.add(id);
      } else {
        for (const id of PRIMARY_COLLAPSE_IDS) updated.delete(id);
      }
      return updated;
    });
  };

  const handleSimulateBlackoutFromHero = () => {
    handleToggleStorm(true);
    scrollToSection('live-mesh');
  };

  const handleToggleNode = (nodeId: string) => {
    setDisabledNodes((prev) => {
      const updated = new Set(prev);
      if (updated.has(nodeId)) {
        updated.delete(nodeId);
      } else {
        updated.add(nodeId);
      }
      return updated;
    });
  };

  const handleResetMesh = () => {
    setStormActive(false);
    setDisabledNodes(new Set());
  };

  const handleSyncPrimaryFlood = (submergedIds: string[], towerDown: boolean) => {
    setStormActive(towerDown);
    setDisabledNodes((prev) => {
      const updated = new Set(prev);
      for (const id of PRIMARY_COLLAPSE_IDS) updated.delete(id);
      for (const id of submergedIds) updated.add(id);
      return updated;
    });
  };

  const handleEnrollZone = (regionId: string) => {
    setSelectedZoneId(regionId);
    handleJumpToAlerts();
  };

  return (
    <GlobalProvider>
      <div className="min-h-screen bg-[#F4F4F2] text-[#23262F]">
      <Navbar onGetAlerts={handleJumpToAlerts} />

      <main>
        <HeroSection
          onRegisterAlerts={handleJumpToAlerts}
          onSimulateBlackout={handleSimulateBlackoutFromHero}
        />

        <TelemetrySplitSection
          onOpenWalkthrough={() => setWalkthroughOpen(true)}
          onExploreArchitecture={() => scrollToSection('live-mesh')}
        />

        <MeshSimulatorSection
          stormActive={stormActive}
          onToggleStorm={handleToggleStorm}
          disabledNodes={disabledNodes}
          onToggleNode={handleToggleNode}
          onSyncPrimaryFlood={handleSyncPrimaryFlood}
          onResetMesh={handleResetMesh}
        />

        <FloodTimeMachineSection />

        <FloodScenariosSection />

        <RegionalRiskMapSection
          selectedRegionId={selectedZoneId}
          onSelectRegion={setSelectedZoneId}
          onEnrollZone={handleEnrollZone}
        />

        <PreparednessGuideSection />

        <MobileAlertsFooterSection
          selectedZoneId={selectedZoneId}
          onSelectZoneId={setSelectedZoneId}
          phoneInputRef={phoneInputRef}
        />
      </main>

      <SwarmWalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        onJumpToSimulator={() => scrollToSection('live-mesh')}
      />
      </div>
    </GlobalProvider>
  );
}

export default App;

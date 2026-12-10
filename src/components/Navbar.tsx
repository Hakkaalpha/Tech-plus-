import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, BellRing, ArrowUp, Globe } from 'lucide-react';
import { GLOBAL_REGIONS, LANGUAGES, type LanguageCode } from '../data/globalConfig';
import { useGlobal } from '../context/GlobalContext';

interface NavbarProps {
  onGetAlerts: () => void;
}

export const SwarmLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        width="36"
        height="36"
        rx="10"
        fill={dark ? '#FFFFFF' : '#2B3270'}
        fillOpacity={dark ? 0.14 : 1}
      />
      <path
        d="M6.5 21.5C10.5 17.5 14 17.5 18 21.5C22 25.5 25.5 25.5 29.5 21.5"
        stroke="#6FA8DC"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M6.5 26.5C10.5 23.2 14 23.2 18 26.5C22 29.8 25.5 29.8 29.5 26.5"
        stroke="#F9D8A7"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M11.5 14L18 9.5L24.5 14"
        stroke={dark ? '#FFFFFF' : '#FFFFFF'}
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <circle cx="11.5" cy="14" r="2.2" fill="#6FA8DC" />
      <circle cx="24.5" cy="14" r="2.2" fill="#6FA8DC" />
      <circle
        cx="18"
        cy="9.5"
        r="3.1"
        fill="#4B4EFC"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
    </svg>
    <div className="flex flex-col leading-none">
      <span
        className={`font-display text-base sm:text-lg font-extrabold tracking-[-0.03em] ${
          dark ? 'text-white' : 'text-[#23262F]'
        }`}
      >
        TECH PLUS
      </span>
      <span
        className={`text-[9px] font-bold tracking-[0.2em] uppercase mt-0.5 ${
          dark ? 'text-[#F9D8A7]' : 'text-[#3D6B99]'
        }`}
      >
        AEGIS MESH NETWORK
      </span>
    </div>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({ onGetAlerts }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, region, setRegionId, unitSystem, setUnitSystem, t } =
    useGlobal();

  const navLinks = [
    { label: t.navMesh, href: '#live-mesh' },
    { label: t.navGuide, href: '#flood-guide' },
    { label: t.navMap, href: '#risk-map' },
    { label: t.navAlerts, href: '#mobile-alerts' },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      setShowBackTop(window.scrollY > 680);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F4F4F2]/90 backdrop-blur-md border-b border-[#23262F]/8 py-3 shadow-sm'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Top Reading & Telemetry Progress Line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#4B4EFC] via-[#6FA8DC] to-[#FF5A5F]"
        />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#top" aria-label="Tech Plus Home">
          <SwarmLogo />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[10.5px] xl:text-[11px] font-bold tracking-[0.11em] xl:tracking-[0.13em] uppercase text-[#23262F]/80 hover:text-[#4B4EFC] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
          {/* Global Region / ISM Band Switcher */}
          <div
            title={region.label}
            className="hidden md:inline-flex items-center gap-1 h-8 rounded-full bg-white/90 border border-[#23262F]/12 px-2.5 shadow-xs shrink-0 whitespace-nowrap"
          >
            <Globe className="w-3.5 h-3.5 text-[#4B4EFC] shrink-0" />
            <select
              aria-label="Select global region and LoRa band"
              value={region.id}
              onChange={(e) => setRegionId(e.target.value)}
              className="bg-transparent text-[11px] font-bold text-[#23262F] focus:outline-none cursor-pointer whitespace-nowrap"
            >
              {GLOBAL_REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.shortCode}
                </option>
              ))}
            </select>
          </div>

          {/* Language Switcher */}
          <div className="hidden sm:inline-flex items-center h-8 rounded-full bg-white/90 border border-[#23262F]/12 px-2.5 shadow-xs shrink-0 whitespace-nowrap">
            <select
              aria-label="Select language"
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="bg-transparent text-[11px] font-bold text-[#23262F] focus:outline-none cursor-pointer whitespace-nowrap"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
          </div>

          {/* Metric / Imperial Unit Toggle */}
          <div
            role="group"
            aria-label="Measurement units"
            className="hidden lg:inline-flex items-center h-8 rounded-full bg-white/90 border border-[#23262F]/12 p-0.5 shadow-xs shrink-0"
          >
            {(
              [
                { id: 'metric', label: 'm' },
                { id: 'imperial', label: 'ft' },
              ] as const
            ).map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnitSystem(u.id)}
                className={`rounded-full px-2 py-1 text-[10px] font-extrabold uppercase transition-colors cursor-pointer ${
                  unitSystem === u.id
                    ? 'bg-[#2B3270] text-white'
                    : 'text-[#23262F]/65 hover:text-[#23262F]'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onGetAlerts}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#4B4EFC] px-4 xl:px-5 py-2 text-xs font-bold tracking-wide text-white shadow-pill hover:bg-[#3A3DE8] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <BellRing className="w-3.5 h-3.5" />
            {t.ctaGetAlerts}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/85 border border-[#23262F]/10 text-[#23262F] shadow-sm cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl bg-white p-5 shadow-card border border-[#23262F]/8"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-xs font-bold tracking-[0.14em] uppercase text-[#23262F] hover:text-[#4B4EFC] border-b border-[#23262F]/6 last:border-none"
                >
                  {item.label}
                </a>
              ))}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <select
                  aria-label="Mobile region selector"
                  value={region.id}
                  onChange={(e) => setRegionId(e.target.value)}
                  className="rounded-xl bg-[#F4F4F2] px-3 py-2 text-xs font-bold text-[#23262F]"
                >
                  {GLOBAL_REGIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Mobile language selector"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as LanguageCode)}
                  className="rounded-xl bg-[#F4F4F2] px-3 py-2 text-xs font-bold text-[#23262F]"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label} ({l.native})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#F4F4F2] px-3 py-2">
                <span className="text-xs font-bold text-[#23262F]/75">Units</span>
                <div className="inline-flex gap-1">
                  {(['metric', 'imperial'] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnitSystem(u)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        unitSystem === u
                          ? 'bg-[#2B3270] text-white'
                          : 'text-[#23262F]/70'
                      }`}
                    >
                      {u === 'metric' ? 'Metric (m)' : 'Imperial (ft)'}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onGetAlerts();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#4B4EFC] px-5 py-3 text-xs font-bold text-white shadow-pill cursor-pointer"
              >
                <BellRing className="w-3.5 h-3.5" />
                {t.ctaGetAlerts}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* Floating Quick Back-to-Top Pill */}
      <AnimatePresence>
        {showBackTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full bg-[#2B3270] px-4 py-2.5 text-xs font-bold text-white shadow-lg border border-white/15 hover:bg-[#4B4EFC] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  Navigation,
  PhoneCall,
  Radio,
  Smartphone,
  Volume2,
  VolumeX,
  WifiOff,
  AlertTriangle,
  Loader2,
} from 'lucide-react';
import { REGIONS } from '../data/swarmData';
import { DIAL_CODES, formatElevation, localizeMetricText } from '../data/globalConfig';
import { useGlobal } from '../context/GlobalContext';
import { SwarmLogo } from './Navbar';

interface MobileAlertsFooterSectionProps {
  selectedZoneId: string;
  onSelectZoneId: (id: string) => void;
  phoneInputRef: React.RefObject<HTMLInputElement>;
}

const ALERT_CHANNELS = [
  { id: 'SMS', label: 'SMS Alert' },
  { id: 'WhatsApp/Push', label: 'WhatsApp / Push' },
  { id: 'Offline Mesh Beacon', label: 'Offline Mesh Beacon' },
] as const;

function playEmergencyChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const tones = [880, 660, 880, 987.77];
    tones.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.14);
      gain.gain.setValueAtTime(0.001, now + i * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 0.13);
    });

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio context blocks in restricted environments
  }
}

export const MobileAlertsFooterSection: React.FC<
  MobileAlertsFooterSectionProps
> = ({ selectedZoneId, onSelectZoneId, phoneInputRef }) => {
  const { region: globalRegion, unitSystem, t } = useGlobal();
  const [dialCode, setDialCode] = useState(globalRegion.dialCode);
  const [phoneNumber, setPhoneNumber] = useState(globalRegion.phonePlaceholder);
  const [channels, setChannels] = useState<string[]>([
    'SMS',
    'WhatsApp/Push',
    'Offline Mesh Beacon',
  ]);
  const [enrolled, setEnrolled] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sendingSms, setSendingSms] = useState(false);
  const [smsFeedback, setSmsFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [alertTriggerKey, setAlertTriggerKey] = useState(0);
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const [showRouteDetails, setShowRouteDetails] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [phoneTab, setPhoneTab] = useState<'alert' | 'radar'>('alert');
  const [sosBroadcasting, setSosBroadcasting] = useState(false);
  const [sosPeople, setSosPeople] = useState<'1' | '2-4' | '5+'>('2-4');
  const [sosPriority, setSosPriority] = useState<'SAFE' | 'MEDICAL' | 'BOAT'>('BOAT');

  const baseRegion =
    REGIONS.find((r) => r.id === selectedZoneId) ?? REGIONS[3];
  const zoneOverride = globalRegion.zonesOverride[baseRegion.id];
  const rawMeters = parseFloat(baseRegion.waterDelta.replace('+', '').replace('m', ''));
  const selectedRegion = {
    ...baseRegion,
    name: zoneOverride?.name ?? baseRegion.name,
    shortLabel: zoneOverride?.shortLabel ?? baseRegion.shortLabel,
    evacuationShelter: localizeMetricText(
      zoneOverride?.shelter ?? baseRegion.evacuationShelter,
      unitSystem
    ),
    evacuationRoute: zoneOverride?.route ?? baseRegion.evacuationRoute,
    waterDelta: Number.isFinite(rawMeters)
      ? formatElevation(rawMeters, unitSystem)
      : baseRegion.waterDelta,
  };

  const localTimeStr = new Intl.DateTimeFormat(globalRegion.locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  useEffect(() => {
    setShowRouteDetails(false);
  }, [selectedZoneId]);

  useEffect(() => {
    setDialCode(globalRegion.dialCode);
    setPhoneNumber(globalRegion.phonePlaceholder);
    setEnrolled(false);
    setSmsFeedback(null);
  }, [globalRegion.id, globalRegion.dialCode, globalRegion.phonePlaceholder]);

  const toggleChannel = (channelId: string) => {
    setChannels((prev) =>
      prev.includes(channelId)
        ? prev.length > 1
          ? prev.filter((c) => c !== channelId)
          : prev
        : [...prev, channelId]
    );
  };

  const formatFullE164 = () => {
    const trimmed = phoneNumber.trim();
    if (trimmed.startsWith('+')) {
      return `+${trimmed.replace(/\D/g, '')}`;
    }
    const localDigits = trimmed.replace(/\D/g, '').replace(/^0+/, '');
    return `${dialCode}${localDigits}`;
  };

  const triggerPhonePreview = () => {
    setAlertTriggerKey((prev) => prev + 1);
    if (chimeEnabled) {
      playEmergencyChime();
    }
  };

  const handleTestRealAlert = async () => {
    triggerPhonePreview();
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid mobile number (at least 7 digits).');
      return;
    }
    setErrorMsg('');

    if (!channels.includes('SMS')) {
      setSmsFeedback({
        ok: true,
        text: 'Preview alert triggered on phone mockup (enable SMS Alert channel to dispatch a real text).',
      });
      return;
    }

    setSendingSms(true);
    setSmsFeedback(null);
    try {
      const res = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: formatFullE164(),
          zoneCode: selectedRegion.zoneCode,
          zoneName: selectedRegion.name,
          crestEta: selectedRegion.crestEta,
          waterDelta: selectedRegion.waterDelta,
          evacuationShelter: selectedRegion.evacuationShelter,
          evacuationRoute: selectedRegion.evacuationRoute,
          meshCode: selectedRegion.meshCode,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (res.ok && data.ok) {
        setSmsFeedback({
          ok: true,
          text: data.message || 'Real pre-flood alert SMS queued via Twilio.',
        });
      } else {
        setSmsFeedback({
          ok: false,
          text: data.error || `SMS delivery failed (${res.status}).`,
        });
      }
    } catch {
      setSmsFeedback({
        ok: false,
        text: 'Network error reaching /api/send-sms.',
      });
    } finally {
      setSendingSms(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid mobile number (at least 7 digits).');
      return;
    }
    setErrorMsg('');
    triggerPhonePreview();
    setSendingSms(true);
    setSmsFeedback(null);

    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: formatFullE164(),
          zoneCode: selectedRegion.zoneCode,
          zoneName: selectedRegion.name,
          loraBand: globalRegion.loraBand,
          channels,
          evacuationShelter: selectedRegion.evacuationShelter,
          meshCode: selectedRegion.meshCode,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (res.ok && data.ok) {
        setEnrolled(true);
        setSmsFeedback({
          ok: true,
          text: data.message || 'Enrolled and confirmation SMS queued.',
        });
      } else {
        setEnrolled(false);
        setSmsFeedback({
          ok: false,
          text: data.error || `Enrollment SMS failed (${res.status}).`,
        });
      }
    } catch {
      setEnrolled(false);
      setSmsFeedback({
        ok: false,
        text: 'Network error reaching /api/enroll.',
      });
    } finally {
      setSendingSms(false);
    }
  };

  const handleCopyMeshCode = () => {
    navigator.clipboard?.writeText(selectedRegion.meshCode).catch(() => {});
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <>
      {/* Section G: Pre-Flood Mobile Warning Enrollment & Live Phone Preview */}
      <section id="mobile-alerts" className="pt-20 sm:pt-24 pb-12 bg-[#F4F4F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B4EFC]">
              PRE-FLOOD MOBILE WARNING SYSTEM · E.164 GLOBAL SMS &amp; MESH
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#23262F] mt-2">
              {t.alertsHeading}
            </h2>
            <p className="mt-4 text-base text-[#23262F]/75">
              {t.alertsSub}
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-card border border-[#23262F]/8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Enrollment Form */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#4B4EFC]/10 px-3.5 py-1.5 text-xs font-bold text-[#4B4EFC] mb-4">
                <BellRing className="w-3.5 h-3.5" />
                Zero-Latency Resident Alert Registry
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#23262F]">
                Enroll Your Neighborhood Phone
              </h3>
              <p className="mt-2 text-sm text-[#23262F]/70">
                Receive localized flood crest ETAs, safe evacuation paths, and
                offline rescue relay codes automatically.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Zone/District Selector */}
                <div>
                  <label
                    htmlFor="zone-select"
                    className="block text-xs font-bold uppercase tracking-wider text-[#23262F]/75 mb-2"
                  >
                    Zone / District
                  </label>
                  <select
                    id="zone-select"
                    value={selectedZoneId}
                    onChange={(e) => {
                      onSelectZoneId(e.target.value);
                      setEnrolled(false);
                    }}
                    className="w-full rounded-2xl bg-[#F4F4F2] border border-[#23262F]/12 px-4 py-3.5 text-sm font-semibold text-[#23262F] focus:outline-none focus:ring-2 focus:ring-[#4B4EFC]"
                  >
                    {REGIONS.map((region) => {
                      const zName =
                        globalRegion.zonesOverride[region.id]?.name ?? region.name;
                      return (
                        <option key={region.id} value={region.id}>
                          {region.zoneCode} — {zName} ({region.risk})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* International Mobile Number */}
                <div>
                  <label
                    htmlFor="mobile-number"
                    className="block text-xs font-bold uppercase tracking-wider text-[#23262F]/75 mb-2"
                  >
                    International Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country dial code"
                      value={dialCode}
                      onChange={(e) => {
                        setDialCode(e.target.value);
                        setEnrolled(false);
                      }}
                      className="rounded-2xl bg-[#F4F4F2] border border-[#23262F]/12 px-3 py-3.5 text-sm font-bold text-[#23262F] focus:outline-none focus:ring-2 focus:ring-[#4B4EFC] shrink-0"
                    >
                      {DIAL_CODES.map((d) => (
                        <option key={d.code} value={d.code}>
                          {d.code} ({d.country})
                        </option>
                      ))}
                    </select>
                    <input
                      ref={phoneInputRef}
                      id="mobile-number"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                        setErrorMsg('');
                        setEnrolled(false);
                      }}
                      placeholder={globalRegion.phonePlaceholder}
                      className="flex-1 min-w-0 rounded-2xl bg-[#F4F4F2] border border-[#23262F]/12 px-4 py-3.5 text-sm font-semibold text-[#23262F] focus:outline-none focus:ring-2 focus:ring-[#4B4EFC]"
                    />
                  </div>
                  {errorMsg && (
                    <p className="mt-1.5 text-xs font-semibold text-[#FF5A5F]">
                      {errorMsg}
                    </p>
                  )}
                </div>

                {/* Alert Channels */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#23262F]/75 mb-2.5">
                    Alert Delivery Channels
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {ALERT_CHANNELS.map((ch) => {
                      const active = channels.includes(ch.id);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => toggleChannel(ch.id)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer border ${
                            active
                              ? 'bg-[#4B4EFC] text-white border-[#4B4EFC] shadow-sm'
                              : 'bg-[#F4F4F2] text-[#23262F]/80 border-[#23262F]/10 hover:border-[#4B4EFC]'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                          {ch.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={sendingSms}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4B4EFC] px-6 py-3.5 text-sm font-bold text-white shadow-pill hover:bg-[#3A3DE8] disabled:opacity-65 transition-all cursor-pointer"
                  >
                    {sendingSms ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <BellRing className="w-4 h-4" />
                    )}
                    {sendingSms ? 'Dispatching SMS...' : t.activateBtn}
                  </button>

                  <button
                    type="button"
                    disabled={sendingSms}
                    onClick={handleTestRealAlert}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#23262F] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#FF5A5F] disabled:opacity-65 transition-colors cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" />
                    {t.testPhoneBtn}
                  </button>
                </div>

                <AnimatePresence>
                  {smsFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`rounded-2xl p-4 flex items-start gap-3 border ${
                        smsFeedback.ok
                          ? 'bg-[#10B981]/10 border-[#10B981]/30'
                          : 'bg-[#FF5A5F]/10 border-[#FF5A5F]/35'
                      }`}
                    >
                      {smsFeedback.ok ? (
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-[#FF5A5F] shrink-0 mt-0.5" />
                      )}
                      <div className="text-xs sm:text-sm text-[#23262F]">
                        {enrolled && smsFeedback.ok && (
                          <strong className="block font-bold mb-0.5">
                            Early Warnings Active for {selectedRegion.zoneCode} ({selectedRegion.name})
                          </strong>
                        )}
                        <span>{smsFeedback.text}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>

            {/* Right: Live Interactive Mobile Mockup */}
            <div className="lg:col-span-6 flex flex-col items-center">
              {/* Chime Toggle Pill Above Phone */}
              <div className="mb-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setChimeEnabled((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F2] border border-[#23262F]/10 px-4 py-1.5 text-xs font-bold text-[#23262F] hover:border-[#4B4EFC] transition-colors cursor-pointer"
                >
                  {chimeEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#4B4EFC]" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[#FF5A5F]" />
                  )}
                  Emergency Chime: {chimeEnabled ? 'ON' : 'MUTED'}
                </button>
                <span className="text-[11px] font-medium text-[#23262F]/60">
                  Interactive Phone Preview
                </span>
              </div>

              {/* Smartphone Frame with Vibration Shake Animation */}
              <motion.div
                key={alertTriggerKey}
                initial={alertTriggerKey > 0 ? { x: 0, rotate: 0 } : false}
                animate={
                  alertTriggerKey > 0
                    ? {
                        x: [0, -7, 7, -6, 6, -3, 3, 0],
                        rotate: [0, -1.2, 1.2, -0.8, 0.8, 0],
                      }
                    : {}
                }
                transition={{ duration: 0.55 }}
                className="relative w-full max-w-[330px] rounded-[42px] bg-[#23262F] p-3 shadow-2xl border-[3px] border-[#3D414F]"
              >
                {/* Vibration Visual Wave Bars when Triggered */}
                {alertTriggerKey > 0 && (
                  <>
                    <motion.span
                      initial={{ opacity: 0.9, scale: 0.96 }}
                      animate={{ opacity: 0, scale: 1.07 }}
                      transition={{ duration: 0.7 }}
                      className="pointer-events-none absolute -inset-2 rounded-[48px] border-2 border-[#FF5A5F]"
                    />
                  </>
                )}

                {/* Screen Surface */}
                <div className="rounded-[32px] bg-[#171B3D] text-white overflow-hidden min-h-[470px] flex flex-col justify-between p-4 relative">
                  {/* Top Status Bar & Dynamic Island */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/80 px-1">
                      <span>{localTimeStr}</span>
                      <div className="w-20 h-5 rounded-full bg-[#0E1128]" />
                      <span className="inline-flex items-center gap-1 text-[#F9D8A7] font-bold">
                        <WifiOff className="w-3 h-3 text-[#FF5A5F]" />
                        {globalRegion.shortCode}
                      </span>
                    </div>

                    {/* Offline Mesh Relay Status */}
                    <div className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-1 px-3 text-[10px] font-bold text-[#F9D8A7] w-fit mx-auto">
                      <Radio className="w-3 h-3 text-[#4B4EFC]" />
                      CELLULAR OFFLINE · AEGIS MESH RELAY
                    </div>

                    {/* Interactive Phone Mode Tabs */}
                    <div className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-[#2B3270] p-1">
                      {(
                        [
                          { id: 'alert', label: 'Alert Card' },
                          { id: 'radar', label: 'Offline SOS Radar' },
                        ] as const
                      ).map((tab) => {
                        const active = phoneTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPhoneTab(tab.id)}
                            className={`relative rounded-full py-1.5 text-[10px] font-bold transition-colors cursor-pointer ${
                              active ? 'text-white' : 'text-white/60 hover:text-white'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="phonePreviewTab"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-[#4B4EFC]"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {phoneTab === 'alert' ? (
                      /* Emergency Alert Notification Card */
                      <motion.div
                        key={`notif-${selectedRegion.id}-${alertTriggerKey}`}
                        initial={{ scale: 0.96, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className="mt-3.5 rounded-2xl bg-white text-[#23262F] p-4 shadow-lg"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            TECH PLUS PRE-ALERT
                          </span>
                          <span className="text-[10px] font-mono font-bold text-[#23262F]/50">
                            NOW
                          </span>
                        </div>

                        <h4 className="font-display text-base font-extrabold text-[#23262F] mt-1.5 leading-snug">
                          {selectedRegion.zoneCode}: {selectedRegion.name}
                        </h4>

                        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#FF5A5F]/10 px-3 py-2">
                          <span className="text-[11px] font-bold text-[#23262F]">
                            Flood Crest ETA
                          </span>
                          <span className="font-mono text-xs font-extrabold text-[#FF5A5F]">
                            {selectedRegion.crestEta} ({selectedRegion.waterDelta})
                          </span>
                        </div>

                        <p className="mt-2.5 text-xs text-[#23262F]/75 leading-relaxed">
                          Sensors detect rapid upstream surge. Move to upper
                          floor or shelter now before street inundation.
                        </p>

                        {/* Safe Evacuation Route Link */}
                        <button
                          type="button"
                          onClick={() => setShowRouteDetails((prev) => !prev)}
                          className="mt-3 w-full inline-flex items-center justify-between rounded-xl bg-[#4B4EFC] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#3A3DE8] transition-colors cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Navigation className="w-3.5 h-3.5" />
                            Safe Evacuation Route
                          </span>
                          <span>{showRouteDetails ? 'Hide' : 'Open ->'}</span>
                        </button>

                        <AnimatePresence>
                          {showRouteDetails && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2.5 rounded-xl bg-[#F4F4F2] p-2.5 text-[11px] text-[#23262F]">
                                <div className="font-bold flex items-center gap-1 text-[#2B3270]">
                                  <MapPin className="w-3 h-3 text-[#FF5A5F]" />
                                  {selectedRegion.evacuationShelter}
                                </div>
                                <div className="text-[#23262F]/75 mt-1">
                                  {selectedRegion.evacuationRoute}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ) : (
                      /* Offline Mesh SOS Radar & Zero-Internet Beacon Matrix View */
                      <motion.div
                        key="sos-radar"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3.5 rounded-2xl bg-[#2B3270]/90 border border-white/12 p-3.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="text-[#F9D8A7] font-bold">
                            OFFLINE SOS PACKET
                          </span>
                          <span className="text-[#10B981] font-bold">
                            3 RELAYS LOCKED
                          </span>
                        </div>

                        {/* Citizen Triage Controls */}
                        <div className="mt-2 grid grid-cols-2 gap-1.5 text-[9px] font-bold">
                          <div className="flex gap-1 bg-white/8 p-0.5 rounded-lg">
                            {(['1', '2-4', '5+'] as const).map((cnt) => (
                              <button
                                key={cnt}
                                type="button"
                                onClick={() => setSosPeople(cnt)}
                                className={`flex-1 rounded-md py-1 cursor-pointer ${
                                  sosPeople === cnt
                                    ? 'bg-[#4B4EFC] text-white'
                                    : 'text-white/65'
                                }`}
                              >
                                {cnt}p
                              </button>
                            ))}
                          </div>
                          <div className="flex gap-1 bg-white/8 p-0.5 rounded-lg">
                            {(['SAFE', 'MEDICAL', 'BOAT'] as const).map((pr) => (
                              <button
                                key={pr}
                                type="button"
                                onClick={() => setSosPriority(pr)}
                                className={`flex-1 rounded-md py-1 cursor-pointer ${
                                  sosPriority === pr
                                    ? 'bg-[#FF5A5F] text-white'
                                    : 'text-white/65'
                                }`}
                              >
                                {pr}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="my-2.5 flex items-center justify-between gap-2">
                          <svg
                            viewBox="0 0 180 120"
                            className="w-32 h-24 shrink-0"
                            aria-hidden="true"
                          >
                            <circle cx="90" cy="60" r="48" stroke="#6FA8DC" strokeOpacity="0.22" strokeWidth="1" fill="none" />
                            <circle cx="90" cy="60" r="28" stroke="#6FA8DC" strokeOpacity="0.3" strokeWidth="1" fill="none" />
                            {sosBroadcasting && (
                              <motion.circle
                                cx="90"
                                cy="60"
                                r="12"
                                stroke="#FF5A5F"
                                strokeWidth="2"
                                fill="none"
                                initial={{ r: 10, opacity: 0.9 }}
                                animate={{ r: [10, 48], opacity: [0.9, 0] }}
                                transition={{ duration: 1.4, repeat: Infinity }}
                              />
                            )}
                            <line x1="90" y1="60" x2="46" y2="28" stroke="#4B4EFC" strokeWidth="1.5" strokeDasharray="3 3" />
                            <line x1="90" y1="60" x2="140" y2="36" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
                            <line x1="90" y1="60" x2="132" y2="96" stroke="#F9D8A7" strokeWidth="1.5" strokeDasharray="3 3" />
                            <circle cx="46" cy="28" r="4.5" fill="#4B4EFC" />
                            <circle cx="140" cy="36" r="4.5" fill="#10B981" />
                            <circle cx="132" cy="96" r="4.5" fill="#F9D8A7" />
                            <circle
                              cx="90"
                              cy="60"
                              r="6.5"
                              fill={sosBroadcasting ? '#FF5A5F' : '#FFFFFF'}
                            />
                          </svg>

                          {/* Deterministic Zero-Internet Rescue Matrix */}
                          <div className="rounded-xl bg-white p-1.5 shrink-0">
                            <svg
                              width="56"
                              height="56"
                              viewBox="0 0 7 7"
                              aria-label="Offline rescue beacon optical matrix"
                            >
                              {Array.from({ length: 49 }).map((_, idx) => {
                                const r = Math.floor(idx / 7);
                                const c = idx % 7;
                                const corner =
                                  (r < 2 && c < 2) ||
                                  (r < 2 && c > 4) ||
                                  (r > 4 && c < 2);
                                const seed =
                                  selectedRegion.meshCode.charCodeAt(
                                    idx % selectedRegion.meshCode.length
                                  ) +
                                  sosPeople.charCodeAt(0) +
                                  sosPriority.charCodeAt(0);
                                const filled = corner || (seed + r * 3 + c * 5) % 2 === 0;
                                return filled ? (
                                  <rect
                                    key={idx}
                                    x={c}
                                    y={r}
                                    width="1"
                                    height="1"
                                    fill={corner ? '#4B4EFC' : '#23262F'}
                                  />
                                ) : null;
                              })}
                            </svg>
                          </div>
                        </div>

                        {sosBroadcasting && (
                          <div className="mb-2 rounded-lg bg-[#0E1128] px-2.5 py-1.5 font-mono text-[9px] text-[#6FA8DC] truncate">
                            TX [{selectedRegion.zoneCode}|{sosPeople}|{sosPriority}] → RELAY_08
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => setSosBroadcasting((prev) => !prev)}
                          className={`w-full rounded-xl py-2 px-3 text-xs font-bold transition-colors cursor-pointer ${
                            sosBroadcasting
                              ? 'bg-[#FF5A5F] text-white'
                              : 'bg-white text-[#23262F] hover:bg-[#F9D8A7]'
                          }`}
                        >
                          {sosBroadcasting
                            ? 'Broadcasting Offline SOS Pin...'
                            : 'Broadcast Offline SOS Beacon'}
                        </button>
                      </motion.div>
                    )}
                  </div>

                  {/* Offline Mesh Rescue Code Box */}
                  <div className="mt-4 rounded-2xl bg-[#2B3270] border border-white/12 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#F9D8A7]">
                        OFFLINE MESH RESCUE CODE
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyMeshCode}
                        className="inline-flex items-center gap-1 text-[10px] font-bold text-white/85 hover:text-white cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3 h-3 text-[#10B981]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <div className="font-mono text-sm font-bold text-white mt-1 tracking-wider">
                      {selectedRegion.meshCode}
                    </div>
                    <div className="text-[10px] text-white/65 mt-1">
                      Broadcasted via BLE/LoRa to nearby rescue boats
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Serene Twilight Riverscape Vector Illustration + Dark Indigo Footer */}
      <footer className="relative bg-[#2B3270] text-white overflow-hidden">
        {/* Twilight Transition Illustration */}
        <div className="w-full bg-[#F4F4F2]">
          <svg
            viewBox="0 0 1440 210"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-[130px] sm:h-[180px] lg:h-[210px] block"
            preserveAspectRatio="xMidYMax slice"
            role="img"
            aria-label="Serene twilight riverscape with drifting rescue boat"
          >
            <defs>
              <linearGradient id="twilightSky" x1="720" y1="0" x2="720" y2="160" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F4F4F2" />
                <stop offset="65%" stopColor="#F9D8A7" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#6FA8DC" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <rect width="1440" height="210" fill="url(#twilightSky)" />
            <circle cx="1040" cy="84" r="48" fill="#F9D8A7" />

            {/* Distant Twilight Hills */}
            <path
              d="M0 132L180 78L395 124L620 68L865 122L1120 72L1330 116L1440 94V165H0V132Z"
              fill="#3D6B99"
              fillOpacity="0.6"
            />
            <path
              d="M0 144C210 120 440 154 710 136C980 118 1210 146 1440 128V180H0V144Z"
              fill="#6FA8DC"
              fillOpacity="0.8"
            />

            {/* Gently Drifting Rescue Boat */}
            <motion.g
              animate={{ x: [0, 34, 0], y: [-2, 3, -2] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M620 142H722L706 160H634L620 142Z" fill="#FFFFFF" />
              <rect x="648" y="124" width="38" height="18" rx="4" fill="#FF5A5F" />
              <rect x="656" y="128" width="10" height="8" rx="1.5" fill="#F9D8A7" />
              <rect x="670" y="128" width="10" height="8" rx="1.5" fill="#F9D8A7" />
              {/* Beacon Light */}
              <motion.circle
                cx="667"
                cy="120"
                r="4"
                fill="#F9D8A7"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.g>

            {/* Dark Indigo Foreground Water Band Seamlessly Merging with Footer */}
            <path
              d="M0 162C220 150 470 176 740 160C1020 144 1240 170 1440 156V210H0V162Z"
              fill="#2B3270"
            />
          </svg>
        </div>

        {/* Dark Indigo Footer Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-10 border-b border-white/12">
            <div>
              <SwarmLogo dark />
              <p className="mt-3 text-sm text-white/70 max-w-md">
                Decentralized bio-inspired AI flood sensor mesh &amp; pre-flood
                mobile alert infrastructure engineered for total blackout
                resilience.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-[0.14em] text-white/80"
            >
              <a href="#live-mesh" className="hover:text-[#F9D8A7] transition-colors">
                {t.navMesh}
              </a>
              <a href="#flood-guide" className="hover:text-[#F9D8A7] transition-colors">
                {t.navGuide}
              </a>
              <a href="#risk-map" className="hover:text-[#F9D8A7] transition-colors">
                {t.navMap}
              </a>
              <a href="#mobile-alerts" className="hover:text-[#F9D8A7] transition-colors">
                {t.navAlerts}
              </a>
            </nav>

            {/* Regional & Global Emergency Hotline Badge */}
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-5 py-3.5">
              <div className="w-10 h-10 rounded-full bg-[#FF5A5F] flex items-center justify-center shrink-0">
                <PhoneCall className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F9D8A7]">
                  GLOBAL SOS · {globalRegion.emergencyNumber}
                </div>
                <div className="font-mono text-sm sm:text-base font-extrabold text-white">
                  {globalRegion.dispatchHotline}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <span>
              © {new Date().getFullYear()} TECH PLUS / AEGIS MESH Global Early-Warning Initiative · Built by Team Tech Plus.
            </span>
            <span>
              Multi-Band Sub-GHz ({globalRegion.loraBand}) · IP67 Solar Autonomous Telemetry
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};

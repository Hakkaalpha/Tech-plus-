import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, PowerOff, ShieldCheck, Clock, Check } from 'lucide-react';
import { useGlobal } from '../context/GlobalContext';

const CHECKLIST_ITEMS = [
  {
    id: 'power',
    icon: PowerOff,
    title: 'Shut Off Main Power & Gas Valves',
    body: 'Flip the main electrical breaker panel and close gas lines before ground-floor water makes contact with wiring.',
  },
  {
    id: 'stairs',
    icon: ArrowUpRight,
    title: 'Ascend Evacuation Stairs or Move to Ridge',
    body: 'Never walk or drive through flooded streets. Take the designated higher-ground corridor shown in your mobile alert, or move to upper floors with rooftop access.',
  },
  {
    id: 'beacon',
    icon: ShieldCheck,
    title: 'Keep Offline Mesh Beacon Active',
    body: 'Leave Bluetooth and Wi-Fi enabled on your phone—even with zero cell bars, nearby rooftop Swarm Beacons broadcast your rescue pin.',
  },
] as const;

export const PreparednessGuideSection: React.FC = () => {
  const [completedSteps, setCompletedSteps] = useState<string[]>(['power']);
  const { t } = useGlobal();

  const toggleChecklist = (id: string) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  return (
    <section id="flood-guide" className="py-20 sm:py-24 bg-[#F4F4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
        {/* Block 1: WHAT CAN WE DO? */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Copy Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5A5F]">
              PRE-FLOOD RESPONSE PROTOCOL
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] uppercase text-[#23262F] mt-2">
              {t.guideHeading1}
            </h2>
            <p className="mt-4 text-base text-[#23262F]/75 leading-relaxed">
              When a TECH PLUS pre-flood mobile warning reaches your phone,
              the minutes before water crests are decisive. Follow these
              structured household actions immediately upon receiving your alert:
            </p>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#3D6B99]">
                INTERACTIVE HOUSEHOLD CHECKLIST
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#4B4EFC] border border-[#23262F]/8">
                {completedSteps.length}/{CHECKLIST_ITEMS.length} Ready
              </span>
            </div>

            <div className="mt-3 space-y-3.5">
              {CHECKLIST_ITEMS.map((item) => {
                const checked = completedSteps.includes(item.id);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => toggleChecklist(item.id)}
                    aria-pressed={checked}
                    className={`w-full text-left flex items-start gap-4 rounded-2xl p-4 shadow-sm border transition-all cursor-pointer ${
                      checked
                        ? 'bg-white border-[#10B981]/40 ring-1 ring-[#10B981]/20'
                        : 'bg-white border-[#23262F]/6 hover:border-[#4B4EFC]/35'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#10B981] text-white'
                          : 'bg-[#4B4EFC]/10 text-[#4B4EFC]'
                      }`}
                    >
                      {checked ? (
                        <Check className="w-5 h-5 stroke-[2.5]" />
                      ) : (
                        <item.icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm sm:text-base font-extrabold text-[#23262F]">
                          {item.title}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                            checked ? 'text-[#10B981]' : 'text-[#23262F]/40'
                          }`}
                        >
                          {checked ? 'Checked' : 'Tap'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#23262F]/70 mt-1 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Flat-Vector Illustration Right: Home Evacuation Stairs, Shutoff & Rooftop Rescue Beacon */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-card border border-[#23262F]/6">
              <svg
                viewBox="0 0 560 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto rounded-2xl bg-[#F4F4F2]"
                role="img"
                aria-label="Illustration showing household flood evacuation stairs, breaker shutoff, rooftop rescue beacon, and submerged street hazard"
              >
                {/* Warm Sunrise Sky */}
                <circle cx="468" cy="84" r="52" fill="#F9D8A7" />

                {/* Cutaway Two-Story Home */}
                <rect x="78" y="138" width="234" height="196" rx="4" fill="#FFFFFF" stroke="#23262F" strokeWidth="2.5" />
                {/* Pitched Roof */}
                <polygon points="62,140 195,62 328,140" fill="#2B3270" />
                {/* Second Floor Divider */}
                <line x1="78" y1="236" x2="312" y2="236" stroke="#23262F" strokeWidth="2.5" />

                {/* Evacuation Stairs */}
                <path
                  d="M210 334V314H232V294H254V274H276V254H298V236"
                  stroke="#3D6B99"
                  strokeWidth="6"
                  strokeLinecap="square"
                />
                {/* Upward Evacuation Arrow */}
                <motion.path
                  d="M236 286L278 244M278 244H258M278 244V264"
                  stroke="#4B4EFC"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Electrical Breaker Panel (Shutoff Icon) */}
                <rect x="98" y="256" width="38" height="46" rx="5" fill="#F4F4F2" stroke="#23262F" strokeWidth="2" />
                <circle cx="117" cy="272" r="8" fill="#FF5A5F" />
                <line x1="117" y1="267" x2="117" y2="277" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
                <text x="117" y="295" textAnchor="middle" fill="#23262F" fontSize="8" fontWeight="800">
                  OFF
                </text>

                {/* Safe Upper Floor Room with Residents & Phone */}
                <rect x="102" y="164" width="66" height="48" rx="4" fill="#F9D8A7" fillOpacity="0.45" />
                {/* Person Silhouette 1 */}
                <circle cx="128" cy="182" r="7" fill="#23262F" />
                <path d="M117 212C117 200 139 200 139 212Z" fill="#4B4EFC" />
                {/* Person Silhouette 2 */}
                <circle cx="152" cy="186" r="6" fill="#23262F" />
                <path d="M142 212C142 202 162 202 162 212Z" fill="#FF5A5F" />

                {/* Rooftop Rescue Beacon */}
                <line x1="195" y1="62" x2="195" y2="28" stroke="#23262F" strokeWidth="3" />
                <circle cx="195" cy="24" r="6" fill="#FF5A5F" stroke="#FFFFFF" strokeWidth="2" />
                <motion.circle
                  cx="195"
                  cy="24"
                  r="18"
                  stroke="#FF5A5F"
                  strokeWidth="2"
                  initial={{ r: 10, opacity: 0.9 }}
                  animate={{ r: [10, 28], opacity: [0.9, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Submerged Vehicle Outside Warning */}
                <g transform="translate(362, 294)">
                  <path d="M10 24L24 6H82L100 24H116V40H2V24H10Z" fill="#FF5A5F" />
                  <rect x="30" y="10" width="22" height="12" rx="2" fill="#FFFFFF" />
                  <rect x="58" y="10" width="20" height="12" rx="2" fill="#FFFFFF" />
                  <circle cx="28" cy="40" r="10" fill="#23262F" />
                  <circle cx="92" cy="40" r="10" fill="#23262F" />
                </g>

                {/* Rising Floodwater Band */}
                <motion.path
                  d="M0 326C85 316 145 338 225 326C305 314 385 338 465 324C508 316 538 322 560 328V400H0V326Z"
                  fill="#6FA8DC"
                  fillOpacity="0.86"
                  animate={{ x: [-4, 4, -4] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                <path
                  d="M0 348C95 340 165 362 255 348C345 334 425 358 560 344V400H0V348Z"
                  fill="#3D6B99"
                />

                {/* Evacuation Route Signpost on Higher Ground */}
                <rect x="444" y="214" width="6" height="82" fill="#23262F" />
                <rect x="404" y="194" width="114" height="28" rx="6" fill="#4B4EFC" />
                <text x="461" y="212" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
                  HIGH GROUND →
                </text>
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Block 2: FLOOD PREVENTION & EARLY ACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Flat-Vector Illustration Left: 30-90 Min Early Lead-Time Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="rounded-3xl bg-white p-5 sm:p-6 shadow-card border border-[#23262F]/6">
              <svg
                viewBox="0 0 560 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto rounded-2xl bg-[#2B3270]"
                role="img"
                aria-label="Illustration showing how upstream community sensor buoys provide 30 to 90 minutes of advance warning before floodwater reaches neighborhoods"
              >
                {/* Elevation Ridge Slope */}
                <path
                  d="M0 120C95 120 140 164 235 196C325 226 420 236 560 236V380H0V120Z"
                  fill="#3D6B99"
                  fillOpacity="0.45"
                />

                {/* Upstream Sensor Buoy at T-90 Min */}
                <motion.g
                  transform="translate(88, 126)"
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <circle cx="0" cy="0" r="24" fill="#4B4EFC" fillOpacity="0.25" />
                  <circle cx="0" cy="0" r="12" fill="#4B4EFC" stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x="-46" y="-44" width="92" height="24" rx="12" fill="#FFFFFF" />
                  <text x="0" y="-28" textAnchor="middle" fill="#23262F" fontSize="9.5" fontWeight="800">
                    T-90 MIN SURGE
                  </text>
                </motion.g>

                {/* Mesh Signal Arc to Neighborhood */}
                <motion.path
                  d="M104 126Q220 42 318 118T458 186"
                  stroke="#F9D8A7"
                  strokeWidth="3"
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                  animate={{ strokeDashoffset: [0, -56] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                />

                {/* Relay Node Mid-Basin */}
                <g transform="translate(268, 86)">
                  <circle cx="0" cy="0" r="10" fill="#10B981" stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x="-48" y="-38" width="96" height="22" rx="11" fill="#10B981" />
                  <text x="0" y="-23.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">
                    T-60 MIN REROUTE
                  </text>
                </g>

                {/* Protected Neighborhood Homes + Mobile Alert */}
                <g transform="translate(382, 168)">
                  <rect x="0" y="18" width="54" height="46" fill="#FFFFFF" rx="2" />
                  <polygon points="-6,18 27,-4 60,18" fill="#6FA8DC" />
                  <rect x="68" y="24" width="46" height="40" fill="#F4F4F2" rx="2" />
                  <polygon points="62,24 91,6 120,24" fill="#F9D8A7" />

                  {/* Mobile Notification Pill */}
                  <rect x="-12" y="-48" width="144" height="32" rx="10" fill="#FF5A5F" />
                  <text x="60" y="-33" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
                    PHONE ALERT RECEIVED
                  </text>
                  <text x="60" y="-22" textAnchor="middle" fill="#F9D8A7" fontSize="8.5" fontWeight="700">
                    30–90 MIN EVACUATION WINDOW
                  </text>
                </g>

                {/* Flood Barrier / Sandbag Protection Wall */}
                <g transform="translate(332, 224)">
                  <rect x="0" y="0" width="24" height="12" rx="4" fill="#F9D8A7" />
                  <rect x="20" y="0" width="24" height="12" rx="4" fill="#E8C28B" />
                  <rect x="10" y="-10" width="24" height="12" rx="4" fill="#F9D8A7" />
                </g>

                {/* Controlled Rising River Channel */}
                <path
                  d="M0 264C120 250 220 282 325 270C425 258 490 278 560 270V380H0V264Z"
                  fill="#6FA8DC"
                  fillOpacity="0.88"
                />
                <path
                  d="M0 302C140 290 260 322 395 304C475 294 525 312 560 306V380H0V302Z"
                  fill="#3D6B99"
                />

                {/* Bottom Timeline Bar */}
                <rect x="34" y="330" width="492" height="30" rx="15" fill="#23262F" fillOpacity="0.65" />
                <text x="88" y="349" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                  1. Buoy Detects Surge
                </text>
                <text x="275" y="349" textAnchor="middle" fill="#F9D8A7" fontSize="9.5" fontWeight="700">
                  2. Swarm Reroutes &lt;4.2s
                </text>
                <text x="456" y="349" textAnchor="middle" fill="#6FA8DC" fontSize="9.5" fontWeight="700">
                  3. Calm Neighborhood Action
                </text>
              </svg>
            </div>
          </motion.div>

          {/* Editorial Copy Right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4B4EFC]">
              COMMUNITY EARLY ACTION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] uppercase text-[#23262F] mt-2">
              {t.guideHeading2}
            </h2>
            <p className="mt-4 text-base text-[#23262F]/75 leading-relaxed">
              Minutes save lives and homes. By placing autonomous bio-inspired
              buoys miles upstream in tributaries, storm culverts, and bridge
              piers, communities gain a verified{' '}
              <strong className="text-[#23262F]">30–90 minute lead time</strong>{' '}
              before floodwater ever reaches neighborhood curbs.
            </p>
            <p className="mt-4 text-base text-[#23262F]/75 leading-relaxed">
              That window turns chaotic midnight rescues into calm early
              action: deploying door floodgates, relocating vehicles out of
              low-lying garages, clearing storm drains, and evacuating vulnerable
              neighbors well ahead of grid blackouts.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm border border-[#23262F]/6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#4B4EFC]">
                  <Clock className="w-4 h-4" />
                  30–90 Min Lead Window
                </div>
                <p className="mt-2 text-sm text-[#23262F]/75 leading-relaxed">
                  Upstream acoustic detection outpaces flood wave propagation by
                  up to 90 minutes.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm border border-[#23262F]/6">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FF5A5F]">
                  <ShieldCheck className="w-4 h-4" />
                  Community-Maintained
                </div>
                <p className="mt-2 text-sm text-[#23262F]/75 leading-relaxed">
                  Solar-charged nodes deploy in 15 minutes on bridges, lamp
                  posts, and drainage gates.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

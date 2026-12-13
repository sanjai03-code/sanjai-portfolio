import type { ProjectVisualVariant } from '../types/portfolio';

interface ProjectPreviewProps {
  variant: ProjectVisualVariant;
  title: string;
}

/**
 * Renders a bespoke, distinct editorial preview composition for each project.
 */
export function ProjectPreview({ variant, title }: ProjectPreviewProps) {
  switch (variant) {
    case 'fintrust':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#171614] p-5 text-[#FBF8F3]"
        >
          <div className="flex items-center justify-between border-b border-[#FBF8F3]/12 pb-3 font-mono text-[10px] tracking-[0.16em] text-[#DED7CB]/70 uppercase">
            <span>FINTRUST // RISK MONITOR</span>
            <span className="flex items-center gap-1.5 text-[#FF5500]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
              LIVE AUDIT
            </span>
          </div>

          <div className="my-4 space-y-2.5">
            {[
              { id: 'TXN-8492', label: 'Wire Settlement', status: 'VERIFIED', tone: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10' },
              { id: 'TXN-8495', label: 'Cross-Region Spike', status: 'FLAGGED', tone: 'text-[#FF7A33] border-[#FF5500]/50 bg-[#FF5500]/15' },
              { id: 'TXN-8498', label: 'Merchant Batch', status: 'CLEARED', tone: 'text-[#DED7CB] border-[#FBF8F3]/20 bg-[#FBF8F3]/5' },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between border border-[#FBF8F3]/12 bg-[#21201D] px-3 py-2 font-mono text-[11px]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#DED7CB]/50">{row.id}</span>
                  <span className="font-sans text-xs text-[#FBF8F3]">{row.label}</span>
                </div>
                <span className={`border px-2 py-0.5 text-[9px] tracking-[0.14em] ${row.tone}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          {/* Risk Pulse SVG Strip */}
          <div className="border-t border-[#FBF8F3]/12 pt-3">
            <svg viewBox="0 0 280 38" className="h-8 w-full" aria-hidden="true">
              <polyline
                fill="none"
                stroke="#FF5500"
                strokeWidth="2"
                points="0,28 32,26 58,29 88,18 114,22 142,8 168,24 198,19 230,14 280,16"
              />
              <circle cx="142" cy="8" r="3.5" fill="#FF5500" />
            </svg>
          </div>
        </div>
      );

    case 'shareshelf':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE7DA] to-[#E5D9C5] p-5"
        >
          {/* Editorial Mobile Device Mockup */}
          <div className="w-full max-w-[260px] border-2 border-[#171614] bg-[#FFFDF9] p-3.5 shadow-[6px_6px_0px_#171614]">
            <div className="mb-3 flex items-center justify-between border-b border-[#DED7CB] pb-2">
              <span className="font-display text-xs font-bold tracking-tight text-[#171614]">
                ShareShelf
              </span>
              <span className="bg-[#FF5500] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#FBF8F3]">
                CAMPUS
              </span>
            </div>

            <div className="space-y-2">
              <div className="border border-[#DED7CB] bg-[#FBF8F3] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-[#171614]">
                    DBMS Reference Text
                  </span>
                  <span className="font-mono text-[9px] text-emerald-700">AVAILABLE</span>
                </div>
                <p className="mt-1 font-mono text-[9px] text-[#4B4843]">
                  Firestore Sync · CSE Block
                </p>
              </div>
              <div className="border border-[#DED7CB] bg-[#FBF8F3] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold text-[#171614]">
                    IoT Prototyping Kit
                  </span>
                  <span className="font-mono text-[9px] text-[#CC4400]">BORROWED</span>
                </div>
                <p className="mt-1 font-mono text-[9px] text-[#4B4843]">
                  Due Return · 2 Days
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between bg-[#171614] px-2.5 py-1.5 font-mono text-[9px] text-[#FBF8F3]">
              <span>FLUTTER + FIREBASE</span>
              <span>AUTH OK</span>
            </div>
          </div>
        </div>
      );

    case 'barricade':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1D242B] p-5 text-[#FBF8F3]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#9FB0C0]">
            <span>CV // HIGHWAY CORRIDOR</span>
            <span className="border border-[#FF5500]/60 bg-[#FF5500]/15 px-2 py-0.5 text-[#FF7A33]">
              DETECTION ACTIVE
            </span>
          </div>

          <svg viewBox="0 0 300 135" className="my-2 h-32 w-full" aria-hidden="true">
            {/* Road perspective lines */}
            <line x1="30" y1="130" x2="115" y2="20" stroke="#4D6073" strokeWidth="1.5" />
            <line x1="270" y1="130" x2="185" y2="20" stroke="#4D6073" strokeWidth="1.5" />
            <line
              x1="150"
              y1="130"
              x2="150"
              y2="20"
              stroke="#9FB0C0"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {/* Barricade Bounding Box */}
            <rect
              x="166"
              y="52"
              width="66"
              height="38"
              fill="#FF5500"
              fillOpacity="0.18"
              stroke="#FF5500"
              strokeWidth="1.8"
            />
            <line x1="172" y1="64" x2="226" y2="64" stroke="#FF7A33" strokeWidth="3" strokeDasharray="8 6" />
            <text x="166" y="46" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#FF7A33">
              BARRICADE [RIGHT]
            </text>
            {/* Directional Diversion Guidance Arrow */}
            <path
              d="M115 112 L92 66 L80 72 M92 66 L104 71"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#CBD5E1]">
            <span>GUIDANCE: SHIFT LEFT LANE</span>
            <span>2026 PROTOTYPE</span>
          </div>
        </div>
      );

    case 'smartstick':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F4EFE6] p-5"
        >
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.15em] text-[#4B4843] uppercase">
            <span>IOT ASSISTIVE RADAR</span>
            <span className="text-[#FF5500]">ULTRASONIC</span>
          </div>

          <svg viewBox="0 0 280 130" className="my-1 h-32 w-full" aria-hidden="true">
            {/* Concentric sensing arcs */}
            <circle cx="70" cy="110" r="35" fill="none" stroke="#171614" strokeOpacity="0.2" strokeDasharray="3 4" />
            <circle cx="70" cy="110" r="68" fill="none" stroke="#FF5500" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="70" cy="110" r="102" fill="none" stroke="#171614" strokeOpacity="0.15" />
            {/* Sensor Origin */}
            <circle cx="70" cy="110" r="7" fill="#171614" />
            <circle cx="70" cy="110" r="3" fill="#FF5500" />
            {/* Obstacle Marker */}
            <rect x="132" y="56" width="22" height="22" fill="#FF5500" stroke="#171614" strokeWidth="1.5" />
            <line x1="76" y1="104" x2="132" y2="67" stroke="#FF5500" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="162" y="70" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#171614">
              OBSTACLE DETECTED
            </text>
            <text x="162" y="83" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#4B4843">
              HAPTIC / AUDIO ALERT
            </text>
          </svg>

          <div className="flex items-center justify-between border-t border-[#171614]/15 pt-2.5 font-mono text-[10px] text-[#171614]">
            <span>HUMAN-CENTERED MOBILITY</span>
            <span>EMBEDDED IOT</span>
          </div>
        </div>
      );

    case 'taskmanager':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFDF9] p-5"
        >
          <div className="flex items-center justify-between border-b border-[#DED7CB] pb-2.5 font-mono text-[10px]">
            <span className="font-semibold text-[#171614]">MERN // TASK CRUD</span>
            <div className="flex gap-1">
              <span className="bg-[#171614] px-1.5 py-0.5 text-[#FBF8F3]">GET</span>
              <span className="bg-[#FF5500] px-1.5 py-0.5 text-[#FBF8F3]">POST</span>
              <span className="border border-[#171614]/25 px-1.5 py-0.5 text-[#171614]">PATCH</span>
            </div>
          </div>

          <div className="my-3 space-y-2">
            {[
              { task: 'Configure Express REST routes', done: true },
              { task: 'Connect MongoDB task schema', done: true },
              { task: 'Implement live status filter', done: false },
            ].map((item) => (
              <div
                key={item.task}
                className="flex items-center justify-between border border-[#DED7CB] bg-[#FBF8F3] px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center border ${
                      item.done
                        ? 'border-[#FF5500] bg-[#FF5500] text-white'
                        : 'border-[#171614]/40 bg-white'
                    }`}
                  >
                    {item.done && <span className="h-1.5 w-1.5 bg-white" />}
                  </span>
                  <span
                    className={`text-xs ${
                      item.done ? 'text-[#4B4843] line-through' : 'font-medium text-[#171614]'
                    }`}
                  >
                    {item.task}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-[#4B4843]">
                  {item.done ? 'DONE' : 'ACTIVE'}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[#DED7CB] pt-2.5 font-mono text-[10px] text-[#4B4843]">
            <span>REACT · NODE · EXPRESS · MONGODB</span>
            <span>2026</span>
          </div>
        </div>
      );

    case 'tasktracker':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#22201E] p-5 text-[#FBF8F3]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#DED7CB]/75">
            <span>PC ACTIVITYWATCH // ANALYTICS</span>
            <span className="text-[#FF5500]">PYTHON + MONGO</span>
          </div>

          {/* Activity Bar Histogram */}
          <div className="my-4 flex h-24 items-end gap-2 border-b border-[#FBF8F3]/15 px-1 pb-2">
            {[
              { h: '48%', active: false, label: 'M' },
              { h: '78%', active: true, label: 'T' },
              { h: '64%', active: false, label: 'W' },
              { h: '92%', active: true, label: 'T' },
              { h: '70%', active: false, label: 'F' },
              { h: '54%', active: false, label: 'S' },
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-20 w-full items-end">
                  <div
                    style={{ height: bar.h }}
                    className={`w-full transition-all ${
                      bar.active ? 'bg-[#FF5500]' : 'bg-[#FBF8F3]/25'
                    }`}
                  />
                </div>
                <span className="font-mono text-[9px] text-[#DED7CB]/60">{bar.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-[#DED7CB]/80">
            <span>WORKFLOW REPORTS</span>
            <span>2024</span>
          </div>
        </div>
      );

    case 'reminder':
      return (
        <div
          aria-label={`${title} visual preview`}
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FBF8F3] p-5"
        >
          <div className="flex items-center justify-between border-b border-[#171614]/15 pb-2.5">
            <span className="font-display text-xs font-bold tracking-tight text-[#171614]">
              Daily Agenda
            </span>
            <span className="font-mono text-[10px] text-[#FF5500]">REMINDERS</span>
          </div>

          <div className="my-3 space-y-2">
            {[
              { time: '09:00', title: 'Algorithm practice & DBMS notes', tag: 'STUDY' },
              { time: '14:30', title: 'Review API integration checklist', tag: 'DEV' },
              { time: '18:00', title: 'Daily journal & task wrap-up', tag: 'ROUTINE' },
            ].map((slot) => (
              <div
                key={slot.time}
                className="flex items-center justify-between border-l-2 border-[#FF5500] bg-[#FFFDF9] px-3 py-2 shadow-[0_1px_0_rgba(23,22,20,0.08)]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-semibold text-[#4B4843]">
                    {slot.time}
                  </span>
                  <span className="text-xs font-medium text-[#171614]">{slot.title}</span>
                </div>
                <span className="font-mono text-[9px] tracking-[0.12em] text-[#FF5500]">
                  {slot.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="font-mono text-[10px] text-[#4B4843]">
            ORGANIZED DAILY SCHEDULING
          </div>
        </div>
      );
  }
}


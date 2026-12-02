import type { ArtworkKind } from '../data/portfolioData';

interface ProjectArtworkProps {
  kind: ArtworkKind;
  variant?: 'card' | 'hero' | 'modal';
}

export function ProjectArtwork({ kind, variant = 'card' }: ProjectArtworkProps) {
  const heightClass =
    variant === 'hero'
      ? 'h-full min-h-[300px]'
      : variant === 'modal'
      ? 'h-56 sm:h-64'
      : 'h-48 sm:h-52';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0B0B0D] ${heightClass} flex items-center justify-center`}
      aria-hidden="true"
    >
      {/* Subtle architectural coordinate grid */}
      <svg
        className="absolute inset-0 w-full h-full text-zinc-200/70 dark:text-zinc-800/60"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${kind}-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${kind}-${variant})`} />
      </svg>

      {kind === 'nirvachan' && (
        <svg viewBox="0 0 480 240" className="relative z-10 w-full h-full p-5 sm:p-6">
          {/* Left node: Voter Portal (Flutter + OTP/Face) */}
          <rect
            x="24"
            y="52"
            width="116"
            height="136"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth="1.25"
          />
          <line x1="40" y1="78" x2="108" y2="78" className="stroke-zinc-800 dark:stroke-zinc-200" strokeWidth="2" />
          <line x1="40" y1="94" x2="120" y2="94" className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.5" />
          <rect
            x="40"
            y="112"
            width="84"
            height="24"
            rx="4"
            className="fill-blue-50 dark:fill-blue-950/60 stroke-blue-500/50"
            strokeWidth="1"
          />
          <text x="50" y="128" className="fill-blue-700 dark:fill-blue-300 font-mono-tech" fontSize="9.5">
            OTP · FACE ID
          </text>
          <text x="40" y="168" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8.5">
            VOTER PORTAL
          </text>

          {/* Identity Separation Barrier */}
          <line
            x1="170"
            y1="30"
            x2="170"
            y2="210"
            className="stroke-blue-600/45 dark:stroke-blue-400/45"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <text x="170" y="22" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="8.5">
            ID / BALLOT SPLIT
          </text>

          {/* Flow connector 1 */}
          <path d="M 140 120 L 200 120" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />
          <circle cx="170" cy="120" r="4" className="fill-blue-600 dark:fill-blue-500" />

          {/* Center node: Hash-Linked Audit Ledger */}
          <g>
            <rect
              x="200"
              y="46"
              width="124"
              height="44"
              rx="6"
              className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700"
              strokeWidth="1.25"
            />
            <text x="214" y="65" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="9.5">
              BLOCK #N-1
            </text>
            <text x="214" y="79" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8.5">
              H: 9f4c...81a2
            </text>

            <line x1="262" y1="90" x2="262" y2="106" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" />

            <rect
              x="200"
              y="106"
              width="124"
              height="44"
              rx="6"
              className="fill-white dark:fill-zinc-900 stroke-blue-600 dark:stroke-blue-500"
              strokeWidth="1.5"
            />
            <text x="214" y="125" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="9.5">
              BLOCK #N
            </text>
            <text x="214" y="139" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8.5">
              PREV: 9f4c...81a2
            </text>

            <line x1="262" y1="150" x2="262" y2="166" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />

            <rect
              x="200"
              y="166"
              width="124"
              height="36"
              rx="6"
              className="fill-zinc-100 dark:fill-zinc-800/70 stroke-zinc-300 dark:stroke-zinc-700"
              strokeWidth="1"
            />
            <text x="214" y="188" className="fill-zinc-600 dark:fill-zinc-300 font-mono-tech" fontSize="8.5">
              POSTGRESQL AUDIT
            </text>
          </g>

          {/* Flow connector 2 */}
          <path d="M 324 128 L 356 128" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />

          {/* Right node: AI Anomaly & Admin Portal */}
          <rect
            x="356"
            y="58"
            width="100"
            height="124"
            rx="10"
            className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth="1.25"
          />
          <polyline
            points="370,118 386,112 398,124 412,92 426,114 442,108"
            fill="none"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="370" y="80" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="9">
            AI MONITOR
          </text>
          <text x="370" y="150" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8">
            MULTILINGUAL
          </text>
          <text x="370" y="164" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8">
            ADMIN PORTAL
          </text>
        </svg>
      )}

      {kind === 'civilens' && (
        <svg viewBox="0 0 400 200" className="relative z-10 w-full h-full p-5">
          {/* Camera frame */}
          <rect
            x="32"
            y="38"
            width="126"
            height="124"
            rx="8"
            className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth="1.25"
          />
          <path d="M 52 72 L 52 56 L 68 56" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.75" />
          <path d="M 138 72 L 138 56 L 122 56" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.75" />
          <path d="M 52 128 L 52 144 L 68 144" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.75" />
          <path d="M 138 128 L 138 144 L 122 144" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.75" />
          <circle cx="95" cy="100" r="18" className="fill-blue-50 dark:fill-blue-950/60 stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.25" />
          <circle cx="95" cy="100" r="5" className="fill-blue-600 dark:fill-blue-400" />

          <line x1="158" y1="100" x2="210" y2="100" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />

          {/* Classification pipeline */}
          <rect x="210" y="42" width="158" height="32" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="224" y="62" className="fill-zinc-800 dark:fill-zinc-200 font-mono-tech" fontSize="9.5">01. IMAGE UPLOAD</text>

          <rect x="210" y="84" width="158" height="32" rx="6" className="fill-white dark:fill-zinc-900 stroke-blue-600 dark:stroke-blue-500" strokeWidth="1.25" />
          <text x="224" y="104" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="9.5">02. AI CATEGORIZER</text>

          <rect x="210" y="126" width="158" height="32" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="224" y="146" className="fill-zinc-800 dark:fill-zinc-200 font-mono-tech" fontSize="9.5">03. CIVIC DASHBOARD</text>
        </svg>
      )}

      {kind === 'cyberdefence' && (
        <svg viewBox="0 0 400 200" className="relative z-10 w-full h-full p-5">
          {/* Packet stream bars */}
          <rect x="30" y="34" width="340" height="132" rx="8" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <line x1="30" y1="62" x2="370" y2="62" className="stroke-zinc-200 dark:stroke-zinc-800" strokeWidth="1" />
          <text x="46" y="52" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="9">
            SNORT · WIRESHARK · PACKET INSPECTION
          </text>
          {/* Traffic waveform */}
          <polyline
            points="46,134 74,132 96,120 116,134 142,126 164,132 186,82 206,136 228,128 256,132 282,96 306,134 352,132"
            fill="none"
            className="stroke-zinc-700 dark:stroke-zinc-300"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Threshold */}
          <line x1="46" y1="104" x2="352" y2="104" className="stroke-blue-600/50 dark:stroke-blue-400/50" strokeWidth="1" strokeDasharray="4 4" />
          {/* Anomaly peaks */}
          <circle cx="186" cy="82" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
          <circle cx="282" cy="96" r="4.5" className="fill-blue-600 dark:fill-blue-400" />
          <text x="196" y="84" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="8.5">IDS ALERT</text>
        </svg>
      )}

      {kind === 'financialrisk' && (
        <svg viewBox="0 0 400 200" className="relative z-10 w-full h-full p-5">
          <rect x="30" y="34" width="340" height="132" rx="8" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          {/* Candlestick / variance bars */}
          {[
            { x: 56, h: 42, active: false },
            { x: 84, h: 56, active: false },
            { x: 112, h: 38, active: false },
            { x: 140, h: 68, active: false },
            { x: 168, h: 92, active: true },
            { x: 196, h: 48, active: false },
            { x: 224, h: 60, active: false },
            { x: 252, h: 86, active: true },
            { x: 280, h: 44, active: false },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={144 - bar.h}
              width="14"
              height={bar.h}
              rx="2"
              className={
                bar.active
                  ? 'fill-blue-600 dark:fill-blue-500'
                  : 'fill-zinc-200 dark:fill-zinc-800'
              }
            />
          ))}
          <text x="310" y="64" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="9">GEMINI</text>
          <text x="310" y="78" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="9">RISK</text>
          <text x="310" y="92" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="9">ALERT</text>
        </svg>
      )}

      {kind === 'leadmgmt' && (
        <svg viewBox="0 0 400 200" className="relative z-10 w-full h-full p-5">
          {/* 3 funnel columns */}
          <rect x="34" y="42" width="96" height="116" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="48" y="64" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="9">CAPTURE</text>
          <rect x="48" y="78" width="68" height="14" rx="3" className="fill-zinc-100 dark:fill-zinc-800" />
          <rect x="48" y="100" width="68" height="14" rx="3" className="fill-zinc-100 dark:fill-zinc-800" />
          <rect x="48" y="122" width="68" height="14" rx="3" className="fill-zinc-100 dark:fill-zinc-800" />

          <rect x="152" y="42" width="96" height="116" rx="6" className="fill-white dark:fill-zinc-900 stroke-blue-600 dark:stroke-blue-500" strokeWidth="1.25" />
          <text x="166" y="64" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="9">JWT AUTH</text>
          <rect x="166" y="78" width="68" height="14" rx="3" className="fill-blue-50 dark:fill-blue-950/60" />
          <rect x="166" y="100" width="68" height="14" rx="3" className="fill-blue-50 dark:fill-blue-950/60" />

          <rect x="270" y="42" width="96" height="116" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="284" y="64" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="9">FOLLOW-UP</text>
          <rect x="284" y="78" width="68" height="14" rx="3" className="fill-zinc-100 dark:fill-zinc-800" />
        </svg>
      )}

      {kind === 'agriculture' && (
        <svg viewBox="0 0 400 200" className="relative z-10 w-full h-full p-5">
          {/* ESP32 hub + sensor telemetry */}
          <rect x="148" y="66" width="104" height="68" rx="8" className="fill-white dark:fill-zinc-900 stroke-blue-600 dark:stroke-blue-500" strokeWidth="1.5" />
          <text x="200" y="96" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="11">ESP32</text>
          <text x="200" y="114" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 font-mono-tech" fontSize="8.5">IOT CONTROLLER</text>

          {/* Sensor nodes */}
          <line x1="94" y1="62" x2="148" y2="86" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />
          <rect x="34" y="44" width="68" height="34" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="68" y="65" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 font-mono-tech" fontSize="8.5">MOISTURE</text>

          <line x1="94" y1="138" x2="148" y2="114" className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.25" />
          <rect x="34" y="122" width="68" height="34" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="68" y="143" textAnchor="middle" className="fill-zinc-700 dark:fill-zinc-300 font-mono-tech" fontSize="8.5">TEMP/HUM</text>

          <line x1="252" y1="100" x2="298" y2="100" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" />
          <rect x="298" y="76" width="72" height="48" rx="6" className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.25" />
          <text x="334" y="98" textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 font-mono-tech" fontSize="8.5">BLYNK</text>
          <text x="334" y="112" textAnchor="middle" className="fill-zinc-500 dark:fill-zinc-400 font-mono-tech" fontSize="8">VALVE AUTO</text>
        </svg>
      )}
    </div>
  );
}

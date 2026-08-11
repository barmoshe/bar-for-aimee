// The centerpiece: a night ridge over still water.
//
// Two things at once, on purpose.
//
// 1. It is hireaimee.com's launch image, redrawn. Their live page is a GoDaddy
//    placeholder whose hero is stock photography of a starfield over mountains
//    reflected in a lake. That photo is not ours to ship, so the composition is
//    re-cut here from scratch in Aimee's own sampled palette.
// 2. It is the shape of a run. The front ridge is one continuous path: work
//    enters at the waterline on the left, climbs through the stages that
//    actually do the job, and lands on the far peak as one finished output.
//    The reflection underneath is the part that matters at 2am, the record of
//    what the run did, still readable after the fact.
//
// All coordinates are integers, so no hydration mismatch. Motion is additive:
// the base state is fully drawn, and animation is only added under
// prefers-reduced-motion: no-preference.

const RIDGE =
  "M8 296 L60 258 L110 205 L178 252 L250 140 L320 236 L395 185 L468 244 L540 95 L600 214 L632 296";

const RIDGE_FILL = `${RIDGE} L632 300 L8 300 Z`;

const STAGES = [
  { x: 110, y: 205, label: "brief" },
  { x: 250, y: 140, label: "workers" },
  { x: 395, y: 185, label: "verify" },
  { x: 540, y: 95, label: "shipped" },
];

const STARS = [
  { x: 42, y: 54, r: 1.6, d: 0 },
  { x: 96, y: 112, r: 1.1, d: 1.4 },
  { x: 150, y: 40, r: 1.3, d: 2.6 },
  { x: 196, y: 96, r: 1, d: 0.7 },
  { x: 232, y: 34, r: 1.7, d: 3.1 },
  { x: 288, y: 78, r: 1.2, d: 1.9 },
  { x: 336, y: 44, r: 1, d: 2.2 },
  { x: 372, y: 108, r: 1.4, d: 0.4 },
  { x: 424, y: 52, r: 1.1, d: 2.9 },
  { x: 470, y: 96, r: 1.5, d: 1.1 },
  { x: 512, y: 36, r: 1.2, d: 3.4 },
  { x: 566, y: 62, r: 1, d: 0.9 },
  { x: 604, y: 118, r: 1.3, d: 2.4 },
  { x: 76, y: 168, r: 1, d: 1.6 },
  { x: 318, y: 130, r: 1, d: 3.7 },
  { x: 622, y: 60, r: 1.6, d: 2.1 },
];

export function Centerpiece() {
  return (
    <div className="aimee-piece">
      <svg
        viewBox="0 0 640 440"
        role="img"
        aria-label="A night ridge reflected in still water. Four peaks mark the stages of one run: brief, workers, verify, shipped."
        focusable="false"
      >
        <defs>
          {/* Cool at the entry, warm at the finish: Aimee's own blue-to-coral
              travel, sampled off their creatives. */}
          <linearGradient id="aimee-ridge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6ea6c7" />
            <stop offset="0.46" stopColor="#ffffff" />
            <stop offset="1" stopColor="#e88858" />
          </linearGradient>

          <linearGradient id="aimee-slope" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0a309d" stopOpacity="0.72" />
            <stop offset="1" stopColor="#061f63" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id="aimee-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <mask id="aimee-mirror-mask">
            <rect x="0" y="300" width="640" height="140" fill="url(#aimee-fade)" />
          </mask>
        </defs>

        {/* --- sky --- */}
        <g className="aimee-stars">
          {STARS.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#ffffff"
              style={{ animationDelay: `${s.d}s` }}
            />
          ))}
        </g>

        {/* --- distant ranges --- */}
        <path
          d="M0 300 L70 232 L130 262 L210 200 L300 258 L360 224 L440 268 L520 210 L600 250 L640 226 L640 300 Z"
          fill="#0a309d"
          opacity="0.35"
        />
        <path
          d="M0 300 L90 254 L160 276 L240 230 L330 272 L420 242 L500 276 L580 234 L640 264 L640 300 Z"
          fill="#061f63"
          opacity="0.5"
        />

        {/* --- the run, mirrored in the water --- */}
        <g mask="url(#aimee-mirror-mask)" transform="matrix(1,0,0,-0.55,0,465)">
          <path d={RIDGE_FILL} fill="url(#aimee-slope)" opacity="0.55" />
          <path
            d={RIDGE}
            fill="none"
            stroke="url(#aimee-ridge)"
            strokeWidth="2.5"
            strokeLinejoin="round"
            opacity="0.5"
          />
        </g>

        {/* waterline */}
        <line
          x1="0"
          y1="300"
          x2="640"
          y2="300"
          stroke="#ffffff"
          strokeOpacity="0.28"
        />
        <g stroke="#ffffff" strokeOpacity="0.14" strokeLinecap="round">
          <line x1="52" y1="330" x2="150" y2="330" />
          <line x1="286" y1="352" x2="430" y2="352" />
          <line x1="180" y1="376" x2="264" y2="376" />
          <line x1="452" y1="326" x2="574" y2="326" />
        </g>

        {/* --- the front ridge --- */}
        <path d={RIDGE_FILL} fill="url(#aimee-slope)" />
        <path
          className="aimee-ridge-line"
          d={RIDGE}
          pathLength={1}
          fill="none"
          stroke="url(#aimee-ridge)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* --- the stages --- */}
        {STAGES.map((s, i) => (
          <g key={s.label}>
            <circle
              cx={s.x}
              cy={s.y}
              r="5.5"
              fill="#08319d"
              stroke={i === STAGES.length - 1 ? "#e88858" : "#ffffff"}
              strokeWidth="2.5"
            />
            <text
              x={s.x}
              y={s.y - 16}
              textAnchor="middle"
              fill="#ffffff"
              fillOpacity="0.88"
              fontSize="11"
              fontWeight="600"
              letterSpacing="1.6"
              style={{ textTransform: "uppercase" }}
            >
              {s.label.toUpperCase()}
            </text>
          </g>
        ))}

        {/* The full stop, where Aimee always puts it: at the end of the line. */}
        <circle cx="612" cy="252" r="6" fill="#e88858" />
      </svg>
    </div>
  );
}

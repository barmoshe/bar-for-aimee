// Aimee's two identity marks, redrawn from scratch as inline SVG.
//
// Their own PNGs are never shipped here: this is nominative use, so the shapes
// are re-cut rather than copied. Both were drawn against the logo tile and the
// coral wordmark on linkedin.com/company/aimeebusiness, read 2026-08-11.

/** The arch "A": splayed legs, curved apex, no crossbar. */
export function MarkA({ size = 28 }: { size?: number }) {
  return (
    <svg
      className="aimee-mark"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Aimee"
      focusable="false"
    >
      <rect width="100" height="100" rx="22" fill="url(#aimee-tile)" />
      <path
        d="M22 80 Q36 32 50 24 Q64 32 78 80 L66 80 Q58 50 50 46 Q42 50 34 80 Z"
        fill="#ffffff"
      />
      <defs>
        {/* The tile runs bright azure at the lower left into the deep royal at
            the upper right, both sampled off the real logo. */}
        <linearGradient id="aimee-tile" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#3e73f7" />
          <stop offset="1" stopColor="#0a309d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** The four-point sparkle Aimee sets as the dot on the "i". */
export function Spark({ size = 13 }: { size?: number }) {
  return (
    <svg
      className="aimee-spark"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 0c.5 6.5 5.5 11.5 12 12-6.5.5-11.5 5.5-12 12-.5-6.5-5.5-11.5-12-12C6.5 11.5 11.5 6.5 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Shared hero background — animated, content-friendly.
 * Subtle drifting blueprint, orbiting aurora blobs, and floating constellation dots.
 * Designed to never compete with text.
 */
export function HeroBg() {
  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.985_0.012_240)] via-white to-[oklch(0.955_0.04_245)]" />

      {/* Drifting blueprint grid */}
      <div
        className="absolute inset-0 opacity-[0.30] animate-[hbgDrift_40s_linear_infinite]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.52 0.24 263 / 0.07) 1px, transparent 1px), linear-gradient(90deg, oklch(0.52 0.24 263 / 0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 78%)",
        }}
      />

      {/* Orbiting aurora blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] animate-[hbgSpin_60s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-[oklch(0.68_0.20_255)]/30 blur-[130px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[460px] h-[460px] rounded-full bg-[oklch(0.80_0.13_230)]/25 blur-[140px]" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[oklch(0.92_0.08_165)]/30 blur-[130px]" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[oklch(0.62_0.22_278)]/22 blur-[140px]" />
      </div>

      {/* Pulsing core glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[oklch(0.68_0.20_255)]/15 blur-[120px] animate-[hbgPulse_8s_ease-in-out_infinite]" />

      {/* Floating dots constellation */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.35]" preserveAspectRatio="none">
        <defs>
          <radialGradient id="dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.46 0.25 264)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.46 0.25 264)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[
          [8, 18, 3, 0], [22, 72, 2, 1.2], [38, 28, 2.5, 2.4], [55, 84, 3, 0.6],
          [70, 22, 2, 1.8], [85, 60, 2.5, 3], [92, 16, 2, 0.3], [14, 52, 2, 2.1],
          [46, 12, 2, 1.5], [62, 50, 2.5, 2.7], [78, 78, 2, 0.9], [30, 90, 2, 3.3],
        ].map(([x, y, r, d], i) => (
          <circle
            key={i}
            cx={`${x}%`}
            cy={`${y}%`}
            r={r as number}
            fill="url(#dot)"
            style={{
              animation: `hbgFloat ${6 + (i % 4)}s ease-in-out ${d}s infinite`,
              transformOrigin: "center",
            }}
          />
        ))}
      </svg>

      {/* Concentric rings — corner accents */}
      <svg
        className="absolute -right-40 -top-40 w-[680px] h-[680px] opacity-[0.16] animate-[hbgSpinSlow_90s_linear_infinite]"
        viewBox="0 0 600 600"
        fill="none"
      >
        {[80, 140, 210, 290, 380].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} stroke="oklch(0.52 0.24 263)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray={r === 210 ? "4 8" : undefined} />
        ))}
      </svg>
      <svg
        className="absolute -left-48 -bottom-48 w-[620px] h-[620px] opacity-[0.14] animate-[hbgSpinSlow_120s_linear_infinite_reverse]"
        viewBox="0 0 600 600"
        fill="none"
      >
        {[70, 130, 200, 280, 370].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} stroke="oklch(0.46 0.25 264)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray={r === 200 ? "3 7" : undefined} />
        ))}
      </svg>

      {/* Edge fades for clean readability */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      {/* Soft center wash so text stays crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_white_0%,_transparent_55%)] opacity-60" />

      <style>{`
        @keyframes hbgSpin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes hbgSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes hbgPulse { 0%,100% { transform: translate(-50%,-50%) scale(0.85); opacity: 0.55; } 50% { transform: translate(-50%,-50%) scale(1.15); opacity: 0.9; } }
        @keyframes hbgDrift { from { background-position: 0 0, 0 0; } to { background-position: 56px 56px, 56px 56px; } }
        @keyframes hbgFloat { 0%,100% { transform: translateY(0) scale(1); opacity: 0.7; } 50% { transform: translateY(-14px) scale(1.4); opacity: 1; } }
      `}</style>
    </div>
  );
}

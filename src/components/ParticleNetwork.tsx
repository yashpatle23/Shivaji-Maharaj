import { useEffect, useRef } from "react";

/**
 * Interactive particle network background.
 * - Nodes float around (movable)
 * - Lines connect nearby nodes
 * - Cursor attracts/repels nodes (interactive)
 * - Subtle zoom in/out breathing animation
 * - Blue/white theme matching the site
 */
export function ParticleNetwork({
  density = 70,
  className = "",
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    type P = { x: number; y: number; vx: number; vy: number; r: number; phase: number; speed: number };
    let particles: P[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        density,
        Math.floor((width * height) / 14000)
      );
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.2 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0012 + Math.random() * 0.0022,
      }));
    };
    resize();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };
    const onLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -9999;
      mouseRef.current.y = -9999;
    };
    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    let t0 = performance.now();
    const linkDist = 130;

    const tick = (now: number) => {
      const dt = Math.min(32, now - t0);
      t0 = now;

      // breathing zoom factor (subtle)
      const breathe = 1 + Math.sin(now / 3500) * 0.04;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      const m = mouseRef.current;

      // update
      for (const p of particles) {
        // mouse interaction (gentle attraction within range, repel very close)
        if (m.active) {
          const dx = m.x - p.x;
          const dy = m.y - p.y;
          const d2 = dx * dx + dy * dy;
          const range = 160;
          if (d2 < range * range && d2 > 1) {
            const d = Math.sqrt(d2);
            const force = (1 - d / range) * 0.06;
            // attract
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
            // repel when very near
            if (d < 50) {
              p.vx -= (dx / d) * 0.15;
              p.vy -= (dy / d) * 0.15;
            }
          }
        }

        // damping
        p.vx *= 0.985;
        p.vy *= 0.985;

        // gentle drift toward random direction
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);

        // wrap
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      // draw links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const alpha = 1 - Math.sqrt(d2) / linkDist;
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha * 0.45})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // draw nodes with subtle zoom around center + per-bubble pulse
      for (const p of particles) {
        const zx = cx + (p.x - cx) * breathe;
        const zy = cy + (p.y - cy) * breathe;
        // per-particle pulse: scales radius between ~0.55x and ~1.55x
        const pulse = 1 + Math.sin(now * p.speed + p.phase) * 0.5;
        const rr = p.r * pulse;
        const glowR = rr * 6;
        // glow halo
        const grad = ctx.createRadialGradient(zx, zy, 0, zx, zy, glowR);
        grad.addColorStop(0, `rgba(96, 165, 250, ${0.55 + pulse * 0.25})`);
        grad.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(zx, zy, glowR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(219, 234, 254, ${0.6 + pulse * 0.3})`;
        ctx.beginPath();
        ctx.arc(zx, zy, rr, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 w-full h-full ${className}`}
    />
  );
}

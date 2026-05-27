import { useEffect, useRef } from "react";
import "./AmbientCanvas.css";

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const count = Math.min(100, Math.floor(window.innerWidth / 12));
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouse.current.x;
      const my = mouse.current.y;
      const warp =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--warp")
        ) || 0.35;

      pts.forEach((p) => {
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < 200) {
          const f = ((200 - d) / 200) * warp * 0.08;
          p.x += (mx - p.x) * f;
          p.y += (my - p.y) * f;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        const alpha = d < 160 ? 0.5 + warp * 0.3 : 0.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, d < 120 ? 2 : 1, 0, Math.PI * 2);
        ctx.fillStyle =
          d < 120
            ? `rgba(0, 240, 255, ${alpha})`
            : `rgba(255, 45, 106, ${alpha * 0.4})`;
        ctx.fill();
      });

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const maxDist = 90 + warp * 60;
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            const t = 1 - dist / maxDist;
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.06 * t})`;
            ctx.stroke();
          }
        }
      }

      if (warp > 0.5) {
        ctx.beginPath();
        ctx.moveTo(mx - 30, my);
        ctx.lineTo(mx + 30, my);
        ctx.moveTo(mx, my - 30);
        ctx.lineTo(mx, my + 30);
        ctx.strokeStyle = `rgba(255, 45, 106, ${warp * 0.25})`;
        ctx.stroke();
      }

      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden>
      <div className="ambient__gradient" />
      <canvas ref={canvasRef} className="ambient__canvas" />
    </div>
  );
}

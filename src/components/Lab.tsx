import { useCallback, useEffect, useRef, useState } from "react";
import { constellationNodes } from "../data/projects";
import { useWarp } from "../context/WarpContext";
import { useSound } from "../context/SoundContext";
import { ScrollReveal } from "./ScrollReveal";
import "./Lab.css";

const STAR_TEXTURE = "/textures/star-glow.svg";
const COLORS = ["#00f0ff", "#ff2d6a", "#b8ff00", "#c9a0ff"];
const MAX_STARS = 24;
const LINK_DIST = 130;

type Star = {
  id: number;
  x: number;
  y: number;
  label: string;
};

export function Lab() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const textureRef = useRef<HTMLImageElement | null>(null);
  const dragId = useRef<number | null>(null);
  const labelIdx = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0 });
  const intensityRef = useRef(35);
  const rafRef = useRef(0);
  const [starCount, setStarCount] = useState(0);
  const [textureReady, setTextureReady] = useState(false);

  const { intensity } = useWarp();
  const { playStar, playClick } = useSound();

  intensityRef.current = intensity;

  useEffect(() => {
    const img = new Image();
    img.src = STAR_TEXTURE;
    img.onload = () => {
      textureRef.current = img;
      setTextureReady(true);
    };
    img.onerror = () => {
      textureRef.current = null;
    };
  }, []);

  const nextLabel = useCallback(() => {
    const label =
      constellationNodes[labelIdx.current % constellationNodes.length];
    labelIdx.current += 1;
    return label;
  }, []);

  const addStar = useCallback(
    (x: number, y: number) => {
      if (starsRef.current.length >= MAX_STARS) return;
      const id = Date.now() + Math.random();
      starsRef.current.push({
        id,
        x,
        y,
        label: nextLabel(),
      });
      playStar();
      setStarCount(starsRef.current.length);
    },
    [nextLabel, playStar]
  );

  const clearStars = () => {
    starsRef.current = [];
    playClick();
    setStarCount(0);
  };

  const scatterPreset = () => {
    const { w, h } = sizeRef.current;
    if (w < 1) return;
    const nodes = constellationNodes.slice(0, MAX_STARS);
    const count = nodes.length;
    starsRef.current = nodes.map((label, i) => {
      const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
      const r = Math.min(w, h) * (0.22 + (i % 3) * 0.06);
      return {
        id: Date.now() + i,
        x: w / 2 + Math.cos(angle) * r,
        y: h / 2 + Math.sin(angle) * r * 0.88,
        label,
      };
    });
    playStar();
    setStarCount(starsRef.current.length);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w < 1 || h < 1) return;
      sizeRef.current = { w, h };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const drawStarNode = (
      s: Star,
      i: number,
      r: number,
      pulse: number,
      warp: number
    ) => {
      const color = COLORS[i % COLORS.length];
      const tex = textureRef.current;
      const size = (r + 10) * 2.4;

      ctx.beginPath();
      ctx.arc(s.x, s.y, r + 12, 0, Math.PI * 2);
      ctx.fillStyle = `${color}14`;
      ctx.fill();

      if (tex?.complete) {
        ctx.save();
        ctx.shadowColor = color;
        ctx.shadowBlur = 10 + pulse * 8 + warp * 6;
        ctx.globalAlpha = 0.7 + pulse * 0.2;
        ctx.drawImage(tex, s.x - size / 2, s.y - size / 2, size, size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }

      ctx.font = "600 9px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.fillText(s.label, s.x, s.y - size * 0.38);
    };

    const draw = (now: number) => {
      const { w, h } = sizeRef.current;
      if (w < 1) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const warp = intensityRef.current / 100;
      const linkDist = LINK_DIST + warp * 90;
      const pulse = 0.5 + Math.sin(now / 400) * 0.5;
      const stars = starsRef.current;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const a = stars[i];
          const b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * (0.3 + warp * 0.35);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      stars.forEach((s, i) => {
        const r = 4 + pulse * 2 + warp * 2;
        drawStarNode(s, i, r, pulse, warp);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [textureReady]);

  const hitStar = (x: number, y: number) => {
    return starsRef.current.find((s) => Math.hypot(s.x - x, s.y - y) < 28);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const hit = hitStar(x, y);
    if (hit) {
      dragId.current = hit.id;
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    addStar(x, y);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const id = dragId.current;
    if (id === null || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const x = Math.max(16, Math.min(rect.width - 16, e.clientX - rect.left));
    const y = Math.max(16, Math.min(rect.height - 16, e.clientY - rect.top));
    starsRef.current = starsRef.current.map((s) =>
      s.id === id ? { ...s, x, y } : s
    );
  };

  const onPointerUp = () => {
    dragId.current = null;
  };

  return (
    <ScrollReveal as="section" id="playground" className="lab" delay={0.05}>
      <header className="lab__head">
        <span className="label">Lab — Interact</span>
        <h2 className="lab__title display">Constellation</h2>
        <p className="body lab__desc">
          Tap to place skill nodes in the sky. Drag to reshape the map. Warp
          stretches the connections — up to {MAX_STARS} stars.
        </p>
      </header>

      <div className="lab__panel">
        <div
          ref={wrapRef}
          className="lab__sky"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          <div className="lab__nebula" aria-hidden />
          <canvas ref={canvasRef} className="lab__canvas" />
          <span className="lab__hint mono">Tap to add · drag stars</span>
        </div>

        <div className="lab__controls">
          <button
            type="button"
            className="lab__btn mono"
            onClick={scatterPreset}
          >
            Orbit preset
          </button>
          <button type="button" className="lab__btn mono" onClick={clearStars}>
            Clear sky
          </button>
          <p className="lab__count mono">
            {starCount} / {MAX_STARS} nodes
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}

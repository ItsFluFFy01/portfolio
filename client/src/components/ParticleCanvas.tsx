import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  size: number;
  colorIdx: number;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const LIGHT_COLORS = ["#6366f1", "#818cf8", "#38bdf8", "#a855f7"];
const DARK_COLORS = ["#818cf8", "#38bdf8", "#c084fc", "#60a5fa"];

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const mouse = { x: -9999, y: -9999, smoothX: -9999, smoothY: -9999, active: false };
    const nodes: Node[] = [];
    const ripples: Ripple[] = [];
    const COUNT = 78;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.22 + Math.random() * 0.45;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      nodes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx,
        vy,
        baseVx: vx,
        baseVy: vy,
        size: 1.6 + Math.random() * 2.2,
        colorIdx: i % 4,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
        mouse.active = true;
      }
    };

    const onClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.65 });
      for (const n of nodes) {
        const dx = n.x - e.clientX;
        const dy = n.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          const push = ((180 - dist) / 180) * 4.2;
          n.vx += (dx / dist) * push;
          n.vy += (dy / dist) * push;
        }
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    let tick = 0;
    const draw = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const lineRgb = isDark ? "129,140,248" : "99,102,241";
      const cursorRgb = isDark ? "56,189,248" : "56,189,248";

      // Smooth magnetic cursor aura
      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.14;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.14;
        const grad = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          170,
        );
        grad.addColorStop(0, `rgba(${lineRgb}, ${isDark ? 0.16 : 0.12})`);
        grad.addColorStop(0.5, `rgba(${cursorRgb}, ${isDark ? 0.06 : 0.05})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.smoothX, mouse.smoothY, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 5.5;
        r.alpha *= 0.94;
        if (r.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${lineRgb}, ${r.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Update nodes & draw node-to-node links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        // Gentle return to base velocity + cursor repulsion
        a.vx += (a.baseVx - a.vx) * 0.03;
        a.vy += (a.baseVy - a.vy) * 0.03;

        if (mouse.active) {
          const dx = a.x - mouse.smoothX;
          const dy = a.y - mouse.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < 145 && dist > 1) {
            const force = ((145 - dist) / 145) * 0.42;
            a.vx += (dx / dist) * force;
            a.vy += (dy / dist) * force;
          }
          // Neural link to cursor
          if (dist < 165) {
            const alpha = (1 - dist / 165) * (isDark ? 0.45 : 0.35);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.smoothX, mouse.smoothY);
            ctx.strokeStyle = `rgba(${cursorRgb}, ${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        a.x += a.vx;
        a.y += a.vy;

        if (a.x < -20) a.x = canvas.width + 20;
        if (a.x > canvas.width + 20) a.x = -20;
        if (a.y < -20) a.y = canvas.height + 20;
        if (a.y > canvas.height + 20) a.y = -20;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.28 : 0.22);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        const pulse = 0.7 + Math.sin(tick * 2 + n.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = palette[n.colorIdx];
        ctx.globalAlpha = isDark ? 0.75 : 0.6;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas id="particle-canvas" ref={canvasRef} />;
}

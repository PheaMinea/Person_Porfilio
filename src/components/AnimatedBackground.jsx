import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const { isDark } = usePortfolio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CELL = 56;
    let animationFrameId;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = { x: -1000, y: -1000, active: false };
    // Map of "col,row" -> opacity (0..1) for smooth fading hover tile trail
    const litCells = new Map();
    let beams = [];

    const createBeam = (randomPos = false) => {
      const horizontal = Math.random() > 0.5;
      const speed = 2.2 + Math.random() * 2.2;
      const length = 110 + Math.random() * 110;
      const color = Math.random() > 0.45 ? 'indigo' : 'sky';

      if (horizontal) {
        const row = Math.floor(Math.random() * Math.max(rows, 1));
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
          horizontal: true,
          x: randomPos ? Math.random() * width : dir === 1 ? -length : width + length,
          y: row * CELL,
          vx: speed * dir,
          vy: 0,
          length,
          color,
        };
      } else {
        const col = Math.floor(Math.random() * Math.max(cols, 1));
        const dir = Math.random() > 0.5 ? 1 : -1;
        return {
          horizontal: false,
          x: col * CELL,
          y: randomPos ? Math.random() * height : dir === 1 ? -length : height + length,
          vx: 0,
          vy: speed * dir,
          length,
          color,
        };
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      beams = Array.from({ length: 9 }, () => createBeam(true));
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      const col = Math.floor(mouse.x / CELL);
      const row = Math.floor(mouse.y / CELL);
      const key = `${col},${row}`;
      litCells.set(key, 1);

      // Softly light adjacent neighbor cells for a lush feel
      const neighbors = [
        `${col - 1},${row}`,
        `${col + 1},${row}`,
        `${col},${row - 1}`,
        `${col},${row + 1}`,
      ];
      neighbors.forEach((nKey) => {
        const prev = litCells.get(nKey) || 0;
        if (prev < 0.35) litCells.set(nKey, 0.35);
      });
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    resize();

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw razor-sharp architectural grid
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * CELL + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * CELL + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.055)' : 'rgba(15, 23, 42, 0.065)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 2. Draw interactive illuminated grid tiles (fading trail)
      for (const [key, alpha] of litCells.entries()) {
        const [cStr, rStr] = key.split(',');
        const x = Number(cStr) * CELL;
        const y = Number(rStr) * CELL;

        ctx.fillStyle = isDark
          ? `rgba(99, 102, 241, ${(alpha * 0.16).toFixed(3)})`
          : `rgba(79, 70, 229, ${(alpha * 0.085).toFixed(3)})`;
        ctx.fillRect(x + 1, y + 1, CELL - 1, CELL - 1);

        ctx.strokeStyle = isDark
          ? `rgba(129, 140, 248, ${(alpha * 0.38).toFixed(3)})`
          : `rgba(79, 70, 229, ${(alpha * 0.25).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, CELL, CELL);

        const nextAlpha = alpha - 0.025;
        if (nextAlpha <= 0.01) {
          litCells.delete(key);
        } else {
          litCells.set(key, nextAlpha);
        }
      }

      // 3. Draw cursor spotlight + illuminated intersection crosshairs (+)
      if (mouse.active) {
        const spot = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
        if (isDark) {
          spot.addColorStop(0, 'rgba(99, 102, 241, 0.18)');
          spot.addColorStop(0.55, 'rgba(56, 189, 248, 0.06)');
          spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          spot.addColorStop(0, 'rgba(79, 70, 229, 0.11)');
          spot.addColorStop(0.55, 'rgba(14, 165, 233, 0.04)');
          spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 200, 0, Math.PI * 2);
        ctx.fill();

        // Crisp + markers at grid intersections near cursor
        const minC = Math.max(0, Math.floor((mouse.x - 170) / CELL));
        const maxC = Math.min(cols, Math.ceil((mouse.x + 170) / CELL));
        const minR = Math.max(0, Math.floor((mouse.y - 170) / CELL));
        const maxR = Math.min(rows, Math.ceil((mouse.y + 170) / CELL));

        for (let c = minC; c <= maxC; c++) {
          for (let r = minR; r <= maxR; r++) {
            const ix = c * CELL + 0.5;
            const iy = r * CELL + 0.5;
            const d = Math.hypot(ix - mouse.x, iy - mouse.y);
            if (d < 170) {
              const a = (1 - d / 170) * (isDark ? 0.65 : 0.45);
              ctx.strokeStyle = isDark
                ? `rgba(165, 180, 252, ${a.toFixed(3)})`
                : `rgba(79, 70, 229, ${a.toFixed(3)})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(ix - 4, iy);
              ctx.lineTo(ix + 4, iy);
              ctx.moveTo(ix, iy - 4);
              ctx.lineTo(ix, iy + 4);
              ctx.stroke();
            }
          }
        }
      }

      // 4. Draw animated glowing light beams traveling along grid lines
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        b.x += b.vx;
        b.y += b.vy;

        const tailX = b.horizontal ? b.x - Math.sign(b.vx) * b.length : b.x;
        const tailY = b.horizontal ? b.y : b.y - Math.sign(b.vy) * b.length;

        const grad = ctx.createLinearGradient(b.x, b.y, tailX, tailY);
        if (b.color === 'indigo') {
          grad.addColorStop(0, isDark ? 'rgba(165, 180, 252, 0.95)' : 'rgba(79, 70, 229, 0.85)');
          grad.addColorStop(0.35, isDark ? 'rgba(99, 102, 241, 0.5)' : 'rgba(99, 102, 241, 0.4)');
          grad.addColorStop(1, 'rgba(99, 102, 241, 0)');
        } else {
          grad.addColorStop(0, isDark ? 'rgba(186, 230, 253, 0.95)' : 'rgba(2, 132, 199, 0.85)');
          grad.addColorStop(0.35, isDark ? 'rgba(56, 189, 248, 0.5)' : 'rgba(14, 165, 233, 0.4)');
          grad.addColorStop(1, 'rgba(14, 165, 233, 0)');
        }

        ctx.beginPath();
        ctx.moveTo(b.x + 0.5, b.y + 0.5);
        ctx.lineTo(tailX + 0.5, tailY + 0.5);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Crisp glowing head spark
        ctx.beginPath();
        ctx.arc(b.x + 0.5, b.y + 0.5, 2.2, 0, Math.PI * 2);
        ctx.fillStyle =
          b.color === 'indigo'
            ? isDark
              ? 'rgba(224, 231, 255, 0.95)'
              : 'rgba(79, 70, 229, 0.9)'
            : isDark
            ? 'rgba(224, 242, 254, 0.95)'
            : 'rgba(2, 132, 199, 0.9)';
        ctx.fill();

        // Respawn beam when offscreen
        const outX = b.x < -b.length - 40 || b.x > width + b.length + 40;
        const outY = b.y < -b.length - 40 || b.y > height + b.length + 40;
        if (outX || outY) {
          beams[i] = createBeam(false);
        }
      }

      animationFrameId = window.requestAnimationFrame(draw);
    };

    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isDark]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
      {/* Subtle Top Radial Spotlight for Depth */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-indigo-500/[0.06] dark:bg-indigo-600/[0.12] blur-[120px]" />

      {/* Interactive Grid + Data Beams Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

export default AnimatedBackground;

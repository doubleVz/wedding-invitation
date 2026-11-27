import React, { useEffect, useRef } from 'react';
import { GlobalEffectType } from '../../types/database';

interface GlobalEffectsLayerProps {
  effect?: GlobalEffectType;
  contained?: boolean;
}

export const GlobalEffectsLayer: React.FC<GlobalEffectsLayerProps> = ({
  effect = 'petals',
  contained = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (effect === 'none') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const updateSize = () => {
      if (!canvas) return;
      if (contained && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      } else {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    const count = contained ? 14 : 22;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * (canvas.width || 400),
      y: Math.random() * (canvas.height || 600) - (canvas.height || 600),
      size: Math.random() * 7 + 5,
      speedX: Math.random() * 1.4 - 0.7,
      speedY: Math.random() * 1.1 + 0.7,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 1.6,
      opacity: Math.random() * 0.45 + 0.35,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const drawParticle = (p: (typeof particles)[number]) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);

      if (effect === 'hearts') {
        const s = p.size * 0.85;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.2, s * 0.8, 0, s * 1.4);
        ctx.bezierCurveTo(s * 1.2, s * 0.8, s, -s * 0.5, 0, s * 0.3);
        ctx.fillStyle = `rgba(244, 63, 94, ${p.opacity})`;
        ctx.fill();
      } else if (effect === 'sparkles') {
        const pulse = (Math.sin(p.twinkle) + 1) * 0.5;
        const s = p.size * (0.6 + pulse * 0.5);
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.28, -s * 0.28);
        ctx.lineTo(s, 0);
        ctx.lineTo(s * 0.28, s * 0.28);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.28, s * 0.28);
        ctx.lineTo(-s, 0);
        ctx.lineTo(-s * 0.28, -s * 0.28);
        ctx.closePath();
        ctx.fillStyle = `rgba(245, 158, 11, ${p.opacity * (0.5 + pulse * 0.5)})`;
        ctx.fill();
      } else if (effect === 'snow') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity + 0.15})`;
        ctx.shadowColor = 'rgba(225, 29, 72, 0.15)';
        ctx.shadowBlur = 4;
        ctx.fill();
      } else {
        // Default: petals
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, 0, 0, p.size * 1.3);
        ctx.bezierCurveTo(-p.size, 0, -p.size / 2, -p.size / 2, 0, 0);
        ctx.fillStyle = `rgba(251, 207, 232, ${p.opacity + 0.1})`;
        ctx.shadowColor = 'rgba(225, 29, 72, 0.2)';
        ctx.shadowBlur = 4;
        ctx.fill();
      }

      ctx.restore();
    };

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.twinkle += 0.06;

        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x > w + 20) p.x = -20;
        if (p.x < -20) p.x = w + 20;

        drawParticle(p);
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', updateSize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [effect, contained]);

  if (effect === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      className={`${
        contained ? 'absolute' : 'fixed'
      } inset-0 pointer-events-none z-30 opacity-80`}
    />
  );
};

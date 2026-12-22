import React, { useEffect, useRef } from "react";
import styled, { useTheme } from "styled-components";

const StyledCanvasWrapper = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
`;

const StyledCanvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
`;

const STAR_COUNT = 140;

const StyledStarsCanvas = () => {
  const canvasRef = useRef(null);
  const theme = useTheme();
  const isLight = theme.mode === "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let animId = 0;

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.35 + 0.45,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -Math.random() * 0.00022 - 0.00005,
      alpha: Math.random() * 0.55 + 0.25,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (!reducedMotion) {
          s.x = (s.x + s.vx + 1) % 1;
          s.y = (s.y + s.vy + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(133, 76, 230, ${s.alpha * 0.45})`
          : `rgba(242, 114, 200, ${s.alpha})`;
        ctx.fill();
      }
    };

    const loop = () => {
      if (document.visibilityState === "visible" && !reducedMotion) {
        drawFrame();
        animId = window.requestAnimationFrame(loop);
      }
    };

    const handleVisibility = () => {
      window.cancelAnimationFrame(animId);
      if (document.visibilityState === "visible" && !reducedMotion) {
        animId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame();
    if (!reducedMotion) {
      animId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isLight]);

  return (
    <StyledCanvasWrapper aria-hidden="true">
      <StyledCanvas ref={canvasRef} />
    </StyledCanvasWrapper>
  );
};

export default StyledStarsCanvas;

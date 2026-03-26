"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { gsap } from "gsap";
import "./ChromaSpotlight.css";

type ChromaSpotlightProps = {
  children: ReactNode;
  radius?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
};

export default function ChromaSpotlight({
  children,
  radius = 260,
  damping = 0.42,
  fadeOut = 0.55,
  ease = "power3.out",
}: ChromaSpotlightProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const setX = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const setY = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, "--x", "px");
    setY.current = gsap.quickSetter(el, "--y", "px");
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x: number, y: number) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true,
    });
  };

  const handleMove = (e: React.PointerEvent) => {
    const el = rootRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    moveTo(e.clientX - r.left, e.clientY - r.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.22, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, {
      opacity: 1,
      duration: fadeOut,
      overwrite: true,
    });
  };

  return (
    <div
      ref={rootRef}
      className="absolute inset-0"
      style={{ "--r": `${radius}px` } as React.CSSProperties}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="relative z-[6] flex h-full w-full flex-col items-center justify-center overflow-y-auto px-6 py-12 text-center sm:py-14">
        {children}
      </div>
      <div className="service-chroma-overlay" aria-hidden />
      <div ref={fadeRef} className="service-chroma-fade" aria-hidden />
    </div>
  );
}

"use client";

import { useMousePosition } from "@/app/Hooks/useMousePosition";
import { cn } from "@/app/lib/utils";
import { useCallback, useRef } from "react";
import Image from "next/image";

function calculateCardRotation({
  currentX,
  currentY,
  centerX,
  centerY,
  maxRotationX,
  maxRotationY,
}: {
  currentX: number;
  currentY: number;
  centerX: number;
  centerY: number;
  maxRotationX: number;
  maxRotationY: number;
}) {
  const deltaX = currentX - centerX;
  const deltaY = currentY - centerY;
  const maxDistance = Math.sqrt(Math.pow(centerX, 2) + Math.pow(centerY, 2));
  const distance = Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2));
  const rotationFactor = distance / maxDistance;

  const rotationY = (
    (-deltaX / centerX) *
    maxRotationY *
    rotationFactor
  ).toFixed(2);
  const rotationX = (
    (deltaY / centerY) *
    maxRotationX *
    rotationFactor
  ).toFixed(2);
  return { rotationX, rotationY };
}

interface SkewCardProps {
  className?: string;
  title: string;
  description: string;
  image: string;
}

export default function SkewCard({
  className,
  title,
  description,
  image,
}: SkewCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = useCallback(({ x, y }: { x: number; y: number }) => {
    if (!containerRef.current) {
      return;
    }

    const { width, height } = containerRef.current.getBoundingClientRect();
    const { rotationX, rotationY } = calculateCardRotation({
      centerX: width / 2,
      centerY: height / 2,
      currentX: x,
      currentY: y,
      maxRotationX: 4,
      maxRotationY: 6,
    });
    containerRef.current.style.setProperty("--x", `${rotationX}deg`);
    containerRef.current.style.setProperty("--y", `${rotationY}deg`);
  }, []);

  useMousePosition(containerRef, update);

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex md:w-[360px] transform-gpu flex-col gap-4 rounded-3xl border border-border bg-black/30 p-7 text-zinc-200 shadow-lg transition-transform ease-linear will-change-transform md:h-56 h-60",
        className
      )}
      style={{
        transform: "perspective(400px) rotateX(var(--x)) rotateY(var(--y))",
        transitionDuration: "50ms",
      }}
      onMouseEnter={() => {
        resetRef.current = setTimeout(() => {
          if (!containerRef.current) {
            return;
          }
          containerRef.current.style.transitionDuration = "0ms";
        }, 300);
      }}
      onMouseLeave={() => {
        if (resetRef.current) {
          clearTimeout(resetRef.current);
        }
        if (!containerRef.current) {
          return;
        }
        containerRef.current.style.transitionDuration = "50ms";
        containerRef.current.style.setProperty("--x", "0deg");
        containerRef.current.style.setProperty("--y", "0deg");
      }}
    >
      <div className="flex items-center gap-3 border-b border-gray-400 pb-2">
        <Image src={image} alt="" width={23} height={23} />
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      <p className="text-zinc-300">{description}</p>
    </div>
  );
}
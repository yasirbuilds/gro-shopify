"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarMinus2 } from "lucide-react";
import { loadFull } from "tsparticles";

import type { ISourceOptions } from "@tsparticles/engine";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import Link from "next/link";

const options: ISourceOptions = {
  particles: {
    number: {
      value: 20,
      density: {
        enable: false,
      },
    },
    color: {
      value: [
        "#7c3aed",
        "#bae6fd",
        "#a78bfa",
        "#93c5fd",
        "#0284c7",
        "#fafafa",
        "#38bdf8",
      ],
    },
    shape: {
      type: "square",
    },
    opacity: {
      value: 0.5,
    },
    size: {
      value: { min: 1, max: 3 },
    },
    move: {
      enable: true,
      speed: 1,
    },
  },
  interactivity: {
    events: {},
  },
  smooth: true,
  fpsLimit: 120,
  background: {
    color: "transparent",
  },
  fullScreen: {
    enable: false,
  },
};

export default function BookButton() {
  const [particleState, setParticlesReady] = useState<"loaded" | "ready">();
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setParticlesReady("loaded");
    });
  }, []);

  const modifiedOptions = useMemo(() => {
    options.autoPlay = isHovering;
    return options;
  }, [isHovering]);

  return (
    <div className="w-fit fixed md:bottom-5 bottom-1 md:right-9 right-5 z-50">
      <Link href="#free-audit">
        <button
          className="group relative my-8 rounded-full bg-gradient-to-r from-blue-300/30 via-blue-500/30 to-purple-500/30 p-[2px] text-white transition-transform hover:scale-110 active:scale-105"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div className="relative flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-300 via-blue-500 to-purple-500 px-6 py-4 text-white">
            <CalendarMinus2 className="h-5 w-5" />
            <span className="font-semibold">Claim Free Audit!</span>
          </div>
          {!!particleState && (
            <Particles
              id="sparkle-effect"
              className={`pointer-events-none absolute -bottom-4 -left-4 -right-4 -top-4 z-0 opacity-0 transition-opacity group-hover:opacity-100`}
              particlesLoaded={async () => {
                setParticlesReady("ready");
              }}
              options={modifiedOptions}
            />
          )}
        </button>
      </Link>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { init, surface } from "vgpu";

export default function ParticleGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    console.log("ParticleGlobe mounted", canvas);

    if (!canvas) return;

    let gpu: Awaited<ReturnType<typeof init>> | null = null;
    let cancelled = false;

    const start = async () => {
      try {
        const instance = await init();

        if (cancelled) {
          instance.dispose();
          return;
        }

        gpu = instance;

        surface(instance, canvas);

        console.log("WebGPU initialized successfully");
      } catch (error) {
        console.error("Could not initialize WebGPU:", error);
      }
    };

    void start();

    return () => {
      cancelled = true;
      gpu?.dispose();
    };
  }, []);

  return (
    <div className="relative h-[400px] w-full overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

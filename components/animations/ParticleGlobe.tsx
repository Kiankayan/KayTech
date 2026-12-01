"use client";

import { useEffect, useRef } from "react";
import { animate, motionValue } from "motion";
import { vgpuEffect } from "motion/vgpu";
import {
  draw,
  effect,
  frameLoop,
  init,
  sampler,
  surface,
  target,
  texture,
  uniforms,
} from "vgpu";
import particlesShader from "../../shaders/particles.wgsl";
import presentShader from "../../shaders/present.wgsl";

animate.addEffect(vgpuEffect);

export default function ParticleGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animateGlobeRef = useRef<((showImage: boolean) => void) | null>(null);
  const imageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showImageTemporarily = () => {
    animateGlobeRef.current?.(true);

    if (imageTimeoutRef.current) {
      clearTimeout(imageTimeoutRef.current);
    }

    imageTimeoutRef.current = setTimeout(() => {
      animateGlobeRef.current?.(false);
      imageTimeoutRef.current = null;
    }, 5000);
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    let gpu: Awaited<ReturnType<typeof init>> | null = null;
    let stopLoop: (() => void) | null = null;
    let imageTexture: ReturnType<typeof texture> | null = null;
    let cancelled = false;

    const start = async () => {
      try {
        const instance = await init();

        if (cancelled) {
          instance.dispose();
          return;
        }

        gpu = instance;

        const canvasSurface = surface(instance, canvas, {
          dpr: [1, 2],
        });

        const response = await fetch("/images/meeting.jpg");

        if (!response.ok) {
          throw new Error("Could not load meeting image");
        }

        const imageBlob = await response.blob();
        const bitmap = await createImageBitmap(imageBlob);

        imageTexture = texture(instance, {
          kind: "2d",
          size: [bitmap.width, bitmap.height],
          format: "rgba8unorm-srgb",
          usage: ["texture_binding", "copy_dst", "render_attachment"],
        });

        instance.gpu.queue.copyExternalImageToTexture(
          { source: bitmap },
          { texture: imageTexture.gpu },
          [bitmap.width, bitmap.height],
        );

        const columns = 260;
        const imageAspect = bitmap.width / bitmap.height;
        const rows = Math.round(columns / imageAspect);

        bitmap.close();

        const sceneTarget = target(instance, {
          size: canvasSurface.size,
          depth: true,
        });

        const params = uniforms(instance, {
          time: 0,
          globe: 1,
          aspect: canvas.clientWidth / canvas.clientHeight,
          imageAspect,
          grid: [columns, rows],
          particleSize: 0.004,
        });

        const imageSampler = sampler(instance, {
          minFilter: "linear",
          magFilter: "linear",
        });

        const particles = draw(instance, {
          shader: particlesShader,
          vertices: 6,
          instances: columns * rows,
          set: {
            params,
            imageTexture,
            imageSampler,
          },
        });

        const present = effect(instance, presentShader, {
          set: {
            scene: sceneTarget,
            sceneSampler: sampler(instance, {
              minFilter: "linear",
              magFilter: "linear",
            }),
            params,
            photo: imageTexture,
            photoSampler: imageSampler,
          },
        });

        const globe = motionValue(1);

        vgpuEffect(params, { globe });

        animateGlobeRef.current = (showImage) => {
          animate(globe, showImage ? 0 : 1, {
            type: "spring",
            stiffness: 90,
            damping: 20,
            mass: 1,
          });
        };

        canvasSurface.onResize(({ width, height }) => {
          sceneTarget.resize([width, height]);
          params.set({
            aspect: width / height,
          });
        });

        const loop = frameLoop(instance, (frame) => {
          params.set({
            time: performance.now() / 1000,
            aspect: canvas.clientWidth / canvas.clientHeight,
            imageAspect,
            grid: [columns, rows],
            particleSize: 0.004,
          });

          frame.pass(
            {
              target: sceneTarget,
              clear: [0, 0, 0, 0],
              clearDepth: 1,
            },
            (pass) => pass.draw(particles),
          );

          frame.pass(canvasSurface, present);
        });

        stopLoop = () => loop.stop();
      } catch (error) {
        console.error("Could not initialize particle animation:", error);
      }
    };

    void start();

    return () => {
      cancelled = true;

      if (imageTimeoutRef.current) {
        clearTimeout(imageTimeoutRef.current);
        imageTimeoutRef.current = null;
      }

      animateGlobeRef.current = null;
      stopLoop?.();
      imageTexture?.destroy();
      gpu?.dispose();
    };
  }, []);

  return (
    <div
      className="relative aspect-[117/70] w-full overflow-hidden rounded-2xl"
      style={{ clipPath: "inset(0 round 1rem)" }}
      onPointerEnter={showImageTemporarily}
      onPointerDown={showImageTemporarily}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full rounded-2xl"
        style={{ borderRadius: "1rem" }}
      />
    </div>
  );
}

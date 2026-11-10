"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Soft navy/teal globe field + optional looping video wash.
 * Lightweight: pauses when off-screen; skips WebGL on reduced motion / weak devices.
 */
export function HeroAtmosphere() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!root || !canvas) return;

    const reduced = prefersReducedMotion();
    const lowPower =
      typeof navigator !== "undefined" &&
      ((navigator as Navigator & { hardwareConcurrency?: number }).hardwareConcurrency ?? 8) <= 4;

    if (video && !reduced) {
      video.play().catch(() => {
        /* autoplay may be blocked — still show poster wash */
      });
    }

    if (reduced || lowPower) {
      return;
    }

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 8;

    const group = new THREE.Group();
    scene.add(group);

    const palette = [0x20b2aa, 0x0a2540, 0x26c6c6, 0x147a8a];
    const spheres: { mesh: THREE.Mesh; speed: number; phase: number }[] = [];

    for (let i = 0; i < 7; i++) {
      const radius = 0.35 + (i % 3) * 0.22;
      const geo = new THREE.SphereGeometry(radius, 32, 32);
      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
        transparent: true,
        opacity: 0.18 + (i % 3) * 0.05,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (i % 3) * 2.2 - 2.2,
        Math.sin(i * 1.3) * 1.4,
        -i * 0.35,
      );
      group.add(mesh);
      spheres.push({ mesh, speed: 0.15 + i * 0.03, phase: i * 0.7 });

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.35, 0.02, 8, 48),
        new THREE.MeshBasicMaterial({
          color: 0x20b2aa,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        }),
      );
      ring.rotation.x = Math.PI / 2.6;
      ring.rotation.y = i * 0.4;
      mesh.add(ring);
    }

    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const onScrollVisibility = () => {
      const rect = root.getBoundingClientRect();
      visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (video) {
        if (visible && video.paused) video.play().catch(() => undefined);
        if (!visible && !video.paused) video.pause();
      }
    };

    const tick = (t: number) => {
      frame = requestAnimationFrame(tick);
      if (!visible) return;
      const time = t * 0.001;
      spheres.forEach(({ mesh, speed, phase }) => {
        mesh.rotation.y = time * speed;
        mesh.rotation.x = time * speed * 0.4;
        mesh.position.y += Math.sin(time * speed + phase) * 0.002;
      });
      group.rotation.y = Math.sin(time * 0.12) * 0.15;
      renderer.render(scene, camera);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(root);
    window.addEventListener("scroll", onScrollVisibility, { passive: true });
    onScrollVisibility();
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScrollVisibility);
      spheres.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
        mesh.children.forEach((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            (child.material as THREE.Material).dispose();
          }
        });
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover opacity-[0.22] mix-blend-multiply"
        src="/media/hero-atmosphere.mp4"
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.88) 55%, #fff 100%), radial-gradient(ellipse 55% 45% at 85% 15%, rgba(32,178,170,0.22), transparent 60%), radial-gradient(ellipse 40% 50% at 10% 80%, rgba(10,37,64,0.1), transparent 55%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-90" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Lightweight particle field for inner-page heroes. */
export function AmbientCanvas({ accent = "#2bb673" }: { accent?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = mount.clientWidth;
    const h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.z = 4.5;

    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.35) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: accent,
        size: 0.028,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      }),
    );
    scene.add(points);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.008, 12, 100),
      new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.35 }),
    );
    ring.position.set(1.8, 0.1, 0);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    let frame = 0;
    let raf = 0;
    const onResize = () => {
      const nw = mount.clientWidth;
      const nh = mount.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      frame += 1;
      if (!reduceMotion) {
        points.rotation.y = frame * 0.0008;
        points.rotation.x = Math.sin(frame * 0.004) * 0.05;
        ring.rotation.z += 0.003;
        ring.position.y = Math.sin(frame * 0.01) * 0.12;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      (points.material as THREE.Material).dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [accent]);

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-0 opacity-80"
    />
  );
}

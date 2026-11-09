"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = Math.max(mount.clientWidth, 1);
    const height = Math.max(mount.clientHeight, 1);

    // Probe before constructing Three — VM desktops often block WebGL and throw.
    try {
      const probe = document.createElement("canvas");
      const gl =
        probe.getContext("webgl2") ||
        probe.getContext("webgl") ||
        probe.getContext("experimental-webgl");
      if (!gl) {
        setFallback(true);
        return;
      }
    } catch {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.2);

    const group = new THREE.Group();
    group.position.x = width < 900 ? 0.15 : 1.15;
    scene.add(group);

    const torus = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.85, 0.28, 180, 24),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#a67c52"),
        metalness: 0.55,
        roughness: 0.28,
        emissive: new THREE.Color("#0b3d2a"),
        emissiveIntensity: 0.35,
      }),
    );
    group.add(torus);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.015, 16, 120),
      new THREE.MeshBasicMaterial({ color: "#c9a87a", transparent: true, opacity: 0.28 }),
    );
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    const particles = new THREE.Points(
      (() => {
        const count = 280;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i += 1) {
          const r = 1.8 + Math.random() * 1.6;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
          positions[i * 3 + 2] = r * Math.cos(phi);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return geo;
      })(),
      new THREE.PointsMaterial({
        color: "#9affd0",
        size: 0.018,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    group.add(particles);

    const key = new THREE.DirectionalLight(0xffffff, 1.15);
    key.position.set(3, 4, 5);
    scene.add(key);
    scene.add(new THREE.AmbientLight(0x6ea8ff, 0.35));
    const fill = new THREE.PointLight(0x2bb673, 2.2, 12);
    fill.position.set(-2.5, -0.5, 2);
    scene.add(fill);

    let frame = 0;
    let raf = 0;
    const onResize = () => {
      if (!mount) return;
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      frame += 1;
      if (!reduceMotion) {
        torus.rotation.x += 0.004;
        torus.rotation.y += 0.006;
        ring.rotation.z += 0.0025;
        particles.rotation.y -= 0.0012;
        group.position.y = Math.sin(frame * 0.012) * 0.08;
      }
      try {
        renderer.render(scene, camera);
      } catch {
        cancelAnimationFrame(raf);
        setFallback(true);
        return;
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      torus.geometry.dispose();
      (torus.material as THREE.Material).dispose();
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
      particles.geometry.dispose();
      (particles.material as THREE.Material).dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 48% at 78% 42%, rgba(166,124,82,0.28), transparent 60%), radial-gradient(circle at 70% 35%, rgba(201,168,122,0.14), transparent 45%)",
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-0 opacity-90"
    />
  );
}

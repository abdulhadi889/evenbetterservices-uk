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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 3.8);

    const group = new THREE.Group();
    group.position.x = width < 900 ? 0.05 : 1.05;
    scene.add(group);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2ec4b6"),
        metalness: 0.7,
        roughness: 0.22,
        emissive: new THREE.Color("#0a3d48"),
        emissiveIntensity: 0.55,
        flatShading: true,
      }),
    );
    group.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({
        color: "#5eead4",
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      }),
    );
    group.add(wire);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.012, 16, 140),
      new THREE.MeshBasicMaterial({ color: "#67e8f9", transparent: true, opacity: 0.35 }),
    );
    ring.rotation.x = Math.PI / 2.35;
    group.add(ring);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.85, 0.008, 12, 140),
      new THREE.MeshBasicMaterial({ color: "#3b82f6", transparent: true, opacity: 0.2 }),
    );
    ring2.rotation.x = Math.PI / 3.2;
    ring2.rotation.y = 0.4;
    group.add(ring2);

    const particles = new THREE.Points(
      (() => {
        const count = 420;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i += 1) {
          const r = 1.6 + Math.random() * 2.2;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.65;
          positions[i * 3 + 2] = r * Math.cos(phi);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        return geo;
      })(),
      new THREE.PointsMaterial({
        color: "#5eead4",
        size: 0.016,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
    );
    group.add(particles);

    scene.add(new THREE.AmbientLight(0x6ea8ff, 0.4));
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(3, 4, 5);
    scene.add(key);
    const fill = new THREE.PointLight(0x2ec4b6, 3.2, 14);
    fill.position.set(-2.2, -0.4, 2.2);
    scene.add(fill);
    const rim = new THREE.PointLight(0x3b82f6, 1.6, 10);
    rim.position.set(2.5, 1.5, -1);
    scene.add(rim);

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
        core.rotation.x += 0.0035;
        core.rotation.y += 0.0055;
        wire.rotation.y -= 0.003;
        ring.rotation.z += 0.003;
        ring2.rotation.z -= 0.002;
        particles.rotation.y -= 0.001;
        group.position.y = Math.sin(frame * 0.014) * 0.07;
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
      [core, wire, ring, ring2, particles].forEach((obj) => {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      });
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 45% 50% at 78% 40%, rgba(46,196,182,0.28), transparent 60%), radial-gradient(circle at 70% 30%, rgba(59,130,246,0.16), transparent 45%)",
        }}
      />
    );
  }

  return (
    <div ref={mountRef} aria-hidden className="pointer-events-none absolute inset-0 opacity-95" />
  );
}

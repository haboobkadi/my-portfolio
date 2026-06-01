"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const NODE_COUNT = 90;
const CONNECT_DISTANCE = 1.65;
const MAX_LINKS_PER_NODE = 4;

type NodeState = {
  base: THREE.Vector3;
  velocity: THREE.Vector3;
  phase: number;
};

function buildNetwork() {
  const nodes: NodeState[] = [];
  const positions = new Float32Array(NODE_COUNT * 3);

  for (let i = 0; i < NODE_COUNT; i++) {
    const base = new THREE.Vector3(
      (Math.random() - 0.5) * 7,
      (Math.random() - 0.5) * 4.5,
      (Math.random() - 0.5) * 3,
    );
    nodes.push({
      base,
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.004,
        (Math.random() - 0.5) * 0.004,
        (Math.random() - 0.5) * 0.003,
      ),
      phase: Math.random() * Math.PI * 2,
    });
    positions[i * 3] = base.x;
    positions[i * 3 + 1] = base.y;
    positions[i * 3 + 2] = base.z;
  }

  const linkCounts = new Uint8Array(NODE_COUNT);
  const segments: number[] = [];

  for (let i = 0; i < NODE_COUNT; i++) {
    for (let j = i + 1; j < NODE_COUNT; j++) {
      if (linkCounts[i] >= MAX_LINKS_PER_NODE) break;
      if (linkCounts[j] >= MAX_LINKS_PER_NODE) continue;
      if (nodes[i].base.distanceTo(nodes[j].base) < CONNECT_DISTANCE) {
        segments.push(i, j);
        linkCounts[i]++;
        linkCounts[j]++;
      }
    }
  }

  const linePositions = new Float32Array(segments.length * 3);
  for (let k = 0; k < segments.length; k++) {
    const node = nodes[segments[k]].base;
    linePositions[k * 3] = node.x;
    linePositions[k * 3 + 1] = node.y;
    linePositions[k * 3 + 2] = node.z;
  }

  return { nodes, positions, segments, linePositions };
}

export function HeroNetworkScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const { nodes, positions, segments, linePositions } = buildNetwork();

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030712, 0.065);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    const pointsMaterial = new THREE.PointsMaterial({
      color: 0x22d3ee,
      size: 0.055,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(pointsGeometry, pointsMaterial);
    scene.add(points);

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3),
    );
    const linesMaterial = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(lines);

    const tempA = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frameId = 0;

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (clientWidth === 0 || clientHeight === 0) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const section = container.closest("section");
    const onPointerMove = (e: MouseEvent) => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    section?.addEventListener("mousemove", onPointerMove, { passive: true });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const pointPositions = pointsGeometry.attributes
      .position as THREE.BufferAttribute;
    const linePositionsAttr = linesGeometry.attributes
      .position as THREE.BufferAttribute;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!visibleRef.current) return;

      const t = clock.getElapsedTime();
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      camera.position.x += (mx * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (my * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      const driftScale = reducedMotion ? 0.15 : 1;

      for (let i = 0; i < NODE_COUNT; i++) {
        const node = nodes[i];
        const sway = driftScale * 0.12;
        tempA
          .copy(node.base)
          .addScaledVector(
            node.velocity,
            t * 40 * driftScale,
          )
          .add(
            new THREE.Vector3(
              Math.sin(t * 0.4 + node.phase) * sway,
              Math.cos(t * 0.35 + node.phase * 1.3) * sway,
              Math.sin(t * 0.3 + node.phase * 0.7) * sway * 0.6,
            ),
          );

        pointPositions.setXYZ(i, tempA.x, tempA.y, tempA.z);
      }
      pointPositions.needsUpdate = true;

      for (let k = 0; k < segments.length; k++) {
        const nodeIndex = segments[k];
        tempA.fromBufferAttribute(pointPositions, nodeIndex);
        linePositionsAttr.setXYZ(k, tempA.x, tempA.y, tempA.z);
      }
      linePositionsAttr.needsUpdate = true;

      points.rotation.y = reducedMotion ? 0 : t * 0.02;
      lines.rotation.y = points.rotation.y;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section?.removeEventListener("mousemove", onPointerMove);
      pointsGeometry.dispose();
      linesGeometry.dispose();
      pointsMaterial.dispose();
      linesMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-network-canvas pointer-events-none absolute inset-0 z-0"
      aria-hidden
    />
  );
}

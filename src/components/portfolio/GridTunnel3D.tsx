"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface GridTunnel3DProps {
  onWebGLError?: () => void;
}

/**
 * Dark Futuristic 3D Grid Tunnel Environment.
 * Renders a perspective grid on floor, ceiling, left/right walls, and back wall,
 * with reflective dark floor and warm ADSNAP-orange lighting in the center.
 */
export function GridTunnel3D({ onWebGLError }: GridTunnel3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLError?.();
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050505);
    scene.fog = new THREE.Fog(0x050505, 14, 34);

    const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 60);
    camera.position.set(0, 0, 7.5);
    camera.lookAt(0, 0, -14);

    // Tunnel dimensions
    const W = 12; // half-width -> 24 total
    const H = 5.8; // half-height -> 11.6 total
    const zStart = 8;
    const zEnd = -22;
    const stepXY = 1.5;
    const stepZ = 2.0;

    // Build crisp 3D perspective grid lines for floor, ceiling, left, right, and back wall
    const points: number[] = [];

    // Longitudinal lines along Z (floor & ceiling)
    for (let x = -W; x <= W; x += stepXY) {
      points.push(x, -H, zStart, x, -H, zEnd);
      points.push(x, H, zStart, x, H, zEnd);
    }
    // Longitudinal lines along Z (left & right walls)
    for (let y = -H; y <= H; y += stepXY) {
      points.push(-W, y, zStart, -W, y, zEnd);
      points.push(W, y, zStart, W, y, zEnd);
    }
    // Transverse rings along Z
    for (let z = zEnd; z <= zStart; z += stepZ) {
      // Floor
      points.push(-W, -H, z, W, -H, z);
      // Ceiling
      points.push(-W, H, z, W, H, z);
      // Left wall
      points.push(-W, -H, z, -W, H, z);
      // Right wall
      points.push(W, -H, z, W, H, z);
    }
    // Back wall grid
    for (let x = -W; x <= W; x += stepXY) {
      points.push(x, -H, zEnd, x, H, zEnd);
    }
    for (let y = -H; y <= H; y += stepXY) {
      points.push(-W, y, zEnd, W, y, zEnd);
    }

    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));

    const gridMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d4,
      transparent: true,
      opacity: 0.24,
    });
    const gridLines = new THREE.LineSegments(gridGeo, gridMat);
    scene.add(gridLines);

    // Reflective dark floor catching warm ADSNAP-orange specular light
    const floorGeo = new THREE.PlaneGeometry(W * 2, zStart - zEnd);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090909,
      roughness: 0.16,
      metalness: 0.65,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -H - 0.01, (zStart + zEnd) / 2);
    scene.add(floorMesh);

    // Warm ADSNAP-orange center & floor reflection lights
    const centerLight = new THREE.PointLight(0xf47736, 48, 22, 1.4);
    centerLight.position.set(0, -3.2, -3.5);
    scene.add(centerLight);

    const leftReflection = new THREE.PointLight(0xf47736, 22, 18, 1.6);
    leftReflection.position.set(-5.2, -4.5, -2.5);
    scene.add(leftReflection);

    const rightReflection = new THREE.PointLight(0xf47736, 22, 18, 1.6);
    rightReflection.position.set(5.2, -4.5, -2.5);
    scene.add(rightReflection);

    // Subtle pointer parallax (no continuous idle loop when pointer is stationary)
    let targetCamX = 0;
    let targetCamY = 0;
    let currentCamX = 0;
    let currentCamY = 0;
    let rafId = 0;
    let isAnimating = false;

    const renderFrame = () => {
      const dx = targetCamX - currentCamX;
      const dy = targetCamY - currentCamY;
      currentCamX += dx * 0.08;
      currentCamY += dy * 0.08;

      camera.position.x = currentCamX;
      camera.position.y = currentCamY;
      camera.lookAt(0, 0, -14);

      renderer.render(scene, camera);

      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        isAnimating = false;
      }
    };

    const scheduleRender = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    // Initial render
    renderer.render(scene, camera);

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetCamX = nx * 0.65;
      targetCamY = -ny * 0.35;
      scheduleRender();
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      gridGeo.dispose();
      gridMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}

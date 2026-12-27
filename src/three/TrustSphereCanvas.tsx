import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D Cryptographic Trust Sphere & Verification Node Lattice.
 * Optimizations:
 * - DPR clamped to max 2
 * - IntersectionObserver + document visibility pause when off-screen
 * - Reduced icosahedron LOD on mobile (<768px)
 * - Graceful SVG fallback if WebGL is unavailable or prefers-reduced-motion is active
 */
const TrustSphereCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 440;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 5.6 : 5.0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Geodesic wireframe trust lattice
    const detailLevel = isMobile ? 1 : 2;
    const icoGeo = new THREE.IcosahedronGeometry(1.58, detailLevel);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.28,
    });
    const wireframeMesh = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireframeMesh);

    // 2. Inner core shield polyhedron
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreWireGeo = new THREE.WireframeGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.35,
    });
    const coreMesh = new THREE.LineSegments(coreWireGeo, coreMat);
    rootGroup.add(coreMesh);

    // 3. Deduplicated verification nodes along outer geodesic vertices
    const posAttr = icoGeo.attributes.position;
    const uniquePoints: THREE.Vector3[] = [];
    const seenKeys = new Set<string>();

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        uniquePoints.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const nodePositions = new Float32Array(uniquePoints.length * 3);
    const nodeColors = new Float32Array(uniquePoints.length * 3);
    const emerald = new THREE.Color(0x10b981);
    const cobalt = new THREE.Color(0x60a5fa);

    uniquePoints.forEach((pt, idx) => {
      nodePositions[idx * 3] = pt.x;
      nodePositions[idx * 3 + 1] = pt.y;
      nodePositions[idx * 3 + 2] = pt.z;

      const c = idx % 3 === 0 ? cobalt : emerald;
      nodeColors[idx * 3] = c.r;
      nodeColors[idx * 3 + 1] = c.g;
      nodeColors[idx * 3 + 2] = c.b;
    });

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.085 : 0.072,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
    });
    const verificationNodes = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(verificationNodes);

    // 4. Dual orbital attestation rings
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.008, 8, isMobile ? 64 : 110);
    const ringMat1 = new THREE.LineBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.32,
    });
    const orbitalRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    orbitalRing1.rotation.x = Math.PI / 2.6;
    orbitalRing1.rotation.y = Math.PI / 6;
    rootGroup.add(orbitalRing1);

    const ringGeo2 = new THREE.TorusGeometry(2.26, 0.006, 8, isMobile ? 64 : 110);
    const ringMat2 = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.2,
    });
    const orbitalRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    orbitalRing2.rotation.x = -Math.PI / 3;
    orbitalRing2.rotation.y = -Math.PI / 5;
    rootGroup.add(orbitalRing2);

    // Mouse parallax target
    let targetX = 0;
    let targetY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = nx * 0.35;
      targetY = ny * 0.28;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // IntersectionObserver + Visibility pause
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      rootGroup.rotation.y += dt * 0.22;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.05;
      rootGroup.rotation.z += (targetX * 0.35 - rootGroup.rotation.z) * 0.04;

      coreMesh.rotation.y = -elapsed * 0.35;
      coreMesh.rotation.x = elapsed * 0.18;

      orbitalRing1.rotation.z = elapsed * 0.24;
      orbitalRing2.rotation.z = -elapsed * 0.18;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();

      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreWireGeo.dispose();
      coreMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <svg
          viewBox="0 0 320 320"
          className="h-64 w-64 sm:h-80 sm:w-80 opacity-90"
          fill="none"
          aria-label="SLink 3-Node Cryptographic Lattice"
        >
          <circle cx="160" cy="160" r="118" stroke="#3B82F6" strokeOpacity="0.3" strokeDasharray="4 6" />
          <circle cx="160" cy="160" r="84" stroke="#10B981" strokeOpacity="0.45" />
          <polygon points="160,46 259,103 259,217 160,274 61,217 61,103" stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.7" />
          <polygon points="160,78 231,119 231,201 160,242 89,201 89,119" stroke="#60A5FA" strokeWidth="1.2" strokeOpacity="0.55" />
          <circle cx="160" cy="46" r="5" fill="#10B981" />
          <circle cx="259" cy="103" r="5" fill="#60A5FA" />
          <circle cx="259" cy="217" r="5" fill="#10B981" />
          <circle cx="160" cy="274" r="5" fill="#60A5FA" />
          <circle cx="61" cy="217" r="5" fill="#10B981" />
          <circle cx="61" cy="103" r="5" fill="#60A5FA" />
          <circle cx="160" cy="160" r="9" fill="#10B981" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Cryptographic Trust Node Sphere"
    />
  );
};

export default TrustSphereCanvas;

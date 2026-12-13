"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ArchitectureLayerId } from "./content";

/**
 * Spring physics helper (from threejs-animation skill) for natural,
 * interruptible impulse and tilt responses.
 */
class Spring {
  stiffness: number;
  damping: number;
  position: number;
  velocity: number;
  target: number;

  constructor(stiffness = 120, damping = 16, initial = 0) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.position = initial;
    this.velocity = 0;
    this.target = initial;
  }

  impulse(velocityDelta: number) {
    this.velocity += velocityDelta;
  }

  update(dt: number): number {
    const clampedDt = Math.min(dt, 0.05);
    const force = -this.stiffness * (this.position - this.target);
    const dampingForce = -this.damping * this.velocity;
    this.velocity += (force + dampingForce) * clampedDt;
    this.position += this.velocity * clampedDt;
    return this.position;
  }
}

/**
 * Critically damped scalar smoothing (from threejs-animation skill) so cursor
 * parallax feels weighty rather than linearly snapped.
 */
function smoothDampScalar(
  current: number,
  target: number,
  velocityRef: { v: number },
  smoothTime: number,
  dt: number
): number {
  const clampedDt = Math.min(dt, 0.05);
  const omega = 2 / smoothTime;
  const x = omega * clampedDt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (velocityRef.v + omega * change) * clampedDt;
  velocityRef.v = (velocityRef.v - omega * temp) * exp;
  return target + (change + temp) * exp;
}

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
    );
  } catch {
    return false;
  }
}

type SystemsSculptureProps = {
  activeLayer: ArchitectureLayerId;
  onPulse?: () => void;
};

/**
 * Procedural Three.js architectural sculpture representing the three layers of
 * a resilient product: Schema (polyhedral core), API (orbital node mesh), and
 * Interface (fluid sculptural ribbon).
 *
 * Uses AnimationClip + AnimationMixer crossfades to morph emphasis between
 * layers, plus spring physics for pointer tilt and click impulses.
 */
export function SystemsSculpture({
  activeLayer,
  onPulse,
}: SystemsSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<ArchitectureLayerId>(activeLayer);
  const pulseRef = useRef<(() => void) | null>(null);
  const switchLayerRef = useRef<((layer: ArchitectureLayerId) => void) | null>(
    null
  );
  const [webglSupported] = useState<boolean>(checkWebGLSupport);

  useEffect(() => {
    layerRef.current = activeLayer;
    switchLayerRef.current?.(activeLayer);
  }, [activeLayer]);

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const readPalette = () => {
      const css = getComputedStyle(document.documentElement);
      return {
        wire: css.getPropertyValue("--scene-wire").trim() || "#2c2824",
        core: css.getPropertyValue("--scene-core").trim() || "#d8d1c5",
        accent: css.getPropertyValue("--scene-accent").trim() || "#c44825",
        muted: css.getPropertyValue("--scene-muted").trim() || "#787066",
        isDark: document.documentElement.classList.contains("dark"),
      };
    };

    let palette = readPalette();

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.08, 6.65);
    camera.lookAt(0, 0, 0);

    // Architectural studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfffaf2, 0x3b3530, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.accent, 1.35);
    rimLight.position.set(-4.5, -3, 2.5);
    scene.add(rimLight);

    // Root rig for pointer damping + spring impulse
    const root = new THREE.Group();
    scene.add(root);

    // ------------------------------------------------------------------
    // LAYER 1: SCHEMA — Faceted architectural core + crisp wireframe cage
    // ------------------------------------------------------------------
    const schemaGroup = new THREE.Group();
    schemaGroup.name = "schemaGroup";
    root.add(schemaGroup);

    const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.core),
      roughness: 0.55,
      metalness: 0.18,
      flatShading: true,
      transparent: true,
      opacity: 0.94,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    schemaGroup.add(coreMesh);

    const cageGeo = new THREE.EdgesGeometry(
      new THREE.IcosahedronGeometry(1.16, 1)
    );
    const cageMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.wire),
      transparent: true,
      opacity: 0.65,
    });
    const cageLines = new THREE.LineSegments(cageGeo, cageMat);
    schemaGroup.add(cageLines);

    // Inner vermilion accent crystal
    const heartGeo = new THREE.OctahedronGeometry(0.48, 0);
    const heartMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.accent),
      emissive: new THREE.Color(palette.accent),
      emissiveIntensity: 0.28,
      roughness: 0.28,
      metalness: 0.25,
      flatShading: true,
    });
    const heartMesh = new THREE.Mesh(heartGeo, heartMat);
    schemaGroup.add(heartMesh);

    // ------------------------------------------------------------------
    // LAYER 2: API — Orbital rings + precision nodes
    // ------------------------------------------------------------------
    const apiGroup = new THREE.Group();
    apiGroup.name = "apiGroup";
    root.add(apiGroup);

    const ringGeos: THREE.TorusGeometry[] = [];
    const ringMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.wire),
      roughness: 0.45,
      metalness: 0.3,
      transparent: true,
      opacity: 0.52,
    });

    const ringSpecs = [
      { r: 1.54, tiltX: Math.PI * 0.36, tiltY: Math.PI * 0.12 },
      { r: 1.78, tiltX: -Math.PI * 0.28, tiltY: Math.PI * 0.42 },
      { r: 1.34, tiltX: Math.PI * 0.18, tiltY: -Math.PI * 0.34 },
    ];

    const orbitPivotGroups: THREE.Group[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.072, 18, 18);
    const accentNodeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.accent),
      emissive: new THREE.Color(palette.accent),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2,
    });
    const wireNodeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.wire),
      roughness: 0.4,
      metalness: 0.25,
    });

    ringSpecs.forEach((spec, idx) => {
      const pivot = new THREE.Group();
      pivot.rotation.set(spec.tiltX, spec.tiltY, 0);

      const torusGeo = new THREE.TorusGeometry(spec.r, 0.013, 10, 96);
      ringGeos.push(torusGeo);
      const ringMesh = new THREE.Mesh(torusGeo, ringMat);
      pivot.add(ringMesh);

      for (let n = 0; n < 3; n++) {
        const angle = (n / 3) * Math.PI * 2 + idx * 0.7;
        const node = new THREE.Mesh(
          nodeGeo,
          n === 0 ? accentNodeMat : wireNodeMat
        );
        node.position.set(
          Math.cos(angle) * spec.r,
          Math.sin(angle) * spec.r,
          0
        );
        pivot.add(node);
      }

      apiGroup.add(pivot);
      orbitPivotGroups.push(pivot);
    });

    // ------------------------------------------------------------------
    // LAYER 3: INTERFACE — Sculptural harmonic ribbon (TorusKnot)
    // ------------------------------------------------------------------
    const interfaceGroup = new THREE.Group();
    interfaceGroup.name = "interfaceGroup";
    root.add(interfaceGroup);

    const ribbonGeo = new THREE.TorusKnotGeometry(1.08, 0.16, 120, 18, 2, 3);
    const ribbonWireGeo = new THREE.WireframeGeometry(ribbonGeo);
    const ribbonWireMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(palette.wire),
      transparent: true,
      opacity: 0.35,
    });
    const ribbonWire = new THREE.LineSegments(ribbonWireGeo, ribbonWireMat);
    interfaceGroup.add(ribbonWire);

    const ribbonAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(palette.accent),
      emissive: new THREE.Color(palette.accent),
      emissiveIntensity: 0.16,
      roughness: 0.35,
      metalness: 0.35,
      transparent: true,
      opacity: 0.28,
    });
    const ribbonSolid = new THREE.Mesh(ribbonGeo, ribbonAccentMat);
    interfaceGroup.add(ribbonSolid);

    // ------------------------------------------------------------------
    // KEYFRAME ANIMATION SYSTEM (AnimationMixer + AnimationClip blending)
    // ------------------------------------------------------------------
    const mixer = new THREE.AnimationMixer(root);

    const makeStateClip = (
      name: string,
      schemaScale: number,
      apiScale: number,
      interfaceScale: number
    ) => {
      const times = [0, 2, 4];
      const sTrack = new THREE.VectorKeyframeTrack("schemaGroup.scale", times, [
        schemaScale,
        schemaScale,
        schemaScale,
        schemaScale * 1.04,
        schemaScale * 1.04,
        schemaScale * 1.04,
        schemaScale,
        schemaScale,
        schemaScale,
      ]);
      sTrack.setInterpolation(THREE.InterpolateSmooth);

      const aTrack = new THREE.VectorKeyframeTrack("apiGroup.scale", times, [
        apiScale,
        apiScale,
        apiScale,
        apiScale * 1.03,
        apiScale * 1.03,
        apiScale * 1.03,
        apiScale,
        apiScale,
        apiScale,
      ]);
      aTrack.setInterpolation(THREE.InterpolateSmooth);

      const iTrack = new THREE.VectorKeyframeTrack(
        "interfaceGroup.scale",
        times,
        [
          interfaceScale,
          interfaceScale,
          interfaceScale,
          interfaceScale * 1.05,
          interfaceScale * 1.05,
          interfaceScale * 1.05,
          interfaceScale,
          interfaceScale,
          interfaceScale,
        ]
      );
      iTrack.setInterpolation(THREE.InterpolateSmooth);

      return new THREE.AnimationClip(name, 4, [sTrack, aTrack, iTrack]);
    };

    const clips: Record<ArchitectureLayerId, THREE.AnimationClip> = {
      schema: makeStateClip("schema", 1.12, 0.88, 0.62),
      api: makeStateClip("api", 0.78, 1.06, 0.68),
      interface: makeStateClip("interface", 0.68, 0.88, 0.96),
    };

    const actions: Record<ArchitectureLayerId, THREE.AnimationAction> = {
      schema: mixer.clipAction(clips.schema),
      api: mixer.clipAction(clips.api),
      interface: mixer.clipAction(clips.interface),
    };

    let currentAction = actions[layerRef.current];
    currentAction.play();

    const applyLayerMaterials = (layer: ArchitectureLayerId) => {
      coreMat.opacity = layer === "schema" ? 0.94 : 0.45;
      cageMat.opacity = layer === "schema" ? 0.72 : 0.3;
      ringMat.opacity = layer === "api" ? 0.78 : 0.34;
      ribbonWireMat.opacity = layer === "interface" ? 0.62 : 0.2;
      ribbonAccentMat.opacity = layer === "interface" ? 0.34 : 0.08;
    };
    applyLayerMaterials(layerRef.current);

    // Spring & pointer tracking state
    const pulseSpring = new Spring(140, 14, 1);
    pulseSpring.target = 1;

    switchLayerRef.current = (nextLayer: ArchitectureLayerId) => {
      const nextAction = actions[nextLayer];
      if (nextAction !== currentAction) {
        nextAction.reset().setEffectiveWeight(1).play();
        currentAction.crossFadeTo(nextAction, 0.55, true);
        currentAction = nextAction;
      }
      applyLayerMaterials(nextLayer);
      pulseSpring.impulse(1.8);
    };

    pulseRef.current = () => {
      pulseSpring.impulse(2.6);
    };

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    const velX = { v: 0 };
    const velY = { v: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = THREE.MathUtils.clamp(nx, -1, 1) * 0.48;
      targetRotX = THREE.MathUtils.clamp(ny, -1, 1) * 0.34;
    };

    const onPointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    const syncColors = () => {
      palette = readPalette();
      coreMat.color.set(palette.core);
      cageMat.color.set(palette.wire);
      heartMat.color.set(palette.accent);
      heartMat.emissive.set(palette.accent);
      ringMat.color.set(palette.wire);
      accentNodeMat.color.set(palette.accent);
      accentNodeMat.emissive.set(palette.accent);
      wireNodeMat.color.set(palette.wire);
      ribbonWireMat.color.set(palette.wire);
      ribbonAccentMat.color.set(palette.accent);
      ribbonAccentMat.emissive.set(palette.accent);
      rimLight.color.set(palette.accent);
      keyLight.intensity = palette.isDark ? 2.0 : 1.55;
      hemiLight.intensity = palette.isDark ? 0.95 : 1.25;
      renderer.render(scene, camera);
    };

    const themeObserver = new MutationObserver(syncColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderStep = (delta: number, timeSec: number) => {
      mixer.update(delta);

      currentRotX = smoothDampScalar(currentRotX, targetRotX, velX, 0.24, delta);
      currentRotY = smoothDampScalar(currentRotY, targetRotY, velY, 0.24, delta);

      const springScale = THREE.MathUtils.clamp(
        pulseSpring.update(delta),
        0.88,
        1.18
      );
      root.scale.setScalar(springScale);
      root.rotation.x = currentRotX + Math.sin(timeSec * 0.45) * 0.06;
      root.rotation.y = currentRotY + timeSec * 0.16;

      schemaGroup.rotation.y = timeSec * 0.22;
      schemaGroup.rotation.x = Math.sin(timeSec * 0.5) * 0.15;
      heartMesh.rotation.y = -timeSec * 0.55;
      heartMesh.rotation.z = timeSec * 0.35;

      orbitPivotGroups.forEach((pivot, i) => {
        pivot.rotation.z =
          timeSec * (0.28 + i * 0.11) * (i % 2 === 0 ? 1 : -1);
      });

      interfaceGroup.rotation.y = -timeSec * 0.16;
      interfaceGroup.rotation.z = Math.cos(timeSec * 0.35) * 0.14;

      renderer.render(scene, camera);
    };

    const animate = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden || reducedMotion.matches) return;

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      renderStep(delta, elapsed);
      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      if (reducedMotion.matches) {
        renderStep(0.016, 1.2);
      } else if (isVisible && !document.hidden) {
        lastTime = performance.now();
        renderStep(0.016, elapsed);
        rafId = requestAnimationFrame(animate);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible) startLoop();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", startLoop);

    syncColors();
    startLoop();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", startLoop);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver.disconnect();

      mixer.stopAllAction();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      heartGeo.dispose();
      heartMat.dispose();
      ringGeos.forEach((g) => g.dispose());
      ringMat.dispose();
      nodeGeo.dispose();
      accentNodeMat.dispose();
      wireNodeMat.dispose();
      ribbonGeo.dispose();
      ribbonWireGeo.dispose();
      ribbonWireMat.dispose();
      ribbonAccentMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div className="grid size-full place-items-center p-8">
        <svg
          viewBox="0 0 240 240"
          className="size-48 text-ink/70"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="84"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <polygon
            points="120,42 188,82 188,158 120,198 52,158 52,82"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <polygon
            points="120,76 158,120 120,164 82,120"
            stroke="var(--brand)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive 3D architectural sculpture illustrating the ${activeLayer} layer`}
      onClick={() => {
        pulseRef.current?.();
        onPulse?.();
      }}
      className="size-full cursor-grab active:cursor-grabbing"
    />
  );
}

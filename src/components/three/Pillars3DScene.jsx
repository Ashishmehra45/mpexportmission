import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center rounded-sm border border-[#d4b46a]/40 bg-[#210409] p-8 text-center text-sm text-[#f2ece2]">
          3D view is unavailable on this device. Use the pillar selector chips below to explore all eight pillars and 17 programmes.
        </div>
      );
    }
    return this.props.children;
  }
}

function getPillarTargetPos(index, layout) {
  if (layout === "grid") {
    const col = index % 4;
    const row = Math.floor(index / 4);
    return new THREE.Vector3((col - 1.5) * 3.15, 0, row === 0 ? -2.2 : 2.0);
  }
  // Wide elliptical colonnade arc facing the camera
  const t = index / 7;
  const angle = -Math.PI * 0.42 + t * Math.PI * 0.84;
  return new THREE.Vector3(Math.sin(angle) * 6.4, 0, -Math.cos(angle) * 3.8 + 1.85);
}

function createFlutedTexture(isDark) {
  const w = 1024;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const flutes = 14;
  const step = w / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * step;
    const grad = ctx.createLinearGradient(x, 0, x + step, 0);
    if (isDark) {
      grad.addColorStop(0, "#3b0710");
      grad.addColorStop(0.24, "#831828");
      grad.addColorStop(0.52, "#bf3347");
      grad.addColorStop(0.8, "#6f1320");
      grad.addColorStop(1, "#33060d");
    } else {
      grad.addColorStop(0, "#d8cfbc");
      grad.addColorStop(0.28, "#fffdf9");
      grad.addColorStop(0.56, "#f2ece0");
      grad.addColorStop(0.82, "#e0d7c4");
      grad.addColorStop(1, "#cfc4ad");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, step + 1, h);

    // Crisp vertical gold inlay pinstripes
    if (i % 3 === 0) {
      ctx.fillStyle = isDark ? "rgba(232, 198, 114, 0.56)" : "rgba(114, 20, 32, 0.28)";
      ctx.fillRect(x + step * 0.45, 0, 4, h);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createPlaqueTexture(numberText, isDark) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = isDark ? "#1e0409" : "#ffffff";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = isDark ? "#e0c072" : "#721420";
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  ctx.strokeStyle = isDark ? "rgba(212,180,106,0.45)" : "rgba(212,180,106,0.75)";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, size - 56, size - 56);

  ctx.fillStyle = isDark ? "#d4b46a" : "#721420";
  ctx.font = "600 22px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PILLAR", 128, 76);

  ctx.fillStyle = isDark ? "#fff8eb" : "#1b0e10";
  ctx.font = "600 98px Newsreader, Georgia, serif";
  ctx.fillText(numberText, 128, 152);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function CrownSculpture({ type, color, active, crownBaseY }) {
  const ref = useRef(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.y += dt * (active ? 1.15 : 0.42);
    ref.current.position.y =
      crownBaseY + Math.sin(state.clock.elapsedTime * 1.9 + color.length) * 0.09;
  });

  const mat = (
    <meshStandardMaterial
      color={color}
      emissive={color}
      emissiveIntensity={active ? 0.72 : 0.25}
      metalness={0.86}
      roughness={0.2}
    />
  );

  return (
    <group ref={ref} position={[0, crownBaseY, 0]}>
      {type === "cargo" && (
        <group>
          <mesh position={[-0.17, -0.02, 0]}>
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            {mat}
          </mesh>
          <mesh position={[0.16, 0.14, 0.1]}>
            <boxGeometry args={[0.25, 0.25, 0.25]} />
            {mat}
          </mesh>
          <mesh position={[0.04, -0.17, -0.13]}>
            <boxGeometry args={[0.23, 0.23, 0.23]} />
            {mat}
          </mesh>
        </group>
      )}
      {type === "rings" && (
        <group>
          <mesh>
            <torusGeometry args={[0.32, 0.048, 12, 32]} />
            {mat}
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.038, 10, 28]} />
            {mat}
          </mesh>
        </group>
      )}
      {type === "octa" && (
        <mesh>
          <octahedronGeometry args={[0.34, 0]} />
          {mat}
        </mesh>
      )}
      {type === "crystal" && (
        <mesh scale={[0.85, 1.28, 0.85]}>
          <octahedronGeometry args={[0.3, 0]} />
          {mat}
        </mesh>
      )}
      {type === "torusKnot" && (
        <mesh>
          <torusKnotGeometry args={[0.22, 0.06, 48, 10]} />
          {mat}
        </mesh>
      )}
      {type === "dodeca" && (
        <mesh>
          <dodecahedronGeometry args={[0.32, 0]} />
          {mat}
        </mesh>
      )}
      {type === "icosa" && (
        <mesh>
          <icosahedronGeometry args={[0.32, 0]} />
          {mat}
        </mesh>
      )}
      {type === "compass" && (
        <group>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.32, 0.036, 10, 30]} />
            {mat}
          </mesh>
          <mesh scale={[0.45, 1.38, 0.45]}>
            <octahedronGeometry args={[0.22, 0]} />
            {mat}
          </mesh>
        </group>
      )}
    </group>
  );
}

function PillarMonument({
  pillar,
  targetPos,
  isSelected,
  isHovered,
  isDark,
  onSelect,
  onHover,
  shared,
  flutedTex,
  registerGroup,
}) {
  const groupRef = useRef(null);
  const ringRef = useRef(null);
  const haloRef = useRef(null);
  const beamRef = useRef(null);
  const scaleVec = useMemo(() => new THREE.Vector3(1, 1, 1), []);

  const plaqueTex = useMemo(
    () => createPlaqueTexture(pillar.number, isDark),
    [pillar.number, isDark]
  );

  useEffect(() => {
    plaqueTex.needsUpdate = true;
    return () => plaqueTex.dispose();
  }, [plaqueTex]);

  useEffect(() => {
    registerGroup?.(groupRef.current);
  }, [registerGroup]);

  const shaftHeight = 3.15 * (pillar.heightFactor || 1);
  const shaftTopY = 0.77 + shaftHeight;
  const active = isSelected || isHovered;
  const glowColor = isDark ? "#e5c574" : "#b89443";
  const crownColor = isDark ? "#f1d489" : "#721420";

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.lerp(targetPos, Math.min(1, dt * 4.8));
      const ts = isSelected ? 1.045 : isHovered ? 1.025 : 1;
      scaleVec.set(ts, ts, ts);
      groupRef.current.scale.lerp(scaleVec, Math.min(1, dt * 6));
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += dt * (active ? 0.95 : 0.22);
    }

    if (haloRef.current) {
      const pulse = active ? 1.05 + Math.sin(t * 3.2) * 0.06 : 0.96;
      haloRef.current.scale.set(pulse, pulse, 1);
      haloRef.current.material.opacity = THREE.MathUtils.lerp(
        haloRef.current.material.opacity,
        isSelected ? 0.88 : isHovered ? 0.62 : isDark ? 0.22 : 0.16,
        Math.min(1, dt * 6)
      );
    }

    if (beamRef.current) {
      beamRef.current.material.opacity = THREE.MathUtils.lerp(
        beamRef.current.material.opacity,
        isSelected ? (isDark ? 0.2 : 0.13) : isHovered ? 0.11 : 0,
        Math.min(1, dt * 5.5)
      );
    }
  });

  const baseColor = isDark ? "#3b0b14" : "#e8e0cf";
  const midColor = isDark ? "#23050a" : "#ffffff";
  const capDrumColor = isDark ? "#e2c375" : "#721420";

  return (
    <group
      ref={groupRef}
      position={[targetPos.x, targetPos.y, targetPos.z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(pillar);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover?.(pillar.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover?.(null);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Non-blocking floor halo ring */}
      <mesh
        ref={haloRef}
        geometry={shared.haloGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.018, 0]}
        raycast={() => null}
      >
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={isDark ? 0.22 : 0.16}
          side={THREE.DoubleSide}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Non-blocking volumetric highlight beam */}
      <mesh
        ref={beamRef}
        geometry={shared.beamGeo}
        position={[0, (shaftHeight + 2.4) * 0.5, 0]}
        scale={[1, shaftHeight + 2.4, 1]}
        raycast={() => null}
      >
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Multi-stepped architectural plinth */}
      <mesh geometry={shared.plinthLowGeo} position={[0, 0.14, 0]}>
        <meshStandardMaterial color={baseColor} metalness={0.32} roughness={0.48} />
      </mesh>
      <mesh geometry={shared.plinthTrimGeo} position={[0, 0.305, 0]}>
        <meshStandardMaterial
          color="#d4b46a"
          emissive="#b89443"
          emissiveIntensity={active ? 0.72 : 0.24}
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      <mesh geometry={shared.plinthTopGeo} position={[0, 0.55, 0]}>
        <meshStandardMaterial color={midColor} metalness={isDark ? 0.35 : 0.08} roughness={0.42} />
      </mesh>

      {/* Crisp front & back number plaques */}
      <mesh geometry={shared.plaqueGeo} position={[0, 0.55, 0.635]}>
        <meshBasicMaterial map={plaqueTex} />
      </mesh>
      <mesh
        geometry={shared.plaqueGeo}
        position={[0, 0.55, -0.635]}
        rotation={[0, Math.PI, 0]}
      >
        <meshBasicMaterial map={plaqueTex} />
      </mesh>

      {/* Monumental fluted burgundy / ivory shaft */}
      <mesh
        geometry={shared.shaftGeo}
        position={[0, 0.77 + shaftHeight / 2, 0]}
        scale={[1, shaftHeight, 1]}
      >
        <meshStandardMaterial
          map={flutedTex}
          color={active ? "#ffffff" : isDark ? "#f6ecee" : "#fdfbf6"}
          emissive={isDark ? (active ? "#7f1d2e" : "#220509") : "#000000"}
          emissiveIntensity={isDark ? (active ? 0.52 : 0.18) : 0}
          metalness={isDark ? 0.34 : 0.08}
          roughness={isDark ? 0.32 : 0.52}
        />
      </mesh>

      {/* Rotating antique gold necking ring */}
      <mesh
        ref={ringRef}
        geometry={shared.neckRingGeo}
        position={[0, shaftTopY - 0.18, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color={active ? "#f4da90" : "#d4b46a"}
          emissive={active ? "#d4b46a" : "#7d6020"}
          emissiveIntensity={active ? 0.85 : 0.25}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Capital drum & abacus */}
      <mesh geometry={shared.capDrumGeo} position={[0, shaftTopY + 0.08, 0]}>
        <meshStandardMaterial color={capDrumColor} metalness={isDark ? 0.84 : 0.38} roughness={0.26} />
      </mesh>
      <mesh geometry={shared.abacusGeo} position={[0, shaftTopY + 0.22, 0]}>
        <meshStandardMaterial
          color="#d4b46a"
          emissive="#a88332"
          emissiveIntensity={active ? 0.58 : 0.18}
          metalness={0.88}
          roughness={0.22}
        />
      </mesh>

      {/* Floating unique sculptural crown */}
      <CrownSculpture
        type={pillar.crownType}
        color={crownColor}
        active={active}
        crownBaseY={shaftTopY + 0.92}
      />
    </group>
  );
}

// Single movable point light — avoids shader recompiles on hover/select
function HighlightLight({ activePillar, pillars, layout, isDark }) {
  const lightRef = useRef(null);
  const desiredPos = useRef(new THREE.Vector3(0, 5.2, 2));

  useEffect(() => {
    if (!activePillar) return;
    const idx = pillars.findIndex((p) => p.id === activePillar.id);
    if (idx < 0) return;
    const pos = getPillarTargetPos(idx, layout);
    const h = 3.15 * (activePillar.heightFactor || 1);
    desiredPos.current.set(pos.x, h + 2.4, pos.z + 1.1);
  }, [activePillar, pillars, layout]);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    const dt = Math.min(delta, 0.05);
    lightRef.current.position.lerp(desiredPos.current, Math.min(1, dt * 6));
    const targetIntensity = activePillar ? (isDark ? 16 : 9) : 0;
    lightRef.current.intensity = THREE.MathUtils.lerp(
      lightRef.current.intensity,
      targetIntensity,
      Math.min(1, dt * 6)
    );
  });

  return (
    <pointLight
      ref={lightRef}
      color={isDark ? "#f7df9d" : "#d4b46a"}
      intensity={0}
      distance={9}
      decay={2}
    />
  );
}

// Lightweight native Three.js OrbitControls + smooth fly-to camera + razor-sharp HTML badge projection
function HallCameraAndOverlay({
  pillars,
  selectedPillar,
  hoveredId,
  layout,
  groupRefs,
  badgeRefs,
  autoRotateSingle = false,
  singleTarget = null,
}) {
  const { camera, gl, size } = useThree();
  const controlsRef = useRef(null);
  const isLerpingRef = useRef(false);
  const desiredCamRef = useRef(new THREE.Vector3(0, 4.4, 14.5));
  const desiredTargetRef = useRef(new THREE.Vector3(0, 2.2, -0.4));
  const projCacheRef = useRef([]);
  const tmpWorld = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.minDistance = autoRotateSingle ? 4.4 : 4.2;
    controls.maxDistance = autoRotateSingle ? 9.5 : 22;
    if (autoRotateSingle) {
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.85;
      if (singleTarget) controls.target.copy(singleTarget);
    } else {
      controls.target.set(0, 2.2, -0.4);
    }
    controls.update();

    const cancelLerp = () => {
      isLerpingRef.current = false;
    };
    controls.addEventListener("start", cancelLerp);
    controlsRef.current = controls;

    return () => {
      controls.removeEventListener("start", cancelLerp);
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl.domElement, autoRotateSingle, singleTarget]);

  useEffect(() => {
    if (autoRotateSingle) return;
    if (selectedPillar) {
      const idx = pillars.findIndex((p) => p.id === selectedPillar.id);
      if (idx >= 0) {
        const pPos = getPillarTargetPos(idx, layout);
        const h = 3.15 * (selectedPillar.heightFactor || 1);
        const midY = 0.9 + h * 0.56;
        desiredTargetRef.current.set(pPos.x, midY, pPos.z);
        const xOffset = layout === "arc" ? pPos.x * 0.16 : 0.4;
        const zOffset = layout === "arc" ? 6.6 : 6.4;
        desiredCamRef.current.set(pPos.x + xOffset, midY + 1.0, pPos.z + zOffset);
        isLerpingRef.current = true;
      }
    } else {
      const aspect = Math.max(0.8, size.width / Math.max(1, size.height));
      const wideBoost = aspect < 1.35 ? 3.2 : 0;
      desiredTargetRef.current.set(0, 2.25, layout === "arc" ? -0.3 : 0.1);
      desiredCamRef.current.set(
        0,
        layout === "arc" ? 4.45 : 6.15,
        (layout === "arc" ? 14.8 : 13.8) + wideBoost
      );
      isLerpingRef.current = true;
    }
  }, [selectedPillar, pillars, layout, size.width, size.height, autoRotateSingle]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;

    if (controls) {
      if (!autoRotateSingle && isLerpingRef.current) {
        const step = Math.min(1, dt * 3.8);
        camera.position.lerp(desiredCamRef.current, step);
        controls.target.lerp(desiredTargetRef.current, step);
        if (
          camera.position.distanceTo(desiredCamRef.current) < 0.06 &&
          controls.target.distanceTo(desiredTargetRef.current) < 0.06
        ) {
          isLerpingRef.current = false;
        }
      }
      controls.update();
      camera.updateMatrixWorld();
    }

    if (autoRotateSingle || !badgeRefs?.current || !groupRefs?.current) return;

    const isMobile = size.width < 600;
    for (let i = 0; i < pillars.length; i++) {
      const el = badgeRefs.current[i];
      const grp = groupRefs.current[i];
      if (!el || !grp) continue;

      grp.updateMatrixWorld();
      const pillar = pillars[i];
      const h = 3.15 * (pillar.heightFactor || 1);
      const isActive = selectedPillar?.id === pillar.id || hoveredId === pillar.id;
      const topLocalY = 0.77 + h + 1.62;

      tmpWorld.set(0, topLocalY, 0).applyMatrix4(grp.matrixWorld).project(camera);

      if (tmpWorld.z > 1 || tmpWorld.z < -1) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        continue;
      }

      const rawX = (tmpWorld.x * 0.5 + 0.5) * size.width;
      const rawY = (-tmpWorld.y * 0.5 + 0.5) * size.height;

      const padX = isMobile ? 20 : 12;
      const x = Math.max(padX, Math.min(size.width - padX, rawX));
      const y = Math.max(28, Math.min(size.height - 18, rawY));

      const prev = projCacheRef.current[i];
      if (!prev || Math.abs(prev.x - x) > 0.35 || Math.abs(prev.y - y) > 0.35) {
        projCacheRef.current[i] = { x, y };
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
      el.style.opacity = isActive || !selectedPillar || !isMobile ? "1" : "0.78";
      el.style.pointerEvents = "auto";
    }
  });

  return null;
}

function useSharedMonumentAssets(isDark) {
  const shared = useMemo(() => {
    return {
      haloGeo: new THREE.RingGeometry(0.95, 1.24, 40),
      beamGeo: new THREE.CylinderGeometry(0.46, 1.48, 1, 24, 1, true),
      plinthLowGeo: new THREE.BoxGeometry(1.62, 0.28, 1.62),
      plinthTrimGeo: new THREE.BoxGeometry(1.44, 0.055, 1.44),
      plinthTopGeo: new THREE.BoxGeometry(1.26, 0.44, 1.26),
      plaqueGeo: new THREE.PlaneGeometry(0.44, 0.44),
      shaftGeo: new THREE.CylinderGeometry(0.46, 0.55, 1, 28),
      neckRingGeo: new THREE.TorusGeometry(0.555, 0.032, 10, 40),
      capDrumGeo: new THREE.CylinderGeometry(0.62, 0.48, 0.16, 28),
      abacusGeo: new THREE.BoxGeometry(1.24, 0.12, 1.24),
    };
  }, []);

  const flutedTex = useMemo(() => createFlutedTexture(isDark), [isDark]);

  useEffect(() => {
    flutedTex.needsUpdate = true;
    return () => {
      flutedTex.dispose();
    };
  }, [flutedTex]);

  useEffect(() => {
    return () => {
      Object.values(shared).forEach((g) => g.dispose());
    };
  }, [shared]);

  return { shared, flutedTex };
}

function PillarsHallSceneContent({
  pillars,
  selectedPillar,
  hoveredId,
  setHoveredId,
  onSelectPillar,
  layout,
  isDark,
  badgeRefs,
}) {
  const { shared, flutedTex } = useSharedMonumentAssets(isDark);
  const groupRefs = useRef([]);

  const positions = useMemo(
    () => pillars.map((_, idx) => getPillarTargetPos(idx, layout)),
    [pillars, layout]
  );

  const activePillar = useMemo(() => {
    if (hoveredId !== null) return pillars.find((p) => p.id === hoveredId) || null;
    return selectedPillar || null;
  }, [hoveredId, selectedPillar, pillars]);

  return (
    <>
      <HallCameraAndOverlay
        pillars={pillars}
        selectedPillar={selectedPillar}
        hoveredId={hoveredId}
        layout={layout}
        groupRefs={groupRefs}
        badgeRefs={badgeRefs}
      />

      <fog attach="fog" args={[isDark ? "#23050a" : "#f4efe4", 20, 42]} />
      <hemisphereLight args={[isDark ? "#fff4dd" : "#ffffff", isDark ? "#3b0a13" : "#d8ceba", isDark ? 1.05 : 1.15]} />
      <directionalLight position={[9, 13, 10]} intensity={isDark ? 2.1 : 1.65} color="#fff7e8" />
      <directionalLight position={[-9, 7, 4]} intensity={isDark ? 0.95 : 0.6} color={isDark ? "#e7c677" : "#f5ebd6"} />
      <HighlightLight activePillar={activePillar} pillars={pillars} layout={layout} isDark={isDark} />

      {/* Ground showroom floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial
          color={isDark ? "#1e0408" : "#efe9dc"}
          metalness={isDark ? 0.35 : 0.05}
          roughness={isDark ? 0.56 : 0.78}
        />
      </mesh>

      {/* Architectural brass inlaid rings */}
      {[4.2, 6.4, 8.6].map((r, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.006, layout === "arc" ? 1.85 : 0]}
          raycast={() => null}
        >
          <ringGeometry args={[r - 0.03, r + 0.03, 72]} />
          <meshBasicMaterial
            color={isDark ? "#d4b46a" : "#721420"}
            transparent
            opacity={isDark ? 0.25 : 0.14}
          />
        </mesh>
      ))}

      {pillars.map((pillar, idx) => (
        <PillarMonument
          key={pillar.id}
          pillar={pillar}
          targetPos={positions[idx]}
          isSelected={selectedPillar?.id === pillar.id}
          isHovered={hoveredId === pillar.id}
          isDark={isDark}
          onSelect={onSelectPillar}
          onHover={setHoveredId}
          shared={shared}
          flutedTex={flutedTex}
          registerGroup={(el) => {
            groupRefs.current[idx] = el;
          }}
        />
      ))}
    </>
  );
}

export default function Pillars3DScene({
  pillars,
  selectedPillar,
  onSelectPillar,
  layout = "arc",
  stageTheme = "wine",
  heightClass = "h-[460px] md:h-[560px]",
}) {
  const containerRef = useRef(null);
  const badgeRefs = useRef([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [inView, setInView] = useState(true);
  const isDark = stageTheme !== "cream";

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-sm border transition-colors duration-300 ${
        isDark
          ? "border-[#561a24] bg-gradient-to-b from-[#2b070d] via-[#1f0409] to-[#140205]"
          : "border-[#e6decd] bg-gradient-to-b from-[#faf7f2] via-[#f4eee2] to-[#ebe2cf]"
      } ${heightClass}`}
    >
      <WebGLBoundary>
        <Canvas
          frameloop={inView ? "always" : "demand"}
          dpr={[1, 1.5]}
          camera={{ position: [0, 4.45, 14.8], fov: 39 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
          onPointerMissed={() => onSelectPillar?.(null)}
        >
          <PillarsHallSceneContent
            pillars={pillars}
            selectedPillar={selectedPillar}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            onSelectPillar={onSelectPillar}
            layout={layout}
            isDark={isDark}
            badgeRefs={badgeRefs}
          />
        </Canvas>
      </WebGLBoundary>

      {/* Razor-Sharp Native HTML Clickable Pillar Badges */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {pillars.map((pillar, idx) => {
          const isSelected = selectedPillar?.id === pillar.id;
          const isHovered = hoveredId === pillar.id;
          const active = isSelected || isHovered;
          return (
            <button
              key={pillar.id}
              type="button"
              ref={(el) => (badgeRefs.current[idx] = el)}
              style={{ opacity: 0, willChange: "transform" }}
              onMouseEnter={() => setHoveredId(pillar.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectPillar?.(pillar)}
              title={`${pillar.number} · ${pillar.title}`}
              className={`absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-1.5 py-1 text-left transition-colors duration-150 sm:px-2.5 sm:py-1 ${
                active
                  ? "z-30 border-[#f4da90] bg-[#721420] text-white shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  : isDark
                  ? "z-20 border-[#d4b46a]/80 bg-[#220409]/92 text-[#fff8eb] shadow-md hover:border-[#f4da90]"
                  : "z-20 border-[#721420]/50 bg-white/95 text-[#1b0e10] shadow-md hover:border-[#721420]"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  active
                    ? "bg-[#f4da90] text-[#1b0e10]"
                    : isDark
                    ? "bg-[#d4b46a] text-[#1b0e10]"
                    : "bg-[#721420] text-white"
                }`}
              >
                {pillar.number}
              </span>
              <span className="hidden text-[11.5px] font-semibold tracking-tight sm:inline">
                {pillar.shortTitle || pillar.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle corner interaction hint */}
      <div
        className={`pointer-events-none absolute bottom-3 left-4 rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
          isDark
            ? "bg-[#190307]/75 text-[#d4b46a]"
            : "bg-white/85 text-[#721420] border border-[#e6decd]"
        }`}
      >
        Drag to orbit · Scroll to zoom · Click pillar
      </div>
    </div>
  );
}

// Centered single monument view for /pillars/:slug detail page
function SinglePillarContent({ pillar }) {
  const { shared, flutedTex } = useSharedMonumentAssets(true);
  const zeroPos = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const target = useMemo(() => new THREE.Vector3(0, 2.5, 0), []);

  return (
    <>
      <HallCameraAndOverlay
        pillars={[pillar]}
        selectedPillar={pillar}
        hoveredId={null}
        layout="grid"
        autoRotateSingle
        singleTarget={target}
      />
      <hemisphereLight args={["#fff4dd", "#3b0a13", 1.1]} />
      <directionalLight position={[6, 10, 8]} intensity={2.2} color="#fff7e8" />
      <directionalLight position={[-5, 5, 3]} intensity={0.95} color="#e7c677" />
      <pointLight position={[0, 5.2, 1.5]} intensity={14} color="#f7df9d" distance={9} decay={2} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <circleGeometry args={[5.5, 48]} />
        <meshStandardMaterial color="#1d0408" metalness={0.38} roughness={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <ringGeometry args={[1.65, 1.72, 48]} />
        <meshBasicMaterial color="#d4b46a" transparent opacity={0.32} />
      </mesh>

      <PillarMonument
        pillar={pillar}
        targetPos={zeroPos}
        isSelected
        isHovered={false}
        isDark
        shared={shared}
        flutedTex={flutedTex}
      />
    </>
  );
}

export function SinglePillarHero3D({ pillar }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[420px] w-full overflow-hidden rounded-sm border border-[#561a24] bg-gradient-to-b from-[#2b070d] via-[#1f0409] to-[#140205] md:h-[480px]"
    >
      <WebGLBoundary>
        <Canvas
          frameloop={inView ? "always" : "demand"}
          dpr={[1, 1.5]}
          camera={{ position: [2.4, 3.25, 6.4], fov: 38 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <SinglePillarContent pillar={pillar} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
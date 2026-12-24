import { Component, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PILLARS } from "../../data/missionData";

function FallbackView({ pillars = PILLARS, onSelectPillar }) {
  const list = (pillars && pillars.length ? pillars : PILLARS).slice(0, 8);
  return (
    <div className="flex w-full flex-col gap-3 rounded-sm border border-[#d4b46a]/30 bg-[#1e0408]/65 p-4 sm:p-6">
      <div className="aspect-[16/9] w-full">
        <svg viewBox="0 0 420 230" className="h-full w-full" aria-label="10X Export Growth Curve">
          <path d="M 20 198 Q 190 172 400 28" fill="none" stroke="#d4b46a" strokeWidth="3.5" />
          {list.map((p, i) => {
            const x = 36 + i * 49;
            const t = i / 7;
            const y = 192 - t * t * 148 - t * 14;
            return (
              <g key={p.id}>
                <rect x={x - 10} y={y} width="20" height={206 - y} fill="#721420" rx="1" />
                <rect x={x - 11} y={y - 3} width="22" height="5" fill="#d4b46a" rx="1" />
              </g>
            );
          })}
          <circle cx="400" cy="28" r="6" fill="#d4b46a" />
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {list.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => onSelectPillar?.(p)}
            className="flex items-center gap-1.5 rounded-sm border border-[#d4b46a]/45 bg-[#2a070d] px-2.5 py-2 text-left text-[11px] font-semibold text-[#fff8eb] transition hover:border-[#fae39c] hover:bg-[#4a0c16]"
          >
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#d4b46a] text-[9px] font-bold text-[#1f0408]">
              {p.number}
            </span>
            <span className="truncate">{p.shortTitle || p.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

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
        <FallbackView
          pillars={this.props.pillars}
          onSelectPillar={this.props.onSelectPillar}
        />
      );
    }
    return this.props.children;
  }
}

// High-DPI vertical-only fluted crimson + gold pinstripe texture (0% distortion on vertical scale)
function createFlutedPillarTexture() {
  const w = 1024;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const flutes = 12;
  const step = w / flutes;
  for (let i = 0; i < flutes; i++) {
    const x = i * step;
    const grad = ctx.createLinearGradient(x, 0, x + step, 0);
    grad.addColorStop(0, "#3b0710");
    grad.addColorStop(0.22, "#7f1626");
    grad.addColorStop(0.5, "#be3245");
    grad.addColorStop(0.78, "#741322");
    grad.addColorStop(1, "#35060e");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, step + 1, h);

    if (i % 3 === 0) {
      ctx.fillStyle = "rgba(232, 198, 114, 0.55)";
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

// Crisp LinearFilter brass medallion for deck front (01..08, zero blur)
function createMedallionTexture(number) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  ctx.beginPath();
  ctx.arc(128, 128, 110, 0, Math.PI * 2);
  ctx.fillStyle = "#1f0408";
  ctx.fill();
  ctx.lineWidth = 12;
  ctx.strokeStyle = "#e0c072";
  ctx.stroke();

  ctx.fillStyle = "#fff1c7";
  ctx.font = "700 94px Inter, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(number, 128, 134);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// Monumental proportions — plinth spans y: -2.57 to -2.06, front face z = 0.75
const BASE_TOP_Y = -2.06;
const PILLAR_X = [-3.64, -2.6, -1.56, -0.52, 0.52, 1.56, 2.6, 3.64];
const PILLAR_HEIGHTS = [1.55, 1.92, 2.28, 2.65, 3.02, 3.38, 3.74, 4.1];
// Alternating stems keep adjacent nameplates separated across mobile, laptop, and desktop
const PIN_HEIGHTS = [0.28, 1.18, 0.28, 1.18, 0.28, 1.18, 0.28, 0.66];
const LABEL_TIER_FULL = 520; // container px threshold for full floating labels inside canvas

function ResponsiveCamera({ fov = 37, onWidthChange }) {
  const { camera, size } = useThree();

  useEffect(() => {
    onWidthChange?.(size.width);

    const aspect = Math.max(0.45, size.width / Math.max(1, size.height));
    const vFov = (fov * Math.PI) / 180;
    const tanHalf = Math.tan(vFov / 2);
    const isNarrow = size.width < LABEL_TIER_FULL;

    // Include plinth front face (z = +0.765) and floating badge headroom so nothing clips
    const worldWidth = isNarrow ? 9.45 : 9.15;
    const worldHeight = isNarrow ? 6.15 : 6.0;
    const distByH = worldHeight / 2 / tanHalf + 0.5;
    const distByW = worldWidth / 2 / (tanHalf * aspect) + 0.85;
    const z = Math.max(distByH, distByW) * 1.02;

    const targetY = isNarrow ? 0.36 : 0.42;
    camera.position.set(0.04, targetY + 0.14, z);
    camera.lookAt(0, targetY, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, fov, onWidthChange]);

  return null;
}

function MonumentScene({
  pillars,
  activeIdx,
  setActiveIdx,
  onSelectPillar,
  badgeRefs,
  canHover,
  containerWidth,
}) {
  const rigRef = useRef(null);
  const shaftRefs = useRef([]);
  const capRefs = useRef([]);
  const ringRefs = useRef([]);
  const peakRef = useRef(null);
  const pulseRef = useRef(null);
  const routePulsesRef = useRef([]);
  const dustRef = useRef(null);

  const projCacheRef = useRef([]);
  const tmpLocal = useMemo(() => new THREE.Vector3(), []);
  const tmpCurve = useMemo(() => new THREE.Vector3(), []);
  const showFull = containerWidth >= LABEL_TIER_FULL;

  // Flush projection cache whenever breakpoint/tier flips so anchors update immediately
  useEffect(() => {
    projCacheRef.current = [];
  }, [showFull, containerWidth]);

  const flutedTex = useMemo(() => createFlutedPillarTexture(), []);

  const medallions = useMemo(
    () => pillars.map((p) => createMedallionTexture(p.number)),
    [pillars]
  );

  const shared = useMemo(() => {
    const shaftGeo = new THREE.CylinderGeometry(0.255, 0.3, 1, 24);
    const baseCollarGeo = new THREE.CylinderGeometry(0.325, 0.36, 0.1, 20);
    const capGeo = new THREE.CylinderGeometry(0.325, 0.265, 0.105, 22);
    const ringGeo = new THREE.TorusGeometry(0.278, 0.024, 10, 28);
    const anchorGeo = new THREE.SphereGeometry(0.068, 12, 12);
    const stemGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 6);
    const medallionGeo = new THREE.PlaneGeometry(0.35, 0.35);
    return { shaftGeo, baseCollarGeo, capGeo, ringGeo, anchorGeo, stemGeo, medallionGeo };
  }, []);

  const { bars, curve, tubeGeo, haloGeo, routeCurves, routeGeos, dustGeo } = useMemo(() => {
    const items = pillars.map((pillar, idx) => {
      const x = PILLAR_X[idx];
      const z = Math.sin((idx / 7) * Math.PI) * 0.26 - 0.04;
      const height = PILLAR_HEIGHTS[idx];
      const topY = BASE_TOP_Y + height;
      const pin = PIN_HEIGHTS[idx];
      return {
        idx,
        x,
        z,
        height,
        topY,
        pin,
        pillar,
      };
    });

    const curvePts = [
      new THREE.Vector3(-4.22, BASE_TOP_Y + 1.48, -0.08),
      ...items.map((b) => new THREE.Vector3(b.x, b.topY + 0.14, b.z)),
      new THREE.Vector3(4.2, BASE_TOP_Y + 4.48, -0.06),
    ];
    const mainCurve = new THREE.CatmullRomCurve3(curvePts);
    const tube = new THREE.TubeGeometry(mainCurve, 64, 0.042, 10, false);

    const halo = new THREE.TorusGeometry(3.25, 0.014, 6, 72, Math.PI * 1.15);

    const peakStart = new THREE.Vector3(3.64, BASE_TOP_Y + 4.1 + 0.26, -0.04);
    const arcTargets = [
      new THREE.Vector3(0.45, 2.75, -1.3),
      new THREE.Vector3(4.35, 2.75, -0.7),
    ];
    const rCurves = arcTargets.map((end, i) => {
      const mid = peakStart.clone().add(end).multiplyScalar(0.5);
      mid.y += 0.45 + i * 0.18;
      return new THREE.QuadraticBezierCurve3(peakStart, mid, end);
    });
    const rGeos = rCurves.map((rc) => new THREE.TubeGeometry(rc, 28, 0.013, 6, false));

    // Deterministic dust distribution bounded cleanly around the monument
    const count = 28;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const rx = Math.sin(i * 19.31) * 43758.5;
      const fracX = rx - Math.floor(rx);
      const ry = Math.sin(i * 47.77) * 19283.4;
      const fracY = ry - Math.floor(ry);
      positions[i * 3] = fracX * 8.4 - 4.2;
      positions[i * 3 + 1] = fracY * 5.0 - 2.0;
      positions[i * 3 + 2] = -0.9 - ((i * 7) % 10) * 0.12;
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return {
      bars: items,
      curve: mainCurve,
      tubeGeo: tube,
      haloGeo: halo,
      routeCurves: rCurves,
      routeGeos: rGeos,
      dustGeo: dGeo,
    };
  }, [pillars]);

  useEffect(() => {
    return () => {
      flutedTex.dispose();
      medallions.forEach((t) => t.dispose());
      Object.values(shared).forEach((g) => g.dispose());
      tubeGeo.dispose();
      haloGeo.dispose();
      dustGeo.dispose();
      routeGeos.forEach((g) => g.dispose());
    };
  }, [flutedTex, medallions, shared, tubeGeo, haloGeo, dustGeo, routeGeos]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { camera, size } = state;

    if (rigRef.current) {
      // Only follow mouse pointer on fine-pointer hover devices (keeps mobile framing locked & clean)
      const targetRotY = canHover ? -0.04 + state.pointer.x * 0.11 : -0.025 + Math.sin(t * 0.45) * 0.02;
      const targetRotX = canHover ? 0.03 - state.pointer.y * 0.055 : 0.03;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, dt * 3.5);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, dt * 3.5);
      rigRef.current.updateMatrixWorld();
    }

    if (peakRef.current) peakRef.current.rotation.y += dt * 0.85;
    if (dustRef.current) dustRef.current.position.y = Math.sin(t * 0.35) * 0.1;

    if (pulseRef.current) {
      curve.getPointAt((t * 0.19) % 1, tmpCurve);
      pulseRef.current.position.copy(tmpCurve);
    }

    routePulsesRef.current.forEach((mesh, i) => {
      if (!mesh || !routeCurves[i]) return;
      routeCurves[i].getPointAt((t * (0.28 + i * 0.06) + i * 0.4) % 1, tmpCurve);
      mesh.position.copy(tmpCurve);
    });

    const isCompact = size.width < LABEL_TIER_FULL;

    for (let i = 0; i < bars.length; i++) {
      const bar = bars[i];
      const shaft = shaftRefs.current[i];
      const cap = capRefs.current[i];
      const ring = ringRefs.current[i];
      const hovered = activeIdx === i;

      let currentTopY = bar.topY;

      if (shaft) {
        const wave = 1 + Math.sin(t * 1.4 + i * 0.55) * 0.012;
        const targetS = hovered ? 1.045 : wave;
        shaft.scale.y = THREE.MathUtils.lerp(shaft.scale.y, bar.height * targetS, dt * 8);
        const h = shaft.scale.y;
        shaft.position.y = BASE_TOP_Y + h / 2;
        currentTopY = BASE_TOP_Y + h;

        if (cap) cap.position.y = currentTopY + 0.05;
        if (ring) {
          ring.position.y = currentTopY - 0.17;
          ring.scale.setScalar(hovered ? 1.12 : 1);
        }
      }

      const el = badgeRefs.current?.[i];
      if (el && rigRef.current) {
        const extraLift = hovered ? 0.14 : 0;
        tmpLocal.set(bar.x, currentTopY + bar.pin + extraLift, bar.z + 0.14);
        tmpLocal.applyMatrix4(rigRef.current.matrixWorld);
        tmpLocal.project(camera);

        const rawX = (tmpLocal.x * 0.5 + 0.5) * size.width;
        const rawY = (-tmpLocal.y * 0.5 + 0.5) * size.height;

        const padX = isCompact ? 16 : 8;
        const x = Math.max(padX, Math.min(size.width - padX, rawX));
        const y = Math.max(30, Math.min(size.height - 16, rawY));

        const prev = projCacheRef.current[i];
        if (!prev || Math.abs(prev.x - x) > 0.35 || Math.abs(prev.y - y) > 0.35) {
          projCacheRef.current[i] = { x, y };
          const anchorX = isCompact ? "-50%" : i === 0 ? "-14%" : i === 7 ? "-88%" : "-50%";
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(${anchorX}, -100%)`;
          el.style.opacity = "1";
        }
      }
    }
  });

  const milestoneBar = bars[5];
  const peakTop = bars[bars.length - 1];

  const handlePillarTap = (bar) => {
    if (!canHover && activeIdx !== bar.idx) {
      setActiveIdx(bar.idx);
      return;
    }
    onSelectPillar?.(bar.pillar);
  };

  return (
    <group ref={rigRef}>
      {/* Subtle golden compass arc behind the monument */}
      <mesh geometry={haloGeo} position={[0, -1.65, -1.6]} rotation={[0, 0, -Math.PI * 0.08]}>
        <meshBasicMaterial color="#d4b46a" transparent opacity={0.14} />
      </mesh>

      {/* Sparse gentle gold dust motes */}
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          color="#f2d68a"
          size={0.06}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Monumental stepped burgundy plinth deck (medallions fit cleanly beneath trim rail) */}
      <mesh position={[0, -2.27, 0.06]}>
        <boxGeometry args={[8.56, 0.42, 1.38]} />
        <meshStandardMaterial color="#3c0b14" metalness={0.42} roughness={0.48} />
      </mesh>
      <mesh position={[0, -2.525, 0.06]}>
        <boxGeometry args={[8.86, 0.09, 1.6]} />
        <meshStandardMaterial color="#210409" metalness={0.5} roughness={0.42} />
      </mesh>
      <mesh position={[0, -2.078, 0.755]}>
        <boxGeometry args={[8.56, 0.036, 0.04]} />
        <meshStandardMaterial
          color="#e5c574"
          emissive="#b89443"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* 8 Big Fluted Crimson & Antique-Gold Pillars */}
      {bars.map((bar) => {
        const hovered = activeIdx === bar.idx;
        const bind = {
          onPointerOver: canHover
            ? (e) => {
                e.stopPropagation();
                setActiveIdx(bar.idx);
                document.body.style.cursor = "pointer";
              }
            : undefined,
          onPointerOut: canHover
            ? (e) => {
                e.stopPropagation();
                setActiveIdx(null);
                document.body.style.cursor = "auto";
              }
            : undefined,
          onClick: (e) => {
            e.stopPropagation();
            handlePillarTap(bar);
          },
        };

        const stemStartY = bar.topY + 0.12;
        const stemH = Math.max(0.14, bar.pin - 0.12);

        return (
          <group key={bar.pillar.id} {...bind}>
            <mesh
              ref={(el) => (shaftRefs.current[bar.idx] = el)}
              geometry={shared.shaftGeo}
              position={[bar.x, BASE_TOP_Y + bar.height / 2, bar.z]}
              scale={[1, bar.height, 1]}
            >
              <meshStandardMaterial
                map={flutedTex}
                color={hovered ? "#ffffff" : "#f5eaec"}
                emissive={hovered ? "#8f1b2b" : "#24060b"}
                emissiveIntensity={hovered ? 0.58 : 0.18}
                metalness={0.34}
                roughness={0.32}
              />
            </mesh>

            <mesh
              geometry={shared.baseCollarGeo}
              position={[bar.x, BASE_TOP_Y + 0.05, bar.z]}
            >
              <meshStandardMaterial
                color="#d8b96e"
                emissive="#a88332"
                emissiveIntensity={hovered ? 0.65 : 0.22}
                metalness={0.86}
                roughness={0.22}
              />
            </mesh>

            <mesh
              ref={(el) => (ringRefs.current[bar.idx] = el)}
              geometry={shared.ringGeo}
              position={[bar.x, bar.topY - 0.17, bar.z]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <meshStandardMaterial
                color="#f4da90"
                emissive="#d4b46a"
                emissiveIntensity={hovered ? 1.15 : 0.38}
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>

            <mesh
              ref={(el) => (capRefs.current[bar.idx] = el)}
              geometry={shared.capGeo}
              position={[bar.x, bar.topY + 0.05, bar.z]}
            >
              <meshStandardMaterial
                color="#e5c574"
                emissive="#b89443"
                emissiveIntensity={hovered ? 0.85 : 0.3}
                metalness={0.88}
                roughness={0.2}
              />
            </mesh>

            {/* Centered brass medallion cleanly framed below top trim rail */}
            <mesh
              geometry={shared.medallionGeo}
              position={[bar.x, -2.285, 0.762]}
            >
              <meshBasicMaterial map={medallions[bar.idx]} transparent alphaTest={0.05} />
            </mesh>

            <mesh
              geometry={shared.anchorGeo}
              position={[bar.x, bar.topY + 0.14, bar.z]}
            >
              <meshBasicMaterial color={hovered ? "#fff4cc" : "#e5c574"} />
            </mesh>

            <mesh
              geometry={shared.stemGeo}
              position={[bar.x, stemStartY + stemH / 2, bar.z + 0.06]}
              scale={[1, stemH, 1]}
            >
              <meshBasicMaterial
                color={hovered ? "#fae6a5" : "#d4b46a"}
                transparent
                opacity={hovered ? 1 : 0.65}
              />
            </mesh>
          </group>
        );
      })}

      {/* Rising 10X export trajectory tube */}
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial
          color="#e8c877"
          emissive="#c9a44c"
          emissiveIntensity={0.48}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Outbound global trade route arcs from 2035-36 peak */}
      {routeGeos.map((rg, i) => (
        <group key={i}>
          <mesh geometry={rg}>
            <meshBasicMaterial color="#d4b46a" transparent opacity={0.34} />
          </mesh>
          <mesh ref={(el) => (routePulsesRef.current[i] = el)}>
            <sphereGeometry args={[0.048, 8, 8]} />
            <meshBasicMaterial color="#fff3c9" />
          </mesh>
        </group>
      ))}

      {/* Milestone ring above Pillar 06 */}
      {milestoneBar && (
        <mesh position={[milestoneBar.x, milestoneBar.topY + 0.14, milestoneBar.z + 0.03]}>
          <torusGeometry args={[0.21, 0.028, 10, 32]} />
          <meshStandardMaterial
            color="#f6de9c"
            emissive="#d4b46a"
            emissiveIntensity={0.7}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
      )}

      {/* Peak 2035-36 spinning golden beacon */}
      {peakTop && (
        <group ref={peakRef} position={[peakTop.x, peakTop.topY + 0.28, peakTop.z]}>
          <mesh>
            <octahedronGeometry args={[0.17, 0]} />
            <meshStandardMaterial
              color="#f8e3a6"
              emissive="#d4b46a"
              emissiveIntensity={0.95}
              metalness={0.92}
              roughness={0.16}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.26, 0.016, 8, 28]} />
            <meshBasicMaterial color="#e0c072" transparent opacity={0.75} />
          </mesh>
        </group>
      )}

      {/* Travelling gold momentum orb */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.095, 10, 10]} />
        <meshBasicMaterial color="#fff6d4" />
      </mesh>
    </group>
  );
}

export default function HeroGrowth3D({ pillars = PILLARS, onHoverPillar, onSelectPillar }) {
  const containerRef = useRef(null);
  const canvasElRef = useRef(null);
  const badgeRefs = useRef([]);
  const [inView, setInView] = useState(true);
  const [activeIdx, setActiveIdx] = useState(null);
  const [canHover, setCanHover] = useState(true);
  const [containerWidth, setContainerWidth] = useState(720);
  const [contextLost, setContextLost] = useState(false);

  const visiblePillars = useMemo(
    () => (pillars && pillars.length ? pillars : PILLARS).slice(0, 8),
    [pillars]
  );

  const showFullLabels = containerWidth >= LABEL_TIER_FULL;
  const activePillar = activeIdx !== null ? visiblePillars[activeIdx] : null;

  const handleWidthChange = useCallback((w) => {
    setContainerWidth((prev) => (Math.abs(prev - w) > 2 ? w : prev));
  }, []);

  useEffect(() => {
    onHoverPillar?.(activeIdx);
  }, [activeIdx, onHoverPillar]);

  // Detect mouse hover vs touch mobile
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e) => setCanHover(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // Pause WebGL render loop automatically when scrolled out of view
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

  // Gracefully release WebGL context-lost handler on unmount
  useEffect(() => {
    const canvas = canvasElRef.current;
    if (!canvas) return;
    const handleLost = (e) => {
      e.preventDefault();
      setContextLost(true);
    };
    canvas.addEventListener("webglcontextlost", handleLost);
    return () => canvas.removeEventListener("webglcontextlost", handleLost);
  }, []);

  const handleBadgeClick = (pillar, idx) => {
    if (!canHover && activeIdx !== idx) {
      setActiveIdx(idx);
      return;
    }
    onSelectPillar?.(pillar);
  };

  if (contextLost) {
    return <FallbackView pillars={visiblePillars} onSelectPillar={onSelectPillar} />;
  }

  return (
    <div className="w-full">
      {/* 3D Canvas Stage — vertical scroll never gets trapped on mobile */}
      <div
        ref={containerRef}
        className="relative h-[275px] w-full sm:h-[390px] md:h-[440px] lg:h-[500px]"
        style={{ touchAction: "pan-y" }}
      >
        <WebGLBoundary pillars={visiblePillars} onSelectPillar={onSelectPillar}>
          <Canvas
            frameloop={inView ? "always" : "demand"}
            dpr={[1, showFullLabels ? 2 : 1.5]}
            camera={{ position: [0.04, 0.56, 10.6], fov: 37 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.22,
            }}
            onCreated={({ gl }) => {
              canvasElRef.current = gl.domElement;
            }}
            onPointerMissed={() => setActiveIdx(null)}
          >
            <ResponsiveCamera fov={37} onWidthChange={handleWidthChange} />
            <hemisphereLight args={["#fff6e3", "#52121d", 1.25]} />
            <directionalLight position={[4.5, 8, 8]} intensity={2.25} color="#fff7e8" />
            <directionalLight position={[-5.5, 3, 5.5]} intensity={1.15} color="#f5d484" />
            <directionalLight position={[0, 1, -6]} intensity={0.9} color="#ec9fa9" />
            <MonumentScene
              pillars={visiblePillars}
              activeIdx={activeIdx}
              setActiveIdx={setActiveIdx}
              onSelectPillar={onSelectPillar}
              badgeRefs={badgeRefs}
              canHover={canHover}
              containerWidth={containerWidth}
            />
          </Canvas>
        </WebGLBoundary>

        {/* Crisp Native HTML Nameplate Overlay (0% WebGL blur, 0 React re-render per frame) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {visiblePillars.map((pillar, idx) => {
            const hovered = activeIdx === idx;
            return (
              <button
                key={pillar.id}
                type="button"
                ref={(el) => (badgeRefs.current[idx] = el)}
                style={{ opacity: 0, willChange: "transform" }}
                onMouseEnter={canHover ? () => setActiveIdx(idx) : undefined}
                onMouseLeave={canHover ? () => setActiveIdx(null) : undefined}
                onFocus={() => setActiveIdx(idx)}
                onBlur={canHover ? () => setActiveIdx(null) : undefined}
                onClick={() => handleBadgeClick(pillar, idx)}
                className={`pointer-events-auto absolute left-0 top-0 inline-flex items-center whitespace-nowrap rounded-full border text-left transition-colors duration-150 ${
                  showFullLabels
                    ? "gap-1.5 px-2 py-0.5 md:px-2.5 md:py-1"
                    : "p-0.5"
                } ${
                  hovered
                    ? "z-30 border-[#fae39c] bg-[#4a0c16] shadow-[0_6px_18px_rgba(0,0,0,0.5)]"
                    : "z-20 border-[#d4b46a]/85 bg-[#220409]/95 shadow-[0_4px_12px_rgba(0,0,0,0.38)]"
                }`}
                title={`${pillar.number} · ${pillar.title}`}
                aria-label={`Pillar ${pillar.number}: ${pillar.title}`}
              >
                <span
                  className={`flex shrink-0 items-center justify-center rounded-full bg-[#d4b46a] font-bold text-[#1f0408] ${
                    showFullLabels
                      ? "h-4 w-4 text-[9px] md:h-5 md:w-5 md:text-[10px]"
                      : "h-5 w-5 text-[9.5px]"
                  }`}
                >
                  {pillar.number}
                </span>
                {showFullLabels && (
                  <span className="text-[10px] font-semibold tracking-tight text-[#fff8eb] md:text-[11.5px]">
                    {pillar.shortTitle || pillar.title}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Pillar Name Legend + Active Quick-Open Bar (keeps all 8 names legible on phones) */}
      {!showFullLabels && (
        <div className="mt-2 space-y-2.5 px-1">
          {activePillar && (
            <div className="flex items-center justify-between gap-2 rounded-sm border border-[#d4b46a]/70 bg-[#3a0b13]/95 px-3 py-2 text-xs">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#d4b46a]">
                  Pillar {activePillar.number}
                </p>
                <p className="truncate font-medium text-[#fff8eb]">{activePillar.title}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPillar?.(activePillar)}
                className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#d4b46a] px-2.5 py-1.5 text-[11px] font-bold text-[#1f0408]"
              >
                Open
                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {visiblePillars.map((pillar, idx) => {
              const selected = activeIdx === idx;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    if (selected) {
                      onSelectPillar?.(pillar);
                    } else {
                      setActiveIdx(idx);
                    }
                  }}
                  className={`flex min-w-0 items-center gap-1.5 rounded-sm border px-2 py-1.5 text-left transition ${
                    selected
                      ? "border-[#fae39c] bg-[#4a0c16] text-white"
                      : "border-[#d4b46a]/35 bg-[#220409]/70 text-[#f2ece2]"
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${
                      selected
                        ? "bg-[#fae39c] text-[#1f0408]"
                        : "bg-[#d4b46a] text-[#1f0408]"
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span className="truncate text-[10.5px] font-medium">
                    {pillar.shortTitle || pillar.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
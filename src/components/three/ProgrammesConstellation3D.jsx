import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, Line, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function ConstellationNode({ node, isDimmed, isSelected, onClick }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const s = isSelected ? 1.45 : hovered ? 1.25 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, delta * 8));
  });

  return (
    <group position={node.pos}>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onClick(node.data);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color={node.accent}
          emissive={node.accent}
          emissiveIntensity={isSelected ? 1.4 : hovered ? 0.9 : 0.35}
          transparent
          opacity={isDimmed ? 0.2 : 1}
          metalness={0.6}
          roughness={0.22}
        />
      </mesh>
      {(hovered || isSelected) && (
        <Html position={[0, 0.42, 0]} center distanceFactor={11}>
          <div className="pointer-events-none whitespace-nowrap rounded-full border border-[#c59b38]/60 bg-[#0b1f3a]/95 px-3 py-1 text-[11px] font-medium text-[#faf9f5] shadow-lg">
            {node.data.code} · {node.data.title}
          </div>
        </Html>
      )}
    </group>
  );
}

function ConstellationContent({ pillars, programmes, activePillarId, selectedProgId, onSelectProg }) {
  const clusterRef = useRef();

  const { pillarHubs, progNodes, links } = useMemo(() => {
    const hubs = pillars.map((p, idx) => {
      const angle = (idx / pillars.length) * Math.PI * 2;
      const r = 3.5;
      return {
        ...p,
        pos: new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle * 2) * 0.5, Math.sin(angle) * r),
      };
    });

    const pNodes = [];
    const lines = [];

    hubs.forEach((hub) => {
      const children = programmes.filter((pr) => pr.pillarId === hub.id);
      children.forEach((prog, ci) => {
        const spread = ((ci - (children.length - 1) / 2) * 0.72) + hub.id * 0.15;
        const outward = hub.pos.clone().normalize().multiplyScalar(1.85);
        const side = new THREE.Vector3(-outward.z, 0, outward.x).normalize().multiplyScalar(Math.sin(spread) * 1.4);
        const lift = new THREE.Vector3(0, ci % 2 === 0 ? 0.85 : -0.7, 0);
        const nodePos = hub.pos.clone().add(outward).add(side).add(lift);

        pNodes.push({ id: prog.id, pillarId: hub.id, pos: nodePos, accent: hub.accent, data: prog });
        lines.push({ from: hub.pos, to: nodePos, pillarId: hub.id, accent: hub.accent });
      });
    });

    return { pillarHubs: hubs, progNodes: pNodes, links: lines };
  }, [pillars, programmes]);

  useFrame((_, delta) => {
    if (clusterRef.current && !activePillarId) {
      clusterRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={clusterRef}>
      {/* Central Mission Export Core */}
      <Float speed={1.6} floatIntensity={0.2}>
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshPhysicalMaterial color="#C59B38" metalness={0.92} roughness={0.18} clearcoat={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.15, 0.025, 10, 64]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.2} />
        </mesh>
      </Float>

      {/* Hub connection spokes */}
      {pillarHubs.map((hub) => {
        const dimmed = activePillarId && activePillarId !== hub.id;
        return (
          <group key={hub.id}>
            <Line
              points={[new THREE.Vector3(0, 0, 0), hub.pos]}
              color={dimmed ? "#334155" : "#C59B38"}
              lineWidth={dimmed ? 0.8 : 1.6}
              transparent
              opacity={dimmed ? 0.2 : 0.65}
            />
            <mesh position={hub.pos}>
              <boxGeometry args={[0.48, 0.48, 0.48]} />
              <meshStandardMaterial
                color={dimmed ? "#1E293B" : "#0B1F3A"}
                emissive={hub.accent}
                emissiveIntensity={dimmed ? 0.08 : 0.45}
                metalness={0.75}
                roughness={0.24}
              />
            </mesh>
            {!dimmed && (
              <Html position={[hub.pos.x, hub.pos.y + 0.56, hub.pos.z]} center distanceFactor={13}>
                <div className="pointer-events-none whitespace-nowrap rounded bg-[#faf9f5]/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b1f3a] shadow">
                  {hub.number} {hub.shortTitle}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Links to 17 programmes */}
      {links.map((ln, idx) => {
        const dimmed = activePillarId && activePillarId !== ln.pillarId;
        return (
          <Line
            key={idx}
            points={[ln.from, ln.to]}
            color={ln.accent}
            lineWidth={dimmed ? 0.6 : 1.3}
            transparent
            opacity={dimmed ? 0.14 : 0.72}
          />
        );
      })}

      {/* 17 Programme Nodes */}
      {progNodes.map((node) => (
        <ConstellationNode
          key={node.id}
          node={node}
          isDimmed={Boolean(activePillarId && activePillarId !== node.pillarId)}
          isSelected={selectedProgId === node.id}
          onClick={onSelectProg}
        />
      ))}
    </group>
  );
}

export default function ProgrammesConstellation3D({
  pillars,
  programmes,
  activePillarId,
  selectedProgId,
  onSelectProg,
}) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#243d63] bg-gradient-to-b from-[#08172b] via-[#0e2545] to-[#081526] md:h-[470px]">
      <Canvas camera={{ position: [0, 5.2, 11.4], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 10, 6]} intensity={1.7} color="#FFF8EB" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2} position={[0, 8, 4]} scale={[12, 4, 1]} color="#FFFFFF" />
        </Environment>
        <Sparkles count={50} scale={[14, 8, 14]} size={1.9} speed={0.2} color="#F2D27A" opacity={0.45} />
        <ConstellationContent
          pillars={pillars}
          programmes={programmes}
          activePillarId={activePillarId}
          selectedProgId={selectedProgId}
          onSelectProg={onSelectProg}
        />
        <OrbitControls enableDamping maxDistance={18} minDistance={5} />
      </Canvas>
    </div>
  );
}
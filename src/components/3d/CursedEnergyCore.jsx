import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function Core({ phase, reduced }) {
  const whole = useRef();
  const core = useRef();
  const shell = useRef();
  const innerParticles = useRef();
  const rings = useRef([]);
  const particles = useRef();
  const points = useMemo(() => {
    const count = 28;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 1.15 + ((i * 37) % 100) / 100 * 0.9;
      const angle = i * 2.399;
      const vertical = ((i * 19) % 100) / 50 - 1;
      values.set([Math.cos(angle) * radius, vertical * radius * 0.5, Math.sin(angle) * radius], i * 3);
    }
    return values;
  }, []);
  const innerPoints = useMemo(() => {
    const count = 14;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = i * 2.399;
      const radius = 0.16 + (i % 4) * 0.045;
      values.set([Math.cos(angle) * radius, Math.sin(angle * 1.7) * radius, Math.sin(angle) * radius], i * 3);
    }
    return values;
  }, []);

  useFrame((state, delta) => {
    const speed = reduced ? 0 : phase === 'unstable' ? 3.2 : phase === 'collapsing' ? 5 : phase === 'charging' ? 1.4 : 0.28;
    const scale = phase === 'collapsing' ? 0.015 : phase === 'unstable' ? 1.32 + Math.sin(state.clock.elapsedTime * 8) * 0.06 : phase === 'charging' ? 1.08 : 0.92 + (reduced ? 0 : Math.sin(state.clock.elapsedTime * 1.2) * 0.035);
    if (whole.current && reduced) {
      whole.current.scale.setScalar(phase === 'collapsing' ? 0.001 : 1);
    } else if (whole.current) {
      const outerScale = phase === 'collapsing' ? 0.001 : 1;
      const amount = 1 - Math.exp(-delta * 8);
      whole.current.scale.x += (outerScale - whole.current.scale.x) * amount;
      whole.current.scale.y += (outerScale - whole.current.scale.y) * amount;
      whole.current.scale.z += (outerScale - whole.current.scale.z) * amount;
    }
    if (core.current) {
      core.current.rotation.y += delta * speed * 0.24;
      const amount = 1 - Math.exp(-delta * 3);
      core.current.scale.x += (scale - core.current.scale.x) * amount;
      core.current.scale.y += (scale - core.current.scale.y) * amount;
      core.current.scale.z += (scale - core.current.scale.z) * amount;
    }
    if (shell.current) { shell.current.rotation.y -= delta * speed * 0.16; shell.current.scale.setScalar(phase === 'unstable' ? 1.12 : phase === 'charging' ? 1.05 : 1); }
    rings.current.forEach((ring, index) => {
      if (ring) ring.rotation.z += delta * speed * (index % 2 ? -0.32 : 0.42);
    });
    if (particles.current) particles.current.rotation.y += delta * speed * 0.12;
    if (innerParticles.current) innerParticles.current.rotation.y -= delta * speed * 0.65;
  });

  return (
    <group ref={whole}>
      <Float speed={reduced ? 0 : phase === 'unstable' ? 2.4 : 0.55} rotationIntensity={reduced ? 0 : 0.08} floatIntensity={reduced ? 0 : 0.12}>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[0.72, 2]} />
            <meshStandardMaterial color="#5640c8" emissive="#5c39ff" emissiveIntensity={phase === 'unstable' ? 4.2 : phase === 'charging' ? 2.5 : 1.2} roughness={0.25} metalness={0.24} transparent opacity={0.46} depthWrite={false} />
          </mesh>
          <mesh scale={0.58}>
            <icosahedronGeometry args={[0.72, 1]} />
            <meshBasicMaterial color="#d9caff" transparent opacity={phase === 'unstable' ? 0.52 : 0.28} depthWrite={false} wireframe />
          </mesh>
          <mesh scale={0.34}>
            <sphereGeometry args={[0.72, 16, 12]} />
            <meshBasicMaterial color="#fff5ff" transparent opacity={phase === 'unstable' ? 0.95 : 0.7} />
          </mesh>
        </group>
      </Float>
      <mesh ref={shell}>
        <sphereGeometry args={[1, 24, 18]} />
        <meshPhysicalMaterial color="#8171ff" emissive="#3f27ad" emissiveIntensity={phase === 'unstable' ? 1.8 : 0.35} roughness={0.12} metalness={0.05} transparent opacity={phase === 'unstable' ? 0.11 : 0.055} depthWrite={false} side={2} />
      </mesh>
      {[0, 1, 2].map((index) => (
        <mesh key={index} ref={(node) => { rings.current[index] = node; }} rotation={[0.7 + index * 0.5, index * 0.7, 0]}>
          <torusGeometry args={[1.18 + index * 0.12, 0.012, 6, 64]} />
          <meshBasicMaterial color={index === 1 ? '#b09aff' : '#6e9bff'} transparent opacity={phase === 'unstable' ? 1 : phase === 'charging' ? 0.72 : 0.48} depthWrite={false} />
        </mesh>
      ))}
      <points ref={particles}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
        <pointsMaterial color="#bcb5ff" size={0.035} transparent opacity={0.8} sizeAttenuation depthWrite={false} />
      </points>
      <points ref={innerParticles}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[innerPoints, 3]} /></bufferGeometry>
        <pointsMaterial color="#fff8ff" size={0.04} transparent opacity={0.9} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}

export default function CursedEnergyCore({ phase = 'idle' }) {
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 700px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setCompact(mobile.matches); setReduced(motion.matches); };
    update();
    mobile.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => { mobile.removeEventListener('change', update); motion.removeEventListener('change', update); };
  }, []);

  return (
    <div className={`r3f-atmosphere r3f-core ${phase !== 'idle' ? 'charged' : ''}`} aria-hidden="true">
      <Canvas frameloop={reduced ? 'demand' : 'always'} dpr={[1, compact ? 1 : 1.35]} camera={{ position: [0, 0, 5], fov: 36 }} gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}>
        <ambientLight intensity={0.42} />
      <pointLight position={[1.2, 1.5, 2]} intensity={phase === 'unstable' ? 24 : phase === 'charging' ? 14 : 7} distance={5} color="#9276ff" />
        <Core phase={phase} reduced={reduced} />
      </Canvas>
    </div>
  );
}

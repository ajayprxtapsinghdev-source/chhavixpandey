import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function LetterModel({ reduced }) {
  const group = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 0.18;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 0.12;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;
    const blend = 1 - Math.exp(-delta * 2.5);
    target.current.x += (pointer.current.y - target.current.x) * blend;
    target.current.y += (pointer.current.x - target.current.y) * blend;
    group.current.rotation.x = target.current.x;
    group.current.rotation.y = target.current.y;
  });

  return (
    <Float speed={reduced ? 0 : 0.65} rotationIntensity={reduced ? 0 : 0.12} floatIntensity={reduced ? 0 : 0.22}>
      <group ref={group}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.02, 0.12]} />
          <meshStandardMaterial color="#6f421f" roughness={0.48} metalness={0.16} />
        </mesh>
        <mesh position={[0, 0, 0.071]}>
          <planeGeometry args={[1.34, 0.86]} />
          <meshStandardMaterial color="#e5c98f" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.09]}>
          <circleGeometry args={[0.16, 24]} />
          <meshStandardMaterial color="#8f3028" roughness={0.34} metalness={0.12} emissive="#42120d" emissiveIntensity={0.28} />
        </mesh>
        <mesh position={[0, 0, 0.105]}>
          <circleGeometry args={[0.055, 6]} />
          <meshStandardMaterial color="#d6ad61" metalness={0.56} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function Dust({ count, reduced }) {
  const points = useRef();
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (((i * 37) % 101) / 100 - 0.5) * 4.8;
      values[i * 3 + 1] = (((i * 61) % 101) / 100 - 0.5) * 3.2;
      values[i * 3 + 2] = (((i * 29) % 101) / 100 - 0.5) * 1.2;
    }
    return values;
  }, [count]);
  useFrame((_, delta) => { if (points.current && !reduced) points.current.rotation.y += delta * 0.025; });
  return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial color="#f4d797" size={0.025} transparent opacity={0.65} sizeAttenuation depthWrite={false} /></points>;
}

export default function MagicalLetter3D() {
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setCompact(media.matches); setReduced(motion.matches); };
    update();
    media.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => { media.removeEventListener('change', update); motion.removeEventListener('change', update); };
  }, []);

  return (
    <div className="r3f-atmosphere r3f-letter" aria-hidden="true">
      <Canvas frameloop={reduced ? 'demand' : 'always'} dpr={[1, 1.35]} camera={{ position: [0, 0, 5], fov: 38 }} gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.05} />
        <directionalLight position={[-2, 3, 4]} intensity={2} color="#ffe3a4" />
        <pointLight position={[1, -1, 2]} intensity={5} color="#e9a84f" distance={5} />
        <LetterModel reduced={reduced} />
        <Dust count={compact ? 12 : 24} reduced={reduced} />
      </Canvas>
    </div>
  );
}

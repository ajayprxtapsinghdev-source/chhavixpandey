// "Her Garden": a 20-second 3D reel that loops (golden hour -> night -> fireflies write a message).
// Adapted from https://github.com/argupta99/creative-code-reels/tree/main/her-garden by @arpita_techai.
//
// Drop it anywhere: it fills its parent, so give the parent a size.
//   <HerGarden />                    the fireflies write "for you"
//   <HerGarden text="for chhavi" />  change the words (keep it short)
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import World from './World';

// Phones and small screens get a lighter garden. Override with ?q=low|medium|high in the URL.
const pickQuality = () => {
  const q = new URLSearchParams(window.location.search).get('q');
  if (q) return q;
  if (window.matchMedia('(max-width: 820px), (pointer: coarse)').matches) return 'low';
  return 'medium';
};

const HerGarden = ({ text = 'for you', className = '', style }) => {
  const quality = pickQuality();
  return (
    <div className={className} style={{ position: 'absolute', inset: 0, background: '#cfe3ee', ...style }}>
      <Canvas
        frameloop="never"
        shadows
        dpr={[1, quality === 'low' ? 1.25 : 1.75]}
        gl={{ antialias: false, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
        style={{ display: 'block', touchAction: 'none' }}
      >
        <Suspense fallback={null}>
          <World quality={quality} text={text} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HerGarden;

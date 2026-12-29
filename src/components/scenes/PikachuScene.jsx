/* eslint-disable react/prop-types */
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Pikachu } from '../Pikachu.jsx';

export default function PikachuScene({ active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} style={{ pointerEvents: 'none' }}>
      <ambientLight intensity={1.7} />
      <Suspense fallback={null}>
        <Pikachu scale={3} position={[0, -2, 1]} />
      </Suspense>
    </Canvas>
  );
}

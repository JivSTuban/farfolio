/* eslint-disable react/prop-types */
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center } from '@react-three/drei';
import { Midoriya } from '../Midoriya.jsx';

export default function MidoriyaScene({ active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} style={{ pointerEvents: 'none' }}>
      <ambientLight intensity={2} />
      <Center>
        <Suspense fallback={null}>
          <Midoriya scale={3} position={[0, -7, 0]} />
        </Suspense>
      </Center>
    </Canvas>
  );
}

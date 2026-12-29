import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center } from '@react-three/drei';
import { Midoriya } from '../Midoriya.jsx';

export default function MidoriyaScene() {
  return (
    <Canvas style={{ pointerEvents: 'none' }}>
      <ambientLight intensity={2} />
      <Center>
        <Suspense fallback={null}>
          <Midoriya scale={3} position={[0, -7, 0]} />
        </Suspense>
      </Center>
    </Canvas>
  );
}

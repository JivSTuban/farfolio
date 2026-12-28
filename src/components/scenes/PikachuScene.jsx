import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center } from '@react-three/drei';
import { Pikachu } from '../Pikachu.jsx';

export default function PikachuScene() {
  return (
    <Canvas style={{ pointerEvents: 'none' }}>
      <ambientLight intensity={1.7} />
      <Center>
        <Suspense fallback={null}>
          <Pikachu scale={1} position={[0, -2.5, 1]} />
        </Suspense>
      </Center>
    </Canvas>
  );
}

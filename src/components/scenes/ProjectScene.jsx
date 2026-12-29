/* eslint-disable react/prop-types */
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';
import CanvasLoader from '../CanvasLoader.jsx';
import DemoComputer from '../DemoComputer.jsx';

export default function ProjectScene({ texture, active }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} style={{ touchAction: 'pan-y' }}>
      <ambientLight intensity={Math.PI} />
      <directionalLight position={[10, 10, 5]} />
      <Center>
        <Suspense fallback={<CanvasLoader />}>
          <group scale={window.innerWidth < 768 ? 2 : 2.1} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
            <DemoComputer texture={texture} />
          </group>
        </Suspense>
      </Center>
      <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} enablePan={false} />
    </Canvas>
  );
}

/* eslint-disable react/prop-types */
import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { Computer } from '../Computer.jsx'
import CanvasLoader from '../CanvasLoader.jsx'
import Target from '../Target.jsx'
import { Lazer } from '../Lazer.jsx'
import { ReactLogo } from '../ReactLogo.jsx'
import { Labubu } from '../Labubu.jsx'
import { firstSceneDone } from '../firstScene.js'

// Object positions per canvas shape: `tall` is a phone, `wide` everything else.
const layouts = {
  tall: { desk: [0, -1, 21.5], sword: [-6.4, -11, -10], lazer: [5.2, -7.4, 0], react: [5.6, 7.2, 0], labubu: [-5.6, 6, 0], small: true },
  wide: { desk: [0, -0.6, 23.4], sword: [-15, -10, -10], lazer: [11, -6, 0], react: [13, 6, 0], labubu: [-13, 5, 0], small: false },
}

// Mounts only when every model beside it has arrived.
const Arrived = () => {
  useEffect(firstSceneDone, [])
  return null
}

export default function HeroScene({ active }) {
  const [tall, setTall] = useState(() => window.innerWidth < 768)
  useEffect(() => {
    const onResize = () => setTall(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const at = tall ? layouts.tall : layouts.wide

  return (
    <Canvas frameloop={active ? 'always' : 'never'} className="w-full h-full" dpr={[1, 2]} style={{ touchAction: 'pan-y' }}>
      <Suspense fallback={<CanvasLoader />}>
        <PerspectiveCamera makeDefault position={[0, 0, 30]} />
        <Computer position={at.desk} />
        <Target position={at.sword} />
        <Lazer position={at.lazer} scale={at.small ? 0.5 : 0.6} />
        <ReactLogo scale={0.5} position={at.react} />
        <Labubu position={at.labubu} scale={at.small ? 4 : 4.5} />
        <ambientLight intensity={1} />
        <directionalLight intensity={1} position={[10, 10, 10]} />
        <Arrived />
      </Suspense>
    </Canvas>
  )
}

/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import Globe from 'react-globe.gl';

const cebu = { lat: 10.3157, lng: 123.8854 };

// Faces Cebu, with a pin on it.
export default function GlobeScene({ active }) {
  const ref = useRef();
  useEffect(() => {
    if (active) ref.current?.resumeAnimation();
    else ref.current?.pauseAnimation();
  }, [active]);
  return (
    <Globe
      ref={ref}
      height={300}
      width={300}
      backgroundColor="rgba(0, 0, 0, 0)"
      showAtmosphere
      globeImageUrl="/textures/earth-day.jpg"
      labelsData={[{ ...cebu, text: 'Cebu' }]}
      labelSize={3.2}
      labelDotRadius={1.2}
      labelColor={() => '#ffffff'}
      labelResolution={3}
      enablePointerInteraction={false}
      onGlobeReady={() => ref.current?.pointOfView({ ...cebu, altitude: 2 })}
    />
  );
}

import { useGLTF } from '@react-three/drei';

// The models are Draco-compressed. Their decoder is served from this site, so nothing depends on another host.
useGLTF.setDecoderPath('/draco/');

export { useGLTF };

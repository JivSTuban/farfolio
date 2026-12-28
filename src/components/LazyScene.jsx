/* eslint-disable react/prop-types */
import { Component, Suspense, useRef } from 'react';
import useNearViewport from '../hooks/useNearViewport.js';

// A 3D scene is decoration: if WebGL or its download fails, the page around it must stay up.
class Quiet extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Loads a scene's code and models only when it comes near the screen.
export default function LazyScene({ scene: Scene, className = '', margin, ...props }) {
  const ref = useRef();
  const near = useNearViewport(ref, margin);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {near && <Quiet><Suspense fallback={null}><Scene {...props} /></Suspense></Quiet>}
    </div>
  );
}

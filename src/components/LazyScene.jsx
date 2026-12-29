/* eslint-disable react/prop-types */
import { Component, Suspense, useEffect, useRef, useState } from 'react';
import useNearViewport from '../hooks/useNearViewport.js';
import { firstSceneReady } from './firstScene.js';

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

// True only while the element is on the screen, or about to be.
const useOnScreen = (ref) => {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { rootMargin: '150px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);
  return on;
};

// Loads a scene's code and models only when it comes near the screen, and lets it draw only while it can be seen.
export default function LazyScene({ scene: Scene, className = '', margin, first = false, ...props }) {
  const ref = useRef();
  const [turn, setTurn] = useState(first);
  useEffect(() => { firstSceneReady.then(() => setTurn(true)); }, []);
  const near = useNearViewport(ref, margin);
  const active = useOnScreen(ref);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {near && turn && <Quiet><Suspense fallback={null}><Scene {...props} active={active} /></Suspense></Quiet>}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleCloud({ count, paused }) {
  const pointsRef = useRef(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (paused || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.012;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.035;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry key={count}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ff385b"
        size={0.035}
        transparent
        opacity={0.58}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleField() {
  const [settings, setSettings] = useState({ reduced: false, mobile: false, hidden: false });

  useEffect(() => {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 700px)');
    const update = () => {
      setSettings((prev) => ({
        ...prev,
        reduced: reducedQuery.matches,
        mobile: mobileQuery.matches,
      }));
    };
    const handleVisibility = () => {
      setSettings((prev) => ({ ...prev, hidden: document.hidden }));
    };

    update();
    handleVisibility();
    reducedQuery.addEventListener?.('change', update);
    mobileQuery.addEventListener?.('change', update);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      reducedQuery.removeEventListener?.('change', update);
      mobileQuery.removeEventListener?.('change', update);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  if (settings.reduced) return <div className="particle-fallback" aria-hidden="true" />;

  return (
    <div className="particle-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 58 }}
        dpr={settings.mobile ? [1, 1.15] : [1, 1.5]}
        frameloop={settings.hidden ? 'never' : 'always'}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        fallback={<div className="particle-fallback" />}
      >
        <ParticleCloud count={settings.mobile ? 48 : 145} paused={settings.hidden} />
      </Canvas>
    </div>
  );
}

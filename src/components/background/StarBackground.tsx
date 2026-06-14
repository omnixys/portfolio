"use client";

import { PointMaterial, Points, Preload } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { inSphere } from "maath/random";
import { Suspense, useMemo } from "react";

const STAR_COUNT = 5000;

const StarBackground = () => {
  const reducedMotion = useReducedMotion();

  const positions = useMemo(() => {
    const array = new Float32Array(STAR_COUNT * 3);
    inSphere(array, { radius: 1.2 });
    return array;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    state.scene.rotation.x -= delta * 0.1;
    state.scene.rotation.y -= delta * 0.07;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points positions={positions} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100dvh",
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 1] }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <StarBackground />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;

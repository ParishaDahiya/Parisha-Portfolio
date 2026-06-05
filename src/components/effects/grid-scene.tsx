"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AnimatedGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y = -2 + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <gridHelper
      ref={gridRef}
      args={[30, 30, "#3b82f6", "#1e293b"]}
      rotation={[-Math.PI / 2.5, 0, 0]}
      position={[0, -2, 0]}
    />
  );
}

export default function GridScene() {
  return (
    <Canvas
      camera={{ position: [0, 3, 8], fov: 60 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#8b5cf6" />
      <AnimatedGrid />
    </Canvas>
  );
}

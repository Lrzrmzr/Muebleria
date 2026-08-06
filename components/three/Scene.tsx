"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { ChairModel, SofaModel, TableModel } from "./FurnitureModels";

export type FurnitureModelId = "sofa" | "chair" | "table";

export function Scene({ modelId, color }: { modelId: FurnitureModelId; color: string }) {
  return (
    <Canvas
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [4, 2.6, 4.5], fov: 40 }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />

      <Suspense fallback={null}>
        {modelId === "sofa" && <SofaModel color={color} />}
        {modelId === "chair" && <ChairModel color={color} />}
        {modelId === "table" && <TableModel color={color} />}
        <ContactShadows position={[0, -0.85, 0]} opacity={0.45} scale={10} blur={2} />
        <Environment preset="apartment" />
      </Suspense>

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}

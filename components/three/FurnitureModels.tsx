"use client";

import { RoundedBox } from "@react-three/drei";

type ModelProps = {
  color: string;
};

const WOOD = "#5c3620";

export function SofaModel({ color }: ModelProps) {
  return (
    <group position={[0, -0.3, 0]}>
      <RoundedBox args={[3, 0.5, 1.2]} radius={0.08} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[3, 0.9, 0.3]} radius={0.08} position={[0, 0.55, -0.45]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[0.35, 0.8, 1.2]} radius={0.08} position={[-1.55, 0.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.85} />
      </RoundedBox>
      <RoundedBox args={[0.35, 0.8, 1.2]} radius={0.08} position={[1.55, 0.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.85} />
      </RoundedBox>
      {[
        [-1.3, -0.5, 0.45],
        [1.3, -0.5, 0.45],
        [-1.3, -0.5, -0.45],
        [1.3, -0.5, -0.45],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.3, 12]} />
          <meshStandardMaterial color={WOOD} roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function ChairModel({ color }: ModelProps) {
  return (
    <group position={[0, -0.1, 0]}>
      <RoundedBox args={[0.95, 0.15, 0.95]} radius={0.05} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.95, 1, 0.12]} radius={0.05} position={[0, 0.58, -0.42]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.8} />
      </RoundedBox>
      {[
        [-0.4, -0.45, 0.4],
        [0.4, -0.45, 0.4],
        [-0.4, -0.45, -0.4],
        [0.4, -0.45, -0.4],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.9, 12]} />
          <meshStandardMaterial color={WOOD} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export function TableModel({ color }: ModelProps) {
  return (
    <group position={[0, -0.2, 0]}>
      <RoundedBox args={[2.4, 0.12, 1.2]} radius={0.03} position={[0, 0.55, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.4} />
      </RoundedBox>
      {[
        [-1.05, 0, 0.5],
        [1.05, 0, 0.5],
        [-1.05, 0, -0.5],
        [1.05, 0, -0.5],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 1.1, 12]} />
          <meshStandardMaterial color={color} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

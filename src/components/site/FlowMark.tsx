'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import mark from '../../mark.json';

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 823 486"><path d="${mark.path}" fill-rule="evenodd"/></svg>`;
    const data = new SVGLoader().parse(svg);
    const shapes = data.paths.flatMap((path) => path.toShapes());
    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth: 42,
      bevelEnabled: true,
      bevelThickness: 5,
      bevelSize: 3,
      bevelSegments: 2,
      curveSegments: 10,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    const node = group.current;
    if (!node) return;
    const targetY = state.pointer.x * 0.42;
    const targetX = -0.18 + state.pointer.y * 0.12;
    node.rotation.y += (targetY - node.rotation.y) * 0.07;
    node.rotation.x += (targetX - node.rotation.x) * 0.07;
  });

  return (
    <group ref={group} scale={[0.0047, -0.0047, 0.0047]}>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial color="#ff6200" roughness={0.36} metalness={0.08} />
      </mesh>
    </group>
  );
}

export default function FlowMark() {
  return (
    <Canvas camera={{ position: [0, 0.15, 6.4], fov: 34 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false }}>
      <color attach="background" args={['#0B2347']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 6]} intensity={2.4} />
      <directionalLight position={[-5, 1, -3]} intensity={0.45} color="#c5d4ea" />
      <Sculpture />
      <ContactShadows position={[0, -1.45, 0]} opacity={0.4} scale={8} blur={2.2} far={2.6} color="#061428" />
    </Canvas>
  );
}

'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const orange = '#ff6200',
  navy = '#0b2347',
  white = '#f6f7f4';

function Block({
  position,
  size,
  color = white,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  rotation?: [number, number, number];
}) {
  return (
    <RoundedBox
      position={position}
      args={size}
      radius={0.065}
      smoothness={3}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial color={color} roughness={0.48} metalness={0.04} />
    </RoundedBox>
  );
}

function Installation({ animate }: { animate: boolean }) {
  const sculpture = useRef<THREE.Group>(null);
  const traveller = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const { invalidate } = useThree();
  const route = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.5, 0.22, 0.9),
        new THREE.Vector3(-1.8, 0.24, 0.9),
        new THREE.Vector3(-1.25, 0.4, 0.2),
        new THREE.Vector3(-0.9, 0.65, -0.55),
        new THREE.Vector3(-0.05, 0.75, -0.65),
        new THREE.Vector3(0.55, 0.55, -0.05),
        new THREE.Vector3(0.75, 0.25, 0.85),
        new THREE.Vector3(1.5, 0.25, 1.05),
        new THREE.Vector3(2.25, 0.38, 0.55),
      ]),
    [],
  );
  const tube = useMemo(
    () => new THREE.TubeGeometry(route, 90, 0.075, 12, false),
    [route],
  );
  const arch = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.75, 0);
    shape.lineTo(-0.75, 1.15);
    shape.absarc(0, 1.15, 0.75, Math.PI, 0, true);
    shape.lineTo(0.75, 0);
    shape.lineTo(0.38, 0);
    shape.lineTo(0.38, 1.15);
    shape.absarc(0, 1.15, 0.38, 0, Math.PI, false);
    shape.lineTo(-0.38, 0);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelSize: 0.045,
      bevelThickness: 0.045,
      bevelSegments: 3,
      curveSegments: 28,
    });
  }, []);
  useEffect(
    () => () => {
      tube.dispose();
      arch.dispose();
    },
    [tube, arch],
  );
  useEffect(() => {
    invalidate();
  }, [animate, invalidate]);
  useFrame((state, delta) => {
    if (!animate) return;
    elapsed.current += delta;
    if (sculpture.current) {
      sculpture.current.rotation.y = THREE.MathUtils.damp(
        sculpture.current.rotation.y,
        state.pointer.x * 0.13,
        4,
        delta,
      );
      sculpture.current.rotation.x = THREE.MathUtils.damp(
        sculpture.current.rotation.x,
        -state.pointer.y * 0.04,
        4,
        delta,
      );
    }
    if (traveller.current)
      traveller.current.position.copy(
        route.getPointAt((elapsed.current * 0.065) % 1),
      );
  });
  return (
    <group ref={sculpture} position={[0, -0.8, 0]}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#f1f2f0" roughness={1} />
      </mesh>
      <Block position={[-1.4, 0.04, -0.1]} size={[1.9, 0.2, 1.7]} />
      <mesh
        geometry={arch}
        position={[-1.45, 0.13, -0.4]}
        rotation={[0, 0.12, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={navy} roughness={0.5} metalness={0.04} />
      </mesh>
      <mesh geometry={tube} castShadow>
        <meshStandardMaterial
          color={orange}
          roughness={0.25}
          metalness={0.06}
        />
      </mesh>
      <mesh ref={traveller} position={[-2.5, 0.22, 0.9]} castShadow>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color={white} roughness={0.2} metalness={0.2} />
      </mesh>
      <group position={[0.35, 1.22, -0.32]} rotation={[0, -0.2, 0]}>
        <RoundedBox args={[1.65, 1.45, 0.12]} radius={0.07} castShadow>
          <meshPhysicalMaterial
            color="#d6e0df"
            roughness={0.19}
            transmission={0.35}
            thickness={0.4}
            transparent
            opacity={0.8}
          />
        </RoundedBox>
        <Block
          position={[0, 0.48, 0.08]}
          size={[1.35, 0.08, 0.06]}
          color={navy}
        />
        <Block
          position={[-0.36, 0.05, 0.1]}
          size={[0.6, 0.49, 0.06]}
          color={orange}
        />
        <Block
          position={[0.37, 0.18, 0.1]}
          size={[0.55, 0.055, 0.06]}
          color={navy}
        />
        <Block
          position={[0.35, 0.03, 0.1]}
          size={[0.5, 0.04, 0.06]}
          color={navy}
        />
        <Block
          position={[0.25, -0.16, 0.1]}
          size={[0.3, 0.09, 0.06]}
          color={navy}
        />
      </group>
      <Block position={[1.8, 0.08, -0.4]} size={[1.8, 0.24, 1.5]} />
      <Block
        position={[1.24, 0.4, -0.4]}
        size={[0.35, 0.45, 0.45]}
        color={orange}
      />
      <Block
        position={[1.75, 0.65, -0.4]}
        size={[0.35, 0.95, 0.45]}
        color={orange}
      />
      <Block
        position={[2.26, 0.9, -0.4]}
        size={[0.35, 1.45, 0.45]}
        color={orange}
      />
      <mesh position={[-2.35, 0.3, 0.95]} castShadow>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color={orange} roughness={0.23} />
      </mesh>
      <Block
        position={[-0.55, 0.18, 1.45]}
        size={[0.65, 0.35, 0.5]}
        color={navy}
        rotation={[0, -0.3, 0]}
      />
    </group>
  );
}

function SceneLifecycle({
  onReady,
  onFailure,
}: {
  onReady: () => void;
  onFailure: () => void;
}) {
  const { gl } = useThree();
  const ready = useRef(onReady);
  ready.current = onReady;
  const fail = useRef(onFailure);
  fail.current = onFailure;
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => fail.current();
    canvas.addEventListener('webglcontextlost', lost);
    const frame = requestAnimationFrame(() => ready.current());
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('webglcontextlost', lost);
    };
  }, [gl]);
  return null;
}

export default function GrowthScene({
  animate,
  onReady,
  onFailure,
}: {
  animate: boolean;
  onReady: () => void;
  onFailure: () => void;
}) {
  return (
    <Canvas
      shadows="percentage"
      camera={{ position: [5, 3.4, 7], fov: 34 }}
      dpr={[1, 1.5]}
      frameloop={animate ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
      fallback={null}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
    >
      <color attach="background" args={['#f1f2f0']} />
      <ambientLight intensity={1.8} />
      <hemisphereLight args={['#ffffff', '#b6bec7', 1.8]} />
      <directionalLight
        position={[-3, 7, 5]}
        intensity={3}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-normalBias={0.06}
      />
      <directionalLight position={[5, 3, -4]} intensity={1.5} />
      <Installation animate={animate} />
      <SceneLifecycle onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}

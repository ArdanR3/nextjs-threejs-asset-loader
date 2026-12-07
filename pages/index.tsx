import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { OrbitControls, useGLTF } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/models/sample.glb');
  return <primitive object={scene} />;
}

export default function Home() {
  return (
    <Canvas style={{ height: '100vh' }}>
      <Suspense fallback={null}>
        <Model />
        <OrbitControls />
      </Suspense>
    </Canvas>
  );
}

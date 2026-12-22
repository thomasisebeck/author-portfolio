import React, { useMemo, useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";

export interface BookCardProps {
  coverUrl?: string;
  title: string;
  author: string;
  onReady?: () => void;
}

let cachedPageTexture: THREE.CanvasTexture | null = null;

function getPageEdgeTexture(): THREE.CanvasTexture {
  if (cachedPageTexture) return cachedPageTexture;

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#f5f0e6";
  ctx.fillRect(0, 0, 128, 128);

  for (let i = 0; i < 128; i += 2) {
    ctx.fillStyle =
      i % 4 === 0 ? "rgba(180, 170, 155, 0.35)" : "rgba(255, 255, 255, 0.4)";
    ctx.fillRect(0, i, 128, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  cachedPageTexture = texture;
  return texture;
}

const BookMesh: React.FC<{ basePath: string; onTexturesReady: () => void }> = ({
  basePath,
  onTexturesReady,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const cleanPath = basePath.replace(/\/$/, "");

  const [frontTex, spineTex, backTex] = useTexture([
    `${cleanPath}/front.webp`,
    `${cleanPath}/spine.webp`,
    `${cleanPath}/back.webp`,
  ]);

  useEffect(() => {
    [frontTex, spineTex, backTex].forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
    });
    // Wait one animation frame so the first WebGL draw has completed
    const id = requestAnimationFrame(() => onTexturesReady());
    return () => cancelAnimationFrame(id);
  }, [frontTex, spineTex, backTex, onTexturesReady]);

  const pageTex = useMemo(() => getPageEdgeTexture(), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    groupRef.current.position.y = Math.sin(t * 1.4) * 0.05;

    const targetRotX = -state.pointer.y * 0.2;
    const targetRotY = state.pointer.x * 0.35 + 0.28;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06,
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06,
    );
  });

  const width = 2.4;
  const height = 3.6;
  const depth = 0.38;

  return (
    <group ref={groupRef}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          attach="material-0"
          map={pageTex}
          roughness={0.95}
          metalness={0}
        />
        <meshStandardMaterial
          attach="material-1"
          map={spineTex}
          roughness={0.82}
          metalness={0}
        />
        <meshStandardMaterial
          attach="material-2"
          map={pageTex}
          roughness={0.95}
          metalness={0}
        />
        <meshStandardMaterial
          attach="material-3"
          map={pageTex}
          roughness={0.95}
          metalness={0}
        />
        <meshStandardMaterial
          attach="material-4"
          map={frontTex}
          roughness={0.82}
          metalness={0}
        />
        <meshStandardMaterial
          attach="material-5"
          map={backTex}
          roughness={0.82}
          metalness={0}
        />
      </mesh>
    </group>
  );
};

export const BookCard: React.FC<BookCardProps> = ({
  coverUrl = "/cover",
  title,
  author,
  onReady,
}) => {
  const [ready, setReady] = useState(false);

  const handleReady = () => {
    setReady(true);
    onReady?.();
  };

  return (
    <div
      aria-label={`3D interactive book cover: ${title} by ${author}`}
      className="relative mx-auto h-[340px] w-[72%] max-w-[320px] cursor-grab active:cursor-grabbing sm:h-[500px] sm:w-full sm:max-w-none"
    >
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ touchAction: "pan-y" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[5, 8, 5]} intensity={0.85} />
        <directionalLight position={[-5, -2, -4]} intensity={0.35} />

        <Environment resolution={64} frames={1} environmentIntensity={0.35}>
          <Lightformer
            form="rect"
            intensity={2}
            position={[0, 5, 2]}
            scale={[10, 10, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1}
            position={[-5, 2, -2]}
            scale={[10, 5, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <BookMesh basePath={coverUrl} onTexturesReady={handleReady} />
        </Suspense>

        <ContactShadows
          position={[0, -2.15, 0]}
          opacity={0.32}
          scale={8}
          blur={2.6}
          far={4}
          frames={1}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2 - 0.35}
          maxPolarAngle={Math.PI / 2 + 0.35}
        />
      </Canvas>

      {/* Stays over the canvas until the first rendered 3D frame is ready */}
      <img
        src="cover-fallback.webp"
        alt={`${title} cover`}
        className={`pointer-events-none absolute inset-0 h-full w-full rounded-md object-contain transition-opacity duration-300 ${ready ? "opacity-0" : "opacity-100"
          }`}
      />
    </div>
  );
};

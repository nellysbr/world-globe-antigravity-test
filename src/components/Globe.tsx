"use client";

import { OrbitControls, Sphere } from "@react-three/drei";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";
import DataPanel from "./DataPanel";

interface PanelData {
  title: string;
  coordinates: string;
  status: string;
  details: string[];
}

function GlobeMesh({
  onGlobeClick,
  isPaused,
}: {
  onGlobeClick: (lat: number, lon: number) => void;
  isPaused: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const colorMap = useLoader(THREE.TextureLoader, "/textures/earth_uv.png");
  const [hoverPoint, setHoverPoint] = useState<THREE.Vector3 | null>(null);

  // Refs for drag detection
  const pointerDownPos = useRef<THREE.Vector2>(new THREE.Vector2());
  const isDragging = useRef(false);

  useFrame((state, delta) => {
    if (!isPaused) {
      meshRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      <Sphere
        ref={meshRef}
        args={[1, 64, 64]}
        onPointerDown={(e) => {
          e.stopPropagation();
          pointerDownPos.current.set(e.clientX, e.clientY);
          isDragging.current = false;
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          setHoverPoint(e.point);
          // Simple drag detection threshold
          if (e.buttons > 0) {
            const dist = Math.hypot(
              e.clientX - pointerDownPos.current.x,
              e.clientY - pointerDownPos.current.y,
            );
            if (dist > 5) {
              isDragging.current = true;
            }
          }
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          if (!isDragging.current && e.uv) {
            // Calculate lat/lon from UV
            const lat = (e.uv.y - 0.5) * 180;
            const lon = (e.uv.x - 0.5) * 360;
            onGlobeClick(lat, lon);
          }
        }}
        onPointerOut={() => setHoverPoint(null)}
      >
        <meshStandardMaterial map={colorMap} roughness={0.7} metalness={0.1} />
      </Sphere>

      {/* Hover Marker */}
      {hoverPoint && (
        <mesh position={hoverPoint}>
          <sphereGeometry args={[0.02, 16, 16]} />
          <meshBasicMaterial color="#00ff00" transparent opacity={0.6} />
        </mesh>
      )}
    </group>
  );
}

import { getContinentFromCoords } from '../utils/continentData';

// ... imports

export default function Globe() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [panelData, setPanelData] = useState<PanelData | null>(null);

  const handleGlobeClick = (lat: number, lon: number) => {
    const continent = getContinentFromCoords(lat, lon);
    
    if (continent) {
      setPanelData({
        title: continent.name,
        coordinates: `${lat.toFixed(2)}° N, ${lon.toFixed(2)}°E`,
        status: continent.status,
        details: continent.details
      });
    } else {
      setPanelData({
        title: "OCEANIC SECTOR",
        coordinates: `${lat.toFixed(2)}° N, ${lon.toFixed(2)}°E`,
        status: "OPEN WATER",
        details: [
          "Depth: UNKNOWN",
          "Traffic: MARITIME ONLY",
          "Signal: WEAK",
          "Scanning for vessels..."
        ]
      });
    }
    setIsPanelOpen(true);
  };

  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas camera={{ position: [0, 0, 2.5] }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <GlobeMesh onGlobeClick={handleGlobeClick} isPaused={isPanelOpen} />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
      <DataPanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        data={panelData}
      />
    </div>
  );
}

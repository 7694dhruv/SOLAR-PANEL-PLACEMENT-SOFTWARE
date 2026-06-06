import React, { useState, useMemo } from 'react';
import { Line } from '@react-three/drei';

export default function RoofArea({ clickPoints, setClickPoints, isComplete, setIsComplete }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const previewLines = useMemo(() => {
    if (clickPoints.length === 0 || isComplete || !hoveredPoint) return null;
    return [...clickPoints.map(p => [p[0], 0.05, p[2]]), [hoveredPoint[0], 0.05, hoveredPoint[2]]];
  }, [clickPoints, hoveredPoint, isComplete]);

  const finalOutline = useMemo(() => {
    if (clickPoints.length < 2) return null;
    const lines = clickPoints.map(p => [p[0], 0.05, p[2]]);
    if (isComplete) {
      lines.push([clickPoints[0][0], 0.05, clickPoints[0][2]]);
    }
    return lines;
  }, [clickPoints, isComplete]);

  return (
    <group>
      {/* Safe Solid Interactive Floor Mesh */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        onClick={(e) => {
          e.stopPropagation();
          if (isComplete) return;
          const { x, z } = e.point;
          setClickPoints((prev) => [...prev, [x, 0, z]]);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (clickPoints.length >= 3) {
            setIsComplete(true);
          }
        }}
        onPointerMove={(e) => {
          if (clickPoints.length > 0 && !isComplete) {
            const { x, z } = e.point;
            setHoveredPoint([x, 0, z]);
          }
        }}
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#111625" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Tracing Dots */}
      {clickPoints.map((pt, idx) => (
        <mesh key={idx} position={[pt[0], 0.04, pt[2]]}>
          <cylinderGeometry args={[0.2, 0.2, 0.08, 16]} />
          <meshBasicMaterial color={isComplete ? "#10b981" : "#00f2fe"} />
        </mesh>
      ))}

      {previewLines && !isComplete && (
        <Line points={previewLines} color="#00f2fe" lineWidth={2.5} />
      )}

      {finalOutline && (
        <Line points={finalOutline} color={isComplete ? "#10b981" : "#00f2fe"} lineWidth={3.5} />
      )}
    </group>
  );
}
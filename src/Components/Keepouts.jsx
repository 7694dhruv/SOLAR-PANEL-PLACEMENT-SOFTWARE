import React from 'react';

export default function Keepouts({ keepouts, selectedKeepoutId, setSelectedKeepoutId }) {
  return (
    <group>
      {keepouts.map((k) => {
        const isSelected = k.id === selectedKeepoutId;

        return (
          <mesh 
            key={k.id} 
            position={[k.x, k.height / 2, k.z]} 
            onClick={(e) => {
              e.stopPropagation();
              setSelectedKeepoutId(k.id);
            }}
          >
            {k.type === 'hvac' ? (
              <boxGeometry args={[k.w, k.height, k.d]} />
            ) : (
              <cylinderGeometry args={[k.w / 2, k.w / 2, k.height, 32]} />
            )}
            <meshStandardMaterial 
              color={isSelected ? "#f59e0b" : "#ef4444"} 
              opacity={isSelected ? 0.7 : 0.4} 
              transparent 
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
        );
      })}
    </group>
  );
}
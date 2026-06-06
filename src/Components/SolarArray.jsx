import React, { useMemo, useEffect } from 'react';

const PANEL_LENGTH = 2.23; 
const PANEL_WIDTH = 1.13;  

function isPointInPolygon(x, z, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], zi = polygon[i][2];
    const xj = polygon[j][0], zj = polygon[j][2];

    const intersect = ((zi > z) !== (zj > z))
        && (x < (xj - xi) * (z - zi) / (zj - zi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export default function SolarArray({ params, keepouts, clickPoints, isComplete, setPanelCount }) {
  const { rowSpacing, moduleSpacing, panelTilt, azimuth, marginTop, marginBottom, marginLeft, rightMargin } = params;

  const tiltRad = (panelTilt * Math.PI) / 180;
  const azimuthRad = (azimuth * Math.PI) / 180;
  const tiltedLengthFootprint = PANEL_LENGTH * Math.cos(tiltRad);
  const panelYHeight = (PANEL_LENGTH * Math.sin(tiltRad)) / 2;

  const panels = useMemo(() => {
    if (!isComplete || clickPoints.length < 3) return [];
    const generatedPanels = [];

    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    clickPoints.forEach(([x, _, z]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    });

    const activeMinX = minX + parseFloat(marginLeft);
    const activeMaxX = maxX - parseFloat(rightMargin);
    const activeMinZ = minZ + parseFloat(marginTop);
    const activeMaxZ = maxZ - parseFloat(marginBottom);

    const xStep = PANEL_WIDTH + parseFloat(moduleSpacing);
    const zStep = tiltedLengthFootprint + parseFloat(rowSpacing);

    const centerX = (minX + maxX) / 2;
    const centerZ = (minZ + maxZ) / 2;

    for (let x = activeMinX + PANEL_WIDTH / 2; x <= activeMaxX - PANEL_WIDTH / 2; x += xStep) {
      for (let z = activeMinZ + tiltedLengthFootprint / 2; z <= activeMaxZ - tiltedLengthFootprint / 2; z += zStep) {
        
        const relativeX = x - centerX;
        const relativeZ = z - centerZ;

        const rotatedX = relativeX * Math.cos(azimuthRad) - relativeZ * Math.sin(azimuthRad) + centerX;
        const rotatedZ = relativeX * Math.sin(azimuthRad) + relativeZ * Math.cos(azimuthRad) + centerZ;

        if (isPointInPolygon(rotatedX, rotatedZ, clickPoints)) {
          const pLeft = rotatedX - PANEL_WIDTH / 2;
          const pRight = rotatedX + PANEL_WIDTH / 2;
          const pTop = rotatedZ - tiltedLengthFootprint / 2;
          const pBottom = rotatedZ + tiltedLengthFootprint / 2;

          let hitObstacle = false;
          for (const k of keepouts) {
            if (pLeft < (k.x + k.w/2) && pRight > (k.x - k.w/2) && pTop < (k.z + k.d/2) && pBottom > (k.z - k.d/2)) {
              hitObstacle = true;
              break;
            }
          }

          if (!hitObstacle) {
            generatedPanels.push({
              id: `${x.toFixed(2)}-${z.toFixed(2)}`,
              position: [rotatedX, panelYHeight, rotatedZ],
            });
          }
        }
      }
    }
    return generatedPanels;
  }, [isComplete, clickPoints, keepouts, rowSpacing, moduleSpacing, panelTilt, azimuthRad, marginTop, marginBottom, marginLeft, rightMargin, tiltedLengthFootprint, panelYHeight]);

  useEffect(() => {
    setPanelCount(panels.length);
  }, [panels, setPanelCount]);

  return (
    <group>
      {panels.map((p) => (
        <group key={p.id} position={p.position} rotation={[tiltRad, -azimuthRad, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[PANEL_WIDTH, 0.035, PANEL_LENGTH]} />
            <meshStandardMaterial color="#112d52" roughness={0.15} metalness={0.8} />
          </mesh>
          <mesh>
            <boxGeometry args={[PANEL_WIDTH + 0.02, 0.04, PANEL_LENGTH + 0.02]} />
            <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.6} wireframe />
          </mesh>
        </group>
      ))}
    </group>
  );
}
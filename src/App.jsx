import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import Controls from './Components/Controls';
import RoofArea from './Components/RoofArea';
import Keepouts from './Components/Keepouts';
import SolarArray from './Components/SolarArray';

export default function App() {
  const [params, setParams] = useState({
    rowSpacing: 2.0,
    moduleSpacing: 0.05,
    panelTilt: 32,
    azimuth: 78,
    marginTop: 0.5,
    marginBottom: 1.6,
    marginLeft: 3.5,
    rightMargin: 10.0
  });

  const [clickPoints, setClickPoints] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [panelCount, setPanelCount] = useState(0);

  const [keepouts, setKeepouts] = useState([]);
  const [selectedKeepoutId, setSelectedKeepoutId] = useState(null);

  // CORE ADDITION: Line Length Calculation Logic
  const boundaryLength = useMemo(() => {
    if (clickPoints.length < 2) return 0;
    let totalDist = 0;

    // Loop through all placed points
    for (let i = 0; i < clickPoints.length - 1; i++) {
      const p1 = clickPoints[i];
      const p2 = clickPoints[i + 1];
      totalDist += Math.sqrt(Math.pow(p2[0] - p1[0], 2) + Math.pow(p2[2] - p1[2], 2));
    }

    // Agar double click karke close kiya hai, toh last point ko first point se jodo
    if (isComplete) {
      const first = clickPoints[0];
      const last = clickPoints[clickPoints.length - 1];
      totalDist += Math.sqrt(Math.pow(first[0] - last[0], 2) + Math.pow(first[2] - last[2], 2));
    }

    return totalDist.toFixed(2); // Retain 2 decimal places for meters
  }, [clickPoints, isComplete]);

  const handleReset = () => {
    setClickPoints([]);
    setIsComplete(false);
    setPanelCount(0);
    setSelectedKeepoutId(null);
  };

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', background: '#090d16', overflow: 'hidden', margin: 0, padding: 0 }}>
      
      <Controls 
        params={params} setParams={setParams} 
        clickPoints={clickPoints} isComplete={isComplete} onReset={handleReset} 
        panelCount={panelCount} keepouts={keepouts} setKeepouts={setKeepouts}
        selectedKeepoutId={selectedKeepoutId} setSelectedKeepoutId={setSelectedKeepoutId}
        boundaryLength={boundaryLength} // Passing dynamic length to Control Sidebar
      />

      <div style={{ flex: 1, position: 'relative', height: '100%' }}>
        <Canvas camera={{ position: [0, 60, 45], fov: 45 }} shadows onClick={() => setSelectedKeepoutId(null)}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[30, 70, 40]} intensity={1.5} castShadow />
          
          <RoofArea 
            clickPoints={clickPoints} setClickPoints={setClickPoints}
            isComplete={isComplete} setIsComplete={setIsComplete} 
          />

          <Keepouts 
            keepouts={keepouts} 
            selectedKeepoutId={selectedKeepoutId} 
            setSelectedKeepoutId={setSelectedKeepoutId} 
          />

          <SolarArray 
            params={params} keepouts={keepouts} clickPoints={clickPoints}
            isComplete={isComplete} setPanelCount={setPanelCount}
          />

          <OrbitControls makeDefault minDistance={10} maxDistance={150} />
          <gridHelper args={[200, 100, '#1e293b', '#0f172a']} position={[0, -0.02, 0]} />
        </Canvas>
      </div>
    </div>
  );
}
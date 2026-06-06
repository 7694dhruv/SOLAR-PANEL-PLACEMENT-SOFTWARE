import React from 'react';

export default function Controls({ 
  params, setParams, clickPoints, isComplete, onReset, panelCount, 
  keepouts, setKeepouts, selectedKeepoutId, setSelectedKeepoutId, boundaryLength 
}) {
  const systemSizekW = (panelCount * 0.4).toFixed(2);

  const handleSliderChange = (key, value) => {
    setParams((prev) => ({ ...prev, [key]: parseFloat(value) }));
  };

  const addKeepoutObject = (type) => {
    const newId = `k-${Date.now()}`;
    const newObj = { id: newId, type: type, x: 0, z: 0, w: 6, d: 6, height: 2 };
    setKeepouts((prev) => [...prev, newObj]);
    setSelectedKeepoutId(newId);
  };

  const updateSelectedKeepout = (key, value) => {
    setKeepouts((prev) => prev.map(k => k.id === selectedKeepoutId ? { ...k, [key]: parseFloat(value) } : k));
  };

  const selectedKeepout = keepouts.find(k => k.id === selectedKeepoutId);

  return (
    <div style={{
      width: '350px', padding: '24px', background: 'linear-gradient(180deg, #0b0f19 0%, #111827 100%)',
      color: '#fff', borderRight: '1px solid rgba(79, 242, 254, 0.15)', display: 'flex', flexDirection: 'column', 
      gap: '20px', fontFamily: 'sans-serif', overflowY: 'auto', height: '100vh', boxSizing: 'border-box'
    }}>
      
      <div>
        <h1 style={{ margin: '0 0 4px 0', fontSize: '22px', fontWeight: '800', background: 'linear-gradient(90deg, #00f2fe 0%, #4fd1c5 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          DHRUV MOJILA
        </h1>
        <p style={{ fontSize: '11px', color: '#64748b', margin: 0, fontWeight: '600' }}>SOLAR PANEL PLACEMENT SOFTWARE</p>
      </div>

      {/* DASHBOARD STATUS INFO */}
      <div style={{ background: 'rgba(30, 41, 59, 0.4)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#94a3b8', fontSize: '13px' }}>Total Modules</span>
          <span style={{ fontSize: '20px', fontWeight: '800' }}>{panelCount}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#94a3b8', fontSize: '13px' }}>System Size</span>
          <span style={{ fontSize: '20px', fontWeight: '800', color: '#00f2fe' }}>{systemSizekW} kW</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ color: '#94a3b8', fontSize: '13px' }}>{isComplete ? "Total Perimeter" : "Active Line Length"}</span>
          <span style={{ fontSize: '18px', fontWeight: '800', color: '#a3e635', fontFamily: 'monospace' }}>{boundaryLength} m</span>
        </div>
      </div>

      {/* OBSTRUCTIONS MANAGER */}
      <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>⚡ STRUCTURE OBSTRUCTIONS</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button disabled={!isComplete} onClick={() => addKeepoutObject('hvac')} style={{ flex: 1, background: '#ef4444', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold', cursor: isComplete ? 'pointer' : 'not-allowed', fontSize: '11px' }}>
            + Add HVAC Box
          </button>
          <button disabled={!isComplete} onClick={() => addKeepoutObject('chimney')} style={{ flex: 1, background: '#f59e0b', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', fontWeight: 'bold', cursor: isComplete ? 'pointer' : 'not-allowed', fontSize: '11px' }}>
            + Add Round Duct
          </button>
        </div>

        {selectedKeepout && (
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
            <div>
              <label style={{ display: 'flex', fontSize: '12px' }}>Move X <span style={{ marginLeft: 'auto' }}>{selectedKeepout.x}m</span></label>
              <input type="range" min="-50" max="50" step="0.5" value={selectedKeepout.x} onChange={(e) => updateSelectedKeepout('x', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'flex', fontSize: '12px' }}>Move Z <span style={{ marginLeft: 'auto' }}>{selectedKeepout.z}m</span></label>
              <input type="range" min="-50" max="50" step="0.5" value={selectedKeepout.z} onChange={(e) => updateSelectedKeepout('z', e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ display: 'flex', fontSize: '12px' }}>Object Size <span style={{ marginLeft: 'auto' }}>{selectedKeepout.w}m</span></label>
              <input type="range" min="1" max="25" step="0.5" value={selectedKeepout.w} onChange={(e) => { updateSelectedKeepout('w', e.target.value); updateSelectedKeepout('d', e.target.value); }} style={{ width: '100%' }} />
            </div>
          </div>
        )}
      </div>

      {/* EDGE SETBACK MARGIN SLIDERS */}
      <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>EDGE SETBACKS (METERS)</span>
        {[
          ['marginTop', 'Top Margin'], ['marginBottom', 'Bottom Margin'],
          ['marginLeft', 'Left Margin'], ['rightMargin', 'Right Margin']
        ].map(([key, label]) => (
          <div key={key}>
            <div style={{ display: 'flex', fontSize: '12px', marginBottom: '6px' }}>{label} <span style={{ marginLeft: 'auto', color: '#00f2fe' }}>{params[key]}m</span></div>
            <input type="range" min="0" max="15" step="0.1" value={params[key]} onChange={(e) => handleSliderChange(key, e.target.value)} style={{ width: '100%', accentColor: '#00f2fe' }} />
          </div>
        ))}
      </div>

      {/* CORE SPECIFICATIONS (PANEL TILT ADDED HERE) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>ARRAY SPECIFICATIONS</span>
        
        <div>
          <div style={{ display: 'flex', fontSize: '12px', marginBottom: '6px' }}>Row Spacing <span style={{ marginLeft: 'auto', color: '#4fd1c5' }}>{params.rowSpacing}m</span></div>
          <input type="range" min="0.5" max="4.0" step="0.05" value={params.rowSpacing} onChange={(e) => handleSliderChange('rowSpacing', e.target.value)} style={{ width: '100%', accentColor: '#4fd1c5' }} />
        </div>

        {/* CORE ADDITION: PANEL TILT SLIDER CONTROLLER */}
        <div>
          <div style={{ display: 'flex', fontSize: '12px', marginBottom: '6px' }}>Panel Tilt <span style={{ marginLeft: 'auto', color: '#4fd1c5' }}>{params.panelTilt}°</span></div>
          <input type="range" min="0" max="45" step="1" value={params.panelTilt} onChange={(e) => handleSliderChange('panelTilt', e.target.value)} style={{ width: '100%', accentColor: '#4fd1c5' }} />
        </div>

        <div>
          <div style={{ display: 'flex', fontSize: '12px', marginBottom: '6px' }}>Azimuth Angle <span style={{ marginLeft: 'auto', color: '#4fd1c5' }}>{params.azimuth}°</span></div>
          <input type="range" min="0" max="360" step="1" value={params.azimuth} onChange={(e) => handleSliderChange('azimuth', e.target.value)} style={{ width: '100%', accentColor: '#4fd1c5' }} />
        </div>
      </div>

      <button onClick={onReset} style={{ background: isComplete ? 'linear-gradient(90deg, #1d4ed8 0%, #2563eb 100%)' : 'rgba(255,255,255,0.05)', color: isComplete ? '#fff' : '#94a3b8', border: 'none', padding: '14px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', marginTop: 'auto', fontSize: '13px' }}>
        {isComplete ? "⟲ Draw New Area" : "Clear Workspace"}
      </button>

    </div>
  );
}
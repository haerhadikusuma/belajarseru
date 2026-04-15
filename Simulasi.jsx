import React, { useState, useEffect } from 'react';
import DeviceCanvas from '../simulasi/components/DeviceCanvas';
import RouterCLI from '../simulasi/components/RouterCLI';
import DevicePanel from '../simulasi/components/DevicePanel';
import { SimulationStore } from '../simulasi/store/simulationStore';

const Simulasi = () => {
  const [store] = useState(() => new SimulationStore());
  const [state, setState] = useState(store.getState());

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setState(store.getState());
    });
    return unsubscribe;
  }, [store]);

  const handleCreateDevice = (type) => {
    const x = 20 + Math.random() * (window.innerWidth - 140);
    const y = 20 + Math.random() * 100;
    store.createDevice(type, x, y);
  };

  const handleSelectDevice = (id, x, y, isDrag) => {
    if (isDrag) {
      // Update device position
      const device = store.engine.getDevice(id);
      if (device) {
        device.x = x;
        device.y = y;
        store.notify();
      }
      return;
    }
    store.selectDevice(id);
  };

  const handleRemoveDevice = () => {
    if (state.selectedDevice) {
      store.removeDevice(state.selectedDevice);
    }
  };

  const handleExecuteCLI = (input) => {
    store.executeCLI(input);
  };

  const handleClearAll = () => {
    store.clearAll();
  };

  const handleToggleConnect = () => {
    store.toggleConnectMode();
  };

  return (
    <div className="sim-container">
      {/* Status Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        fontSize: 13
      }}>
        <span style={{ color: '#666' }}>
          {state.connectMode.active ? (
            <span style={{ color: '#e74c3c' }}>
              🔗 Connect Mode - Klik 2 device
            </span>
          ) : (
            '📡 Network Simulator'
          )}
        </span>
        <span style={{ color: '#999' }}>
          {state.devices.length} device | {state.connections.length} koneksi
        </span>
      </div>

      {/* Device Canvas */}
      <DeviceCanvas
        devices={state.devices}
        connections={state.connections}
        selectedDevice={state.selectedDevice}
        onSelectDevice={handleSelectDevice}
        connectMode={state.connectMode}
      />

      {/* Device Actions */}
      {state.selectedDevice && (
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={handleRemoveDevice}>
            🗑️ Hapus Device
          </button>
        </div>
      )}

      {/* Device Panel */}
      <div style={{ marginTop: 12 }}>
        <DevicePanel
          onCreateDevice={handleCreateDevice}
          onClear={handleClearAll}
          onToggleConnect={handleToggleConnect}
          connectMode={state.connectMode}
        />
      </div>

      {/* Device Info */}
      {state.selectedDevice && (
        <div className="info-panel">
          <h4>📋 Device Info</h4>
          {(() => {
            const device = store.engine.getDevice(state.selectedDevice);
            if (!device) return null;
            return (
              <div>
                <p><strong>Nama:</strong> {device.hostname}</p>
                <p><strong>Tipe:</strong> {device.type}</p>
                <div style={{ marginTop: 8 }}>
                  <strong>Interfaces:</strong>
                  {Object.entries(device.interfaces).map(([name, iface]) => (
                    <pre key={name}>
{name}: {iface.ip || 'unassigned'} {iface.subnet || ''} [{iface.status}]
                    </pre>
                  ))}
                </div>
                {device.routingTable && device.routingTable.length > 0 && (
                  <div style={{ marginTop: 8 }}>
                    <strong>Routing Table:</strong>
                    <table className="routing-table">
                      <thead>
                        <tr>
                          <th>Network</th>
                          <th>Mask</th>
                          <th>Next Hop</th>
                        </tr>
                      </thead>
                      <tbody>
                        {device.routingTable.map((r, i) => (
                          <tr key={i}>
                            <td>{r.network}</td>
                            <td>{r.mask}</td>
                            <td>{r.nextHop}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* CLI Terminal */}
      {state.selectedDevice && (
        <RouterCLI
          cliHistory={state.cliHistory}
          cliInput={state.cliInput}
          cliPrompt={state.cliPrompt}
          onInputChange={(v) => store.setCLIInput(v)}
          onExecute={handleExecuteCLI}
        />
      )}

      {!state.selectedDevice && state.devices.length > 0 && (
        <div className="info-panel" style={{ textAlign: 'center', color: '#999' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>👆</div>
          <p>Klik device untuk membuka CLI</p>
        </div>
      )}

      {/* Quick Help */}
      <div className="info-panel" style={{ marginTop: 12 }}>
        <h4>📖 Quick Commands</h4>
        <pre>
{`enable              → Privileged mode
configure terminal  → Config mode
hostname [nama]     → Set hostname
interface fa0/0     → Config interface
ip address [IP] [SUBNET]
no shutdown         → Aktifkan interface
show running-config → Lihat konfigurasi
show ip int brief   → Status interface
ping 192.168.x.x    → Test koneksi
ip route [NET] [MASK] [NEXT-HOP]
exit/end            → Kembali`}
        </pre>
      </div>
    </div>
  );
};

export default Simulasi;
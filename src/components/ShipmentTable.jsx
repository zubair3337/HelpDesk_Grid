import React, { useState } from 'react';
import './ShipmentTable.css';

const SHIPMENTS = [
  { id: 'RL-9041', corridor: 'Chennai -> Bengaluru', containers: 18, status: 'In Transit', ok: true },
  { id: 'RL-9042', corridor: 'Mumbai -> Pune', containers: 24, status: 'Delivered', ok: true },
  { id: 'RL-9043', corridor: 'Delhi -> Jaipur', containers: 12, status: 'Customs Hold', ok: false },
  { id: 'RL-9044', corridor: 'Hyderabad -> Vizag', containers: 30, status: 'In Transit', ok: true },
  { id: 'RL-9045', corridor: 'Coimbatore -> Kochi', containers: 15, status: 'Delivered', ok: true }
];

function ShipmentTable() {
  const [query, setQuery] = useState('');

  const filtered = SHIPMENTS.filter(
    (s) =>
      s.id.toLowerCase().includes(query.toLowerCase()) ||
      s.corridor.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h2>Live Logistics Telemetry</h2>
        <input
          type="text"
          className="filter-input"
          placeholder="Filter ID or route..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Dispatch ID</th>
            <th>Corridor</th>
            <th>Units</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.corridor}</td>
              <td>{item.containers}</td>
              <td>
                <span className={`badge ${item.ok ? 'ok' : 'delay'}`}>{item.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ShipmentTable;

import React from 'react';
import './MetricsRow.css';

const KPI_DATA = [
  { label: 'Active Shipment Queues', value: '1,428', sub: '99.94% SLA on-time' },
  { label: 'Docker Image Build', value: 'v1.0.0', sub: 'Node 18 Alpine • Verified' },
  { label: 'AWS Spend Anomaly (7d)', value: '+$42.80', sub: 'EC2 / NAT Gateway Spike', warn: true },
  { label: 'Git Branch Sync', value: 'main', sub: 'Ready for Docker Hub Push' }
];

function MetricsRow() {
  return (
    <section className="metrics-grid">
      {KPI_DATA.map((item) => (
        <div key={item.label} className="metric-card">
          <div className="metric-label">{item.label}</div>
          <div className="metric-value">{item.value}</div>
          <div className={`metric-sub ${item.warn ? 'warn' : ''}`}>{item.sub}</div>
        </div>
      ))}
    </section>
  );
}

export default MetricsRow;

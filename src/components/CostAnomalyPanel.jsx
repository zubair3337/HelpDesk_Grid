import React from 'react';
import './CostAnomalyPanel.css';

const ANOMALIES = [
  {
    service: 'Amazon EC2 - Other (EBS / Data Transfer)',
    impact: '+$28.40',
    detail: 'Unattached gp3 volumes and cross-AZ traffic during load simulation.',
    resolved: false
  },
  {
    service: 'Amazon VPC (NAT Gateway)',
    impact: '+$14.40',
    detail: 'Repeated container image pulls without VPC S3 Gateway endpoint.',
    resolved: false
  },
  {
    service: 'Amazon S3 Storage',
    impact: '+$1.15',
    detail: 'Artifact bucket lifecycle rule applied; baseline restored.',
    resolved: true
  }
];

function CostAnomalyPanel() {
  return (
    <div className="panel-card">
      <div className="panel-header">
        <h2>AWS Cost Anomaly Detection Log</h2>
      </div>
      <div className="anomaly-list">
        {ANOMALIES.map((a) => (
          <div key={a.service} className={`anomaly-item ${a.resolved ? 'resolved' : ''}`}>
            <div className="anomaly-top">
              <span>{a.service}</span>
              <span className="anomaly-impact">{a.impact}</span>
            </div>
            <p className="anomaly-desc">{a.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CostAnomalyPanel;

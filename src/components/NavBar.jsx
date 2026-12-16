import React from 'react';
import './NavBar.css';

function NavBar({ selectedEnv, onEnvChange }) {
  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-badge">RL</span>
        <div>
          <div className="brand-title">RouteLedger Ops &amp; FinOps Portal</div>
        </div>
      </div>

      <div className="nav-controls">
        <select
          className="env-select"
          value={selectedEnv}
          onChange={(e) => onEnvChange(e.target.value)}
          aria-label="Target Environment"
        >
          <option value="production-ap-south-1">AWS: production (ap-south-1)</option>
          <option value="staging-us-east-1">AWS: staging (us-east-1)</option>
          <option value="ec2-docker-host">EC2 Docker Runtime</option>
        </select>
        <span className="status-pill">● Container Healthy</span>
      </div>
    </header>
  );
}

export default NavBar;

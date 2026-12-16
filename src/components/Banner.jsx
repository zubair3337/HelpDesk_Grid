import React from 'react';
import './Banner.css';

function Banner({ selectedEnv }) {
  return (
    <section className="hero-banner">
      <div>
        <h1>Cloud Application Delivery &amp; Cost Anomaly Dashboard</h1>
        <p>
          Standardized Docker container build for RouteLedger logistics telemetry, integrated with
          AWS Cost Anomaly Detection governance and GitHub source control workflows.
        </p>
      </div>
      <div className="build-meta">
        <div>IMAGE: routeledger-ops-portal:v1</div>
        <div>TARGET: {selectedEnv}</div>
        <div>PORT: 3000/TCP</div>
      </div>
    </section>
  );
}

export default Banner;

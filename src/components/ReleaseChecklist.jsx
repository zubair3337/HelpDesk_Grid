import React, { useState } from 'react';
import './ReleaseChecklist.css';

const TASKS = [
  'Push application source code to personal GitHub repository',
  'Build Docker image from Dockerfile on AWS EC2',
  'Push tagged Docker image to Docker Hub registry',
  'Review AWS Cost Anomaly Detection monitor & root causes',
  'Capture screenshots and EC2 shell command history'
];

function ReleaseChecklist() {
  const [checked, setChecked] = useState([true, false, false, false, false]);

  const toggle = (idx) => {
    setChecked((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  return (
    <section className="checklist-card">
      <h2>Cloud Operations Milestone Verification</h2>
      <div className="checklist-items">
        {TASKS.map((task, index) => (
          <label key={task} className="check-row">
            <input
              type="checkbox"
              checked={checked[index]}
              onChange={() => toggle(index)}
            />
            <span>{task}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

export default ReleaseChecklist;

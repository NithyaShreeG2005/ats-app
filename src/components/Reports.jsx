import React, { useState } from 'react';

function Reports() {
  const [reportType, setReportType] = useState('hourly');

  const reportSummary = {
    hourly: 'Hourly report summary...',
    daily: 'Daily report summary...',
    weekly: 'Weekly report summary...',
    monthly: 'Monthly report summary...',
  };

  const handleDownload = () => {
    alert(`Downloading ${reportType} report...`);
    // Implement real download logic here
  };

  return (
    <div className="container report-container">
      <h2>Reports</h2>
      <div className="report-controls">
        <select
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
          aria-label="Select report type"
        >
          <option value="hourly">Hourly</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <button onClick={handleDownload}>Download Report</button>
      </div>
      <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#ddd' }}>
        {reportSummary[reportType]}
      </p>
    </div>
  );
}

export default Reports;
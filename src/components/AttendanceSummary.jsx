import React from 'react';

function AttendanceSummary({ present, absent, onDuty }) {
  return (
    <div className="container cards">
      <div className="card">
        <h2>{present}</h2>
        <p>Students Present</p>
      </div>
      <div className="card">
        <h2>{absent}</h2>
        <p>Students Absent</p>
      </div>
      <div className="card">
        <h2>{onDuty}</h2>
        <p>Students On Duty</p>
      </div>
    </div>
  );
}

export default AttendanceSummary;
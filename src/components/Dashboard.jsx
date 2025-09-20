import React, { useEffect, useState } from 'react';

function Dashboard({ counts, onHover }) {
  const [dateTime, setDateTime] = useState(new Date());
  const [currentPeriod, setCurrentPeriod] = useState(null);

  const periods = [
    { period: 1, start: '08:00', end: '08:45' },
    { period: 2, start: '08:50', end: '09:35' },
    { period: 3, start: '09:40', end: '10:25' },
    { period: 4, start: '10:30', end: '11:15' },
    { period: 5, start: '11:20', end: '12:05' },
    { period: 6, start: '12:10', end: '12:55' },
    { period: 7, start: '13:00', end: '13:45' },
    { period: 8, start: '13:50', end: '14:35' },
  ];

  const timeToMinutes = (timeStr) => {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  };

  const findCurrentPeriod = (now) => {
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    for (const p of periods) {
      const startMin = timeToMinutes(p.start);
      const endMin = timeToMinutes(p.end);
      if (nowMinutes >= startMin && nowMinutes < endMin) {
        return p.period;
      }
    }
    return null;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setDateTime(now);
      setCurrentPeriod(findCurrentPeriod(now));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDateTime = dateTime.toLocaleString(undefined, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <div
      className="container"
      style={{
        textAlign: 'center',
        backgroundColor: '#FFFFFF',
        padding: '40px 30px',
        borderRadius: '12px',
        maxWidth: '900px',
        margin: '40px auto',
        boxShadow: '0 8px 24px rgba(13, 27, 42, 0.1)',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#0D1B2A',
      }}
    >
      {/* Date and Time */}
      <div
        style={{
          fontSize: '1.8rem',
          fontWeight: '600',
          marginBottom: '40px',
          userSelect: 'none',
          letterSpacing: '0.05em',
        }}
        aria-label="Current date and time"
      >
        {formattedDateTime}
      </div>

      {/* Scoreboard */}
      <div
        className="scoreboard"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginBottom: '50px',
        }}
      >
        {[
          { label: 'Present', count: counts.present, color: '#1E3A8A' },
          { label: 'Absent', count: counts.absent, color: '#DC2626' },
          { label: 'On Duty', count: counts.onDuty, color: '#2563EB' },
        ].map(({ label, count, color }) => (
          <div
            key={label}
            className="score-box"
            onMouseEnter={() => onHover(label.toLowerCase().replace(' ', ''))}
            onMouseLeave={() => onHover(null)}
            title={`Hover to see ${label} students`}
            style={{
              backgroundColor: '#F9FAFB', // very light gray for subtle contrast
              borderRadius: '12px',
              padding: '30px 50px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              cursor: 'pointer',
              userSelect: 'none',
              width: '140px',
              transition: 'transform 0.2s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <div
              className="number"
              style={{
                fontSize: '4rem',
                fontWeight: '700',
                color,
                marginBottom: '10px',
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
            >
              {count}
            </div>
            <div
              className="label"
              style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#374151',
                letterSpacing: '0.05em',
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Current Class Hour Display */}
      <div
        style={{
          marginTop: '10px',
          backgroundColor: '#E0E7FF',
          display: 'inline-block',
          padding: '20px 60px',
          borderRadius: '12px',
          userSelect: 'none',
          cursor: 'default',
          color: '#1E40AF',
          fontWeight: '700',
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          fontSize: '5rem',
          letterSpacing: '10px',
          boxShadow: '0 4px 12px rgba(30, 64, 175, 0.2)',
          minWidth: '140px',
        }}
        aria-label="Current class hour"
      >
        {currentPeriod !== null ? currentPeriod.toString().padStart(2, '0') : '--'}
        <div
          style={{
            fontSize: '1.3rem',
            fontWeight: '600',
            letterSpacing: '3px',
            marginTop: '8px',
            color: '#1E40AF',
            userSelect: 'none',
          }}
        >
          {currentPeriod !== null ? 'Current Class Hour' : 'No Class Now'}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
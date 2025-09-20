import React, { useEffect, useState } from 'react';

function Header() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="container" style={{ marginBottom: '30px' }}>
      <h1>Classroom Attendance Dashboard</h1>
      <p>{dateTime.toLocaleString()}</p>
    </header>
  );
}

export default Header;
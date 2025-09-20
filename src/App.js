import React, { useState } from 'react';
import Navbar from './components/navbarand';
import Dashboard from './components/Dashboard';
import StudentDetails from './components/StudentDetails';
import Reports from './components/Reports';
import SignIn from './components/SignIn';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [hoverStatus, setHoverStatus] = useState(null);
  const [user, setUser ] = useState(null);

  const students = [
    { id: 1, name: 'John Doe', status: 'present', picture: '' },
    { id: 2, name: 'Jane Smith', status: 'absent', picture: '' },
    { id: 3, name: 'Alice Johnson', status: 'onDuty', picture: '' },
    { id: 4, name: 'Bob Brown', status: 'present', picture: '' },
    { id: 5, name: 'Charlie Davis', status: 'absent', picture: '' },
  ];

  const counts = {
    present: students.filter((s) => s.status === 'present').length,
    absent: students.filter((s) => s.status === 'absent').length,
    onDuty: students.filter((s) => s.status === 'onDuty').length,
  };

  const showStudentDetails =
    currentPage === 'dashboard' && hoverStatus ? (
      <StudentDetails students={students} filterStatus={hoverStatus} />
    ) : currentPage === 'students' ? (
      <StudentDetails students={students} filterStatus={null} />
    ) : null;

  const handleSignOut = () => {
    setUser (null);
    setCurrentPage('dashboard');
    setHoverStatus(null);
  };

  if (!user) {
    return <SignIn onSignIn={setUser } />;
  }

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF', // white background for entire app
        minHeight: '100vh',
        color: '#0D1B2A', // dark blue text default
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        user={user}
        onSignOut={handleSignOut}
      />
      {currentPage === 'dashboard' && (
        <Dashboard counts={counts} onHover={setHoverStatus} />
      )}
      {showStudentDetails}
      {currentPage === 'reports' && <Reports />}
    </div>
  );
}

export default App;
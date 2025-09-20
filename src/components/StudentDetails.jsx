import React from 'react';

function StudentDetails({ students, filterStatus }) {
  const filtered = filterStatus
    ? students.filter((s) => s.status === filterStatus)
    : students;

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', color: '#ffffff', marginBottom: '20px' }}>
        {filterStatus ? filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1) : 'All'} Students
      </h2>
      {filtered.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#bbb' }}>No students found.</p>
      ) : (
        <div className="student-list">
          {filtered.map((student) => (
            <div key={student.id} className="student-card">
              <img
                src={student.picture || 'https://via.placeholder.com/100?text=No+Image'}
                alt={student.name}
              />
              <div className="name">{student.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentDetails;
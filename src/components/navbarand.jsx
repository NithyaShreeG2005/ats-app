import React, { useState, useRef, useEffect } from 'react';

function Navbar({ currentPage, setCurrentPage, user, onSignOut }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleViewProfile = () => {
    setDropdownOpen(false);
    alert(`Faculty Profile\n\nEmail: ${user.email}`);
  };

  return (
    <header
      className="navbar"
      style={{
        backgroundColor: '#FFFFFF', // white background
        color: '#0D1B2A', // dark blue text
        padding: '12px 30px',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(13, 27, 42, 0.1)', // subtle shadow
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        position: 'relative',
        zIndex: 100,
      }}
    >
      <div
        className="logo"
        style={{
          fontWeight: '700',
          fontSize: '1.6rem',
          cursor: 'default',
          userSelect: 'none',
          color: '#0D1B2A',
          letterSpacing: '1.5px',
        }}
      >
        Attendance
      </div>
      <nav
        style={{
          marginLeft: '40px',
          display: 'flex',
          gap: '28px',
          flexGrow: 1,
        }}
      >
        {['dashboard', 'students', 'reports'].map((page) => (
          <a
            key={page}
            href="#!"
            onClick={() => setCurrentPage(page)}
            className={currentPage === page ? 'active' : ''}
            style={{
              color: currentPage === page ? '#0D1B2A' : '#4B5563', // dark blue or gray
              fontWeight: currentPage === page ? '700' : '500',
              fontSize: '1rem',
              textDecoration: 'none',
              paddingBottom: '4px',
              borderBottom: currentPage === page ? '3px solid #0D1B2A' : '3px solid transparent',
              transition: 'color 0.3s, border-bottom 0.3s',
              cursor: 'pointer',
              userSelect: 'none',
            }}
            onMouseEnter={(e) => {
              if (currentPage !== page) e.currentTarget.style.color = '#1E40AF'; // brighter blue on hover
            }}
            onMouseLeave={(e) => {
              if (currentPage !== page) e.currentTarget.style.color = '#4B5563';
            }}
          >
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </a>
        ))}
      </nav>

      {/* Profile Section */}
      <div
        ref={dropdownRef}
        style={{
          position: 'relative',
          userSelect: 'none',
          cursor: 'pointer',
          color: '#0D1B2A',
          fontWeight: '600',
          fontSize: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '6px',
          backgroundColor: '#E0E7FF', // light blue background
          transition: 'background-color 0.3s',
        }}
        tabIndex={0}
        aria-haspopup="true"
        aria-expanded={dropdownOpen}
        onClick={() => setDropdownOpen((open) => !open)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setDropdownOpen((open) => !open);
          }
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C7D2FE')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#E0E7FF')}
        title="Profile menu"
      >
        <span>{user.email}</span>
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease',
            marginTop: '2px',
            stroke: '#0D1B2A',
          }}
          aria-hidden="true"
        >
          <path
            d="M1 1L6 6L11 1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {dropdownOpen && (
          <div
            role="menu"
            aria-label="Profile options"
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              boxShadow: '0 6px 16px rgba(13, 27, 42, 0.15)',
              minWidth: '180px',
              zIndex: 1000,
              userSelect: 'auto',
            }}
          >
            <button
              role="menuitem"
              onClick={() => {
                setDropdownOpen(false);
                alert(`Faculty Profile\n\nEmail: ${user.email}`);
              }}
              style={{
                width: '100%',
                padding: '14px 20px',
                background: 'none',
                border: 'none',
                color: '#0D1B2A',
                textAlign: 'left',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                borderBottom: '1px solid #E0E7FF',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E0E7FF')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              onMouseDown={(e) => e.preventDefault()}
            >
              View Profile
            </button>
            <button
              role="menuitem"
              onClick={() => {
                setDropdownOpen(false);
                onSignOut();
              }}
              style={{
                width: '100%',
                padding: '14px 20px',
                background: 'none',
                border: 'none',
                color: '#0D1B2A',
                textAlign: 'left',
                fontWeight: '600',
                cursor: 'pointer',
                fontSize: '1rem',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#E0E7FF')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              onMouseDown={(e) => e.preventDefault()}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
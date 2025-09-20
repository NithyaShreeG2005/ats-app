import React, { useState } from 'react';

function SignIn({ onSignIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState('');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Simulated authentication
    if (email === 'faculty@example.com' && password === 'password123') {
      onSignIn({ email });
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        backgroundColor: '#FFFFFF', // white background
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#0D1B2A', // dark blue text
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: '0', // remove padding to avoid overflow
        margin: '0', // remove margin to avoid overflow
        overflow: 'hidden', // prevent scrollbars
        boxSizing: 'border-box',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: '#F9FAFB', // very light gray form background
          padding: '40px 50px',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(13, 27, 42, 0.1)',
          width: '100%',
          maxWidth: '400px',
          boxSizing: 'border-box',
          color: '#0D1B2A',
          overflow: 'visible', // ensure form content is visible
        }}
        aria-label="Faculty sign in form"
      >
        <h2
          style={{
            marginBottom: '30px',
            textAlign: 'center',
            color: '#0D1B2A',
            fontWeight: '700',
            fontSize: '1.8rem',
          }}
        >
          Faculty Sign In
        </h2>

        <label
          htmlFor="email"
          style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 14px',
            marginBottom: '20px',
            borderRadius: '8px',
            border: '1.5px solid #A9BCD0',
            fontSize: '1rem',
            boxSizing: 'border-box',
            outlineColor: '#2563EB',
            transition: 'border-color 0.3s',
          }}
          placeholder="faculty@example.com"
          required
          autoComplete="username"
          aria-required="true"
          onFocus={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
          onBlur={(e) => (e.currentTarget.style.borderColor = '#A9BCD0')}
        />

        <label
          htmlFor="password"
          style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 14px',
            marginBottom: '20px',
            borderRadius: '8px',
            border: '1.5px solid #A9BCD0',
            fontSize: '1rem',
            boxSizing: 'border-box',
            outlineColor: '#2563EB',
            transition: 'border-color 0.3s',
          }}
          placeholder="Enter your password"
          required
          autoComplete="current-password"
          aria-required="true"
          onFocus={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
          onBlur={(e) => (e.currentTarget.style.borderColor = '#A9BCD0')}
        />

        {error && (
          <div
            role="alert"
            style={{
              marginBottom: '20px',
              color: '#DC2626', // red error color
              fontWeight: '600',
              textAlign: 'center',
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: '#2563EB', // dark blue button
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: '1.1rem',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1E40AF')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2563EB')}
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

export default SignIn;
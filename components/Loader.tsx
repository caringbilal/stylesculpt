import React from 'react';

const Loader = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{
      border: '4px solid rgba(0, 0, 0, 0.1)',
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      borderLeftColor: '#09f',
      animation: 'spin 1s ease infinite'
    }}></div>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default Loader;

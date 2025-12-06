import React from 'react';
import ScanLocation from '../components/ScanLocation';

const HomePage = () => {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div className="container">
        <h1 className="text-center mb-4">Location Scanner</h1>
        <ScanLocation />
      </div>
    </div>
  );
};

export default HomePage;
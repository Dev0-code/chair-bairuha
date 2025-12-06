import React, { useState } from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

const ScanLocation = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleScan = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/room-selection');
    }, 1000);
  };

  return (
    <div className="container mt-5">
      <div className="text-center">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <Button variant="primary" size="lg" onClick={handleScan}>
            Scan Location
          </Button>
        )}
      </div>
    </div>
  );
};

export default ScanLocation;
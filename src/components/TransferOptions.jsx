import React from 'react';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const TransferOptions = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="d-grid gap-3">
        <Button variant="primary" size="lg">
          Transfer In
        </Button>
        <Button 
          variant="secondary" 
          size="lg"
          onClick={() => navigate('/asset-list')}
        >
          Transfer Out
        </Button>
      </div>
    </div>
  );
};

export default TransferOptions;
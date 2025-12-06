import React, { useState } from 'react';
import { Button, Alert, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const TransferPage = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleTransferIn = () => {
    setMessage('Transfer In Successful!');
    setTimeout(() => {
      setMessage('');
      navigate('/');
    }, 2000); // Redirect back to Home Page after 2 seconds
  };

  const handleTransferOut = () => {
    setTimeout(() => {
      setMessage('');
      navigate('/asset-list');
    }); // Redirect back to Home Page after 2 seconds
  };

  return (
    <Container className="py-5 text-center">
      <h2>Transfer Page</h2>
      {message && (
        <Alert variant="success" className="mt-4">
          {message}
        </Alert>
      )}
      <div className="d-flex justify-content-center gap-3 mt-4">
        <Button variant="primary" size="lg" onClick={handleTransferIn}>
          Transfer In
        </Button>
        <Button variant="secondary" size="lg" onClick={handleTransferOut}>
          Transfer Out
        </Button>
      </div>
    </Container>
  );
};

export default TransferPage;

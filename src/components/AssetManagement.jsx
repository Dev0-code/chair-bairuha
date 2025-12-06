import React, { useState } from 'react';
import { Tabs, Tab, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';

const AssetManagement = () => {
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleTransfer = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }, 2000);
  };

  if (loading) return <LoadingSpinner />;
  if (showSuccess) return (
    <Alert variant="success">
      Transfer Out Successful!
    </Alert>
  );

  return (
    <div className="container mt-4">
      <Tabs defaultActiveKey="list" className="mb-3">
        <Tab eventKey="list" title="Asset List">
          <div className="border p-3 mb-3">
            Sample Asset Data
          </div>
        </Tab>
        <Tab eventKey="details" title="Asset Details">
          <div className="border p-3 mb-3">
            Asset Details Here
          </div>
        </Tab>
      </Tabs>
      
      <div className="d-flex justify-content-between gap-2">
        <Button variant="primary">Scan Now</Button>
        <Button variant="warning">Stop</Button>
        <Button variant="success" onClick={handleTransfer}>
          Transfer Now
        </Button>
      </div>
    </div>
  );
};

export default AssetManagement;
import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const RoomSelection = () => {
  const [selectedRoom, setSelectedRoom] = useState('');
  const navigate = useNavigate();

  const handleProceed = () => {
    if (selectedRoom) {
      navigate('/dashboard'); // Redirect to DashboardPage
    }
  };

  return (
    <div className="container mt-5">
      <div className='d-flex justify-content-center align-items-center'>
          <Form>
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                name="room"
                label="Room M335"
                value="101"
                onChange={(e) => setSelectedRoom(e.target.value)}
              />
              <Form.Check
                type="checkbox"
                name="room"
                label="Room Subject 8 B1"
                value="101"
                onChange={(e) => setSelectedRoom(e.target.value)}
              />
            </Form.Group>
            <Button 
              variant="primary" 
              onClick={handleProceed}
              disabled={!selectedRoom}>
              Proceed
            </Button>
          </Form>
      </div>
    </div>
  );
};

export default RoomSelection;
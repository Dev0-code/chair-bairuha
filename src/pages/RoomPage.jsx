import React from 'react';
import RoomSelection from '../components/RoomSelection';

const RoomPage = () => {
  return (
    <div className="min-vh-100">
      <div className="container">
        <h2 className="text-center my-4">Select Room</h2>
        <RoomSelection />
      </div>
    </div>
  );
};

export default RoomPage;
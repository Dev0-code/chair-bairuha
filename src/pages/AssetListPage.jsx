import React from 'react';
import AssetManagement from '../components/AssetManagement';

const AssetListPage = () => {
  return (
    <div className="min-vh-100">
      <div className="container">
        <h2 className="text-center my-4">Asset Management</h2>
        <AssetManagement />
      </div>
    </div>
  );
};

export default AssetListPage;
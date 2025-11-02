import React from 'react';
import { useHealthStatus } from '../utils/api';

const ApiStatusComponent = () => {
  const { data: status, isLoading, error } = useHealthStatus();

  if (isLoading) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
          <div className="text-yellow-800">Checking API connection...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
        <div className="text-red-800">
          ❌ Backend API is not accessible
          <div className="text-sm mt-1">
            Make sure the backend server is running on http://localhost:3001
          </div>
          <div className="text-xs mt-1 text-red-600">
            Error: {error.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
      <div className="text-green-800">
        ✅ Backend API Connected
        <div className="text-sm mt-1">
          Status: {status.status} | Service: {status.service}
        </div>
        <div className="text-xs mt-1 text-green-600">
          Last updated: {new Date(status.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default ApiStatusComponent;
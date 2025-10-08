import React from 'react';

const InternalDashboard = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center bg-gray-50 p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-ems-dark-blue">Internal Operations Dashboard</h1>
        <p className="text-xl text-gray-600">
          Welcome, internal user! This is where your operational tools will be.
        </p>
        <p className="text-md text-gray-500 mt-4">
          (Login functionality and role-based access will be implemented with Supabase.)
        </p>
      </div>
    </div>
  );
};

export default InternalDashboard;
// src/components/Dashboard/AdminDashboard.tsx
import React from 'react';
import SampleChart from '../Charts/SampleChart.tsx';
import UserList from '../Users/UserList.tsx';

const AdminDashboard: React.FC = () => {
    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
            <SampleChart />
            <UserList />
        </div>
    );
};

export default AdminDashboard;
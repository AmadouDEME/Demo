// src/components/Dashboard/DoctorDashboard.tsx
import React from 'react';
import SampleChart from '../Charts/SampleChart.tsx';
import AppointmentList from '../Appointments/AppointmentList.tsx';

const DoctorDashboard: React.FC = () => {
    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Doctor Dashboard</h1>
            <SampleChart />
            <AppointmentList />
        </div>
    );
};

export default DoctorDashboard;
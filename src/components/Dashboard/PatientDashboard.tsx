// src/components/Dashboard/PatientDashboard.tsx
import React from 'react';
import SampleChart from '../Charts/SampleChart.tsx';

const PatientDashboard: React.FC = () => {
    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-4">Patient Dashboard</h1>
            <SampleChart />
            <div className="bg-white p-4 rounded shadow mt-4">
                <h2 className="font-semibold text-lg">Upcoming Appointments</h2>
                <ul>
                    <li className="border-b p-2">Doctor: Dr. Alice - Date: 2023-10-01</li>
                    <li className="border-b p-2">Doctor: Dr. Bob - Date: 2023-10-05</li>
                </ul>
            </div>
        </div>
    );
};

export default PatientDashboard;
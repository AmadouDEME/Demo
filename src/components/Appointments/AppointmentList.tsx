// src/components/Appointments/AppointmentList.tsx
import React from 'react';

const AppointmentList: React.FC = () => {
    const appointments = [
        { id: 1, patient: 'Jane Smith', date: '2023-10-01', time: '10:00 AM' },
        { id: 2, patient: 'Bob Johnson', date: '2023-10-02', time: '11:00 AM' },
    ];

    return (
        <div className="bg-white p-4 rounded shadow mt-4">
            <h2 className="font-semibold text-lg">Appointment List</h2>
            <ul>
                {appointments.map(appointment => (
                    <li key={appointment.id} className="border-b p-2">
                        {appointment.patient} - {appointment.date} at {appointment.time}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AppointmentList;
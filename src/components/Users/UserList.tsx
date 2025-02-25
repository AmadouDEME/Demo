// src/components/Users/UserList.tsx
import React from 'react';

const UserList: React.FC = () => {
    const users = [
        { id: 1, name: 'John Doe', role: 'Doctor' },
        { id: 2, name: 'Jane Smith', role: 'Patient' },
        { id: 3, name: 'Alice Johnson', role: 'Admin' },
    ];

    return (
        <div className="bg-white p-4 rounded shadow mt-4">
            <h2 className="font-semibold text-lg">User List</h2>
            <ul>
                {users.map(user => (
                    <li key={user.id} className="border-b p-2 flex justify-between">
                        <span>{user.name}</span>
                        <span>{user.role}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;
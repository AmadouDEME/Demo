// src/components/Auth/Auth.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logique d'authentification simulée
        if (username === 'admin' && password === 'admin') {
            navigate('/admin');
        } else if (username === 'doctor' && password === 'doctor') {
            navigate('/doctor');
        } else if (username === 'patient' && password === 'patient') {
            navigate('/patient');
        } else {
            alert('Identifiants incorrects');
        }
    };

    return (
        <div className="flex h-screen bg-gradient-to-r from-blue-500 to-blue-200">
            <div className="flex items-center justify-center w-full">
                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 w-96">
                    <h2 className="text-2xl font-bold text-center mb-6">Welcome to Cliniva</h2>
                    <input
                        type="text"
                        placeholder="Username*"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="border border-gray-300 p-2 mb-4 w-full rounded"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password*"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="border border-gray-300 p-2 mb-4 w-full rounded"
                        required
                    />
                    <button type="submit" className="bg-blue-600 text-white p-2 w-full rounded hover:bg-blue-700 transition">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Auth;
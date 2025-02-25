// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // Si tu as des styles globaux
import App from './components/App.tsx';  // Le composant principal de l'application

const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

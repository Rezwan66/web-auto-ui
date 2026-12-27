import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="app-canvas min-h-screen w-full relative overflow-x-hidden">
      <App />
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: '#111827',
            color: '#f1f5f9',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            fontSize: '0.875rem',
          },
          success: {
            iconTheme: {
              primary: '#22d3ee',
              secondary: '#0b0f19',
            },
          },
          error: {
            iconTheme: {
              primary: '#f43f5e',
              secondary: '#0b0f19',
            },
          },
        }}
      />
    </div>
  </StrictMode>
);

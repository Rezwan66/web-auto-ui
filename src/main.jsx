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
            background: '#161113',
            color: '#f8f5f5',
            border: '1px solid rgba(248, 113, 113, 0.25)',
            fontSize: '0.875rem',
          },
          success: {
            iconTheme: {
              primary: '#f87171',
              secondary: '#0d0a0b',
            },
          },
          error: {
            iconTheme: {
              primary: '#fb7185',
              secondary: '#0d0a0b',
            },
          },
        }}
      />
    </div>
  </StrictMode>
);

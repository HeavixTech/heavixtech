import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#ffffff',
              color: '#111827',
              border: '1px solid #e5e7eb',
              borderRadius: '16px',
              padding: '14px 18px',
              fontSize: '13px',
              fontWeight: '600',
              boxShadow: '0 10px 30px -5px rgba(0,0,0,0.08), 0 4px 12px -4px rgba(0,0,0,0.05)',
              fontFamily: 'inherit',
            },
            success: {
              iconTheme: { primary: '#10b981', secondary: '#ffffff' },
              style: {
                borderLeft: '4px solid #10b981',
              },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#ffffff' },
              style: {
                borderLeft: '4px solid #ef4444',
              },
            },
            loading: {
              iconTheme: { primary: '#3b82f6', secondary: '#ffffff' },
              style: {
                borderLeft: '4px solid #3b82f6',
              },
            },
          }}
        />
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;

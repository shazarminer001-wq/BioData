import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { DataProvider } from './context/DataContext';
import LandingPage from './components/LandingPage';
import AppShell from './components/AppShell';
import SplashScreen from './components/SplashScreen';
import './App.css';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [started, setStarted] = useState(false);

  return (
    <DataProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#16161e',
            color: '#f0f0f8',
            border: '1px solid rgba(255,255,255,0.1)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
      
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      
      {!started ? (
        <LandingPage onStart={() => setStarted(true)} />
      ) : (
        <AppShell onBack={() => setStarted(false)} />
      )}
    </DataProvider>
  );
}

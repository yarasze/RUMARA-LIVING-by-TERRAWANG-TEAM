import React from 'react';
import { RumaraProvider, useRumara } from './context/RumaraContext';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { ToastBanner } from './components/ToastBanner';
import { AuthScreen } from './screens/AuthScreen';
import { BerandaScreen } from './screens/BerandaScreen';
import { MonitorScreen } from './screens/MonitorScreen';
import { PetaScreen } from './screens/PetaScreen';
import { KualitasScreen } from './screens/KualitasScreen';
import { PipaScreen } from './screens/PipaScreen';
import { OtomasiScreen } from './screens/OtomasiScreen';
import { DenahScreen } from './screens/DenahScreen';
import { NotifikasiScreen } from './screens/NotifikasiScreen';

const RumaraShell: React.FC = () => {
  const { isAuthenticated, activeTab } = useRumara();

  if (!isAuthenticated) {
    return (
      <>
        <AuthScreen />
        <ToastBanner />
      </>
    );
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <AppHeader />
      <BottomNav />
      <main className="flex-1 lg:pl-64 pt-20 pb-24 lg:pb-10 bg-surface">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2">
          {activeTab === 'beranda' && <BerandaScreen />}
          {activeTab === 'monitor' && <MonitorScreen />}
          {activeTab === 'peta' && <PetaScreen />}
          {activeTab === 'kualitas' && <KualitasScreen />}
          {activeTab === 'pipa' && <PipaScreen />}
          {activeTab === 'otomasi' && <OtomasiScreen />}
          {activeTab === 'denah' && <DenahScreen />}
          {activeTab === 'notifikasi' && <NotifikasiScreen />}
        </div>
      </main>
      <ToastBanner />
    </div>
  );
};

export default function App() {
  return (
    <RumaraProvider>
      <RumaraShell />
    </RumaraProvider>
  );
}

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const { currentUser } = useStore();

  if (!currentUser) {
    return <Login />;
  }

  if (currentUser.role === UserRole.ADMIN) {
    return <AdminDashboard />;
  }

  if (currentUser.role === UserRole.STUDENT) {
    return <StudentDashboard />;
  }

  return <div>Unknown Role</div>;
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
};

export default App;

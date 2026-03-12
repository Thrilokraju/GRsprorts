import React from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RequireAuth from './components/RequireAuth';

// Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './pages/admin/AdminLayout'; // Keep AdminLayout import
import './pages/admin/AdminLayout.css'; // Add CSS import for AdminLayout

// Pages
// Pages (Moved to Components)
import Landing from './components/Landing';

import Dashboard from './components/Dashboard';
import BookingFlow from './components/BookingFlow';
import MyBookings from './components/MyBookings';
import SportsItems from './components/SportsItems';
import Profile from './components/Profile';

// ... (inside App component)

{/* Customer App Routes */ }
<Route path="/app/*" element={
  <MainLayout>
    <Routes>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="book/:serviceId" element={<BookingFlow />} />
      <Route path="my-bookings" element={<MyBookings />} />
      <Route path="profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/app/dashboard" />} />
    </Routes>
  </MainLayout>
} />

// Admin Pages
// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import BookingsManager from './pages/admin/BookingsManager';
import InventoryManager from './pages/admin/InventoryManager';
import SlotsManager from './pages/admin/SlotsManager';
import Services from './pages/admin/Services';
import Users from './pages/admin/Users';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';

const App: React.FC = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#00A8FF',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          borderRadius: 12,
          colorSuccess: '#00D084',
          colorWarning: '#FF6B35',
        },
        components: {
          Button: {
            controlHeight: 40,
            controlHeightLG: 50,
            fontWeight: 600,
          },
          Card: {
            boxShadowTertiary: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          },
          Input: {
            controlHeight: 40,
            controlHeightLG: 50,
          }
        }
      }}
    >
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout><Landing /></MainLayout>} />
          <Route path="/store" element={<MainLayout><SportsItems /></MainLayout>} />


          {/* Customer App Routes */}
          <Route element={<RequireAuth />}>
            <Route path="/app/*" element={
              <MainLayout>
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="book/:serviceId" element={<BookingFlow />} />
                  <Route path="my-bookings" element={<MyBookings />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/app/dashboard" />} />
                </Routes>
              </MainLayout>
            } />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <AdminLayout>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="bookings" element={<BookingsManager />} />
                <Route path="inventory" element={<InventoryManager />} />
                <Route path="slots" element={<SlotsManager />} />
                <Route path="services" element={<Services />} />
                <Route path="users" element={<Users />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
                <Route path="*" element={<Navigate to="/admin/dashboard" />} />
              </Routes>
            </AdminLayout>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;

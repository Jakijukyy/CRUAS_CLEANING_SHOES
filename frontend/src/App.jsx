import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import halaman-halaman
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import OrderPage from './pages/OrderPage';

function App() {
  return (
    <Routes>
      {/* Homepage sebagai halaman utama */}
      <Route path="/" element={<HomePage />} />

      {/* Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Dashboard */}
      <Route path="/user-dashboard" element={<OrderPage />} />
      <Route path="/order" element={<OrderPage />} />

      {/* Admin */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;
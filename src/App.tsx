import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import CustomerMenu from './pages/CustomerMenu';
import AdminDashboard from './pages/AdminDashboard';
import SuperAdmin from './pages/SuperAdmin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/:restaurantSlug" element={<CustomerMenu />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/super-admin/*" element={<SuperAdmin />} />
        <Route path="/" element={<Navigate to="/truffle-co" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

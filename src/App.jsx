import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import InicioPage from './pages/Inicio';
import RegalosPage from './pages/Regalos';
import VillancicosPage from './pages/Villancicos';
import LoginPage from './pages/Login';

import { AuthProvider } from './AuthContext';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<ProtectedRoute><InicioPage /></ProtectedRoute>} />
            <Route path="/chrismatesWeb" element={<ProtectedRoute><InicioPage /></ProtectedRoute>} />
            <Route path="/regalos" element={<ProtectedRoute><RegalosPage /></ProtectedRoute>} />
            <Route path="/villancicos" element={<ProtectedRoute><VillancicosPage /></ProtectedRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;

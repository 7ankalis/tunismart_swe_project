import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import SubmitIncidentPage from './pages/SubmitIncidentPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import './App.css';
import { clearAuth, getUser, isAuthenticated } from './services/auth';
import { disconnectSocket } from './services/socket';

const RequireAuth = ({ children }) => {
  const location = useLocation();
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
};

function App() {
  const user = getUser();

  const handleLogout = () => {
    disconnectSocket();
    clearAuth();
    window.location.href = '/login';
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="navbar-container">
            <Link to="/" className="navbar-logo">
              🏙️ TuniSmart
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Tableau de bord
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/submit" className="nav-link">
                  Signaler un incident
                </Link>
              </li>
              {!isAuthenticated() ? (
                <li className="nav-item">
                  <Link to="/login" className="nav-link">
                    Connexion
                  </Link>
                </li>
              ) : (
                <li className="nav-item">
                  <button className="nav-link" onClick={handleLogout} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                    Déconnexion {user?.role ? `(${user.role})` : ''}
                  </button>
                </li>
              )}
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/"
              element={
                <RequireAuth>
                  <DashboardPage />
                </RequireAuth>
              }
            />
            <Route
              path="/submit"
              element={
                <RequireAuth>
                  <SubmitIncidentPage />
                </RequireAuth>
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2024 TuniSmart - Plateforme de supervision des incidents urbains</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { fetchIncidents, fetchAdminNotifications, markAdminNotificationsSeen } from '../services/api';
import { getSocket } from '../services/socket';
import { getUser } from '../services/auth';
import IncidentList from '../components/IncidentList';
import './DashboardPage.css';

const DashboardPage = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notificationsCount, setNotificationsCount] = useState(0);
  const user = getUser();
  const isAdmin = user?.role === 'admin';

  // Load initial incidents
  useEffect(() => {
    const loadIncidents = async () => {
      try {
        setLoading(true);
        const data = await fetchIncidents();
        setIncidents(data);
        setError('');
      } catch (err) {
        setError('Erreur lors du chargement des incidents');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadIncidents();
  }, []);

  // Load admin notifications (new incidents since last visit)
  useEffect(() => {
    if (!isAdmin) return;

    const loadNotifications = async () => {
      try {
        const data = await fetchAdminNotifications();
        setNotificationsCount(data.count || 0);
        await markAdminNotificationsSeen();
      } catch (err) {
        console.error('Erreur lors du chargement des notifications admin', err);
      }
    };

    loadNotifications();
  }, [isAdmin]);

  // Listen for real-time updates via Socket.IO
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return undefined;

    // Handle new incident
    socket.on('new_incident', (newIncident) => {
      console.log('New incident received:', newIncident);
      setIncidents((prevIncidents) => [newIncident, ...prevIncidents]);
    });

    // Handle incident update
    socket.on('incident_updated', (updatedIncident) => {
      console.log('Incident updated:', updatedIncident);
      setIncidents((prevIncidents) =>
        prevIncidents.map((incident) =>
          incident._id === updatedIncident._id
            ? {
                ...incident,
                status: updatedIncident.status,
                updatedAt: updatedIncident.updatedAt,
              }
            : incident
        )
      );
    });

    // Cleanup event listeners on unmount
    return () => {
      socket.off('new_incident');
      socket.off('incident_updated');
    };
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Tableau de Bord - TuniSmart</h1>
        <p className="dashboard-subtitle">
          Supervision et gestion des incidents en temps réel
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {isAdmin && (
        <div className="admin-notifications">
          <span>
            Nouvelles notifications depuis votre dernière visite :{' '}
            <strong>{notificationsCount}</strong>
          </span>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Chargement des incidents...</p>
        </div>
      ) : (
        <div className="dashboard-content">
          <div className="incidents-summary">
            <div className="summary-card">
              <h3>Total</h3>
              <p className="summary-value">{incidents.length}</p>
            </div>
            <div className="summary-card">
              <h3>Ouverts</h3>
              <p className="summary-value open">
                {incidents.filter((i) => i.status === 'ouvert').length}
              </p>
            </div>
            <div className="summary-card">
              <h3>En cours</h3>
              <p className="summary-value in-progress">
                {incidents.filter((i) => i.status === 'en cours').length}
              </p>
            </div>
            <div className="summary-card">
              <h3>Résolus</h3>
              <p className="summary-value resolved">
                {incidents.filter((i) => i.status === 'résolu').length}
              </p>
            </div>
          </div>

          <div className="incidents-section">
            <h2>Liste des incidents</h2>
            <IncidentList incidents={incidents} />
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;

import React from 'react';
import './IncidentList.css';
import { getUser } from '../services/auth';
import { updateIncident } from '../services/api';

const IncidentList = ({ incidents }) => {
  const user = getUser();
  const isAdmin = user?.role === 'admin';

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'ouvert':
        return 'badge badge-open';
      case 'en cours':
        return 'badge badge-in-progress';
      case 'résolu':
        return 'badge badge-resolved';
      default:
        return 'badge';
    }
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'faible':
        return 'priority-badge priority-low';
      case 'moyenne':
        return 'priority-badge priority-medium';
      case 'élevée':
        return 'priority-badge priority-high';
      default:
        return 'priority-badge';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleStatusChange = async (incidentId, newStatus) => {
    try {
      await updateIncident(incidentId, { status: newStatus });
    } catch (error) {
      console.error('Error updating status:', error);
      window.alert('Erreur lors de la mise à jour du statut');
    }
  };

  if (!incidents || incidents.length === 0) {
    return (
      <div className="incidents-container">
        <div className="no-incidents">
          <p>Aucun incident signalé pour le moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="incidents-container">
      <div className="incidents-table-wrapper">
        <table className="incidents-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Description</th>
              <th>Statut</th>
              <th>Priorité</th>
              <th>Service</th>
              <th>Source</th>
              <th>Date</th>
              <th>Localisation</th>
              {isAdmin && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident._id} className="incident-row">
                <td className="type-col">{incident.type}</td>
                <td className="description-col">
                  <span title={incident.description} className="description-text">
                    {incident.description.length > 50
                      ? `${incident.description.substring(0, 50)}...`
                      : incident.description}
                  </span>
                </td>
                <td className="status-col">
                  <span className={getStatusBadgeClass(incident.status)}>
                    {incident.status}
                  </span>
                </td>
                <td className="priority-col">
                  <span className={getPriorityBadgeClass(incident.priority)}>
                    {incident.priority}
                  </span>
                </td>
                <td className="service-col">{incident.assignedTo}</td>
                <td className="source-col">{incident.source}</td>
                <td className="date-col">{formatDate(incident.createdAt)}</td>
                <td className="location-col">
                  {incident.placeName ? (
                    <span className="coordinates">{incident.placeName}</span>
                  ) : incident.location && incident.location.coordinates ? (
                    <span className="coordinates">
                      {incident.location.coordinates[1].toFixed(4)}°N,{' '}
                      {incident.location.coordinates[0].toFixed(4)}°E
                    </span>
                  ) : (
                    'N/A'
                  )}
                </td>
                {isAdmin && (
                  <td className="action-col">
                    <select
                      value={incident.status}
                      onChange={(e) => handleStatusChange(incident._id, e.target.value)}
                    >
                      <option value="ouvert">ouvert</option>
                      <option value="en cours">en cours</option>
                      <option value="résolu">résolu</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IncidentList;

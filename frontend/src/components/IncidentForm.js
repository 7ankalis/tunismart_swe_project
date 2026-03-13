import React, { useState } from 'react';
import { createIncident } from '../services/api';
import { getUser } from '../services/auth';
import './IncidentForm.css';

const IncidentForm = ({ onIncidentCreated }) => {
  const user = getUser();
  const isAdmin = user?.role === 'admin';
  const [formData, setFormData] = useState({
    type: 'éclairage public',
    description: '',
    priority: 'moyenne',
    placeName: '',
    source: 'citoyen',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.description.trim()) {
        setError('La description est requise');
        setLoading(false);
        return;
      }

      if (!formData.placeName.trim()) {
        setError('Le nom de la place est requis');
        setLoading(false);
        return;
      }

      const incidentData = {
        type: formData.type,
        description: formData.description,
        priority: formData.priority,
        source: isAdmin ? formData.source : 'citoyen',
        placeName: formData.placeName.trim(),
      };

      const newIncident = await createIncident(incidentData);

      setSuccess('Incident signalé avec succès !');
      setFormData({
        type: 'éclairage public',
        description: '',
        priority: 'moyenne',
        placeName: '',
        source: 'citoyen',
      });

      // Call callback if provided
      if (onIncidentCreated) {
        onIncidentCreated(newIncident);
      }

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création du signalement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="incident-form-container">
      <form className="incident-form" onSubmit={handleSubmit}>
        <h2>Signaler un incident</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="form-group">
          <label htmlFor="type">Type d'incident *</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleInputChange}
            required
          >
            <option value="éclairage public">Éclairage public</option>
            <option value="feux de circulation">Feux de circulation</option>
            <option value="qualité de l'air">Qualité de l'air</option>
            <option value="voirie">Voirie</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Décrivez le problème en détail..."
            rows="5"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priorité</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
          >
            <option value="faible">Faible</option>
            <option value="moyenne">Moyenne</option>
            <option value="élevée">Élevée</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="placeName">Lieu / Nom de la place *</label>
          <input
            type="text"
            id="placeName"
            name="placeName"
            value={formData.placeName}
            onChange={handleInputChange}
            placeholder="ex: Place Pasteur, Avenue Habib Bourguiba..."
            required
          />
        </div>

        {isAdmin && (
          <div className="form-group">
            <label htmlFor="source">Source du signalement</label>
            <select
              id="source"
              name="source"
              value={formData.source}
              onChange={handleInputChange}
            >
              <option value="citoyen">Citoyen</option>
              <option value="agent">Agent municipal</option>
            </select>
          </div>
        )}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Envoi en cours...' : 'Signaler l\'incident'}
        </button>
      </form>
    </div>
  );
};

export default IncidentForm;

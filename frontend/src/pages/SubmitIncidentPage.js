import React from 'react';
import IncidentForm from '../components/IncidentForm';
import { useNavigate } from 'react-router-dom';
import './SubmitIncidentPage.css';

const SubmitIncidentPage = () => {
  const navigate = useNavigate();

  const handleIncidentCreated = (incident) => {
    // Optionally redirect to dashboard after successful creation
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <div className="submit-incident-page">
      <div className="page-header">
        <h1>Signaler un incident</h1>
        <p className="page-subtitle">
          Aidez-nous à améliorer notre ville en signalant les problèmes rencontrés
        </p>
      </div>

      <div className="page-content">
        <IncidentForm onIncidentCreated={handleIncidentCreated} />

        <div className="info-section">
          <h3>Comment signaler un incident ?</h3>
          <ul>
            <li>
              <strong>Type d'incident:</strong> Sélectionnez la catégorie qui correspond
              au problème
            </li>
            <li>
              <strong>Description:</strong> Décrivez le problème de façon claire et
              détaillée
            </li>
            <li>
              <strong>Priorité:</strong> Indiquez le niveau d'urgence (optionnel)
            </li>
            <li>
              <strong>Localisation:</strong> Fournissez les coordonnées GPS précises
            </li>
            <li>
              <strong>Source:</strong> Indication du type de rapporteur (optionnel)
            </li>
          </ul>
        </div>

        <div className="categories-info">
          <h3>Catégories d'incidents</h3>
          <div className="categories-grid">
            <div className="category-card">
              <h4>🔦 Éclairage public</h4>
              <p>Lampadaires cassés, défaillants ou éteints</p>
            </div>
            <div className="category-card">
              <h4>🚦 Feux de circulation</h4>
              <p>Feux défaillants, mal synchronisés ou stoppés</p>
            </div>
            <div className="category-card">
              <h4>💨 Qualité de l'air</h4>
              <p>Polluants ou problèmes de qualité de l'air</p>
            </div>
            <div className="category-card">
              <h4>🛣️ Voirie</h4>
              <p>Routes endommagées, nids-de-poule ou trottoirs cassés</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitIncidentPage;

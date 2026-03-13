const express = require('express');
const router = express.Router();
const { requireAuth, requireRole } = require('../middleware/auth');
const {
  createIncident,
  getAllIncidents,
  updateIncidentStatus,
} = require('../controllers/incidentController');

// POST - Create a new incident
router.post('/', requireAuth, createIncident);

// GET - Get all incidents
router.get('/', requireAuth, getAllIncidents);

// PATCH - Update incident status
router.patch('/:id', requireAuth, requireRole('admin'), updateIncidentStatus);

module.exports = router;

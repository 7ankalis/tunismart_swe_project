const express = require('express');
const router = express.Router();
const { requireAuth, requireRole } = require('../middleware/auth');
const {
  getAdminNotifications,
  markAdminNotificationsSeen,
} = require('../controllers/adminController');

router.get(
  '/notifications',
  requireAuth,
  requireRole('admin'),
  getAdminNotifications
);

router.post(
  '/notifications/seen',
  requireAuth,
  requireRole('admin'),
  markAdminNotificationsSeen
);

module.exports = router;


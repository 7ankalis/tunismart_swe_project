const Incident = require('../models/Incident');
const { findUserById, updateLastIncidentsSeenAt } = require('../models/User');

const getAdminNotifications = async (req, res) => {
  try {
    const mysqlPool = req.app.locals.mysqlPool;
    if (!mysqlPool) {
      return res.status(500).json({ success: false, message: 'MySQL not initialized' });
    }

    const userId = req.user.id;
    const user = await findUserById(mysqlPool, userId);
    const lastSeen = user?.lastIncidentsSeenAt || null;

    const query = lastSeen ? { createdAt: { $gt: lastSeen } } : {};
    const incidents = await Incident.find(query).sort({ createdAt: -1 }).limit(20);

    return res.json({
      success: true,
      lastSeen,
      count: incidents.length,
      incidents,
    });
  } catch (err) {
    console.error('getAdminNotifications error:', err);
    return res.status(500).json({ success: false, message: 'Failed to load notifications' });
  }
};

const markAdminNotificationsSeen = async (req, res) => {
  try {
    const mysqlPool = req.app.locals.mysqlPool;
    if (!mysqlPool) {
      return res.status(500).json({ success: false, message: 'MySQL not initialized' });
    }

    const userId = req.user.id;
    const now = new Date();
    await updateLastIncidentsSeenAt(mysqlPool, userId, now);

    return res.json({ success: true, lastSeen: now });
  } catch (err) {
    console.error('markAdminNotificationsSeen error:', err);
    return res.status(500).json({ success: false, message: 'Failed to update notifications' });
  }
};

module.exports = {
  getAdminNotifications,
  markAdminNotificationsSeen,
};


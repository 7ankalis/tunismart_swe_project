const Incident = require('../models/Incident');
const { findDepartmentByType } = require('../models/Department');
const { getIO } = require('../io');

/**
 * Create a new incident
 */
const createIncident = async (req, res) => {
  try {
    const { type, description, priority, source, coordinates, placeName } = req.body;
    const user = req.user;

    // Validate required fields
    if (!type || !description || !source || !placeName) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: type, description, source, placeName',
      });
    }

    // Find the responsible department
    const assignedTo = findDepartmentByType(type);
    if (!assignedTo) {
      return res.status(400).json({
        success: false,
        message: 'Invalid incident type',
      });
    }

    // Create new incident
    const newIncident = new Incident({
      type,
      description,
      priority: priority || 'moyenne',
      source: user.role === 'citoyen' ? 'citoyen' : source,
      assignedTo,
      reportedBy: user.id,
      placeName,
      location: coordinates
        ? {
            type: 'Point',
            coordinates: [coordinates.longitude, coordinates.latitude],
          }
        : undefined,
    });

    // Save to MongoDB
    await newIncident.save();

    // Emit Socket.IO event
    const io = getIO();
    if (io) {
      const payload = {
        _id: newIncident._id,
        type: newIncident.type,
        description: newIncident.description,
        priority: newIncident.priority,
        status: newIncident.status,
        source: newIncident.source,
        assignedTo: newIncident.assignedTo,
        location: newIncident.location,
        reportedBy: newIncident.reportedBy,
        createdAt: newIncident.createdAt,
        updatedAt: newIncident.updatedAt,
      };

      io.to('role:admin').emit('new_incident', payload);
      io.to(`user:${user.id}`).emit('new_incident', payload);
    }

    return res.status(201).json({
      success: true,
      message: 'Incident created successfully',
      data: newIncident,
    });
  } catch (error) {
    console.error('Error creating incident:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating incident',
      error: error.message,
    });
  }
};

/**
 * Get all incidents
 */
const getAllIncidents = async (req, res) => {
  try {
    const user = req.user;
    const filter = user.role === 'admin' ? {} : { reportedBy: user.id };
    const incidents = await Incident.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: incidents,
    });
  } catch (error) {
    console.error('Error fetching incidents:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching incidents',
      error: error.message,
    });
  }
};

/**
 * Update incident status
 */
const updateIncidentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ['ouvert', 'en cours', 'résolu'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be one of: ouvert, en cours, résolu',
      });
    }

    // Update incident
    const updatedIncident = await Incident.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedIncident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found',
      });
    }

    // Emit Socket.IO event
    const io = getIO();
    if (io) {
      const payload = {
        _id: updatedIncident._id,
        status: updatedIncident.status,
        type: updatedIncident.type,
        description: updatedIncident.description,
        priority: updatedIncident.priority,
        source: updatedIncident.source,
        assignedTo: updatedIncident.assignedTo,
        location: updatedIncident.location,
        reportedBy: updatedIncident.reportedBy,
        updatedAt: updatedIncident.updatedAt,
      };
      io.to('role:admin').emit('incident_updated', payload);
      io.to(`user:${updatedIncident.reportedBy}`).emit('incident_updated', payload);
    }

    return res.status(200).json({
      success: true,
      message: 'Incident status updated successfully',
      data: updatedIncident,
    });
  } catch (error) {
    console.error('Error updating incident:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating incident',
      error: error.message,
    });
  }
};

module.exports = {
  createIncident,
  getAllIncidents,
  updateIncidentStatus,
};

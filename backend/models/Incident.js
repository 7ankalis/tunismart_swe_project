const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['éclairage public', 'feux de circulation', 'qualité de l\'air', 'voirie'],
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: false,
      },
    },
    placeName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ['faible', 'moyenne', 'élevée'],
      default: 'moyenne',
    },
    status: {
      type: String,
      enum: ['ouvert', 'en cours', 'résolu'],
      default: 'ouvert',
    },
    source: {
      type: String,
      required: true,
      enum: ['citoyen', 'agent', 'capteur'],
    },
    assignedTo: {
      type: String,
      default: null,
    },
    reportedBy: {
      type: Number, // MySQL user id
      required: true,
      index: true,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: true,
    },
  }
);

// Create a geospatial index for location queries
incidentSchema.index({ 'location.coordinates': '2dsphere' });

module.exports = mongoose.model('Incident', incidentSchema);

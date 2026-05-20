const mongoose = require('mongoose');

const certificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add certification title'],
      trim: true,
    },
    issuer: {
      type: String,
      required: [true, 'Please add issuer name'],
    },
    date: {
      type: String,
      required: [true, 'Please add issue date'],
    },
    credentialId: {
      type: String,
    },
    link: {
      type: String,
      default: '#',
    },
    badge: {
      type: String,
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Certification', certificationSchema);

const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');
const { protect } = require('../middleware/authMiddleware');

// Get all certifications
router.get('/', async (req, res) => {
  try {
    const certs = await Certification.find({});
    res.json(certs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create certification
router.post('/', protect, async (req, res) => {
  const { title, issuer, date, credentialId, link, badge, description } = req.body;

  try {
    const cert = new Certification({
      title,
      issuer,
      date,
      credentialId,
      link,
      badge,
      description,
    });
    const createdCert = await cert.save();
    res.status(201).json(createdCert);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

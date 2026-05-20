const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Visitor = require('../models/Visitor');
const Message = require('../models/Message');
const Project = require('../models/Project');
const { protect } = require('../middleware/authMiddleware');

// Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretkey', {
    expiresIn: '30d',
  });
};

// @desc    Admin Register (used initially to create account)
// @route   POST /api/admin/register
// @access  Public
router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  try {
    const adminExists = await Admin.findOne({ username });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin username already exists' });
    }

    const admin = await Admin.create({ username, password });
    if (admin) {
      res.status(201).json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid admin data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Admin Login
// @route   POST /api/admin/login
// @access  Public
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (admin && (await admin.matchPassword(password))) {
      res.json({
        _id: admin._id,
        username: admin.username,
        token: generateToken(admin._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get dashboard metrics & analytics
// @route   GET /api/admin/metrics
// @access  Private
router.get('/metrics', protect, async (req, res) => {
  try {
    const visitorCount = await Visitor.countDocuments({});
    const messageCount = await Message.countDocuments({});
    const projectCount = await Project.countDocuments({});
    
    // Get unique visitors count by IP
    const uniqueVisitors = await Visitor.distinct('ip');
    
    // Get last 20 visitor logs
    const visitorLogs = await Visitor.find({}).sort({ createdAt: -1 }).limit(20);

    res.json({
      totalHits: visitorCount,
      uniqueVisitors: uniqueVisitors.length,
      totalMessages: messageCount,
      totalProjects: projectCount,
      recentActivity: visitorLogs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

const Visitor = require('../models/Visitor');

const trackVisitor = async (req, res, next) => {
  try {
    // Only track non-static files and non-admin queries if preferred, or track all API traffic
    if (req.originalUrl.startsWith('/api')) {
      const visitor = new Visitor({
        ip: req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1',
        userAgent: req.headers['user-agent'] || 'Unknown',
        path: req.originalUrl,
        method: req.method,
      });
      await visitor.save();
    }
  } catch (error) {
    // Silently log to console, do not fail request
    console.error('Visitor logging failed:', error.message);
  }
  next();
};

module.exports = { trackVisitor };

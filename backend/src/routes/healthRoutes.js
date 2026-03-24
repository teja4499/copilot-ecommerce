const express = require('express');
const logger = require('../common/logger');

const router = express.Router();

/**
 * Health Check Routes
 * Used for Kubernetes/Docker health probes
 */

// GET /health/startup - Server has started
router.get('/startup', (req, res) => {
  logger.info('Health check: startup');
  res.status(200).json({
    status: 'UP',
    check: 'startup',
    timestamp: new Date().toISOString(),
  });
});

// GET /health/readiness - Server is ready to accept traffic
router.get('/readiness', (req, res) => {
  logger.info('Health check: readiness');
  res.status(200).json({
    status: 'UP',
    check: 'readiness',
    timestamp: new Date().toISOString(),
  });
});

// GET /health/liveness - Server is alive
router.get('/liveness', (req, res) => {
  logger.info('Health check: liveness');
  res.status(200).json({
    status: 'UP',
    check: 'liveness',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;

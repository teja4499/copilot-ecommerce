const { HTTP_STATUS, ERROR_CODES } = require('./constants');

/**
 * Centralized error handler middleware
 * Logs and responds with consistent error format
 */
const errorHandler = (err, req, res, next) => {
  const logger = require('./logger');

  const errorObject = {
    statusCode: err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR,
    errorCode: err.errorCode || ERROR_CODES.INTERNAL_ERROR,
    message: err.message || 'An unexpected error occurred',
    timestamp: new Date().toISOString(),
    correlationId: req.correlationId || 'N/A',
  };

  // Log error with full details (stack trace included)
  logger.error('Request error', {
    statusCode: errorObject.statusCode,
    errorCode: errorObject.errorCode,
    message: err.message,
    stack: err.stack,
    correlationId: errorObject.correlationId,
    method: req.method,
    url: req.originalUrl,
  });

  // Send error response (without stack trace)
  res.status(errorObject.statusCode).json({
    error: {
      code: errorObject.errorCode,
      message: errorObject.message,
      timestamp: errorObject.timestamp,
      correlationId: errorObject.correlationId,
    },
  });
};

module.exports = errorHandler;

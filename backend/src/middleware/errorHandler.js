const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${err.message}`);

  // Handle malformed JSON payloads
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Invalid JSON payload.',
    });
  }

  // Handle Prisma known request errors without leaking internal details
  if (err.code === 'P2025') {
    return res.status(404).json({
      error: 'Record not found.',
    });
  }

  if (err.code && err.code.startsWith('P')) {
    return res.status(503).json({
      error: 'Database service is currently unavailable. Please try again later.',
    });
  }

  return res.status(err.statusCode || 500).json({
    error: err.statusCode && err.statusCode < 500
      ? err.message
      : 'An unexpected server error occurred.',
  });
};

module.exports = errorHandler;

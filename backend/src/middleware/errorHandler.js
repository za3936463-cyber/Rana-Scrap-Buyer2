export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const isDev = process.env.NODE_ENV === 'development';

  if (err.name === 'ValidationError') {
    const errors = {};
    for (const [key, val] of Object.entries(err.errors || {})) {
      errors[key] = val.message;
    }
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? 'An internal server error occurred. Please try again or contact us via WhatsApp.'
        : err.message,
    ...(isDev && { stack: err.stack }),
  });
}

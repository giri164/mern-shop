// Runs when no route matched the URL
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not found - ${req.originalUrl}`));
};

// Every error in the app ends up here and is sent as { message }
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // Bad MongoDB id, e.g. /api/products/123
  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }
  // Missing or invalid fields in a model
  if (err.name === 'ValidationError') {
    statusCode = 400;
  }
  // Duplicate value in a unique field
  if (err.code === 11000) {
    statusCode = 400;
    message = `Duplicate value for: ${Object.keys(err.keyValue || {}).join(', ') || 'field'}`;
  }

  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};

module.exports = { notFound, errorHandler };
